export const currentRole = {
  role: "IT Support / Frontend Development",
  company: "Steadfast Academy",
  period: "2025 - Present",
  summary: "I build and support the systems a school runs on day to day — report cards, parent logins, the works. When something breaks at 7am before the gates open, that's mine to fix.",
  duties: [
    "Teacher and Parent portals (Next.js, React)",
    "Parent mobile app (Expo / React Native)",
    "Frontend integration with backend APIs",
    "School information systems",
    "User support and troubleshooting",
    "IT infrastructure support",
  ],
};

export type TimelineCategory = "education" | "certification" | "professional" | "entrepreneurial";

export interface TimelineItem {
  title: string;
  institution: string;
  period: string;
  year: number;
  description: string;
  category: TimelineCategory;
  metrics?: string[];
}

export const timelineCategories: Record<TimelineCategory, { label: string; tag: string }> = {
  education: { label: "Education", tag: "Education" },
  certification: { label: "Certifications", tag: "Certification" },
  professional: { label: "Professional", tag: "Professional" },
  entrepreneurial: { label: "Entrepreneurial", tag: "Founder" },
};

/** Entries after this year are shown as "Next". */
export const TIMELINE_CURRENT_YEAR = 2025;

export const timeline: TimelineItem[] = [
  { title: "KCPE Certificate", institution: "Lily Academy", period: "2013 - 2016", year: 2013, category: "education", description: "Primary school — distinction in maths and the sciences.", metrics: ["Distinction in STEM subjects"] },
  { title: "KCSE, Science & Technology", institution: "Thika High School", period: "2017 - 2020", year: 2017, category: "education", description: "Secondary school, science and technology track.", metrics: ["STEM specialization", "Science competitions"] },
  { title: "BSc Information Technology", institution: "Umma University", period: "Graduated", year: 2021, category: "education", description: "A BSc in IT, leaning toward cybersecurity by the end of it.", metrics: ["Cybersecurity Club leadership", "AI/ML research focus"] },
  { title: "Microsoft Azure Fundamentals", institution: "Microsoft", period: "2022", year: 2022, category: "certification", description: "Cloud concepts and core Azure services." },
  { title: "CompTIA Security+", institution: "CompTIA", period: "2022", year: 2022, category: "certification", description: "Baseline cybersecurity skills and risk management." },
  { title: "AWS Cloud Practitioner", institution: "Amazon Web Services", period: "2023", year: 2023, category: "certification", description: "AWS cloud concepts, architecture and cost." },
  { title: "Google Cybersecurity Professional", institution: "Google", period: "2023", year: 2023, category: "certification", description: "Threat detection and security operations." },
  { title: "CCNA", institution: "Cisco", period: "2023", year: 2023, category: "certification", description: "Network fundamentals and network security." },
  { title: "IBM Cybersecurity Analyst", institution: "IBM", period: "2024", year: 2024, category: "certification", description: "Threat intelligence and enterprise security management." },
  { title: "Information Security Specialist", institution: "ICT Authority of Kenya", period: "2022 - 2024", year: 2022, category: "professional", description: "Keeping internal government systems patched, watched and recoverable.", metrics: ["Security hardening", "Incident monitoring and response", "Vulnerability assessment and fixes"] },
  { title: "Freelance Full-Stack Developer", institution: "Fiverr & Upwork", period: "2022 - 2024", year: 2022, category: "professional", description: "Web apps for whoever hired me, scoped and shipped one client at a time.", metrics: ["50+ small to mid-sized projects", "Consistently positive client feedback"] },
  { title: "IT Support / Frontend Development", institution: "Steadfast Academy", period: "2025 - Present", year: 2025, category: "professional", description: "Teacher, Parent, Library and HR portals, two mobile apps, and whatever IT fire needs putting out that day.", metrics: ["Teacher, Parent, Library & HR portals (Next.js, React)", "Parent app (Expo) and Super Admin app (Kotlin)", "School information systems"] },
  { title: "Co-Founder & Backend Developer", institution: "Thee Entity Limited", period: "2025 - Present", year: 2025, category: "entrepreneurial", description: "A small studio I co-founded, building cloud-native products for other people's ideas.", metrics: ["Cloud-native architecture", "Automated deployment pipeline", "Infrastructure on a lean budget"] },
  { title: "Cybersecurity Leadership", institution: "Future Focus", period: "2026 & Beyond", year: 2026, category: "professional", description: "Next: lead security initiatives and mentor newcomers.", metrics: ["Enterprise security leadership", "Open-source contribution", "Mentorship"] },
];

export const closingNotes = [
  { title: "I adapt fast", desc: "Government contracts, freelance clients, a school, a startup I co-founded — four very different rooms, and I had to read each one quickly." },
  { title: "It's one skill set, not four", desc: "People ask if I'm a developer, a network guy, or \"the security person.\" Doing one just makes me better at the other three." },
  { title: "Still learning, on purpose", desc: "Six certifications since 2022, and a homelab I keep rebuilding by hand whenever I want to actually understand something." },
];
