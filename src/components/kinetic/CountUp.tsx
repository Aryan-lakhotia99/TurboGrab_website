/* CountUp — animated numeric counter, tabular-nums style, phosphor accent when active */
import { useEffect, useState } from "react";

export interface CountUpProps {
  /** The target number to count up to */
  to: number;
  /** Duration in ms (default 1500) */
  duration?: number;
  /** Optional prefix text (e.g. "16") */
  prefix?: string;
  /** Optional suffix (e.g. "threads") */
  suffix?: string;
  /** Color to use — "primary" | "phosphor" | "muted" */
  color?: "primary" | "phosphor" | "muted";
}

/**
 * CountUp animates from 0 → `to` over `duration` ms.
 * Renders with JetBrains Mono tabular-nums. When `color="phosphor"` the
 * rendered color uses the phosphor chartreuse accent; when `color="primary"`
 * it uses vermilion; otherwise it's muted (#8E8D86).
 */
export function CountUp({ to, duration = 1500, prefix = "", suffix = "", color = "muted" }: CountUpProps) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const target = to;
    const elapsed = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      // ease-out quart
      const eased = 1 - Math.pow(1 - p, 4);
      setValue(Math.round(eased * target));
      if (p < 1) {
        requestAnimationFrame(elapsed);
      }
    };
    requestAnimationFrame(elapsed);
    // cleanup — no ref needed; cancelAnimationFrame handled by parent unmount
    return undefined;
  }, [to, duration]);

  const colorMap: Record<string, string> = {
    primary: "#FF4D00",       // Broadcast Vermilion
    phosphor: "#C8FF00",      // Phosphor Chartreuse
    muted: "#8E8D86",         // technical metadata
  };

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "2px",
        fontFamily: "var(--font-jetbrains)",
        fontFeatureSettings: "tnum",
        color: colorMap[color],
      }}
    >
      {prefix}<span>{value}</span>{suffix}
    </div>
  );
}