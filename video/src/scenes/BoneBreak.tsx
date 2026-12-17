/* Scene — archival bone editorial break: "Zero telemetry. MIT licensed." */
import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { PALETTE } from "../theme";

export const BoneBreak: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const out = interpolate(frame, [durationInFrames - 14, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const line1 = spring({ frame: frame - 6, fps, config: { damping: 15, stiffness: 70 } });
  const line2 = spring({ frame: frame - 22, fps, config: { damping: 15, stiffness: 70 } });

  return (
    <AbsoluteFill style={{ background: PALETTE.bone, opacity: out, padding: 140, justifyContent: "center" }}>
      <div style={{ fontFamily: "JetBrains Mono", fontSize: 22, letterSpacing: "0.22em", color: "#6E6D66" }}>
        THE FINE PRINT, SET LIKE HEADLINES
      </div>
      <h2
        style={{
          fontFamily: "Syne",
          fontWeight: 800,
          fontSize: 118,
          lineHeight: 1.02,
          letterSpacing: "-0.03em",
          color: PALETTE.ink,
          marginTop: 40,
        }}
      >
        <span style={{ opacity: line1, display: "block", transform: `translateY(${(1 - line1) * 40}px)` }}>
          Zero telemetry.
        </span>
        <span style={{ opacity: line2, display: "block", transform: `translateY(${(1 - line2) * 40}px)` }}>
          MIT licensed.
        </span>
      </h2>
      <div style={{ width: 120, height: 8, background: PALETTE.vermilion, marginTop: 44 }} />
      <p
        style={{
          fontFamily: "Plus Jakarta Sans",
          fontSize: 30,
          color: "#4A4944",
          marginTop: 44,
          maxWidth: 1050,
          lineHeight: 1.5,
        }}
      >
        No accounts. No cloud service. Task state lives in a local SQLite database on your machine — and nowhere else.
      </p>
    </AbsoluteFill>
  );
};
