"use client";

/* FaqSection — shadcn accordion on graphite. */
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { powershellHashCommand } from "@/config/releases";
import { useRelease } from "@/providers/ReleaseProvider";

export function FaqSection() {
  const release = useRelease();

  const FAQS = [
    {
      q: "Is TurboGrab free?",
      a: "Yes — MIT licensed, free and open source. The full source is on GitHub; releases are built by CI on Windows runners.",
    },
    {
      q: "Where do the downloads actually come from?",
      a: "Every installer is published on the TurboGrab GitHub Releases page. This website deep-links the release assets directly — the file transfer starts in place, and the site itself never hosts installer traffic, so a traffic spike can never take it down.",
    },
    {
      q: "Is the browser extension really bundled?",
      a: `Yes. ${release.assets.setup.filename} installs the MV3 extension for Chromium browsers alongside the workstation. If you only want the extension, the standalone ${release.assets.extension.filename} is a one-click download too.`,
    },
    {
      q: "How do I verify the file I downloaded?",
      a: `Compare the SHA-256 digest shown in the download dialog against your copy. In PowerShell: ${powershellHashCommand(release.assets.setup.filename)} — then diff the hash against the one printed on this page.`,
    },
    {
      q: "Which Windows versions are supported?",
      a: "Windows 10 and 11, x64. The installer registers Start Menu shortcuts and optional background tray support; the portable build runs from any folder with zero installation.",
    },
    {
      q: "Does TurboGrab phone home?",
      a: "No. There is no account, no cloud service, and no telemetry. Task state lives in a local SQLite WAL database under %APPDATA%\\TurboGrab, and engine updates (yt-dlp, tdl) are checked asynchronously without sending anything about you.",
    },
    {
      q: "Can it really pull 4K streams and HLS?",
      a: "Yes — the stream pipeline resolves YouTube watch pages, Shorts, and playlists up to 4K 2160p, extracts audio-only tracks at up to 320 kbps, and probes HLS master playlists (.m3u8) from high to low rendition with FFmpeg muxing.",
    },
    {
      q: "Is the archive sync safe to use?",
      a: "It only works with chats your signed-in account is authorized to read, paces one job at a time with FloodWait cooldowns, and keeps the encrypted session profile on your machine. It is built for personal offline archiving and study backups — respect creators' rights and the platform's terms.",
    },
  ];
  return (
    <section id="faq" className="relative" style={{ background: "#0C0C0B" }}>
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="flex items-baseline justify-between">
          <h2 className="section-label">06 — Questions</h2>
          <span className="section-label tnum hidden sm:block">SPEC SHEET</span>
        </div>

        <div className="mt-6 grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <h3
              className="font-display font-bold uppercase"
              style={{ fontSize: "clamp(26px, 3.4vw, 40px)", lineHeight: 1.05, letterSpacing: "-0.03em", color: "#F4F3EE" }}
            >
              Read before
              <br />
              you pull.
            </h3>
          </div>

          <div className="md:col-span-8">
            <Accordion type="single" collapsible className="w-full">
              {FAQS.map((f, i) => (
                <AccordionItem
                  key={i}
                  value={`faq-${i}`}
                  style={{ borderColor: "#2A2A26" }}
                >
                  <AccordionTrigger
                    className="text-left text-[15px] hover:no-underline"
                    style={{ color: "#F4F3EE", fontFamily: "var(--font-jakarta)" }}
                  >
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-[14px] leading-relaxed" style={{ color: "#8E8D86" }}>
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
