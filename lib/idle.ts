type IdleWindow = Window & {
  requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
  cancelIdleCallback?: (id: number) => void;
};

/**
 * Runs `cb` once the page has loaded and the main thread is idle (or after `timeout` ms of waiting
 * for idle), so heavy work like a WebGL scene never competes with the first paint. Returns a cancel.
 */
export function afterIdle(cb: () => void, timeout = 2000): () => void {
  const w = window as IdleWindow;
  let idleId: number | undefined;
  let timerId: number | undefined;
  const schedule = () => {
    if (w.requestIdleCallback) idleId = w.requestIdleCallback(cb, { timeout });
    else timerId = window.setTimeout(cb, 300);
  };
  if (document.readyState === "complete") schedule();
  else window.addEventListener("load", schedule, { once: true });
  return () => {
    window.removeEventListener("load", schedule);
    if (idleId !== undefined) w.cancelIdleCallback?.(idleId);
    if (timerId !== undefined) clearTimeout(timerId);
  };
}
