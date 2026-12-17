/* Scene — 16-thread intake bars animating with phosphor heatmap pulse. */
import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { PALETTE } from "../theme";
import { SectionLabel } from "../components";

const SEGMENTS = 16;

export const ThreadIntake: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const out = interpolate(frame, [durationInFrames - 14, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: PALETTE.carbon, opacity: out, padding: "120px" }}>
      <SectionLabel>16-thread range engine</SectionLabel>
      <h2
        style={{
          fontFamily: "Syne",
          fontWeight: 800,
          fontSize: 88,
          letterSpacing: "-0.03em",
          color: PALETTE.paper,
          textTransform: "uppercase",
          marginTop: 18,
        }}
      >
        Sixteen segments.
        <br />
        <span style={{ color: PALETTE.vermilion }}>One funnel.</span>
      </h2>

      <div style={{ display: "flex", alignItems: "flex-end", gap: 18, height: 380, marginTop: 90 }}>
        {Array.from({ length: SEGMENTS }, (_, i) => {
          const grow = spring({ frame: frame - 10 - i * 3, fps, config: { damping: 13, stiffness: 80 } });
          const pulse = Math.sin(frame / 14 + i * 0.9) * 0.5 + 0.5;
          const h = interpolate(grow, [0, 1], [30, 160 + ((i * 53) % 200)]);
          const accent = i % 4 === 0 ? PALETTE.phosphor : PALETTE.vermilion;
          return (
            <div
              key={i}
              style={{
                flex: 1,
                height: h * (0.85 + pulse * 0.15),
                background: accent,
                opacity: 0.5 + pulse * 0.5,
                borderRadius: 4,
              }}
            />
          );
        })}
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontFamily: "JetBrains Mono",
          fontVariantNumeric: "tabular-nums",
          fontSize: 22,
          color: PALETTE.meta,
          marginTop: 18,
        }}
      >
        <span>T01</span>
        <span>T08</span>
        <span>T16</span>
      </div>

      <p
        style={{
          fontFamily: "Plus Jakarta Sans",
          fontSize: 28,
          color: PALETTE.meta,
          marginTop: 60,
          maxWidth: 900,
          lineHeight: 1.5,
        }}
      >
        Midpoint work-stealing hands idle threads the slowest chunk the moment they free up.
        Every segment verifies against a running SHA-256 digest.
      </p>
    </AbsoluteFill>
  );
};
