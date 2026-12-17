"use client";

/* Hero — monumental Syne headline over the GLSL signal-wave canvas,
 * vermilion primary CTA + ghost portable CTA, phosphor telemetry strip.
 */
import dynamic from "next/dynamic";
import { Download, FileArchive } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { useDownload } from "@/providers/DownloadProvider";
import { useRelease } from "@/providers/ReleaseProvider";

const SignalWaveCanvas = dynamic(
  () => import("@/components/hero/SignalWaveCanvas").then((m) => m.SignalWaveCanvas),
  { ssr: false }
);

const TELEMETRY = ["16 THREADS", "4K 2160P", "HLS", "SHA-256", "320 KBPS", "LOOPBACK 48123"];

export function Hero() {
  const { openDownload } = useDownload();
  const release = useRelease();

  return (
    <section className="grain relative overflow-hidden" style={{ background: "#0C0C0B" }} data-hero>
      <SignalWaveCanvas />

      <div className="relative mx-auto flex min-h-[92vh] max-w-6xl flex-col justify-end px-5 pb-16 pt-32 sm:px-8">
        <div className="flex items-center gap-3.5" data-hero-turbine>
          <BrandLogo size={64} animateOnLoad animateOnHover />
          <span
            className="text-[11px] uppercase"
            style={{
              fontFamily: "var(--font-jetbrains)",
              letterSpacing: "0.22em",
              color: "#8E8D86",
              border: "1px solid #2A2A26",
              borderRadius: 9999,
              padding: "5px 12px",
            }}
          >
            v{release.version} — Windows x64
          </span>
        </div>

        <h1
          className="font-display mt-7 max-w-4xl font-extrabold uppercase"
          style={{ fontSize: "clamp(44px, 8.2vw, 108px)", lineHeight: 0.95, letterSpacing: "-0.04em", color: "#F4F3EE" }}
        >
          Sixteen threads.
          <br />
          <span style={{ color: "#FF4D00" }}>One intake.</span>
        </h1>

        <p className="mt-6 max-w-xl text-[15px] leading-relaxed sm:text-base" style={{ color: "#8E8D86" }}>
          TurboGrab is a local-first download accelerator and archive workstation for Windows 10 and 11. Parallel
          range requests, stream capture, and personal channel sync — computed entirely on your machine.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => openDownload("setup")}
            className="group flex items-center gap-2.5 rounded-md px-6 py-3.5 text-[15px] font-semibold transition-transform hover:-translate-y-0.5"
            style={{ background: "#FF4D00", color: "#0C0C0B", border: "1px solid #FF4D00" }}
          >
            <Download size={17} />
            Download for Windows
            <span
              className="tnum text-[12px] font-normal"
              style={{ color: "rgba(12,12,11,0.72)", fontFamily: "var(--font-jetbrains)" }}
            >
              {release.assets.setup.sizeLabel}
            </span>
          </button>
          <button
            type="button"
            onClick={() => openDownload("portable")}
            className="flex items-center gap-2.5 rounded-md px-6 py-3.5 text-[15px] transition-colors hover:bg-[#1D1D1A]"
            style={{ color: "#F4F3EE", border: "1px solid #2A2A26", background: "rgba(22,22,20,0.55)" }}
          >
            <FileArchive size={16} style={{ color: "#8E8D86" }} />
            Portable .exe
          </button>
        </div>

        <div
          className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3"
          style={{ borderTop: "1px solid #2A2A26", paddingTop: 18 }}
          aria-label="Capabilities"
        >
          {TELEMETRY.map((t) => (
            <span key={t} className="flex items-center gap-2">
              <span className="led" aria-hidden="true" />
              <span
                className="text-[11px]"
                style={{
                  fontFamily: "var(--font-jetbrains)",
                  fontVariantNumeric: "tabular-nums",
                  letterSpacing: "0.14em",
                  color: "#C8FF00",
                }}
              >
                {t}
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
