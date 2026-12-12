// HeroVoices (client): the "voices from the AI dialogue" chat bubbles.
// Floaty on purpose: a slow idle drift (CSS keyframes) plus a cursor
// parallax — moving the mouse over the figure shifts each bubble by a
// per-bubble depth via --mx/--my custom properties. All motion is gated
// behind prefers-reduced-motion: no-preference in CSS, and the handler
// no-ops when the user prefers reduced motion.
"use client";

import { useRef } from "react";
import type { Locale } from "~/lib/config";

export default function HeroVoices({
  label,
  voices,
}: {
  label: string;
  voices: { lang: Locale; text: string }[];
}) {
  const figureRef = useRef<HTMLElement>(null);

  function setParallax(clientX: number, clientY: number): void {
    const el = figureRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const mx = ((clientX - r.left) / r.width) * 2 - 1; // -1 .. 1
    const my = ((clientY - r.top) / r.height) * 2 - 1;
    el.style.setProperty("--mx", mx.toFixed(3));
    el.style.setProperty("--my", my.toFixed(3));
  }

  function resetParallax(): void {
    const el = figureRef.current;
    if (!el) return;
    el.style.setProperty("--mx", "0");
    el.style.setProperty("--my", "0");
  }

  return (
    <figure
      ref={figureRef}
      className="home-hero__voices"
      aria-label={label}
      onMouseMove={(e) => setParallax(e.clientX, e.clientY)}
      onMouseLeave={resetParallax}
    >
      {voices.map((voice) => (
        <blockquote key={voice.lang} lang={voice.lang} className="home-hero__voice">
          «{voice.text}»
        </blockquote>
      ))}
    </figure>
  );
}
