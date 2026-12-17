"use client";

/* Command Shell — Ctrl+K / ⌘K. cmdk in a Raycast-grade graphite panel:
 * navigate, download, copy checksums, open external links.
 */
import { useEffect } from "react";
import { Command } from "cmdk";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import {
  ArrowDown,
  ArrowUp,
  Cpu,
  Download,
  ExternalLink,
  FileArchive,
  Hash,
  Layers,
  MessageSquare,
  Monitor,
  Puzzle,
  Terminal,
} from "lucide-react";
import { useDownload } from "@/providers/DownloadProvider";
import { scrollToId } from "@/providers/LenisProvider";
import { powershellHashCommand, REPO_URL, RELEASES_URL } from "@/config/releases";
import { useRelease } from "@/providers/ReleaseProvider";

export function CommandShell({ open, setOpen }: { open: boolean; setOpen: (v: boolean) => void }) {
  const { openDownload, quickDownload } = useDownload();
  const release = useRelease();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen(!open);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  const go = (id: string) => {
    setOpen(false);
    setTimeout(() => scrollToId(id), 60);
  };

  const external = (url: string) => {
    setOpen(false);
    window.open(url, "_blank", "noopener");
  };

  const copyText = async (text: string, label: string) => {
    setOpen(false);
    try {
      await navigator.clipboard.writeText(text);
      const { toast } = await import("sonner");
      toast(`Copied — ${label}`);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        className="max-w-xl overflow-hidden p-0"
        style={{
          background: "#161614",
          border: "1px solid #2A2A26",
          color: "#F4F3EE",
          top: "18%",
          transform: "translate(-50%, 0)",
        }}
      >
        <DialogTitle className="sr-only">Command Shell</DialogTitle>
        <Command
          label="TurboGrab command shell"
          className="[&_[cmdk-group-heading]]:section-label [&_[cmdk-group-heading]]:px-4 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-input-wrapper]_svg]:hidden"
          style={{ background: "transparent" }}
        >
          <div className="flex items-center gap-2 px-4" style={{ borderBottom: "1px solid #2A2A26" }}>
            <Terminal size={14} style={{ color: "#FF4D00" }} />
            <Command.Input
              autoFocus
              placeholder="Type a command or search…"
              className="h-11 w-full bg-transparent text-sm outline-none placeholder:text-[#8E8D86]"
              style={{ color: "#F4F3EE", fontFamily: "var(--font-jakarta)" }}
            />
            <span className="keycap" aria-hidden>
              ESC
            </span>
          </div>
          <Command.List className="max-h-[340px] overflow-y-auto py-1.5">
            <Command.Empty className="px-4 py-6 text-center text-[13px]" style={{ color: "#8E8D86" }}>
              No results.
            </Command.Empty>

            <Command.Group heading="Navigate">
              <Item onSelect={() => go("engine")} icon={<Cpu size={14} style={{ color: "#8E8D86" }} />} label="Engine" hint="01" />
              <Item onSelect={() => go("interface")} icon={<Monitor size={14} style={{ color: "#8E8D86" }} />} label="Interface" hint="02" />
              <Item onSelect={() => go("downloads")} icon={<Download size={14} style={{ color: "#FF4D00" }} />} label="Downloads" hint="03" />
              <Item onSelect={() => go("extension")} icon={<Puzzle size={14} style={{ color: "#8E8D86" }} />} label="Browser extension" hint="04" />
              <Item onSelect={() => go("archive")} icon={<MessageSquare size={14} style={{ color: "#8E8D86" }} />} label="Archive sync" hint="05" />
              <Item onSelect={() => go("faq")} icon={<Layers size={14} style={{ color: "#8E8D86" }} />} label="FAQ" hint="06" />
            </Command.Group>

            <Command.Group heading="Download">
              {release.allAssets.map((a) => (
                <Item
                  key={a.filename}
                  onSelect={() => {
                    // Fire inside the user gesture, then close the shell.
                    quickDownload(a.kind);
                    setOpen(false);
                  }}
                  icon={<Download size={14} style={{ color: "#C8FF00" }} />}
                  label={a.kind === "extension" ? "Extension .zip" : a.kind === "portable" ? "Portable .exe" : "Installer .exe"}
                  hint={a.sizeLabel}
                  meta={a.filename}
                />
              ))}
              <Item
                onSelect={() => {
                  openDownload("setup");
                  setOpen(false);
                }}
                icon={<ArrowDown size={14} style={{ color: "#8E8D86" }} />}
                label="Show download details…"
                hint="dialog"
              />
            </Command.Group>

            <Command.Group heading="Copy">
              {release.allAssets.map((a) => (
                <Item
                  key={`sha-${a.filename}`}
                  onSelect={() => copyText(a.sha256, `SHA-256 ${a.filename}`)}
                  icon={<Hash size={14} style={{ color: "#8E8D86" }} />}
                  label={`SHA-256 — ${a.kind}`}
                  hint={a.sha256 === "pending" ? "pending" : `${a.sha256.slice(0, 8)}…`}
                />
              ))}
              <Item
                onSelect={() => copyText(powershellHashCommand(release.assets.setup.filename), "hash command")}
                icon={<Terminal size={14} style={{ color: "#8E8D86" }} />}
                label="Verify command (PowerShell)"
                hint="Get-FileHash"
              />
            </Command.Group>

            <Command.Group heading="Open">
              <Item onSelect={() => external(REPO_URL)} icon={<ExternalLink size={14} style={{ color: "#8E8D86" }} />} label="GitHub repository" hint="↗" />
              <Item onSelect={() => external(RELEASES_URL)} icon={<FileArchive size={14} style={{ color: "#8E8D86" }} />} label="All releases" hint="↗" />
            </Command.Group>
          </Command.List>
          <div
            className="flex items-center justify-between px-4 py-2 text-[11px]"
            style={{ borderTop: "1px solid #2A2A26", color: "#8E8D86", fontFamily: "var(--font-jetbrains)" }}
          >
            <span className="flex items-center gap-1.5">
              <span className="keycap">↑</span>
              <span className="keycap">↓</span> navigate
            </span>
            <span className="flex items-center gap-1.5">
              <span className="keycap">↵</span> select
              <ArrowUp size={11} className="hidden" />
            </span>
          </div>
        </Command>
      </DialogContent>
    </Dialog>
  );
}

function Item({
  icon,
  label,
  hint,
  meta,
  onSelect,
}: {
  icon: React.ReactNode;
  label: string;
  hint?: string;
  meta?: string;
  onSelect: () => void;
}) {
  return (
    <Command.Item
      onSelect={onSelect}
      className="mx-1.5 flex cursor-pointer items-center gap-3 rounded-md px-2.5 py-2 text-[13px] data-[selected=true]:bg-[#22221E]"
      style={{ color: "#F4F3EE" }}
    >
      {icon}
      <span className="flex-1 truncate">{label}</span>
      {meta && (
        <span className="hidden truncate text-[11px] sm:block" style={{ color: "#8E8D86", fontFamily: "var(--font-jetbrains)", maxWidth: 190 }}>
          {meta}
        </span>
      )}
      {hint && (
        <span className="tnum text-[11px]" style={{ color: "#8E8D86", fontFamily: "var(--font-jetbrains)" }}>
          {hint}
        </span>
      )}
    </Command.Item>
  );
}
