import type { Metadata } from "next";
import { Suspense } from "react";
import { FridaySurprise } from "@/components/homelab/FridaySurprise";
import { GearInventory } from "@/components/homelab/GearInventory";
import { LabBuilds } from "@/components/homelab/LabBuilds";
import { LabStatus, type LabState } from "@/components/homelab/LabStatus";
import { LiveStats } from "@/components/homelab/LiveStats";
import { LiveStatsSkeleton } from "@/components/homelab/LiveStatsSkeleton";
import { MapPlaceholder, NetworkMap } from "@/components/homelab/NetworkMap";
import { Topology } from "@/components/homelab/Topology";
import { NextSection } from "@/components/ui/NextSection";
import { PageHeader } from "@/components/ui/PageHeader";
import { homelabServices, HUB_NAME, labMachines } from "@/data/homelab";
import { Section } from "@/components/ui/Section";
import { devicesFromStats } from "@/lib/homelab";
import { getHomelabStats } from "@/lib/homelab-server";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Homelab: 24/7 Proxmox and Network Lab",
  heading: "Homelab",
  description: "A homelab that runs 24/7: Proxmox, RAID-1 storage, a managed network and ESP32 automation, with no data lost so far.",
  path: "/homelab",
});

// Live stats are read per request; lib/homelab-server caches them and backs off when the lab is down.
export const dynamic = "force-dynamic";

/** One read per request: the three streamed parts below share it (and lib/homelab-server dedupes in-flight calls). */
const readStats = () => getHomelabStats().catch(() => null);

async function LiveMap() {
  return <NetworkMap devices={devicesFromStats(await readStats())} />;
}

async function LiveStatus() {
  const stats = await readStats();
  const state: LabState = !stats ? "offline" : stats.stale ? "stale" : "online";
  return <LabStatus state={state} />;
}

async function LiveBoard() {
  return <LiveStats initial={await readStats()} />;
}

/**
 * The page shell streams at once; the parts that need the lab's live stats fill in when it answers.
 * When the lab is down, the stats call can take its full timeout, and nothing else waits on it.
 */
export default function HomelabPage() {

  return (
    <div id="homelab" className="q-page">
      <div className="q-wrap">
        <PageHeader
          cover
          label="Homelab"
          tone="taupe"
          title={<>The lab that <em>never sleeps</em></>}
          description="Where I started and where I still learn. I broke plenty before it stayed up, and that is how I learned to keep services running."
          facts={[
            { label: "Hub", value: HUB_NAME, note: "HP Tower Server, Docker 24/7" },
            { label: "Machines", value: `${labMachines.length + 1} named nodes`, note: "Dev, test, pentest and remote control" },
            { label: "Services", value: `${homelabServices.length} self-hosted`, note: "Media, deploys and monitoring" },
            { label: "Watched by", value: "Uptime Kuma", note: "Alerts the moment something drops" },
          ]}
          jumps={[
            { href: "#live", label: "Live stats" },
            { href: "#topology", label: "Topology" },
            { href: "#gear", label: "Gear" },
            { href: "#builds", label: "Builds" },
            { href: "#friday", label: "Friday" },
          ]}
          ticker={homelabServices.map((service) => service.name)}
        />

        <div className="l-overview">
          <div className="l-map ink-slab">
            <div className="l-map-body">
              <Suspense fallback={<MapPlaceholder />}>
                <LiveMap />
              </Suspense>
            </div>
          </div>

          <Suspense fallback={<LabStatus state="checking" />}>
            <LiveStatus />
          </Suspense>
        </div>

        <Section id="live" title={<>What&apos;s running <em>right now</em></>}>
          <Suspense fallback={<LiveStatsSkeleton />}>
            <LiveBoard />
          </Suspense>
        </Section>

        <Topology />
        <GearInventory />
        <LabBuilds />

        <blockquote className="l-quote">
          <p data-split>
            Every device here serves real life: monitored, backed up and refined until it is <em>reliable.</em>
          </p>
        </blockquote>

        <Section id="friday" title={<>Is it <em>Friday</em> yet?</>}>
          <FridaySurprise />
        </Section>

        <NextSection
          links={[
            { href: "/troubleshooting", label: "Diagnostics", description: "Root-cause work from real failures." },
            { href: "/how-i-work", label: "How I work", description: "The principles behind the lab and the products." },
            { href: "/projects", label: "Selected work", description: "Where the habits ship." },
          ]}
        />
      </div>
    </div>
  );
}
