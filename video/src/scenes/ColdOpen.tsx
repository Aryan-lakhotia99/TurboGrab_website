/* Scene 1 — cold open: turbine spins in, TURBOGRAB wordmark, version chip,
 * vermilion underline sweep. */
import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { PALETTE, VERSION } from "../theme";
import { Turbine, SectionLabel } from "../components";

export const ColdOpen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const spin = spring({ frame, fps, config: { damping: 12, stiffness: 90, mass: 0.9 } });
  const bladeRot = interpolate(spin, [0, 1], [0, 360]);

  const wordRise = spring({ frame: frame - 12, fps, config: { damping: 14, stiffness: 80 } });
  const underline = interpolate(frame, [30, 65], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const chipIn = spring({ frame: frame - 50, fps, config: { damping: 15 } });
  const out = interpolate(frame, [durationInFrames - 16, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: PALETTE.carbon, justifyContent: "center", alignItems: "center", opacity: out }}>
      <div style={{ transform: `rotate(${bladeRot}deg)`, opacity: spin }}>
        <Turbine size={150} />
      </div>
      <h1
        style={{
          fontFamily: "Syne",
          fontWeight: 800,
          fontSize: 148,
          letterSpacing: "-0.04em",
          color: PALETTE.paper,
          textTransform: "uppercase",
          marginTop: 28,
          opacity: wordRise,
          transform: `translateY(${(1 - wordRise) * 40}px)`,
        }}
      >
        TurboGrab
      </h1>
      <div
        style={{
          width: `${underline}%`,
          height: 8,
          background: PALETTE.vermilion,
          marginTop: 6,
        }}
      />
      <div style={{ marginTop: 40, opacity: chipIn, transform: `translateY(${(1 - chipIn) * 20}px)` }}>
        <SectionLabel>{`Download workstation for Windows — ${VERSION}`}</SectionLabel>
      </div>
    </AbsoluteFill>
  );
};
