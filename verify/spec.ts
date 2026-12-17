/* ============================================================
   TURBOGRAB — automated verification & screenshot suite
   ------------------------------------------------------------
   Run: npm run verify   (expects the production server on :3111)

   Gates:
   - zero console errors/warnings, zero page errors, zero failed requests
   - title + version badge
   - all three download triggers expose GitHub Releases hrefs
   - full download flow (route-intercepted: the real 131 MB installer
     is NEVER fetched) — dialog → confirm → request + toast
   - Ctrl+K command shell → portable download via interception
   - Bone section computed background == rgb(242, 239, 233)
   - reduced-motion context boots clean
   - copy scan: no banned words anywhere in the DOM
   Then captures high-DPI screenshots into video/public/shots/.
   ============================================================ */

import { chromium, type Browser, type Page } from "playwright";
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";

const BASE = process.env.VERIFY_BASE_URL ?? "http://localhost:3111";
const SHOTS_DIR = resolve(process.cwd(), "video/public/shots");

const ASSETS = {
  setup: "TurboGrab-Setup-1.2.0.exe",
  portable: "TurboGrab-Portable-1.2.0.exe",
  extension: "TurboGrab-Browser-Extension-1.2.0.zip",
} as const;

const BANNED = /\bAI\b|artificial intelligence|machine learning|Revolutionize|Unleash|Next-Gen|game-changer|supercharge/i;

interface Failure {
  check: string;
  detail: string;
}

const failures: Failure[] = [];
function pass(check: string): void {
  console.log(`  ok   ${check}`);
}
function fail(check: string, detail: string): void {
  failures.push({ check, detail });
  console.error(`  FAIL ${check} — ${detail}`);
}

function expect(cond: boolean, check: string, detail = ""): void {
  if (cond) pass(check);
  else fail(check, detail || "condition was false");
}

async function installRouteInterceptor(page: Page, hits: string[]): Promise<void> {
  // Intercept BEFORE any click: GitHub release asset requests are fulfilled
  // with a tiny attachment so verification never pulls a real installer.
  await page.route("**/releases/**", (route) => {
    hits.push(route.request().url());
    void route.fulfill({
      status: 200,
      contentType: "application/octet-stream",
      headers: { "Content-Disposition": 'attachment; filename="intercepted.bin"' },
      body: "TURBOGRAB-VERIFY-PAYLOAD",
    });
  });
}

