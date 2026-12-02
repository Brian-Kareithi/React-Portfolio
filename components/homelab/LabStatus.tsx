import { labStats } from "@/data/homelab";

export type LabState = "checking" | "online" | "stale" | "offline";

const STATUS_LINE: Record<LabState, string> = {
  checking: "Checking the lab…",
  online: "All systems normal",
  stale: "Power outage · showing the last reading",
  offline: "Power outage · the lab is down",
};

/** Headline numbers for the lab, under a status line that reflects what the live stats actually say. */
export function LabStatus({ state = "online" }: { state?: LabState }) {
  const down = state !== "online";
  const live = state === "checking" ? { role: "status" as const } : {};
  return (
    <section aria-label="Lab status" className="l-status">
      <p className="l-live" data-state={state} {...live}>
        <span className="live-dot" data-stale={down ? "" : undefined} aria-hidden="true" /> {STATUS_LINE[state]}
      </p>
      <dl className="l-stats">
        {labStats.map((stat) => (
          <div key={stat.label} className="l-stat">
            <dt>{stat.label}</dt>
            <dd>{stat.value}</dd>
            <dd className="l-stat-note">{stat.note}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
