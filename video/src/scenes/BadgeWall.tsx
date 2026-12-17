/* Scene — phosphor telemetry badge wall. */
import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { PALETTE } from "../theme";
import { TelemetryChip, SectionLabel } from "../components";

const BADGES = ["16 THREADS", "4K 2160P", "HLS", "SHA-256", "320 KBPS", "LOOPBACK 48123"];

export const BadgeWall: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const out = interpolate(frame, [durationInFrames - 14, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: PALETTE.carbon, opacity: out, padding: 120, justifyContent: "center" }}>
      <SectionLabel>Telemetry, honest and local</SectionLabel>
      <h2
        style={{
          fontFamily: "Syne",
          fontWeight: 800,
          fontSize: 88,
          letterSpacing: "-0.03em",
          color: PALETTE.paper,
          textTransform: "uppercase",
          marginTop: 18,
          marginBottom: 70,
        }}
      >
        Every signal <span style={{ color: PALETTE.phosphor }}>on the board.</span>
      </h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 26, maxWidth: 1500 }}>
        {BADGES.map((b, i) => {
          const pop = spring({ frame: frame - 8 - i * 6, fps, config: { damping: 12, stiffness: 110 } });
          return (
            <div key={b} style={{ opacity: pop, transform: `scale(${0.85 + pop * 0.15})` }}>
              <TelemetryChip label={b} />
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
