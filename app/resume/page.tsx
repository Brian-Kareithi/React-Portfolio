import type { Metadata } from "next";
import { ResumeBuilder } from "@/components/resume/ResumeBuilder";
import { NextSection } from "@/components/ui/NextSection";
import { PageHeader } from "@/components/ui/PageHeader";
import { resumeCertifications, resumeRoles } from "@/data/resume";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Resume, Tailored PDF by Role",
  heading: "Resume",
  description: "Download Brian Kareithi's resume as a PDF tailored to your role: full-stack, frontend, mobile, IT support or infrastructure.",
  path: "/resume",
});

export default function ResumePage() {
  return (
    <div id="resume" className="q-page">
      <div className="q-wrap">
        <PageHeader
          label="Resume"
          tone="taupe"
          title={<>One background, <em>told</em> for the role</>}
          description="Full-stack first. Pick the angle that fits, preview it here, and download it as a PDF."
          facts={[
            { label: "Angles", value: `${resumeRoles.length} roles`, note: "Full-stack, frontend, mobile, IT, infrastructure" },
            { label: "Delivered", value: "50+ projects", note: "Freelance, school systems and a startup" },
            { label: "Certified", value: `${resumeCertifications.length} certifications`, note: "Cloud, networking and security" },
            { label: "Format", value: "PDF", note: "Preview here, download in one click" },
          ]}
          ticker={resumeRoles.map((role) => role.label)}
        />

        <ResumeBuilder />

        <NextSection
          links={[
            { href: "/projects", label: "Selected work", description: "Full case studies." },
            { href: "/about", label: "About", description: "Journey, education and certifications." },
            { href: "/contact", label: "Contact", description: "Questions about any of this." },
          ]}
        />
      </div>
    </div>
  );
}
