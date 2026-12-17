"use client";

/* InterfaceSection — the Bone editorial break.
 * Page background crossfades carbon → archival bone #F2EFE9; ink type,
 * bone hairlines, and five live app screenshots presented as centered
 * full-width display cases. Every panel renders byte-exact at native
 * resolution (1920×1128) inside a machined bezel with a telemetry
 * title bar — nothing upscaled, cropped, or recompressed.
 */
import Image from "next/image";

const SHOTS = [
  {
    src: "https://raw.githubusercontent.com/Aryan-lakhotia99/TurboGrab/main/assets/screenshots/01-dashboard.png",
    alt: "TurboGrab queue dashboard in the light theme, every transfer pinned to a segment map",
    panel: "PANEL 01",
    title: "Queue dashboard",
    note: "Every transfer pinned to a live segment map",
  },
  {
    src: "https://raw.githubusercontent.com/Aryan-lakhotia99/TurboGrab/main/assets/screenshots/03-dark-mode.png",
    alt: "TurboGrab dark console with the 16-segment thread heatmap drawer open",
    panel: "PANEL 02",
    title: "Dark console",
    note: "16-segment thread heatmap drawer, telemetry ink on carbon",
  },
  {
    src: "https://raw.githubusercontent.com/Aryan-lakhotia99/TurboGrab/main/assets/screenshots/02-browser-hub.png",
    alt: "TurboGrab browser hub with connected Chromium and Firefox sessions",
    panel: "PANEL 03",
    title: "Browser hub",
    note: "Connected Chromium + Firefox hand-off sessions",
  },
  {
    src: "https://raw.githubusercontent.com/Aryan-lakhotia99/TurboGrab/main/assets/screenshots/05-telegram-hub.png",
    alt: "TurboGrab archive hub for authorized Telegram chat sync",
    panel: "PANEL 04",
    title: "Archive hub",
    note: "Authorized chat sync with FloodWait cooldowns",
  },
  {
    src: "https://raw.githubusercontent.com/Aryan-lakhotia99/TurboGrab/main/assets/screenshots/04-analytics.png",
    alt: "TurboGrab transfer analytics with throughput and digest history",
    panel: "PANEL 05",
    title: "Transfer analytics",
    note: "Throughput, digests, and session history in tabular figures",
  },
];

export function InterfaceSection() {
  return (
    <section id="interface" className="bone-scope relative" style={{ background: "#F2EFE9" }}>
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="flex flex-col items-center text-center">
          <h2 className="section-label" style={{ color: "#6E6D66" }}>02 — The interface</h2>
        </div>

        <h3
          className="font-display mt-6 max-w-3xl font-bold text-center mx-auto"
          style={{ fontSize: "clamp(30px, 4.6vw, 56px)", lineHeight: 1.02, letterSpacing: "-0.03em", color: "#111110" }}
        >
          A console that reads like print.
        </h3>

        <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-center mx-auto" style={{ color: "#4A4944" }}>
          Two themes, five panels. The queue is a segment map, the heatmap is the truth, and every number is set in
          tabular figures so columns never jitter while speeds move. Captured straight from the release build —
          not a single pixel retouched.
        </p>

        {/* Display cases — centered, full width, native resolution */}
        <div className="mx-auto mt-16 max-w-5xl space-y-12">
          {SHOTS.map((shot) => (
            <figure
              key={shot.src}
              className="group"
              style={{ border: "1px solid #D5D1C7", background: "#FFFFFF" }}
            >
              {/* machined title bar */}
              <div
                className="flex items-center justify-between gap-4 px-4 py-2.5"
                style={{ borderBottom: "1px solid #D5D1C7" }}
              >
                <span className="flex items-center gap-2.5">
                  <span className="led" aria-hidden="true" />
                  <span
                    className="text-[11px] uppercase"
                    style={{
                      fontFamily: "var(--font-jetbrains)",
                      letterSpacing: "0.16em",
                      color: "#111110",
                    }}
                  >
                    {shot.panel} — {shot.title}
                  </span>
                </span>
              </div>

              {/* the capture itself — byte-exact, natural ratio, no crop */}
              <div className="px-4 pt-4 pb-2 sm:px-6 sm:pt-6">
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={1920}
                  height={1128}
                  unoptimized
                  loading="lazy"
                  decoding="async"
                  style={{
                    width: "100%",
                    height: "auto",
                    display: "block",
                    border: "1px solid #D5D1C7",
                  }}
                />
              </div>

              <figcaption
                className="flex flex-col gap-1 px-4 pb-4 sm:flex-row sm:items-baseline sm:justify-between sm:px-6"
              >
                <span
                  className="text-[12px]"
                  style={{ fontFamily: "var(--font-jetbrains)", color: "#111110" }}
                >
                  {shot.title}
                </span>
                <span
                  className="text-[12px]"
                  style={{ fontFamily: "var(--font-jetbrains)", color: "#4A4944" }}
                >
                  {shot.note}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mx-auto mt-16 max-w-5xl grid gap-6 md:grid-cols-3">
          {[
            { k: "Queue", v: "Batch importer, scheduler, per-task speed caps, floating mini bar" },
            { k: "Integrity", v: "Streaming SHA-256 per chunk, byte-exact r+ resume across restarts" },
            { k: "Storage", v: "SQLite WAL database in %APPDATA%\\TurboGrab — no cloud copy exists" },
          ].map((item) => (
            <div key={item.k} className="spec-row flex-col !items-start" style={{ borderBottom: "1px solid #D5D1C7" }}>
              <span className="section-label" style={{ color: "#6E6D66" }}>{item.k}</span>
              <span className="mt-2 text-[14px] leading-relaxed" style={{ color: "#111110" }}>{item.v}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
