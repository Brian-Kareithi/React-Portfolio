import type { Metadata } from "next";
import { BuiltToStandard } from "@/components/how-i-work/BuiltToStandard";
import { Capabilities } from "@/components/how-i-work/Capabilities";
import { DeliverySteps } from "@/components/how-i-work/DeliverySteps";
import { Principles } from "@/components/how-i-work/Principles";
import { StackLayers } from "@/components/how-i-work/StackLayers";
import { Toolbox } from "@/components/how-i-work/Toolbox";
import { ValuePoints } from "@/components/how-i-work/ValuePoints";
import { NextSection } from "@/components/ui/NextSection";
import { PageHeader } from "@/components/ui/PageHeader";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "How I Work: From Idea to Production",
  heading: "How I Work",
  description: "How Brian Kareithi builds software: his principles, his stack by layer, and the six steps from idea to production.",
  path: "/how-i-work",
});

export default function HowIWorkPage() {
  return (
    <div id="how-i-work">
      <div className="q-page">
        <div className="q-wrap">
          <PageHeader
            cover
            label="How I work"
            tone="violet"
            title={<>How I <em>deliver</em></>}
            description="What I bring to a project, the principles behind it, my stack by layer, and the path from an idea to production."
            actions={
              <Link href="/projects" className="q-btn" data-solid>
                See it in practice
                <ArrowRight aria-hidden="true" />
              </Link>
            }
            facts={[
              { label: "Frontend", value: "Next.js · React", note: "TypeScript, Tailwind CSS" },
              { label: "Mobile", value: "React Native · Kotlin", note: "Expo, Jetpack Compose" },
              { label: "Backend", value: "NestJS · Node.js", note: "PostgreSQL, Firebase" },
              { label: "Infrastructure", value: "Docker · Proxmox", note: "Linux, AWS, Azure" },
            ]}
            jumps={[
              { href: "#reasons", label: "What I bring" },
              { href: "#principles", label: "Principles" },
              { href: "#layers", label: "Stack layers" },
              { href: "#delivery-title", label: "Delivery" },
              { href: "#standards", label: "Standards" },
              { href: "#capabilities", label: "Capabilities" },
              { href: "#toolbox", label: "Toolbox" },
            ]}
            ticker={["Next.js", "React", "TypeScript", "React Native", "Kotlin", "NestJS", "Node.js", "PostgreSQL", "Firebase", "Docker", "Proxmox", "Linux"]}
          />
          <ValuePoints />
          <Principles />
          <StackLayers />
        </div>

        <DeliverySteps />

        <div className="q-wrap">
          <BuiltToStandard />
          <Capabilities />
          <Toolbox />

          <NextSection
            links={[
              { href: "/projects", label: "Selected work", description: "Case studies and live demos." },
              { href: "/troubleshooting", label: "Diagnostics", description: "How I find root causes." },
              { href: "/homelab", label: "Homelab", description: "The infrastructure I run 24/7." },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
