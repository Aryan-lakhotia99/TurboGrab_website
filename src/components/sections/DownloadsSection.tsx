"use client";

/* DownloadsSection — three release assets as spec cards on graphite.
 * Installer card carries the "extension bundled inside" callout.
 * Every button opens the confirmation dialog; confirmation triggers the
 * in-place download from GitHub Releases.
 */
import { FileArchive, HardDrive, Package, ShieldCheck, Zap } from "lucide-react";
import { useDownload } from "@/providers/DownloadProvider";
import { type AssetKind } from "@/config/releases";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { useRelease } from "@/providers/ReleaseProvider";

const ICONS: Record<AssetKind, React.ReactNode> = {
  setup: <Package size={18} style={{ color: "#FF4D00" }} />,
  portable: <Zap size={18} style={{ color: "#F4F3EE" }} />,
  extension: <PuzzleIcon />,
};

function PuzzleIcon() {
  return <FileArchive size={18} style={{ color: "#F4F3EE" }} />;
}

export function DownloadsSection() {
  const { openDownload } = useDownload();
  const release = useRelease();

  return (
    <section id="downloads" className="grain relative" style={{ background: "#0C0C0B" }}>
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="flex flex-col items-center text-center">
          <h2 className="section-label">03 — Downloads</h2>
        </div>

        <h3
          className="font-display mt-6 max-w-3xl font-bold uppercase text-center mx-auto"
          style={{ fontSize: "clamp(30px, 4.6vw, 56px)", lineHeight: 1.02, letterSpacing: "-0.03em", color: "#F4F3EE" }}
        >
          Take the whole rig, or just the hand tool.
        </h3>

        <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-center mx-auto" style={{ color: "#8E8D86" }}>
          Files transfer in place — this page never hands you off to a download portal, and this website never hosts
          installer traffic. GitHub Releases serves every byte.
        </p>

        <div className="mt-14 grid gap-5 md:grid-cols-12">
          {/* Installer — primary */}
          <article
            className="group relative p-7 sm:p-9 md:col-span-7"
            style={{ background: "#161614", border: "1px solid #2A2A26" }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {ICONS.setup}
                <h4 className="font-display text-[20px] font-bold" style={{ color: "#F4F3EE" }}>
                  Windows installer
                </h4>
              </div>
              <span
                className="text-[11px]"
                style={{
                  fontFamily: "var(--font-jetbrains)",
                  color: "#0C0C0B",
                  background: "#FF4D00",
                  padding: "3px 10px",
                  borderRadius: 9999,
                  fontWeight: 600,
                }}
              >
                RECOMMENDED
              </span>
            </div>

            <dl className="mt-6">
              <div className="spec-row">
                <dt className="section-label">File</dt>
                <dd className="text-[13px]" style={{ fontFamily: "var(--font-jetbrains)", color: "#F4F3EE" }}>
                  {release.assets.setup.filename}
                </dd>
              </div>
              <div className="spec-row">
                <dt className="section-label">Size</dt>
                <dd className="tnum text-[13px]" style={{ fontFamily: "var(--font-jetbrains)", color: "#F4F3EE" }}>
                  {release.assets.setup.sizeLabel}
                </dd>
              </div>
            </dl>

            <div
              className="mt-6 flex items-start gap-2.5 rounded-md px-3 py-2.5 text-[13px]"
              style={{ background: "rgba(200,255,0,0.06)", border: "1px solid rgba(200,255,0,0.22)", color: "#F4F3EE" }}
            >
              <ShieldCheck size={15} style={{ color: "#C8FF00", flexShrink: 0, marginTop: 1 }} />
              <span>
                The Chrome extension is bundled inside this installer. One download, everything installed.
              </span>
            </div>

            <button
              type="button"
              onClick={() => openDownload("setup")}
              data-download-url={release.assets.setup.href}
              data-download-kind="setup"
              className="mt-7 flex w-full items-center justify-center gap-2.5 rounded-md px-6 py-3.5 text-[15px] font-semibold transition-transform hover:-translate-y-0.5"
              style={{ background: "#FF4D00", color: "#0C0C0B" }}
            >
              <HardDrive size={17} />
              Download installer — {release.assets.setup.sizeLabel}
            </button>
          </article>

          {/* Extension + portable — secondary column */}
          <div className="flex flex-col gap-5 md:col-span-5">
            <article className="p-7" style={{ background: "#161614", border: "1px solid #2A2A26" }}>
              <div className="flex items-center gap-3">
                {ICONS.extension}
                <h4 className="font-display text-[18px] font-bold" style={{ color: "#F4F3EE" }}>
                  Extension only
                </h4>
              </div>
              <dl className="mt-4">
                <div className="spec-row">
                  <dt className="section-label">Size</dt>
                  <dd className="tnum text-[13px]" style={{ fontFamily: "var(--font-jetbrains)", color: "#F4F3EE" }}>
                    {release.assets.extension.sizeLabel}
                  </dd>
                </div>
              </dl>
              <button
                type="button"
                onClick={() => openDownload("extension")}
                data-download-url={release.assets.extension.href}
                data-download-kind="extension"
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-md px-5 py-3 text-[14px] transition-colors hover:bg-[#1D1D1A]"
                style={{ color: "#F4F3EE", border: "1px solid #2A2A26", background: "transparent" }}
              >
                <FileArchive size={15} style={{ color: "#8E8D86" }} />
                Download .zip
              </button>
            </article>

            <article className="p-7" style={{ background: "#161614", border: "1px solid #2A2A26" }}>
              <div className="flex items-center gap-3">
                {ICONS.portable}
                <h4 className="font-display text-[18px] font-bold" style={{ color: "#F4F3EE" }}>
                  Portable
                </h4>
              </div>
              <dl className="mt-4">
                <div className="spec-row">
                  <dt className="section-label">Size</dt>
                  <dd className="tnum text-[13px]" style={{ fontFamily: "var(--font-jetbrains)", color: "#F4F3EE" }}>
                    {release.assets.portable.sizeLabel}
                  </dd>
                </div>
              </dl>
              <button
                type="button"
                onClick={() => openDownload("portable")}
                data-download-url={release.assets.portable.href}
                data-download-kind="portable"
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-md px-5 py-3 text-[14px] transition-colors hover:bg-[#1D1D1A]"
                style={{ color: "#F4F3EE", border: "1px solid #2A2A26", background: "transparent" }}
              >
                <Zap size={15} style={{ color: "#8E8D86" }} />
                Download portable
              </button>
            </article>
          </div>
        </div>

        <div
          className="mt-10 flex items-center justify-center gap-3 text-[13px]"
          style={{ color: "#8E8D86", fontFamily: "var(--font-jetbrains)" }}
        >
          <BrandLogo size={24} animateOnLoad={false} animateOnHover />
          <span>Served straight from GitHub Releases — this site never hosts a byte of installer traffic.</span>
        </div>
      </div>
    </section>
  );
}
