/* Brand components for the film — turbine mark, keycap, telemetry chip. */
import React from "react";
import { PALETTE } from "./theme";

export const Turbine: React.FC<{ size?: number; color?: string }> = ({ size = 96, color = PALETTE.paper }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <circle cx="16" cy="16" r="14.5" stroke={color} strokeWidth="1.6" opacity="0.9" />
    <g>
      <path d="M16 16 C 16 9.5, 12.5 5.5, 7.5 4.5 C 12 3, 19 4, 21.5 9 C 22.8 11.6, 22.6 14, 21.4 16 Z" fill={PALETTE.vermilion} />
      <path d="M16 16 C 22.5 16, 26.5 12.5, 27.5 7.5 C 29 12, 28 19, 23 21.5 C 20.4 22.8, 18 22.6, 16 21.4 Z" fill={color} opacity="0.7" />
      <path d="M16 16 C 16 22.5, 19.5 26.5, 24.5 27.5 C 20 29, 13 28, 10.5 23 C 9.2 20.4, 9.4 18, 10.6 16 Z" fill={color} opacity="0.95" />
      <path d="M16 16 C 9.5 16, 5.5 19.5, 4.5 24.5 C 3 20, 4 13, 9 10.5 C 11.6 9.2, 14 9.4, 16 10.6 Z" fill={color} opacity="0.7" />
      <circle cx="16" cy="16" r="2.6" fill={PALETTE.phosphor} />
    </g>
  </svg>
);

export const Led: React.FC = () => (
  <span
    style={{
      width: 10,
      height: 10,
      borderRadius: 9999,
      background: PALETTE.phosphor,
      display: "inline-block",
    }}
  />
);

export const TelemetryChip: React.FC<{ label: string }> = ({ label }) => (
  <span
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 12,
      padding: "12px 26px",
      border: `1px solid ${PALETTE.hairline}`,
      borderRadius: 9999,
      background: PALETTE.graphite,
      fontFamily: "JetBrains Mono",
      fontVariantNumeric: "tabular-nums",
      fontSize: 26,
      letterSpacing: "0.14em",
      color: PALETTE.phosphor,
    }}
  >
    <Led />
    {label}
  </span>
);

export const SectionLabel: React.FC<{ children: React.ReactNode; color?: string }> = ({
  children,
  color = PALETTE.meta,
}) => (
  <div
    style={{
      fontFamily: "JetBrains Mono",
      fontSize: 20,
      letterSpacing: "0.22em",
      textTransform: "uppercase",
      color,
    }}
  >
    {children}
  </div>
);
