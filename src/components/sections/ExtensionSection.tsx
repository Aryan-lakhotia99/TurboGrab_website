"use client";

/* ExtensionSection — the loopback story. Official browser brand marks
 * via simple-icons, mono telemetry, numbered steps.
 */
import { siBrave, siFirefoxbrowser, siGooglechrome } from "simple-icons";
import { Globe, Monitor } from "lucide-react";
import { SimpleIcon } from "@/components/icons/SimpleIcon";

/* Microsoft marks are not available under simple-icons' licensing; Edge
 * and Windows use neutral technical glyphs from the same 1.5px-stroke set. */
const BROWSERS = [
  { name: "Google Chrome", icon: <SimpleIcon icon={siGooglechrome} size={15} color="#8E8D86" /> },
  { name: "Microsoft Edge", icon: <Globe size={15} style={{ color: "#8E8D86" }} /> },
  { name: "Brave", icon: <SimpleIcon icon={siBrave} size={15} color="#8E8D86" /> },
  { name: "Firefox", icon: <SimpleIcon icon={siFirefoxbrowser} size={15} color="#8E8D86" /> },
  { name: "Windows 10 / 11", icon: <Monitor size={15} style={{ color: "#8E8D86" }} /> },
];

const STEPS = [
  {
    no: "01",
    title: "Install the workstation",
    body: "The installer registers the extension's native messaging host and opens the loopback bridge.",
  },
  {
    no: "02",
    title: "Load the extension",
    body: "It ships inside the installer, or grab the standalone .zip and side-load it in one minute.",
  },
  {
    no: "03",
    title: "Hand off a URL",
    body: "Right-click any download, large media link, or stream and send it to the workstation. The browser stays light; the intake does the heavy lifting.",
  },
];

export function ExtensionSection() {
  return (
    <section id="extension" className="relative" style={{ background: "#0C0C0B" }}>
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="flex items-baseline justify-between">
          <h2 className="section-label">04 — Browser bridge</h2>
          <span className="section-label tnum hidden sm:block">MV3 — CHROMIUM + FIREFOX</span>
        </div>

        <div className="mt-6 grid gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <h3
              className="font-display font-bold uppercase"
              style={{ fontSize: "clamp(28px, 4vw, 48px)", lineHeight: 1.05, letterSpacing: "-0.03em", color: "#F4F3EE" }}
            >
              The browser points.
              <br />
              <span style={{ color: "#FF4D00" }}>The workstation pulls.</span>
            </h3>

            <div className="mt-8 flex flex-wrap gap-3">
              {BROWSERS.map(({ name, icon }) => (
                <span
                  key={name}
                  className="flex items-center gap-2.5 rounded-md px-4 py-2.5 text-[13px]"
                  style={{ border: "1px solid #2A2A26", background: "#161614", color: "#F4F3EE" }}
                  title={name}
                >
                  {icon}
                  {name}
                </span>
              ))}
            </div>
          </div>

          <div className="md:col-span-5">
            <div
              className="rounded-md p-5"
              style={{ border: "1px solid #2A2A26", background: "#161614", fontFamily: "var(--font-jetbrains)" }}
            >
              <div className="section-label">Transport</div>
              <div className="tnum mt-3 text-[15px]" style={{ color: "#C8FF00" }}>
                127.0.0.1:48123
              </div>
              <div className="mt-1 text-[12px]" style={{ color: "#8E8D86" }}>
                native messaging · loopback only
              </div>
              <div className="mt-4 space-y-1.5 text-[11px]" style={{ color: "#8E8D86" }}>
                <div className="flex justify-between">
                  <span>EXTERNAL HOSTS</span>
                  <span className="tnum" style={{ color: "#F4F3EE" }}>0</span>
                </div>
                <div className="flex justify-between">
                  <span>TELEMETRY EVENTS</span>
                  <span className="tnum" style={{ color: "#F4F3EE" }}>0</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14">
          {STEPS.map((s) => (
            <div key={s.no} className="grid gap-4 py-6 md:grid-cols-12" style={{ borderTop: "1px solid #2A2A26" }}>
              <span className="tnum md:col-span-1" style={{ fontFamily: "var(--font-jetbrains)", color: "#FF4D00", fontSize: 13 }}>
                {s.no}
              </span>
              <h4 className="font-display text-[17px] font-bold md:col-span-4" style={{ color: "#F4F3EE" }}>
                {s.title}
              </h4>
              <p className="text-[14px] leading-relaxed md:col-span-7" style={{ color: "#8E8D86" }}>
                {s.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
