# TurboGrab — Official Website & Launch Film

The showcase and direct-download site for [TurboGrab](https://github.com/Aryan-lakhotia99/TurboGrab) — a local-first Windows download accelerator, stream manager, and personal archive workstation — plus an automated screenshot-to-video pipeline that renders the launch film from the verified live site.

## Stack

| Layer | Tools |
|---|---|
| Site | Next.js 16 (App Router, `strict` TS), Tailwind CSS v4, shadcn/ui, cmdk, sonner |
| Motion | GSAP + `@gsap/react` (ScrollTrigger, useGSAP), Motion, Lenis (gsap.ticker-synced) |
| Graphics | three.js custom GLSL signal-wave hero, simple-icons brand marks, lucide-react UI icons |
| Verification | Playwright (headless Chromium, 2560×1440 @2× DPR) run via `tsx` |
| Video | Remotion + `@remotion/transitions`, 1920×1080 @ 60 fps, h264 |

## Commands

```powershell
npm install          # install site deps
npm run dev          # dev server
npm run build        # production build (static)
npm run lint         # eslint, 0 errors / 0 warnings required
npm run verify       # Playwright gate + screenshot capture (expects server on :3111)
```

Full verification flow:

```powershell
npm run build
npm run start -- -p 3111     # keep running in a separate terminal
npm run verify               # 20 checks + screenshots into video/public/shots/
```

## Video pipeline

```powershell
cd video
npm install
npm run render       # → out/turbograb-launch.mp4 (1080p60, ~63s)
npx remotion studio  # preview/edit the composition
```

The film's scenes consume the screenshots captured by `npm run verify` (`video/public/shots/*.png`), so the promo is always rendered from the real, verified UI. Scenes: cold open → intake console → 16-thread engine → badge wall → SHA-256 verify → loopback bridge → archive sync → editorial break → end card.

## Release configuration — one file

Everything the download UI shows lives in [`src/config/releases.ts`](src/config/releases.ts): version, filenames, byte sizes, SHA-256 digests, and direct URLs for all three assets (installer, portable, extension `.zip`). Set `NEXT_PUBLIC_RELEASES_DRY=1` before the first live release to render the site in dry mode with graceful fallback data.

### How downloads work

Heavy binaries are **never** stored in this repository. The site deep-links GitHub Releases assets (`releases/latest/download/<file>`); a hidden `<a download>` click starts the browser's native download **in place** — GitHub's `Content-Disposition: attachment` header does the rest, so the visitor never leaves the page and this site never carries installer traffic.

## v1.2.0 assets & checksums (SHA-256)

| Asset | Size | SHA-256 |
|---|---|---|
| `TurboGrab-Setup-1.2.0.exe` | 131.1 MB | `58b62ba64e4aef6b1a72f261f630444681ff3d4755f994e26ac0f8cab53c7e65` |
| `TurboGrab-Portable-1.2.0.exe` | 116.4 MB | `6b1f317dd1654dcbbba707fbd21776d444f60c2dea5c01a0f40f557ddad59a2e` |
| `TurboGrab-Browser-Extension-1.2.0.zip` | 29.9 KB | `1eeb39a47e3d55ea5bf1be2d707e4b066a6d2da94a788dcd65a1eb4908350bc8` |

Verify a download in PowerShell:

```powershell
Get-FileHash -Algorithm SHA256 "$env:USERPROFILE\Downloads\TurboGrab-Setup-1.2.0.exe"
```

## Design system

"Industrial broadcast hardware meets Swiss editorial print." Warm carbon `#0C0C0B` canvas, anodized graphite `#161614` chassis with `#2A2A26` hairlines, an archival bone `#F2EFE9` editorial break, broadcast vermilion `#FF4D00` for CTAs, phosphor chartreuse `#C8FF00` strictly for live telemetry. Type: Syne 700/800 (display, −0.04em), Plus Jakarta Sans (body), JetBrains Mono (specs, tabular-nums). The 4-blade turbine-aperture monogram is hand-drawn SVG, animated with GSAP elastic physics on hover and download.
