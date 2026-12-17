"use client";

/* BrandLogo — pixel-faithful layered SVG replica of /public/logo.png.
 * Renders a stationary #6366F1 squircle and #20970B status dot while
 * clipping the #FFFFFF lightning bolt inside the squircle bounds so
 * load, hover, and loop strike animations clip cleanly at the top edge.
 */
import { useCallback, useId, useRef, useState } from "react";

export const BRAND_LOGO_COLORS = {
  indigo: "#6366F1",
  greenDot: "#20970B",
  bolt: "#FFFFFF",
} as const;

const BOLT_PATH =
  "M 124.58 49.37 Q 126.73 46.00 130.73 46.00 L 153.49 46.00 Q 157.49 46.00 156.29 49.82 L 137.98 108.09 Q 137.38 110.00 139.38 110.00 L 174.36 110.00 Q 178.36 110.00 175.96 113.20 L 104.25 208.84 Q 101.25 212.84 102.08 207.91 L 113.61 138.97 Q 113.94 137.00 111.94 137.00 L 72.80 137.00 Q 68.80 137.00 70.95 133.63 Z";

export interface BrandLogoProps {
  size?: number | string;
  animateOnLoad?: boolean;
  animateOnHover?: boolean;
  loop?: boolean;
  className?: string;
  showStaticPngFallback?: boolean;
}

export function BrandLogo({
  size = 40,
  animateOnLoad = true,
  animateOnHover = true,
  loop = false,
  className = "",
  showStaticPngFallback = false,
}: BrandLogoProps) {
  const rawId = useId();
  const clipId = `tg-logo-clip-${rawId.replace(/:/g, "")}`;
  const [hoverTick, setHoverTick] = useState(0);
  const lockUntilRef = useRef(0);

  const handleMouseEnter = useCallback(() => {
    if (!animateOnHover || showStaticPngFallback || loop) return;
    const now = Date.now();
    if (now < lockUntilRef.current) return;
    lockUntilRef.current = now + 860;
    setHoverTick((t) => t + 1);
  }, [animateOnHover, showStaticPngFallback, loop]);

  const sizeValue = typeof size === "number" ? `${size}px` : size;

  const boltAnimClass = loop
    ? "tg-bolt-loop"
    : hoverTick > 0
      ? "tg-bolt-hover"
      : animateOnLoad
        ? "tg-bolt-load"
        : "";

  const dotAnimClass = loop
    ? "tg-dot-loop"
    : hoverTick > 0
      ? "tg-dot-hover"
      : animateOnLoad
        ? "tg-dot-load"
        : "";

  return (
    <span
      className={className}
      data-brand-logo
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: sizeValue,
        height: sizeValue,
        lineHeight: 0,
        flexShrink: 0,
      }}
      onMouseEnter={handleMouseEnter}
      role="img"
      aria-label="TurboGrab logo"
    >
      {showStaticPngFallback ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src="/logo.png"
          alt="TurboGrab logo"
          width={typeof size === "number" ? size : 40}
          height={typeof size === "number" ? size : 40}
          style={{ display: "block", width: "100%", height: "100%", borderRadius: "21%" }}
        />
      ) : (
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 256 256"
          fill="none"
          style={{ display: "block", overflow: "hidden" }}
        >
          <defs>
            <clipPath id={clipId}>
              <rect x="0" y="0" width="256" height="256" rx="54" />
            </clipPath>
          </defs>

          {/* Stationary indigo rounded-square base */}
          <rect x="0" y="0" width="256" height="256" rx="54" fill={BRAND_LOGO_COLORS.indigo} />

          {/* Masked interior so the lightning strike clips cleanly at the squircle edge */}
          <g clipPath={`url(#${clipId})`}>
            <circle
              key={`dot-${hoverTick}`}
              cx="191.5"
              cy="63.5"
              r="16"
              fill={BRAND_LOGO_COLORS.greenDot}
              className={`tg-dot-layer ${dotAnimClass}`.trim()}
            />

            <g key={`bolt-${hoverTick}`} className={`tg-bolt-layer ${boltAnimClass}`.trim()}>
              <path d={BOLT_PATH} fill={BRAND_LOGO_COLORS.bolt} />
            </g>
          </g>
        </svg>
      )}
    </span>
  );
}
