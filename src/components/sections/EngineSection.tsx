"use client";

/* EngineSection — editorial numbered rows (01–04) with asymmetric grid,
 * 16-segment thread heatmap and midpoint work-stealing diagram.
 * ScrollTrigger reveals with clean GSAP context teardown.
 */
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ROWS = [
  {
    no: "01",
    title: "Range engine",
    body: "Up to 16 parallel HTTP Range workers carve one file into live segments. Midpoint work-stealing hands idle threads the slowest chunk the moment they free up, so no lane ever sits empty.",
    specs: ["16 streams", "work-stealing", "ETag verify"],
  },
  {
    no: "02",
    title: "Stream pipeline",
    body: "yt-dlp reads the manifest, FFmpeg does the mux. Watch pages, Shorts, playlists, audio-only extractions and HLS master playlists resolve to clean, playable files at up to 4K 2160p.",
    specs: ["yt-dlp", "FFmpeg mux", "HLS .m3u8"],
  },
  {
    no: "03",
    title: "Archive sync",
    body: "Your authorized Telegram chats become a local archive. Phone + OTP, QR link, or desktop session import — the encrypted profile never leaves the machine, and one job runs at a time with FloodWait cooldowns.",
    specs: ["OTP / QR", "single queue", "FloodWait safe"],
  },
  {
    no: "04",
    title: "Browser bridge",
    body: "The MV3 extension for Chromium and Firefox hands download URLs to the workstation over 127.0.0.1:48123 and native messaging. Nothing passes through an outside server.",
    specs: ["MV3", "native messaging", "loopback only"],
  },
];

const SEGMENTS = 16;

export function EngineSection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;

      gsap.utils.toArray<HTMLElement>("[data-engine-row]").forEach((row) => {
        gsap.from(row, {
          y: 42,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: row, start: "top 82%" },
        });
      });

      // thread heatmap: segments energize in sequence, then idle-pulse
      const segs = gsap.utils.toArray<HTMLElement>("[data-seg]");
      segs.forEach((seg, i) => {
        gsap.fromTo(
          seg,
          { scaleY: 0.18, opacity: 0.25 },
          {
            scaleY: 1,
            opacity: 1,
            duration: 0.5,
            delay: i * 0.05,
            ease: "power2.out",
            transformOrigin: "bottom",
            scrollTrigger: { trigger: "[data-heatmap]", start: "top 80%" },
          }
        );
        gsap.to(seg, {
          opacity: 0.55,
          duration: 0.9 + (i % 4) * 0.22,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 1.2 + i * 0.07,
        });
      });

      // work-stealing arrows
      gsap.utils.toArray<HTMLElement>("[data-steal]").forEach((arrow, i) => {
        gsap.from(arrow, {
          x: i % 2 === 0 ? -14 : 14,
          opacity: 0,
          duration: 0.6,
          delay: 0.9 + i * 0.12,
          ease: "power2.out",
          scrollTrigger: { trigger: "[data-steal-diagram]", start: "top 80%" },
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} id="engine" className="relative" style={{ background: "#0C0C0B" }}>
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="flex items-baseline justify-between">
          <h2 className="section-label">01 — Built for Speed</h2>
          <span className="section-label tnum hidden sm:block">TURBOGRAB v1.2</span>
        </div>

        <h3
          className="font-display mt-6 max-w-3xl font-bold uppercase"
          style={{ fontSize: "clamp(30px, 4.6vw, 56px)", lineHeight: 1.02, letterSpacing: "-0.03em", color: "#F4F3EE" }}
        >
          Built like intake hardware, not a download list.
        </h3>

        <div className="mt-16 space-y-0">
          {ROWS.map((row, idx) => (
            <div
              key={row.no}
              data-engine-row
              className="grid gap-6 py-10 md:grid-cols-12"
              style={{ borderTop: "1px solid #2A2A26" }}
            >
              <div className="md:col-span-2">
                <span
                  className="tnum font-display text-[13px] font-bold"
                  style={{ fontFamily: "var(--font-jetbrains)", color: "#FF4D00" }}
                >
                  {row.no}
                </span>
              </div>
              <div className={idx % 2 === 0 ? "md:col-span-6" : "md:col-span-5 md:col-start-3"}>
                <h4 className="font-display text-[22px] font-bold" style={{ color: "#F4F3EE", letterSpacing: "-0.02em" }}>
                  {row.title}
                </h4>
                <p className="mt-3 text-[14px] leading-relaxed" style={{ color: "#8E8D86" }}>
                  {row.body}
                </p>
              </div>
              <div className="md:col-span-4 md:col-start-9 flex flex-wrap content-start gap-2 md:justify-end">
                {row.specs.map((s) => (
                  <span
                    key={s}
                    className="text-[11px]"
                    style={{
                      fontFamily: "var(--font-jetbrains)",
                      fontVariantNumeric: "tabular-nums",
                      color: "#C8FF00",
                      border: "1px solid #2A2A26",
                      borderRadius: 9999,
                      padding: "4px 10px",
                      background: "#161614",
                    }}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Thread heatmap + work-stealing diagram */}
        <div className="mt-16 grid gap-px md:grid-cols-2" style={{ background: "#2A2A26", border: "1px solid #2A2A26" }}>
          <div className="p-7 sm:p-9" style={{ background: "#161614" }} data-heatmap>
            <div className="section-label">Thread pool — live heatmap</div>
            <div className="mt-6 flex h-28 items-end gap-1.5">
              {Array.from({ length: SEGMENTS }, (_, i) => (
                <div
                  key={i}
                  data-seg
                  className="flex-1 rounded-sm"
                  style={{
                    height: `${34 + ((i * 37) % 62)}%`,
                    background: i % 4 === 0 ? "#C8FF00" : "#FF4D00",
                    opacity: 0.85,
                  }}
                  title={`thread ${String(i + 1).padStart(2, "0")}`}
                />
              ))}
            </div>
            <div className="mt-4 flex justify-between" style={{ fontFamily: "var(--font-jetbrains)", color: "#8E8D86", fontSize: 11 }}>
              <span className="tnum">T01</span>
              <span className="tnum">T08</span>
              <span className="tnum">T16</span>
            </div>
          </div>

          <div className="p-7 sm:p-9" style={{ background: "#161614" }} data-steal-diagram>
            <div className="section-label">Midpoint work-stealing</div>
            <div className="mt-6 space-y-2.5" style={{ fontFamily: "var(--font-jetbrains)", fontSize: 12, color: "#F4F3EE" }}>
              {[
                { a: "T02", b: "T11", note: "T11 idle → steals second half of chunk 04" },
                { a: "T07", b: "T15", note: "T07 stalls on a slow mirror → T15 takes over" },
              ].map((s, i) => (
                <div key={i} data-steal className="flex items-center gap-3 rounded-md px-3 py-2.5" style={{ border: "1px solid #2A2A26", background: "#0C0C0B" }}>
                  <span className="tnum" style={{ color: "#C8FF00" }}>{s.a}</span>
                  <span style={{ color: "#FF4D00" }}>→</span>
                  <span className="tnum" style={{ color: "#C8FF00" }}>{s.b}</span>
                  <span className="ml-2 truncate text-[11px]" style={{ color: "#8E8D86" }}>{s.note}</span>
                </div>
              ))}
              <p className="pt-2 text-[12px] leading-relaxed" style={{ color: "#8E8D86", fontFamily: "var(--font-jakarta)" }}>
                Byte ranges rebalance in-flight. Completed chunks verify against the running SHA-256 digest — a
                corrupted segment re-downloads itself, not the whole file.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
