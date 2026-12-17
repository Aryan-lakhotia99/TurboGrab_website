/* ScrambleText — character-scramble reveal, GSAP-driven.
 * Colors are set by the parent via className/style (palette: paper #F4F3EE,
 * phosphor #C8FF00, vermilion #FF4D00).
 */
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export interface ScrambleTextProps {
  /** The text to scramble into view */
  text: string;
  /** Duration in ms (default 1200) */
  duration?: number;
  /** Speed multiplier (higher = faster scramble) */
  speed?: number;
  /** className passthrough for color control */
  className?: string;
}

const GLYPHS = "0123456789ABCDEF";

export function ScrambleText({ text, duration = 1200, speed = 1, className }: ScrambleTextProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const host = ref.current;
    if (!host) return;

    // Build one span per character slot.
    const slots: HTMLSpanElement[] = text.split("").map((ch) => {
      const span = document.createElement("span");
      span.style.display = "inline-block";
      span.style.whiteSpace = ch === " " ? "pre" : "normal";
      span.textContent = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      span.style.opacity = "0";
      host.appendChild(span);
      return span;
    });

    const tl = gsap.timeline();
    const perChar = duration / Math.max(text.length * 2, 1) / speed;

    slots.forEach((span, i) => {
      const revealAt = (i / slots.length) * duration * 0.6;
      tl.to(span, { opacity: 1, duration: 0.08 }, revealAt);
      // A few quick glyph swaps before settling on the final character.
      tl.to(span, { textContent: GLYPHS[Math.floor(Math.random() * GLYPHS.length)], duration: perChar, ease: "none" }, revealAt);
      tl.to(span, { textContent: text[i], duration: perChar, ease: "none" }, revealAt + perChar);
    });

    return () => {
      tl.kill();
      slots.forEach((s) => s.remove());
    };
  }, [text, duration, speed]);

  return (
    <span
      ref={ref}
      className={className}
      style={{ fontFamily: "var(--font-jetbrains)", display: "inline-block" }}
      aria-label={text}
    />
  );
}