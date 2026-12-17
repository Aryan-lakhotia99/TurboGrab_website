"use client";

/* StatsRow — hairline-bounded row of count-up figures. */
import { useEffect, useRef, useState } from "react";

interface Stat {
  to: number;
  label: string;
  suffix?: string;
  color: string;
}

const STATS: Stat[] = [
  { to: 16, label: "parallel range workers", color: "#F4F3EE" },
  { to: 4, label: "transfer pipelines", color: "#F4F3EE" },
  { to: 0, label: "bytes of telemetry", color: "#C8FF00" },
  { to: 100, suffix: "%", label: "local, on your disk", color: "#F4F3EE" },
];

function CountUpCell({ to, suffix = "", color }: { to: number; suffix?: string; color: string }) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting || started.current) return;
        started.current = true;
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduced || to === 0) {
          setValue(to);
          return;
        }
        const start = performance.now();
        const dur = 1300;
        const step = (now: number) => {
          const p = Math.min((now - start) / dur, 1);
          setValue(Math.round((1 - Math.pow(1 - p, 4)) * to));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to]);

  return (
    <span ref={ref} className="tnum" style={{ fontFamily: "var(--font-jetbrains)", fontSize: 40, fontWeight: 500, color, lineHeight: 1 }}>
      {value}
      {suffix}
    </span>
  );
}

export function StatsRow() {
  return (
    <section className="hairline-y relative" style={{ background: "#0C0C0B" }} aria-label="By the numbers">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px md:grid-cols-4" style={{ background: "#2A2A26" }}>
        {STATS.map((s) => (
          <div key={s.label} className="px-6 py-8 sm:px-8" style={{ background: "#0C0C0B" }}>
            <CountUpCell to={s.to} suffix={s.suffix} color={s.color} />
            <div className="section-label mt-3">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
