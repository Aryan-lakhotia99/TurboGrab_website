"use client";

/* ArchiveSection — respectful personal-archive sync. Engine credits
 * rendered with simple-icons (FFmpeg, yt-dlp via a terminal glyph,
 * Telegram).
 */
import { siFfmpeg, siTelegram } from "simple-icons";
import { SimpleIcon } from "@/components/icons/SimpleIcon";

const PILLARS = [
  {
    title: "Sign in on your terms",
    body: "Phone + OTP, QR device link, or a desktop session import. The encrypted session profile is stored under %APPDATA%\\TurboGrab and never transmitted anywhere.",
  },
  {
    title: "One job at a time",
    body: "A serialized queue processes a single batch at a time, with balanced connection pooling and takeout sessions for large personal exports.",
  },
  {
    title: "Rate-limit aware",
    body: "FloodWait notices trigger visible cooldown countdowns. Partial files keep their .tmp chunks across pauses and resume byte-exact.",
  },
];

export function ArchiveSection() {
  return (
    <section id="archive" className="relative" style={{ background: "#0C0C0B" }}>
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="flex items-baseline justify-between">
          <h2 className="section-label">05 — Archive sync</h2>
          <span className="section-label tnum hidden sm:block">AUTHORIZED SESSIONS ONLY</span>
        </div>

        <div className="mt-6 grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <h3
              className="font-display font-bold uppercase"
              style={{ fontSize: "clamp(28px, 4vw, 48px)", lineHeight: 1.05, letterSpacing: "-0.03em", color: "#F4F3EE" }}
            >
              Your channel.
              <br />
              <span style={{ color: "#C8FF00" }}>Your disk.</span>
            </h3>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed" style={{ color: "#8E8D86" }}>
              Keep an offline copy of the lectures, study cohorts, and personal media you already have access to.
              TurboGrab syncs from chats your signed-in account is authorized to read — public posts, private groups,
              or your own saved messages — and files land in organized local folders.
            </p>
            <p className="mt-4 max-w-md text-[13px] leading-relaxed" style={{ color: "#6E6D66" }}>
              {"Use it for personal archiving and study backups. Respect creators' rights, channel permissions, and the platform's terms."}
            </p>
          </div>

          <div className="md:col-span-6 space-y-0">
            {PILLARS.map((p, i) => (
              <div key={p.title} className="py-6" style={{ borderTop: "1px solid #2A2A26" }}>
                <div className="flex items-center gap-3">
                  <span className="tnum" style={{ fontFamily: "var(--font-jetbrains)", color: "#FF4D00", fontSize: 12 }}>
                    0{i + 1}
                  </span>
                  <h4 className="font-display text-[17px] font-bold" style={{ color: "#F4F3EE" }}>
                    {p.title}
                  </h4>
                </div>
                <p className="mt-2.5 pl-8 text-[14px] leading-relaxed" style={{ color: "#8E8D86" }}>
                  {p.body}
                </p>
              </div>
            ))}

            <div
              className="flex items-center gap-4 rounded-md px-5 py-4"
              style={{ border: "1px solid #2A2A26", background: "#161614" }}
            >
              <SimpleIcon icon={siTelegram} size={20} color="#8E8D86" />
              <SimpleIcon icon={siFfmpeg} size={20} color="#8E8D86" />
              <span className="text-[12px]" style={{ color: "#8E8D86", fontFamily: "var(--font-jetbrains)" }}>
                Engines: tdl · yt-dlp · FFmpeg — fetched on demand, verified, updated in the background.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
