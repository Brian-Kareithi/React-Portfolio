export interface ValuePoint {
  id: string;
  edge: string;
  benefit: string;
  proof: string;
  href: string;
}

export const valuePoints: ValuePoint[] = [
  {
    id: "full-spectrum",
    edge: "I think in systems, not just screens",
    benefit: "Before I touched React I was running cable, racking switches and fixing whatever a user had broken that day. That's still how I debug: start at the pixel, keep going until you hit the wire.",
    proof: "CCNA, a 19-device Proxmox homelab I maintain myself, and apps built in Next.js and React Native.",
    href: "/homelab",
  },
  {
    id: "security",
    edge: "Security isn't a phase I add later",
    benefit: "My first paid work was defending government systems, so I never learned to treat security as a last step before launch. It goes in with the first commit.",
    proof: "Security+, two more cybersecurity certs from Google and IBM, and two years hardening systems for Kenya's ICT Authority.",
    href: "/about",
  },
  {
    id: "shipped",
    edge: "The people using my software are real, and they tell me so",
    benefit: "At Steadfast Academy that's teachers and parents, not a ticket queue. If something's confusing, I usually hear about it within the hour.",
    proof: "Teacher and Parent portals, a mobile app, and a point-of-sale system I'm currently building for a retail client.",
    href: "/projects",
  },
  {
    id: "client-ready",
    edge: "I ask before I build",
    benefit: "Freelancing taught me that a client's budget and patience are both finite, and that a dumb question up front is cheaper than a rebuild later.",
    proof: "50+ freelance projects, and now co-founder at Thee Entity.",
    href: "/about",
  },
  {
    id: "root-cause",
    edge: "I'd rather find the cause than mute the symptom",
    benefit: "A reboot buys you an hour. Tracing the actual fault, line by line, buys you the rest of the week — so I write down what I find.",
    proof: "A five-step method I actually follow, and a homelab that's run 24/7 without losing data yet.",
    href: "/troubleshooting",
  },
];
