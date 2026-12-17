/* Shared palette + typography constants for the TurboGrab launch film.
 * Mirrors the website's design tokens exactly.
 */
export const PALETTE = {
  carbon: "#0C0C0B",
  graphite: "#161614",
  hairline: "#2A2A26",
  bone: "#F2EFE9",
  ink: "#111110",
  vermilion: "#FF4D00",
  phosphor: "#C8FF00",
  paper: "#F4F3EE",
  meta: "#8E8D86",
  bonehair: "#D5D1C7",
} as const;

export const FPS = 60;
export const WIDTH = 1920;
export const HEIGHT = 1080;

/** Screenshots captured by the verification run are imported directly
 *  through the bundler (file-loader), so the render never depends on a
 *  static file server resolving /public at runtime. */
import heroPng from "../public/shots/01-hero.png";
import enginePng from "../public/shots/02-engine.png";
import interfacePng from "../public/shots/03-interface-bone.png";
import downloadsPng from "../public/shots/04-downloads.png";
import extensionPng from "../public/shots/05-extension.png";
import archivePng from "../public/shots/06-archive.png";
import faqPng from "../public/shots/07-faq.png";
import footerPng from "../public/shots/08-footer.png";
import fullPng from "../public/shots/10-fullpage.png";

export const SHOTS = {
  hero: heroPng,
  engine: enginePng,
  interface: interfacePng,
  downloads: downloadsPng,
  extension: extensionPng,
  archive: archivePng,
  faq: faqPng,
  footer: footerPng,
  full: fullPng,
} as const;

export const REPO_URL = "github.com/Aryan-lakhotia99/TurboGrab";
export const VERSION = "v1.2.0";