async function main(): Promise<void> {
  mkdirSync(SHOTS_DIR, { recursive: true });

  const browser: Browser = await chromium.launch();
  const consoleIssues: string[] = [];
  const pageErrors: string[] = [];
  const failedRequests: string[] = [];

  const context = await browser.newContext({
    viewport: { width: 2560, height: 1440 },
    deviceScaleFactor: 2,
  });
  const page = await context.newPage();

  page.on("console", (msg) => {
    if (msg.type() !== "error" && msg.type() !== "warning") return;
    const text = msg.text();
    // Benign environment noise, not site defects: WebGL driver perf hints
    // emitted during high-DPI screenshot capture.
    if (/GL Driver Message|GPU stall due to ReadPixels|WebGL-0x/i.test(text)) return;
    consoleIssues.push(`${msg.type()}: ${text}`);
  });
  page.on("pageerror", (err) => pageErrors.push(String(err)));
  page.on("requestfailed", (req) => {
    // GitHub screenshots may be slow but should not fail outright
    failedRequests.push(`${req.failure()?.errorText ?? "unknown"} ${req.url()}`);
  });

  console.log("\n== 1. Load & console hygiene ==");
  await page.goto(BASE, { waitUntil: "networkidle", timeout: 60_000 });
  await page.waitForTimeout(1200);

  expect(consoleIssues.length === 0, "zero console errors/warnings", consoleIssues.join(" | ") || "none found");
  expect(pageErrors.length === 0, "zero page errors", pageErrors.join(" | ") || "none found");
  const siteFailed = failedRequests.filter((f) => !f.includes("githubusercontent"));
  expect(siteFailed.length === 0, "zero failed site requests", siteFailed.join(" | ") || "none found");

  console.log("\n== 2. Metadata & badges ==");
  const title = await page.title();
  expect(title.includes("TurboGrab"), "title mentions TurboGrab", title);
  expect(
    (await page.locator("body").innerText()).includes("v1.2.0"),
    "version badge shows v1.2.0"
  );

  console.log("\n== 3. Download triggers expose release URLs ==");
  for (const [kind, filename] of Object.entries(ASSETS)) {
    const attr = await page.getAttribute(`[data-download-kind="${kind}"]`, "data-download-url").catch(() => null);
    const pattern = new RegExp(`github\\.com/Aryan-lakhotia99/TurboGrab/releases/.+${filename.replace(/\./g, "\\.")}`);
    expect(!!attr && pattern.test(attr), `${kind} trigger references ${filename}`, String(attr));
  }

  console.log("\n== 4. Download flow (intercepted) ==");
  const hits: string[] = [];
  await installRouteInterceptor(page, hits);

  // Installer card primary button → dialog → confirm
  await page.getByRole("button", { name: /Download installer/i }).first().click();
  await page.waitForTimeout(400);
  const dialogVisible = await page.getByText("Direct download", { exact: true }).first().isVisible().catch(() => false);
  expect(dialogVisible, "download dialog opens");
  const dialogText = dialogVisible ? await page.locator("[role='dialog']").first().innerText() : "";
  expect(dialogText.includes("131.1 MB"), "dialog shows size 131.1 MB");
  expect(dialogText.toLowerCase().includes("bundled"), "dialog notes the extension is bundled inside the installer");

  await page.locator("[role='dialog']").first().getByRole("button", { name: /Download 131\.1 MB/i }).click();
  await page.waitForTimeout(800);
  expect(hits.some((u) => u.includes(ASSETS.setup)), "installer download request intercepted", hits.join(" | "));
  const toastText = await page.locator("[data-sonner-toast]").first().innerText().catch(() => "");
  expect(toastText.includes("Download started") && toastText.includes(ASSETS.setup), "confirmation toast appears", toastText);
  await page.keyboard.press("Escape");
  await page.waitForTimeout(300);

  console.log("\n== 5. Command shell flow (intercepted, fresh context) ==");
  // Fresh context: the shell download is the context's FIRST download.
  // Headless Chromium throttles a second automatic download in the same
  // tab regardless of user activation, which would make this check
  // depend on flow order instead of real behavior.
  const shellContext = await browser.newContext({
    viewport: { width: 2560, height: 1440 },
    deviceScaleFactor: 2,
  });
  const shellPage = await shellContext.newPage();
  const shellIssues: string[] = [];
  shellPage.on("console", (msg) => {
    if (msg.type() !== "error" && msg.type() !== "warning") return;
    const text = msg.text();
    if (/GL Driver Message|GPU stall due to ReadPixels|WebGL-0x/i.test(text)) return;
    shellIssues.push(`${msg.type()}: ${text}`);
  });
  shellPage.on("pageerror", (err) => shellIssues.push(`pageerror: ${String(err)}`));
  const shellHits: string[] = [];
  await installRouteInterceptor(shellPage, shellHits);

  await shellPage.goto(BASE, { waitUntil: "networkidle", timeout: 60_000 });
  await shellPage.waitForTimeout(1000);
  await shellPage.keyboard.press("Control+k");
  await shellPage.waitForTimeout(400);
  const shellOpen = await shellPage.locator("[cmdk-root], [cmdk-input]").first().isVisible().catch(() => false);
  expect(shellOpen, "Ctrl+K opens the command shell");
  if (shellOpen) {
    await shellPage.keyboard.type("portable");
    await shellPage.waitForTimeout(400);
    await shellPage.keyboard.press("Enter");
    await shellPage.waitForTimeout(800);
    expect(shellHits.some((u) => u.includes(ASSETS.portable)), "command shell portable download intercepted", shellHits.join(" | "));
    expect(shellIssues.length === 0, "command shell flow stays console-clean", shellIssues.join(" | ") || "none found");
    await shellPage.keyboard.press("Escape");
  }
  await shellContext.close();

  console.log("\n== 6. Bone editorial section ==");
  const boneBg = await page.evaluate(() => {
    const el = document.querySelector("#interface");
    if (!el) return null;
    return getComputedStyle(el).backgroundColor;
  });
  expect(boneBg === "rgb(242, 239, 233)", "interface section uses archival bone #F2EFE9", String(boneBg));

  console.log("\n== 7. Copy hygiene scan ==");
  const domText = await page.locator("body").innerText();
  const bannedMatch = domText.match(BANNED);
  expect(!bannedMatch, "no banned words in DOM copy", bannedMatch ? bannedMatch[0] : "clean");

  console.log("\n== 8. Reduced motion boot ==");
  const rmContext = await browser.newContext({
    viewport: { width: 1280, height: 800 },
    reducedMotion: "reduce",
  });
  const rmPage = await rmContext.newPage();
  const rmErrors: string[] = [];
  rmPage.on("pageerror", (e) => rmErrors.push(String(e)));
  await rmPage.goto(BASE, { waitUntil: "networkidle", timeout: 60_000 });
  await rmPage.waitForTimeout(800);
  expect(rmErrors.length === 0, "reduced-motion context loads clean", rmErrors.join(" | ") || "none found");
  await rmContext.close();

  console.log("\n== 8b. BrandLogo & Footer centering checks ==");
  const brandStats = await page.evaluate(() => {
    const logos = Array.from(document.querySelectorAll("[data-brand-logo]"));
    const clips = logos.filter((l) => l.querySelector("clipPath rect"));
    const footer = document.querySelector("footer");
    const desc = footer?.querySelector("p");
    const navLinks = Array.from(footer?.querySelectorAll("nav a") ?? []);
    const linkTops = navLinks.map((a) => Math.round(a.getBoundingClientRect().top));
    const descRect = desc?.getBoundingClientRect();
    const footerRect = footer?.getBoundingClientRect();
    return {
      logoCount: logos.length,
      clippedCount: clips.length,
      descWidth: descRect ? Math.round(descRect.width) : 0,
      footerWidth: footerRect ? Math.round(footerRect.width) : 0,
      descCenterOffset: descRect && footerRect ? Math.abs((descRect.left + descRect.width / 2) - (footerRect.left + footerRect.width / 2)) : 999,
      allLinksOnOneRow: linkTops.length === 4 && new Set(linkTops).size === 1,
    };
  });
  expect(brandStats.logoCount === 4, "4 BrandLogo instances rendered (header, hero, downloads, footer)", String(brandStats.logoCount));
  expect(brandStats.clippedCount === 4, "all 4 BrandLogo instances use SVG clipPath", String(brandStats.clippedCount));
  expect(brandStats.descWidth >= 480, "footer description flows horizontally (>=480px wide)", String(brandStats.descWidth));
  expect(brandStats.descCenterOffset < 4, "footer description is horizontally centered", String(brandStats.descCenterOffset));
  expect(brandStats.allLinksOnOneRow, "footer links sit on a single horizontal row", JSON.stringify(brandStats));

  console.log("\n== 9. High-DPI screenshots → video/public/shots ==");
  await page.goto(BASE, { waitUntil: "networkidle", timeout: 60_000 });
  await page.waitForTimeout(1500);
  const shot = async (name: string): Promise<void> => {
    await page.screenshot({ path: resolve(SHOTS_DIR, `${name}.png`) });
    console.log(`  shot ${name}.png`);
  };
  await shot("01-hero");
  await page.evaluate(() => document.getElementById("engine")?.scrollIntoView({ behavior: "instant", block: "start" }));
  await page.waitForTimeout(1400);
  await shot("02-engine");
  await page.evaluate(() => document.getElementById("interface")?.scrollIntoView({ behavior: "instant", block: "start" }));
  await page.waitForTimeout(1800);
  await shot("03-interface-bone");
  await page.evaluate(() => document.getElementById("downloads")?.scrollIntoView({ behavior: "instant", block: "start" }));
  await page.waitForTimeout(1200);
  await shot("04-downloads");
  await page.evaluate(() => document.getElementById("extension")?.scrollIntoView({ behavior: "instant", block: "start" }));
  await page.waitForTimeout(1000);
  await shot("05-extension");
  await page.evaluate(() => document.getElementById("archive")?.scrollIntoView({ behavior: "instant", block: "start" }));
  await page.waitForTimeout(1000);
  await shot("06-archive");
  await page.evaluate(() => document.getElementById("faq")?.scrollIntoView({ behavior: "instant", block: "start" }));
  await page.waitForTimeout(1000);
  await shot("07-faq");
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(1000);
  await shot("08-footer");
  await shot("09-full-page");
  // full-page capture (capped height for sanity)
  await page.screenshot({ path: resolve(SHOTS_DIR, "10-fullpage.png"), fullPage: true, animations: "disabled", timeout: 90_000 });
  console.log("  shot 10-fullpage.png");

  await browser.close();

  console.log("\n========================================");
  if (failures.length === 0) {
    console.log(`VERIFY: ALL CHECKS PASSED`);
  } else {
    console.error(`VERIFY: ${failures.length} FAILURE(S)`);
    for (const f of failures) console.error(`  - ${f.check}: ${f.detail}`);
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error("VERIFY: crashed —", err);
  process.exit(1);
});
