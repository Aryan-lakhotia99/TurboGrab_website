/* SimpleIcon — renders an official brand mark from the simple-icons
 * package (24×24 viewBox path data) as an inline SVG.
 */
import type { SimpleIcon } from "simple-icons";

export interface SimpleIconProps {
  icon: SimpleIcon;
  size?: number;
  color?: string;
  className?: string;
  title?: string;
}

export function SimpleIcon({ icon, size = 16, color, className, title }: SimpleIconProps) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={className}
      aria-label={title ?? icon.title}
      fill={color ?? `#${icon.hex}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d={icon.path} />
    </svg>
  );
}
