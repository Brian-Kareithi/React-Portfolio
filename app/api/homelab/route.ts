import { NextResponse } from "next/server";
import { getHomelabStats } from "@/lib/homelab-server";

// Rendered per request: the stats module caches and backs off on its own, and a build-time
// prerender would freeze whatever the lab looked like (or failed to say) during the build.
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const stats = await getHomelabStats();
    return NextResponse.json(stats, {
      headers: { "Cache-Control": "public, s-maxage=30, stale-while-revalidate=60" },
    });
  } catch {
    // 200 rather than 503: the lab being down is an expected state, not a site error, and a 5xx
    // would print a red console error on every page (the footer reads this). Clients check `system`.
    return NextResponse.json({ offline: true }, { headers: { "Cache-Control": "no-store" } });
  }
}
