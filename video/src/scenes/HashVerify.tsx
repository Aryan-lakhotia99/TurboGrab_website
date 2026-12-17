/* Scene — SHA-256 mono typing sequence: "Byte-exact. Verified." */
import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { PALETTE } from "../theme";
import { SectionLabel } from "../components";

const HASH = "58b62ba64e4aef6b1a72f261f630444681ff3d4755f994e26ac0f8cab53c7e65";
const GLYPHS = "0123456789abcdef";

export const HashVerify: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const out = interpolate(frame, [durationInFrames - 14, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // reveal 4 chars per frame after a short hold
  const revealed = Math.max(0, Math.min(HASH.length, Math.floor((frame - 12) * 4)));
  let typed = HASH.slice(0, revealed);
  if (revealed < HASH.length) {
    for (let i = revealed; i < Math.min(revealed + 3, HASH.length); i++) {
      typed += GLYPHS[(frame * 7 + i * 13) % GLYPHS.length];
    }
  }

  const claimIn = interpolate(frame, [95, 120], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: PALETTE.carbon, opacity: out, padding: 120, justifyContent: "center" }}>
      <SectionLabel>Integrity</SectionLabel>
      <div
        style={{
          fontFamily: "JetBrains Mono",
          fontVariantNumeric: "tabular-nums",
          fontSize: 34,
          lineHeight: 1.6,
          color: PALETTE.phosphor,
          marginTop: 40,
          wordBreak: "break-all",
          maxWidth: 1400,
        }}
      >
        {typed}
        <span style={{ opacity: frame % 30 < 15 ? 1 : 0, color: PALETTE.vermilion }}>▌</span>
      </div>
      <h2
        style={{
          fontFamily: "Syne",
          fontWeight: 800,
          fontSize: 96,
          letterSpacing: "-0.03em",
          color: PALETTE.paper,
          textTransform: "uppercase",
          marginTop: 70,
          opacity: claimIn,
          transform: `translateY(${(1 - claimIn) * 30}px)`,
        }}
      >
        Byte-exact. <span style={{ color: PALETTE.vermilion }}>Verified.</span>
      </h2>
    </AbsoluteFill>
  );
};
