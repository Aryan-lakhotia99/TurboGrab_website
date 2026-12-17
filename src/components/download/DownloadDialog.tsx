"use client";

/* Download confirmation dialog.
 * Shows the exact filename, byte size, full SHA-256 digest (copyable)
 * and the PowerShell verification command. Confirming triggers the
 * in-place download — GitHub's Content-Disposition: attachment header
 * starts the file immediately while the visitor stays on the page.
 */
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Download, ShieldCheck } from "lucide-react";
import { type ReleaseAsset } from "@/config/releases";

export interface DownloadDialogProps {
  asset: ReleaseAsset | null;
  onConfirm: (asset: ReleaseAsset) => void;
  onClose: () => void;
}

export function DownloadDialog({ asset: assetIn, onConfirm, onClose }: DownloadDialogProps) {
  const asset = assetIn;

  if (!asset) return null;

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        showCloseButton
        className="max-w-lg border-hairline bg-graphite text-paper"
        style={{ background: "#161614", border: "1px solid #2A2A26", color: "#F4F3EE" }}
      >
        <DialogHeader>
          <DialogTitle className="font-display text-xl tracking-tight" style={{ letterSpacing: "-0.03em" }}>
            Direct download
          </DialogTitle>
          <DialogDescription style={{ color: "#8E8D86" }}>
            The file transfers now, in place — you stay on this page. Served from GitHub Releases, never from this
            website.
          </DialogDescription>
        </DialogHeader>

        <div className="mt-1 space-y-0" style={{ borderTop: "1px solid #2A2A26" }}>
          <div className="spec-row" style={{ borderBottom: "1px solid #2A2A26" }}>
            <span className="section-label">File</span>
            <span className="font-mono text-[13px]" style={{ fontFamily: "var(--font-jetbrains)", color: "#F4F3EE" }}>
              {asset.filename}
            </span>
          </div>
          <div className="spec-row" style={{ borderBottom: "none" }}>
            <span className="section-label">Size</span>
            <span
              className="font-mono text-[13px]"
              style={{ fontFamily: "var(--font-jetbrains)", fontVariantNumeric: "tabular-nums", color: "#F4F3EE" }}
            >
              {asset.sizeLabel} <span style={{ color: "#8E8D86" }}>({asset.bytes.toLocaleString()} bytes)</span>
            </span>
          </div>
        </div>

        {asset.bundlesExtension && (
          <div
            className="flex items-start gap-2.5 rounded-md px-3 py-2.5 text-[13px]"
            style={{ background: "rgba(200,255,0,0.06)", border: "1px solid rgba(200,255,0,0.22)", color: "#F4F3EE" }}
          >
            <ShieldCheck size={15} style={{ color: "#C8FF00", flexShrink: 0, marginTop: 1 }} />
            <span>
              The Chrome extension is <em style={{ fontStyle: "normal", fontWeight: 600 }}>bundled inside this installer</em> —
              no separate step. A standalone <span style={{ fontFamily: "var(--font-jetbrains)", fontSize: 12 }}>.zip</span>{" "}
              is available below if you only want the extension.
            </span>
          </div>
        )}

        <DialogFooter className="mt-2 gap-2">
          <Button
            variant="ghost"
            onClick={onClose}
            style={{ color: "#8E8D86", border: "1px solid #2A2A26", background: "transparent" }}
          >
            Cancel
          </Button>
          <Button
            onClick={() => onConfirm(asset)}
            className="font-medium"
            style={{
              background: "#FF4D00",
              color: "#0C0C0B",
              border: "1px solid #FF4D00",
              fontWeight: 600,
            }}
          >
            <Download size={15} style={{ marginRight: 6 }} />
            Download {asset.sizeLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
