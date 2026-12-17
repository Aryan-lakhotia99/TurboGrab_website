"use client";

/* Download flow state shared between the command shell, header,
 * hero and download cards. One dialog, opened with a specific asset.
 */
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { Toaster, toast } from "sonner";
import { DownloadDialog } from "@/components/download/DownloadDialog";
import { type AssetKind, type ReleaseAsset } from "@/config/releases";
import { triggerDirectDownload } from "@/lib/download";
import { useRelease } from "@/providers/ReleaseProvider";

interface DownloadContextValue {
  openDownload: (kind: AssetKind) => void;
  /** Direct one-click download with confirmation toast (used by command shell) */
  quickDownload: (kind: AssetKind) => void;
}

const DownloadContext = createContext<DownloadContextValue | null>(null);

export function useDownload(): DownloadContextValue {
  const ctx = useContext(DownloadContext);
  if (!ctx) throw new Error("useDownload must be used inside DownloadProvider");
  return ctx;
}

export function DownloadProvider({ children }: { children: ReactNode }) {
  const release = useRelease();
  const [asset, setAsset] = useState<ReleaseAsset | null>(null);

  const openDownload = useCallback(
    (kind: AssetKind) => {
      setAsset(release.assets[kind]);
    },
    [release]
  );

  const confirmDownload = useCallback((a: ReleaseAsset) => {
    triggerDirectDownload(a.href);
    toast.success(`Download started — ${a.filename} (${a.sizeLabel})`, {
      description: "Served directly from GitHub Releases.",
    });
  }, []);

  const quickDownload = useCallback(
    (kind: AssetKind) => {
      confirmDownload(release.assets[kind]);
    },
    [confirmDownload, release]
  );

  const value = useMemo(() => ({ openDownload, quickDownload }), [openDownload, quickDownload]);

  return (
    <DownloadContext.Provider value={value}>
      {children}
      <DownloadDialog
        asset={asset}
        onConfirm={confirmDownload}
        onClose={() => setAsset(null)}
      />
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "#161614",
            border: "1px solid #2A2A26",
            color: "#F4F3EE",
            fontFamily: "var(--font-jakarta)",
            borderRadius: "8px",
          },
        }}
      />
    </DownloadContext.Provider>
  );
}
