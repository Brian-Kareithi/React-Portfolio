import type { Metadata } from "next";
import { CaseStudySelectionProvider } from "@/components/projects/CaseStudySelection";
import { FilmStrip } from "@/components/projects/FilmStrip";
import { GithubStats } from "@/components/projects/GithubStats";
import { NowBuilding } from "@/components/projects/NowBuilding";
import { ProjectArchive } from "@/components/projects/ProjectArchive";
import { ProjectCarousel } from "@/components/projects/ProjectCarousel";
import { SelectedCaseStudy } from "@/components/projects/SelectedCaseStudy";
import { ThisPortfolio } from "@/components/projects/ThisPortfolio";
import { JsonLd } from "@/components/seo/JsonLd";
import { NextSection } from "@/components/ui/NextSection";
import { PageHeader } from "@/components/ui/PageHeader";
import { ArrowUpRight, Github } from "lucide-react";
import { currentProject } from "@/data/current-project";
import { caseStudies } from "@/data/projects";
import { pageMeta, siteConfig } from "@/lib/site";

const description = `${caseStudies.length} case studies, from school portals and native Android apps to point of sale and road safety, each with the problem, architecture and my part.`;

export const metadata: Metadata = pageMeta({
  title: "Selected Work: Web and Mobile Projects",
  heading: "Selected Work",
  description,
  path: "/projects",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${siteConfig.url}/projects#page`,
  url: `${siteConfig.url}/projects`,
  name: "Selected Work | Brian Kareithi",
  description,
  author: { "@id": `${siteConfig.url}/#person` },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: caseStudies.map((study, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "SoftwareApplication",
        name: study.title,
        description: study.tagline,
        abstract: study.problem,
        creator: { "@id": `${siteConfig.url}/#person` },
        keywords: study.stack.join(", "),
        applicationCategory: study.stack.includes("Kotlin") ? "MobileApplication" : "WebApplication",
        operatingSystem: study.stack.includes("Kotlin") ? "Android" : "Web",
        url: study.access.demo ?? `${siteConfig.url}/projects#${study.id}`,
        ...(study.access.repo ? { codeRepository: study.access.repo } : {}),
        ...(study.screenshot ? { image: `${siteConfig.url}${study.screenshot.src}` } : {}),
      },
    })),
  },
};

/** Case studies with a live demo, plus this site. */
const liveCount = caseStudies.filter((c) => c.access.demo).length + 1;

export default function ProjectsPage() {
  return (
    <div id="projects" className="q-page">
      <JsonLd data={jsonLd} />
      <CaseStudySelectionProvider>
        <div className="q-wrap">
          <PageHeader
            cover
            label="Selected work"
            tone="black"
            title={<>Built to be <em>used</em></>}
            description={`${caseStudies.length} projects, each told as the problem, what I built, my part in it, and the design behind it. Smaller builds sit in the archive.`}
            actions={
              <a href={siteConfig.github} target="_blank" rel="noopener noreferrer" className="q-btn">
                <Github aria-hidden="true" />
                GitHub
                <ArrowUpRight aria-hidden="true" />
              </a>
            }
            facts={[
              { label: "Case studies", value: caseStudies.length, note: "Problem, architecture and my part" },
              { label: "Live demos", value: liveCount, note: "Try them, not just read about them" },
              { label: "Building now", value: currentProject.title, note: currentProject.titleAccent },
              { label: "Built with", value: "Next.js · NestJS · Kotlin", note: "Plus Expo, Firebase and PostgreSQL" },
            ]}
            jumps={[
              { href: "#now-building", label: "Building now" },
              { href: "#case-detail", label: "Case studies" },
              { href: "#archive", label: "Archive" },
            ]}
            ticker={caseStudies.map((study) => study.title)}
          />
          <ProjectCarousel />
          <NowBuilding />
        </div>

        <div className="p-strip">
          <FilmStrip frames={currentProject.screens} label="Point of sale screens" />
        </div>

        <div className="q-wrap">
          <SelectedCaseStudy />
          <ThisPortfolio />
          <ProjectArchive />
          <GithubStats />

          <NextSection
            links={[
              { href: "/how-i-work", label: "How I work", description: "The process behind these builds." },
              { href: "/homelab", label: "Homelab", description: "The infrastructure under them." },
              { href: "/about", label: "About", description: "The path that led here." },
            ]}
          />
        </div>
      </CaseStudySelectionProvider>
    </div>
  );
}
