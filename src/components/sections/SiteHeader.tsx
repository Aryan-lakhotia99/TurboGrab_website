"use client";

/* Fixed site header — graphite hairline bar, turbine mark, mono nav,
 * Ctrl+K keycap, GitHub link.
 */
import { useState } from "react";
import { GithubIcon } from "@/components/icons/GithubIcon";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { CommandShell } from "@/components/shell/CommandShell";
import { scrollToId } from "@/providers/LenisProvider";
import { REPO_URL } from "@/config/releases";
import { useRelease } from "@/providers/ReleaseProvider";

const NAV = [
  { id: "engine", label: "Engine" },
  { id: "interface", label: "Interface" },
  { id: "downloads", label: "Downloads" },
  { id: "extension", label: "Extension" },
  { id: "faq", label: "FAQ" },
];

export function SiteHeader() {
  const [shellOpen, setShellOpen] = useState(false);
  const release = useRelease();

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-40"
        style={{ background: "rgba(22,22,20,0.86)", backdropFilter: "blur(12px)", borderBottom: "1px solid #2A2A26" }}
      >
        <div className="mx-auto flex h-14 max-w-6xl items-center gap-6 px-5 sm:px-8">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2.5"
            aria-label="TurboGrab — back to top"
          >
            <BrandLogo size={36} animateOnLoad animateOnHover />
            <span
              className="font-display text-[15px] font-extrabold uppercase"
              style={{ letterSpacing: "-0.02em", color: "#F4F3EE" }}
            >
              TurboGrab
            </span>
          </button>

          <nav className="ml-4 hidden items-center gap-5 md:flex" aria-label="Sections">
            {NAV.map((n) => (
              <button
                key={n.id}
                type="button"
                onClick={() => scrollToId(n.id)}
                className="text-[13px] transition-colors hover:text-[#F4F3EE]"
                style={{ color: "#8E8D86", fontFamily: "var(--font-jetbrains)" }}
              >
                {n.label}
              </button>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-3">
            <button
              type="button"
              onClick={() => setShellOpen(true)}
              className="flex items-center gap-1.5"
              aria-label="Open command shell"
              title="Command shell"
            >
              <span className="keycap">Ctrl</span>
              <span className="keycap">K</span>
            </button>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-md px-2.5 py-1.5 text-[13px] transition-colors hover:bg-[#22221E]"
              style={{ color: "#8E8D86", border: "1px solid #2A2A26", fontFamily: "var(--font-jetbrains)" }}
              title="TurboGrab on GitHub"
            >
              <GithubIcon size={14} color="#8E8D86" />
              <span className="tnum hidden sm:inline">v{release.version}</span>
            </a>
          </div>
        </div>
      </header>
      <CommandShell open={shellOpen} setOpen={setShellOpen} />
    </>
  );
}
