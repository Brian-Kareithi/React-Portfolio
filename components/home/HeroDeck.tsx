"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { AmbientVideo } from "@/components/ui/AmbientVideo";

const depth = (z: number) => ({ "--z": z }) as CSSProperties;

/**
 * The scenes of brag-loop.mp4 that the hero keeps, in seconds. The clip also has a name card
 * (3.35 to 7.15) and an "At a glance" card (9.85 to 13.05); both repeat what sits beside and below
 * the reel, so playback jumps over them. Each start lands on the incoming scene's fade-in.
 */
const SCENES = [
  { label: "Whole stack", start: 0, end: 3.35, tone: "cream" },
  { label: "QuickPrint", start: 7.15, end: 9.85, tone: "rose" },
  { label: "Certifications", start: 13.05, end: 16.1, tone: "taupe" },
  { label: "Open to work", start: 16.1, end: 20, tone: "berry" },
] as const;

const sceneAt = (t: number) => SCENES.findIndex((s) => t >= s.start && t < s.end);
const nextStart = (t: number) => SCENES.find((s) => s.start > t)?.start ?? 0;

/** Skips the repeated scenes and drives the scene bar, reading the clock once per frame while playing. */
function useReel() {
  const box = useRef<HTMLDivElement>(null);
  const bars = useRef<(HTMLSpanElement | null)[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const video = box.current?.querySelector("video");
    if (!video) return;
    let raf = 0;
    let shown = 0;

    const tick = () => {
      const t = video.currentTime;
      const i = sceneAt(t);
      if (i === -1) {
        video.currentTime = nextStart(t);
      } else {
        const s = SCENES[i];
        bars.current.forEach((bar, j) => bar?.style.setProperty("--p", String(j < i ? 1 : j > i ? 0 : (t - s.start) / (s.end - s.start))));
        if (i !== shown) setActive((shown = i));
      }
      if (!video.paused) raf = requestAnimationFrame(tick);
    };
    const start = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(tick);
    };
    const stop = () => cancelAnimationFrame(raf);

    video.addEventListener("play", start);
    video.addEventListener("seeked", tick);
    video.addEventListener("pause", stop);
    return () => {
      stop();
      video.removeEventListener("play", start);
      video.removeEventListener("seeked", tick);
      video.removeEventListener("pause", stop);
    };
  }, []);

  const jump = (i: number) => {
    const video = box.current?.querySelector("video");
    if (!video?.getAttribute("src")) return;
    video.currentTime = SCENES[i].start + 0.05;
    video.play().catch(() => {});
  };

  return { box, bars, active, jump };
}

/** A looping reel beside the hero copy, in a dark glass frame that drifts with the pointer. */
export function HeroDeck() {
  const { box, bars, active, jump } = useReel();

  return (
    <div className="hh-deck hh-deck-reel">
      <div ref={box} className="hh-layer hh-reel" style={depth(0.8)}>
        <div className="hh-reel-bar">
          <span className="hh-reel-tag">
            <span className="hh-reel-rec" aria-hidden="true" />
            Reel
          </span>
          <span className="hh-reel-scene" aria-live="off">
            {SCENES[active].label}
          </span>
          <span className="hh-reel-count">
            {String(active + 1).padStart(2, "0")} / {String(SCENES.length).padStart(2, "0")}
          </span>
        </div>

        <AmbientVideo src="/hero/brag-loop.mp4" className="hh-reel-video" />

        <div className="hh-reel-steps" role="group" aria-label="Reel scenes">
          {SCENES.map((scene, i) => (
            <button
              key={scene.label}
              type="button"
              className="hh-reel-step"
              data-tone={scene.tone}
              aria-label={`Play ${scene.label}`}
              aria-current={i === active ? "step" : undefined}
              onClick={() => jump(i)}
            >
              <span
                ref={(el) => {
                  bars.current[i] = el;
                }}
                className="hh-reel-fill"
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
