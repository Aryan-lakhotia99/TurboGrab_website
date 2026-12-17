/* End card — turbine, vermilion download button, repo URL. */
import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { PALETTE, REPO_URL, VERSION } from "../theme";
import { Turbine, SectionLabel } from "../components";

export const EndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const spin = spring({ frame, fps, config: { damping: 12, stiffness: 90 } });
  const rot = interpolate(frame, [0, 150], [0, 220], { extrapolateRight: "clamp" });
  const btn = spring({ frame: frame - 30, fps, config: { damping: 14 } });
  const url = spring({ frame: frame - 48, fps, config: { damping: 15 } });

  return (
    <AbsoluteFill
      style={{
        background: PALETTE.carbon,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div style={{ transform: `rotate(${rot}deg)`, opacity: spin }}>
        <Turbine size={130} />
      </div>
      <h1
        style={{
          fontFamily: "Syne",
          fontWeight: 800,
          fontSize: 120,
          letterSpacing: "-0.04em",
          color: PALETTE.paper,
          textTransform: "uppercase",
          marginTop: 30,
        }}
      >
        TurboGrab
      </h1>
      <SectionLabel>{`FREE · OPEN SOURCE · ${VERSION} FOR WINDOWS 10/11 X64`}</SectionLabel>

      <div
        style={{
          marginTop: 70,
          display: "inline-flex",
          alignItems: "center",
          gap: 18,
          padding: "26px 64px",
          background: PALETTE.vermilion,
          color: PALETTE.carbon,
          borderRadius: 10,
          fontFamily: "Plus Jakarta Sans",
          fontWeight: 600,
          fontSize: 40,
          opacity: btn,
          transform: `scale(${0.9 + btn * 0.1})`,
        }}
      >
        Download {VERSION} — 131.1 MB
      </div>

      <div
        style={{
          marginTop: 44,
          fontFamily: "JetBrains Mono",
          fontVariantNumeric: "tabular-nums",
          fontSize: 30,
          color: PALETTE.phosphor,
          opacity: url,
        }}
      >
        {REPO_URL}
      </div>
    </AbsoluteFill>
  );
};
