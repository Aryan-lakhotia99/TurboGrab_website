/* SpotlightCard — card with phosphor accent underline and graphite border, matches our spec */

export interface SpotlightCardProps {
  /** Card title */
  title: string;
  /** Card description/subtext */
  description: string;
  /** Whether the phosphor underline is active */
  active?: boolean;
}

/**
 * Styled to our palette:
 *  - background: `#161614` (elevated chassis graphite)
 *  - border: 1px solid `#2A2A26` (precision hairline)
 *  - phosphor underline `#C8FF00` when active
 *  - text: `#F4F3EE` primary, `#8E8D86` secondary
 */
export function SpotlightCard({ title, description, active = false }: SpotlightCardProps) {
  const borderColor = active ? "#C8FF00" : "#2A2A26";

  return (
    <div
      style={{
        background: "#161614",
        border: `1px solid ${borderColor}`,
        borderRadius: "8px",
        padding: "16px 20px",
        color: "#F4F3EE",
        fontFamily: "var(--font-jakarta)",
        transition: "border-color 0.2s ease",
      }}
    >
      <div style={{ fontWeight: 500, fontSize: "14px", letterSpacing: "0.02em" }}>{title}</div>
      <div style={{ marginTop: "6px", fontSize: "13px", color: "#8E8D86", lineHeight: "1.5" }}>{description}</div>
    </div>
  );
}