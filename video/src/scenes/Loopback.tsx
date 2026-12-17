/* Scene — loopback bridge: browser marks + transport readout. */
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
import { siGooglechrome, siFirefoxbrowser, siBrave } from "simple-icons";

const BrowserMark: React.FC<{ path: string; label: string; delay: number }> = ({ path, label, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: frame - delay, fps, config: { damping: 12, stiffness: 100 } });
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 18,
        opacity: pop,
        transform: `translateY(${(1 - pop) * 30}px)`,
      }}
    >
      <div
        style={{
          width: 130,
          height: 130,
          border: `1px solid ${PALETTE.hairline}`,
          background: PALETTE.graphite,
          borderRadius: 18,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg viewBox="0 0 24 24" width={56} height={56} fill={PALETTE.paper}>
          <path d={path} />
        </svg>
      </div>
      <span style={{ fontFamily: "JetBrains Mono", fontSize: 22, color: PALETTE.meta }}>{label}</span>
    </div>
  );
};

export const Loopback: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const out = interpolate(frame, [durationInFrames - 14, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const transportIn = interpolate(frame, [30, 55], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: PALETTE.carbon, opacity: out, padding: 120, justifyContent: "center" }}>
      <SectionLabel>Browser bridge — MV3</SectionLabel>
      <h2
        style={{
          fontFamily: "Syne",
          fontWeight: 800,
          fontSize: 88,
          letterSpacing: "-0.03em",
          color: PALETTE.paper,
          textTransform: "uppercase",
          marginTop: 18,
          marginBottom: 80,
        }}
      >
        The browser points.
        <br />
        <span style={{ color: PALETTE.vermilion }}>The workstation pulls.</span>
      </h2>

      <div style={{ display: "flex", gap: 60 }}>
        <BrowserMark path={siGooglechrome.path} label="CHROME" delay={6} />
        <BrowserMark path={siBrave.path} label="BRAVE" delay={14} />
        <BrowserMark path={siFirefoxbrowser.path} label="FIREFOX" delay={22} />
      </div>

      <div style={{ marginTop: 90, opacity: transportIn }}>
        <div style={{ fontFamily: "JetBrains Mono", fontSize: 24, color: PALETTE.meta, letterSpacing: "0.18em" }}>
          TRANSPORT
        </div>
        <div
          style={{
            fontFamily: "JetBrains Mono",
            fontVariantNumeric: "tabular-nums",
            fontSize: 58,
            color: PALETTE.phosphor,
            marginTop: 12,
          }}
        >
          127.0.0.1:48123
        </div>
        <div style={{ fontFamily: "JetBrains Mono", fontSize: 22, color: PALETTE.meta, marginTop: 10 }}>
          native messaging · loopback only · external hosts: 0
        </div>
      </div>
    </AbsoluteFill>
  );
};
