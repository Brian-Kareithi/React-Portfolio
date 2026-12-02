"use client";

import { useCallback, useEffect, useState } from "react";
import { RotateCw } from "lucide-react";
import { LiveStatsSkeleton } from "@/components/homelab/LiveStatsSkeleton";
import { ServiceBoard } from "@/components/homelab/ServiceBoard";
import { MeterCard, ValueCard } from "@/components/homelab/StatCards";
import { fetchHomelabStats, formatBytes, formatUptime, type HomelabStats } from "@/lib/homelab";

const REFRESH_MS = 30_000;

function formatSeen(iso: string) {
  const d = new Date(iso);
  return d.toDateString() === new Date().toDateString()
    ? d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    : d.toLocaleString([], { dateStyle: "medium", timeStyle: "short" });
}

type Phase = "loading" | "ok" | "offline";

/** Polls the lab every 30 seconds while the tab is visible, and keeps the last good reading when it drops. */
function useLiveStats(initial: HomelabStats | null) {
  const [data, setData] = useState<HomelabStats | null>(initial);
  const [phase, setPhase] = useState<Phase>(initial ? (initial.stale ? "offline" : "ok") : "loading");
  const [checking, setChecking] = useState(false);

  const load = useCallback(async (signal?: AbortSignal) => {
    setChecking(true);
    try {
      const next = await fetchHomelabStats({ cache: "no-store", signal });
      if (signal?.aborted) return;
      if (next?.system) {
        setData(next);
        setPhase(next.stale ? "offline" : "ok");
      } else {
        setPhase("offline");
      }
    } catch {
      if (!signal?.aborted) setPhase("offline");
    } finally {
      if (!signal?.aborted) setChecking(false);
    }
  }, []);

  useEffect(() => {
    const ctrl = new AbortController();
    let id: ReturnType<typeof setInterval> | undefined;
    const start = () => {
      clearInterval(id);
      id = setInterval(() => load(ctrl.signal), REFRESH_MS);
    };
    const onVisibility = () => {
      if (document.hidden) return clearInterval(id);
      load(ctrl.signal);
      start();
    };
    if (!initial) load(ctrl.signal);
    start();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      ctrl.abort();
      clearInterval(id);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [initial, load]);

  return { data, phase, checking, retry: () => load() };
}

function RetryButton({ checking, onRetry }: { checking: boolean; onRetry: () => void }) {
  return (
    <button type="button" className="hs-retry" onClick={onRetry} disabled={checking} aria-busy={checking}>
      <RotateCw aria-hidden="true" data-spin={checking ? "" : undefined} />
      {checking ? "Checking…" : "Check now"}
    </button>
  );
}

/** Shown when the lab is down and no earlier reading exists: same layout as live, so nothing jumps when it returns. */
function OfflineBoard({ checking, onRetry }: { checking: boolean; onRetry: () => void }) {
  return (
    <div className="hs" data-offline="">
      <div className="hs-head">
        <p className="l-live">
          <span className="live-dot" data-stale="" aria-hidden="true" />
          <span className="q-mono">dreezy0</span>
        </p>
        <RetryButton checking={checking} onRetry={onRetry} />
      </div>

      <div className="hs-card hs-offline" role="status">
        <p className="hs-label">Power outage</p>
        <h3 className="hs-offline-title">
          The lab is offline <em>for now</em>
        </h3>
        <p className="hs-offline-copy">
          There is no power at home right now, so the lab is down. Hopefully KPLC has it back on soon. Live CPU, memory,
          storage and service health show up here the moment it returns, and this panel checks every 30 seconds, so there
          is no need to refresh.
        </p>
      </div>

      <div className="hs-meters" aria-hidden="true">
        {["CPU", "Memory", "Storage", "Uptime"].map((label) => (
          <MeterCard key={label} label={label} percent={null} detail="Waiting for the lab" />
        ))}
      </div>
    </div>
  );
}

/** Host gauges, uptime and a board of every service, grouped as on the Homepage dashboard. */
export function LiveStats({ initial }: { initial?: HomelabStats | null }) {
  const { data, phase, checking, retry } = useLiveStats(initial ?? null);

  if (!data) {
    return phase === "loading" ? <LiveStatsSkeleton /> : <OfflineBoard checking={checking} onRetry={retry} />;
  }

  const { system, containers, groups } = data;
  const offline = phase === "offline";

  return (
    <div className="hs" data-offline={offline ? "" : undefined}>
      <div className="hs-head">
        <p className="l-live">
          <span className="live-dot" data-stale={offline ? "" : undefined} aria-hidden="true" />
          <span className="q-mono">{system.hostname}</span>
        </p>
        {offline ? (
          <div className="hs-head-end">
            <p className="q-small q-mono" role="status">
              Power outage · last reading {formatSeen(data.generatedAt)}
            </p>
            <RetryButton checking={checking} onRetry={retry} />
          </div>
        ) : (
          <p className="q-small q-mono">Updated {formatSeen(data.generatedAt)}</p>
        )}
      </div>

      <div className="hs-meters">
        <MeterCard label="CPU" percent={system.cpu.percent} detail={`${system.cpu.cores} cores · load ${system.cpu.load[0]}`} />
        <MeterCard label="Memory" percent={system.memory.percent} detail={`${formatBytes(system.memory.used)} / ${formatBytes(system.memory.total)}`} />
        {system.disk && (
          <MeterCard label="Storage" percent={system.disk.percent} detail={`${formatBytes(system.disk.free)} free of ${formatBytes(system.disk.total)}`} />
        )}
        <ValueCard label="Uptime" value={formatUptime(system.uptimeSeconds)} detail={`${containers.running}/${containers.total} containers up`} stale={offline} />
      </div>

      <ServiceBoard groups={groups} />
    </div>
  );
}
