"use client";

/* SiteFooter — centered brand block with horizontal text flow and links. */
import { BrandLogo } from "@/components/brand/BrandLogo";
import {
  ISSUES_URL,
  LICENSE_URL,
  REPO_URL,
  RELEASES_URL,
} from "@/config/releases";
import { useRelease } from "@/providers/ReleaseProvider";

export function SiteFooter() {
  const release = useRelease();
  return (
    <footer className="hairline-t relative w-full" style={{ background: "#0C0C0B", borderColor: "#2A2A26" }}>
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center px-6 py-14 text-center sm:py-16">
        <div className="flex w-full flex-col items-center gap-6">
          {/* Header & Badge */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <BrandLogo size={28} animateOnLoad={false} animateOnHover />
            <span
              className="font-display text-[18px] font-extrabold uppercase"
              style={{ letterSpacing: "-0.02em", color: "#F4F3EE" }}
            >
              TurboGrab
            </span>
            <span
              className="text-[11px]"
              style={{
                fontFamily: "var(--font-jetbrains)",
                color: "#8E8D86",
                border: "1px solid #2A2A26",
                borderRadius: 9999,
                padding: "3px 10px",
              }}
            >
              v{release.version}
            </span>
          </div>

          {/* Horizontal reading-width description */}
          <p
            className="mx-auto max-w-2xl text-center text-[15px] leading-relaxed"
            style={{ color: "#F4F3EE", fontFamily: "var(--font-jetbrains)" }}
          >
            A local-first download workstation for Windows 10 and 11. Free, open source, MIT licensed, and built for
            machines that pull their own weight.
          </p>

          {/* Horizontal links row */}
          <nav
            aria-label="Footer links"
            className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[13px]"
            style={{ fontFamily: "var(--font-jetbrains)", color: "#8E8D86" }}
          >
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap transition-colors hover:text-[#F4F3EE]"
            >
              Source
            </a>
            <span aria-hidden="true" style={{ color: "#6E6D66" }}>·</span>
            <a
              href={RELEASES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap transition-colors hover:text-[#F4F3EE]"
            >
              Releases
            </a>
            <span aria-hidden="true" style={{ color: "#6E6D66" }}>·</span>
            <a
              href={ISSUES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap transition-colors hover:text-[#F4F3EE]"
            >
              Issues
            </a>
            <span aria-hidden="true" style={{ color: "#6E6D66" }}>·</span>
            <a
              href={LICENSE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap transition-colors hover:text-[#F4F3EE]"
            >
              MIT License
            </a>
          </nav>
        </div>

        <div
          className="mt-10 flex w-full max-w-2xl flex-col items-center gap-2 pt-6 text-center text-[12px]"
          style={{
            borderTop: "1px solid #2A2A26",
            fontFamily: "var(--font-jetbrains)",
            color: "#6E6D66",
          }}
        >
          <span>© {new Date().getFullYear()} TurboGrab</span>
          <span>Built for Windows 10/11 x64 · zero telemetry</span>
        </div>
      </div>
    </footer>
  );
}
