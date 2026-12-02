import type { Metadata } from "next";
import { ClosingNotes } from "@/components/about/ClosingNotes";
import { CurrentRole } from "@/components/about/CurrentRole";
import { Origin } from "@/components/about/Origin";
import { Testimonials } from "@/components/about/Testimonials";
import { Timeline } from "@/components/about/Timeline";
import { JsonLd } from "@/components/seo/JsonLd";
import { NextSection } from "@/components/ui/NextSection";
import { PageHeader } from "@/components/ui/PageHeader";
import { ArrowRight, FileText } from "lucide-react";
import Link from "next/link";
import { resumeCertifications, resumeEducation } from "@/data/resume";
import { testimonials } from "@/data/testimonials";
import { pageMeta, siteConfig } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "About Brian: Full-Stack Developer in Kenya",
  heading: "About",
  description: "BSc in IT, six security and cloud certifications, public-sector security work, 50+ freelance projects and a startup co-founded in Nairobi.",
  path: "/about",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${siteConfig.url}/about`,
  name: "About Brian Kareithi",
  mainEntity: {
    "@type": "Person",
    "@id": `${siteConfig.url}/#person`,
    name: siteConfig.name,
    jobTitle: siteConfig.role,
    image: siteConfig.ogImage,
    worksFor: { "@type": "EducationalOrganization", name: "Steadfast Academy" },
    alumniOf: { "@type": "CollegeOrUniversity", name: resumeEducation.institution },
    hasCredential: resumeCertifications.map((name) => ({
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "certification",
      name,
    })),
    sameAs: [siteConfig.github, siteConfig.linkedin],
  },
};

export default function AboutPage() {
  return (
    <div id="about" className="q-page">
      <JsonLd data={jsonLd} />
      <div className="q-wrap">
        <PageHeader
          cover
          label="Journey"
          title={<>How I <em>got here</em></>}
          description="From a science classroom to government security, fifty-plus client projects, a startup and live systems at a school."
          actions={
            <>
              <Link href="/resume" className="q-btn" data-solid>
                <FileText aria-hidden="true" />
                Résumé
              </Link>
              <Link href="/contact" className="q-btn">
                Get in touch
                <ArrowRight aria-hidden="true" />
              </Link>
            </>
          }
          facts={[
            { label: "Now", value: "Steadfast Academy", note: "IT support and frontend · 2025 to now" },
            { label: "Also", value: "Thee Entity Limited", note: "Co-founder, backend · 2025 to now" },
            { label: "Before", value: "ICT Authority of Kenya", note: "Information security · 2022 to 2024" },
            { label: "Certified", value: `${resumeCertifications.length} certifications`, note: "Azure, Security+, AWS, CCNA and more" },
          ]}
          jumps={[
            { href: "#origin-title", label: "Where it started" },
            { href: "#now-title", label: "Now" },
            { href: "#chapters-title", label: "Chapters" },
            ...(testimonials.length ? [{ href: "#testimonials" as const, label: "Testimonials" }] : []),
          ]}
          ticker={["Nairobi, Kenya", "BSc IT, Umma University", "ICT Authority of Kenya", "Fiverr & Upwork", "Steadfast Academy", "Thee Entity Limited", "Azure", "Security+", "AWS", "CCNA"]}
        />

        <Origin />

        <CurrentRole />
        <Timeline />
        <ClosingNotes />

        <Testimonials />

        <NextSection
          links={[
            { href: "/how-i-work", label: "How I work", description: "How I take an idea to production." },
            { href: "/projects", label: "Selected work", description: "What I shipped and who uses it." },
            { href: "/resume", label: "Resume", description: "This path, as a PDF." },
          ]}
        />
      </div>
    </div>
  );
}
