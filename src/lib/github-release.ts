/* ============================================================
   TURBOGRAB — LIVE GITHUB RELEASE FETCHER
   ------------------------------------------------------------
   Fetches the latest release from GitHub's Releases API on the
   server with Next.js ISR caching (revalidates every 5 minutes).
   Falls back to the static RELEASE registry if offline, rate-
   limited, or running in DRY_MODE.
   ============================================================ */

import {
  DRY_MODE,
  formatBytes,
  LIVE_RELEASE,
  RELEASE,
  REPO_OWNER,
  REPO_NAME,
  type AssetKind,
  type Release,
  type ReleaseAsset,
} from "@/config/releases";

interface GitHubAsset {
  name: string;
  size: number;
  browser_download_url: string;
}

interface GitHubReleaseResponse {
  tag_name?: string;
  published_at?: string;
  body?: string;
  assets?: GitHubAsset[];
}

const GITHUB_LATEST_API = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/releases/latest`;

/**
 * Attempt to extract a 64-char SHA-256 hex digest for a given filename
 * from the GitHub release body (e.g. "TurboGrab-Setup-1.3.0.exe: <sha256>").
 */
function extractShaFromBody(body: string | undefined, filename: string): string | null {
  if (!body) return null;
  const escaped = filename.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const lineMatch = body.match(new RegExp(`${escaped}[^\\n]*?([a-fA-F0-9]{64})`, "i"));
  if (lineMatch?.[1]) return lineMatch[1].toLowerCase();
  return null;
}

function buildAsset(
  kind: AssetKind,
  ghAsset: GitHubAsset | undefined,
  fallback: ReleaseAsset,
  version: string,
  body: string | undefined,
): ReleaseAsset {
  if (!ghAsset) return fallback;

  const parsedSha = extractShaFromBody(body, ghAsset.name);
  const sha256 =
    parsedSha ?? (version === LIVE_RELEASE.version ? fallback.sha256 : "pending");

  return {
    kind,
    filename: ghAsset.name,
    bytes: ghAsset.size,
    sizeLabel: formatBytes(ghAsset.size),
    sha256,
    href: ghAsset.browser_download_url,
    description: fallback.description,
    bundlesExtension: fallback.bundlesExtension,
  };
}

export async function fetchLatestRelease(): Promise<Release> {
  if (DRY_MODE) return RELEASE;

  try {
    const res = await fetch(GITHUB_LATEST_API, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "TurboGrab-Website",
      },
      next: { revalidate: 300 },
    });

    if (!res.ok) return RELEASE;

    const data = (await res.json()) as GitHubReleaseResponse;
    const rawTag = data.tag_name?.trim();
    if (!rawTag || !Array.isArray(data.assets) || data.assets.length === 0) {
      return RELEASE;
    }

    const version = rawTag.replace(/^v/i, "");
    const setupAsset = data.assets.find((a) => /setup.*\.exe$/i.test(a.name));
    const portableAsset = data.assets.find((a) => /portable.*\.exe$/i.test(a.name));
    const extensionAsset = data.assets.find((a) => /extension.*\.zip$/i.test(a.name));

    const setup = buildAsset("setup", setupAsset, LIVE_RELEASE.assets.setup, version, data.body);
    const portable = buildAsset("portable", portableAsset, LIVE_RELEASE.assets.portable, version, data.body);
    const extension = buildAsset("extension", extensionAsset, LIVE_RELEASE.assets.extension, version, data.body);

    return {
      version,
      publishedAt: data.published_at ?? LIVE_RELEASE.publishedAt,
      assets: { setup, portable, extension },
      allAssets: [setup, portable, extension],
    };
  } catch {
    return RELEASE;
  }
}
