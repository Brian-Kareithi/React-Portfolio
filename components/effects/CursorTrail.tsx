"use client";

import { useEffect, useRef } from "react";
import { FINE_POINTER_WITH_MOTION, matches } from "@/lib/media";

const DOT_COUNT = 6;
/** How quickly each dot closes the gap on the one ahead of it, per frame. */
const EASE = 0.3;
const INTERACTIVE = "a, button, [role='button'], input, textarea, select, summary";

/** A short chain of dots trailing the pointer, each easing toward the dot ahead of it,
 * standing in for the system cursor on desktop. */
export function CursorTrail() {
  const dots = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!matches(FINE_POINTER_WITH_MOTION)) return;
    const nodes = dots.current.filter((n): n is HTMLDivElement => n !== null);
    if (!nodes.length) return;

    const html = document.documentElement;
    html.dataset.cursorTrail = "true";

    const start = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const positions = nodes.map(() => ({ ...start }));
    let raf = 0;

    const place = (node: HTMLDivElement, p: { x: number; y: number }) => {
      node.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) translate(-50%, -50%)`;
    };
    nodes.forEach((node, i) => place(node, positions[i]));

    const tick = () => {
      let aheadX = positions[0].x;
      let aheadY = positions[0].y;
      positions.forEach((p, i) => {
        p.x += (aheadX - p.x) * (i === 0 ? 1 : EASE);
        p.y += (aheadY - p.y) * (i === 0 ? 1 : EASE);
        place(nodes[i], p);
        aheadX = p.x;
        aheadY = p.y;
      });
      raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      positions[0].x = e.clientX;
      positions[0].y = e.clientY;
      if (html.dataset.cursorOn !== "true") html.dataset.cursorOn = "true";
    };
    const onOver = (e: PointerEvent) => {
      const target = e.target as Element | null;
      html.dataset.cursorHover = target?.closest(INTERACTIVE) ? "true" : "false";
      // The navbar stays exactly as designed: fade the trail out while it's over the fixed header,
      // instead of drawing solid dots over the nav's own text, icons and sliding indicator.
      html.dataset.cursorNav = target?.closest(".q-nav") ? "true" : "false";
    };
    const onLeave = () => {
      html.dataset.cursorOn = "false";
    };

    raf = requestAnimationFrame(tick);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerleave", onLeave);
      delete html.dataset.cursorTrail;
      delete html.dataset.cursorOn;
      delete html.dataset.cursorHover;
      delete html.dataset.cursorNav;
    };
  }, []);

  return (
    <div className="cursor-trail" aria-hidden="true">
      {Array.from({ length: DOT_COUNT }, (_, i) => (
        <div
          key={i}
          ref={(el) => {
            dots.current[i] = el;
          }}
          className="cursor-trail-dot"
        />
      ))}
    </div>
  );
}
