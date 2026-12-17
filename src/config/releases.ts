/* ============================================================
   TURBOGRAB — RELEASE REGISTRY (single source of truth)
   ------------------------------------------------------------
   Every download button, version badge, file size, checksum and
   fallback on the site derives from this file.

   Heavy binaries are NEVER hosted here. They live exclusively on
   GitHub Releases for Aryan-lakhotia99/TurboGrab, so installers
   are served by GitHub's CDN and this website never carries a
   byte of installer traffic.
   ============================================================ */

export const REPO_OWNER = "Aryan-lakhotia99";
export const REPO_NAME = "TurboGrab";
export const REPO_URL = `https://github.com/${REPO_OWNER}/${REPO_NAME}`;
export const RELEASES_URL = `${REPO_URL}/releases`;
export const RELEASES_LATEST_URL = `${RELEASES_URL}/latest`;
export const ISSUES_URL = `${REPO_URL}/issues`;
export const LICENSE_URL = `${REPO_URL}/blob/main/LICENSE`;

export type AssetKind = "setup" | "portable" | "extension";

export interface ReleaseAsset {
  kind: AssetKind;
  /** Exact filename on GitHub Releases */
  filename: string;
  /** Exact byte size reported by the release */
  bytes: number;
  /** Human label, e.g. "131.1 MB" */
  sizeLabel: string;
  /** SHA-256 digest from the release, or "pending" during dry mode */
  sha256: string;
  /** Direct download URL — GitHub replies with Content-Disposition: attachment */
  href: string;
  /** Short description used in cards + command shell */
  description: string;
  /** True when this installer bundles the browser extension */
  bundlesExtension?: boolean;
}

export interface Release {
  version: string;
  /** ISO 8601 publish date */
  publishedAt: string;
  assets: Record<AssetKind, ReleaseAsset>;
  allAssets: ReleaseAsset[];
}

/* ---------------- live release (v1.2.0) ---------------- */

export const LIVE_RELEASE: Release = {
  version: "1.2.0",
  publishedAt: "2026-12-11T07:14:07Z",
  assets: {
    setup: {
      kind: "setup",
      filename: "TurboGrab-Setup-1.2.0.exe",
      bytes: 137448470,
      sizeLabel: "131.1 MB",
      sha256: "58b62ba64e4aef6b1a72f261f630444681ff3d4755f994e26ac0f8cab53c7e65",
      href: `https://github.com/${REPO_OWNER}/${REPO_NAME}/releases/latest/download/TurboGrab-Setup-1.2.0.exe`,
      description: "Windows x64 installer with the Chrome extension bundled inside",
      bundlesExtension: true,
    },
    portable: {
      kind: "portable",
      filename: "TurboGrab-Portable-1.2.0.exe",
      bytes: 122060419,
      sizeLabel: "116.4 MB",
      sha256: "6b1f317dd1654dcbbba707fbd21776d444f60c2dea5c01a0f40f557ddad59a2e",
      href: `https://github.com/${REPO_OWNER}/${REPO_NAME}/releases/latest/download/TurboGrab-Portable-1.2.0.exe`,
      description: "Single self-contained executable — zero installation",
    },
    extension: {
      kind: "extension",
      filename: "TurboGrab-Browser-Extension-1.2.0.zip",
      bytes: 30576,
      sizeLabel: "29.9 KB",
      sha256: "1eeb39a47e3d55ea5bf1be2d707e4b066a6d2da94a788dcd65a1eb4908350bc8",
      href: `https://github.com/${REPO_OWNER}/${REPO_NAME}/releases/latest/download/TurboGrab-Browser-Extension-1.2.0.zip`,
      description: "Standalone MV3 extension for Chrome, Edge, Brave and Firefox",
    },
  },
  allAssets: [],
};
LIVE_RELEASE.allAssets = [LIVE_RELEASE.assets.setup, LIVE_RELEASE.assets.portable, LIVE_RELEASE.assets.extension];

/* ---------------- dry-mode fallback ----------------
   Used when NEXT_PUBLIC_RELEASES_DRY=1 — i.e. before a first
   live release exists. Every button, badge, dialog and checksum
   row keeps working against this data with no 404s and no
   broken states. Filenames point at the /latest/download path
   so they upgrade automatically once assets are published. */

export const FALLBACK_RELEASE: Release = {
  version: "1.2.0",
  publishedAt: "",
  assets: {
    setup: {
      kind: "setup",
      filename: "TurboGrab-Setup-1.2.0.exe",
      bytes: 137448470,
      sizeLabel: "131.1 MB",
      sha256: "pending",
      href: `https://github.com/${REPO_OWNER}/${REPO_NAME}/releases/latest/download/TurboGrab-Setup-1.2.0.exe`,
      description: "Windows x64 installer with the Chrome extension bundled inside",
      bundlesExtension: true,
    },
    portable: {
      kind: "portable",
      filename: "TurboGrab-Portable-1.2.0.exe",
      bytes: 122060419,
      sizeLabel: "116.4 MB",
      sha256: "pending",
      href: `https://github.com/${REPO_OWNER}/${REPO_NAME}/releases/latest/download/TurboGrab-Portable-1.2.0.exe`,
      description: "Single self-contained executable — zero installation",
    },
    extension: {
      kind: "extension",
      filename: "TurboGrab-Browser-Extension-1.2.0.zip",
      bytes: 30576,
      sizeLabel: "29.9 KB",
      sha256: "pending",
      href: `https://github.com/${REPO_OWNER}/${REPO_NAME}/releases/latest/download/TurboGrab-Browser-Extension-1.2.0.zip`,
      description: "Standalone MV3 extension for Chrome, Edge, Brave and Firefox",
    },
  },
  allAssets: [],
};
FALLBACK_RELEASE.allAssets = [
  FALLBACK_RELEASE.assets.setup,
  FALLBACK_RELEASE.assets.portable,
  FALLBACK_RELEASE.assets.extension,
];

/* ---------------- resolution ---------------- */

/**
 * DRY MODE: set NEXT_PUBLIC_RELEASES_DRY=1 before the first live
 * release is published. The site then renders from FALLBACK_RELEASE
 * (checksums read "pending") instead of live data.
 */
export const DRY_MODE: boolean = process.env.NEXT_PUBLIC_RELEASES_DRY === "1";

/** The release the whole site renders from. */
export const RELEASE: Release = DRY_MODE ? FALLBACK_RELEASE : LIVE_RELEASE;

/* ---------------- helpers ---------------- */

/** Format bytes into a compact, studio-grade label. */
export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 KB";
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(kb < 10 ? 1 : 0)} KB`;
  const mb = kb / 1024;
  if (mb < 1024) return `${mb.toFixed(1)} MB`;
  const gb = mb / 1024;
  return `${gb.toFixed(2)} GB`;
}

/** 64-char SHA-256 → first group + ellipsis, e.g. "58b62ba6…7e65". */
export function shortSha(sha: string): string {
  if (!sha || sha === "pending") return "pending";
  if (sha.length < 16) return sha;
  return `${sha.slice(0, 8)}…${sha.slice(-4)}`;
}

/** PowerShell one-liner the user runs to verify the downloaded file. */
export function powershellHashCommand(filename: string): string {
  return `Get-FileHash -Algorithm SHA256 "$env:USERPROFILE\\Downloads\\${filename}"`;
}

/** Get-FileHash output ends with an uppercase digest; compare case-insensitively. */
export function shaMatches(expected: string, actual: string): boolean {
  if (!expected || expected === "pending" || !actual) return false;
  return expected.toLowerCase() === actual.trim().toLowerCase();
}
