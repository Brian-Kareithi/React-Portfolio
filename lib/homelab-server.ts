import type { HomelabStats } from "@/lib/homelab";

const SNAPSHOT_KEY = "homelab:last";
const SAVE_EVERY_MS = 2 * 60_000;
/** Live stats are reused for this long, so page renders and the API route share one upstream call. */
const FRESH_MS = 25_000;
/** After a failed call, skip the lab for this long instead of making every visitor wait on a dead host. */
const BACKOFF_MS = 60_000;
/** The lab sits behind Tailscale on a home connection: if it has not answered by now, it is down. */
const LIVE_TIMEOUT_MS = 4_000;

let lastGood: HomelabStats | null = null;
let lastGoodAt = 0;
let lastSavedAt = 0;
let downUntil = 0;
let inflight: Promise<HomelabStats> | null = null;

/** Rejects after `ms` even if the underlying request ignores its abort signal (undici's connect phase can). */
function withDeadline<T>(work: (signal: AbortSignal) => Promise<T>, ms: number): Promise<T> {
  const ctrl = new AbortController();
  let timer: ReturnType<typeof setTimeout> | undefined;
  const deadline = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      ctrl.abort();
      reject(new Error(`homelab did not answer within ${ms}ms`));
    }, ms);
  });
  return Promise.race([work(ctrl.signal), deadline]).finally(() => clearTimeout(timer));
}

async function fetchLive(): Promise<HomelabStats> {
  const url = process.env.HOMELAB_STATS_URL;
  const token = process.env.HOMELAB_STATS_TOKEN;
  if (!url || !token) throw new Error("HOMELAB_STATS_URL / HOMELAB_STATS_TOKEN not set");

  return withDeadline(async (signal) => {
    // no-store: caching is handled here, and Next's fetch cache would otherwise retry a dead host in the background.
    const res = await fetch(`${url.replace(/\/$/, "")}/stats`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
      signal,
    });
    if (!res.ok) throw new Error(`homelab stats responded ${res.status}`);
    return (await res.json()) as HomelabStats;
  }, LIVE_TIMEOUT_MS);
}

function redis() {
  const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
  return url && token ? { url: url.replace(/\/$/, ""), headers: { Authorization: `Bearer ${token}` } } : null;
}

async function saveSnapshot(stats: HomelabStats) {
  const db = redis();
  if (!db || Date.now() - lastSavedAt < SAVE_EVERY_MS) return;
  lastSavedAt = Date.now();
  try {
    await fetch(`${db.url}/set/${SNAPSHOT_KEY}`, {
      method: "POST",
      headers: db.headers,
      body: JSON.stringify(stats),
      cache: "no-store",
      signal: AbortSignal.timeout(4000),
    });
  } catch (err) {
    console.error("[homelab] saving snapshot failed", err);
  }
}

async function loadSnapshot(): Promise<HomelabStats | null> {
  const db = redis();
  if (!db) return null;
  try {
    const res = await fetch(`${db.url}/get/${SNAPSHOT_KEY}`, { headers: db.headers, cache: "no-store", signal: AbortSignal.timeout(4000) });
    const { result } = (await res.json()) as { result: string | null };
    return result ? (JSON.parse(result) as HomelabStats) : null;
  } catch (err) {
    console.error("[homelab] loading snapshot failed", err);
    return null;
  }
}

async function fallback(cause: unknown): Promise<HomelabStats> {
  const last = lastGood ?? (await loadSnapshot());
  if (!last) throw cause;
  lastGood ??= last;
  return { ...last, stale: true };
}

async function refresh(): Promise<HomelabStats> {
  try {
    const stats = await fetchLive();
    lastGood = stats;
    lastGoodAt = Date.now();
    downUntil = 0;
    void saveSnapshot(stats);
    return { ...stats, stale: false };
  } catch (err) {
    downUntil = Date.now() + BACKOFF_MS;
    // One short line per outage window rather than a stack trace on every request.
    console.warn(`[homelab] live stats unavailable, retrying in ${BACKOFF_MS / 1000}s:`, err instanceof Error ? (err.cause as Error)?.message ?? err.message : err);
    return fallback(err);
  }
}

/**
 * Live stats from the lab, or the last good snapshot marked `stale` when it is unreachable.
 * Throws only when the lab is down and no snapshot has ever been saved.
 */
export async function getHomelabStats(): Promise<HomelabStats> {
  const now = Date.now();
  if (lastGood && now - lastGoodAt < FRESH_MS) return { ...lastGood, stale: false };
  if (now < downUntil) return fallback(new Error("homelab offline (backing off)"));
  inflight ??= refresh().finally(() => {
    inflight = null;
  });
  return inflight;
}
