/* ShotScene — a captured website screenshot with a slow Ken-Burns zoom
 * and a headline. Used for the console/heatmap/badges beats. */
import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { PALETTE } from "../theme";
import { SectionLabel } from "../components";

export interface ShotSceneProps {
  src: string | { src: string; width: number; height: number };
  kicker: string;
  headline: React.ReactNode;
  zoomFrom?: number;
  zoomTo?: number;
  align?: "left" | "bottom";
}

export const ShotScene: React.FC<ShotSceneProps> = ({
  src,
  kicker,
  headline,
  zoomFrom = 1.0,
  zoomTo = 1.08,
  align = "left",
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const zoom = interpolate(frame, [0, durationInFrames], [zoomFrom, zoomTo]);
  const rise = spring({ frame: frame - 8, fps, config: { damping: 16, stiffness: 70 } });
  const out = interpolate(frame, [durationInFrames - 14, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const srcUrl = typeof src === "string" ? src : src.src;

  return (
    <AbsoluteFill style={{ background: PALETTE.carbon, opacity: out }}>
      {/* screenshot panel */}
      <div
        style={{
          position: "absolute",
          left: align === "left" ? 560 : 120,
          right: 120,
          top: 120,
          bottom: 120,
          border: `1px solid ${PALETTE.hairline}`,
          background: PALETTE.graphite,
          overflow: "hidden",
        }}
      >
        <Img
          src={srcUrl}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "top",
            transform: `scale(${zoom})`,
          }}
        />
      </div>

      {/* headline column */}
      <div
        style={{
          position: "absolute",
          left: 120,
          top: align === "left" ? 160 : undefined,
          bottom: align === "bottom" ? 160 : undefined,
          width: 380,
          opacity: rise,
          transform: `translateX(${(1 - rise) * -36}px)`,
        }}
      >
        <SectionLabel>{kicker}</SectionLabel>
        <h2
          style={{
            fontFamily: "Syne",
            fontWeight: 800,
            fontSize: 64,
            lineHeight: 1.02,
            letterSpacing: "-0.03em",
            color: PALETTE.paper,
            textTransform: "uppercase",
            marginTop: 24,
          }}
        >
          {headline}
        </h2>
        <div style={{ width: 64, height: 6, background: PALETTE.vermilion, marginTop: 28 }} />
      </div>
    </AbsoluteFill>
  );
};
