"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { LoadingNote } from "@/components/homelab/LoadingNote";
import { NetworkMap2D } from "@/components/homelab/NetworkMap2D";
import type { Device } from "@/lib/homelab";
import { afterIdle } from "@/lib/idle";
import { canRender3D } from "@/lib/media";

/** The map's frame while its scene loads; also the streaming fallback while the page reads live stats. */
export function MapPlaceholder() {
  return (
    <div className="net" aria-hidden="true">
      <div className="net-3d net-loading">
        <LoadingNote />
      </div>
      <p className="net-readout" />

    </div>
  );
}

const NetworkMap3D = dynamic(() => import("@/components/homelab/NetworkMap3D").then((m) => m.NetworkMap3D), {
  ssr: false,
  loading: MapPlaceholder,
});

/** If the WebGL scene throws (context lost, WASM or font failure), fall back to the flat map instead of a blank panel. */
class MapBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <NetworkMap2D /> : this.props.children;
  }
}

/** The interactive homelab map: a 3D physics scene loaded near the viewport, or a flat SVG fallback. */
export function NetworkMap({ devices }: { devices?: Device[] }) {
  const box = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"pending" | "3d" | "flat">("pending");

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    if (!canRender3D()) {
      const id = requestAnimationFrame(() => setMode("flat"));
      return () => cancelAnimationFrame(id);
    }
    let cancelIdle = () => {};
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        // The physics engine is megabytes of JS and WASM: start it once the page itself is done.
        cancelIdle = afterIdle(() => setMode("3d"));
      },
      { rootMargin: "800px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelIdle();
    };
  }, []);

  return (
    <div ref={box}>
      {mode === "3d" ? (
        <MapBoundary>
          <NetworkMap3D devices={devices} />
        </MapBoundary>
      ) : mode === "flat" ? <NetworkMap2D /> : <MapPlaceholder />}
    </div>
  );
}
