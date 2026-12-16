import type { Metadata } from "next";
import { ContactChannels } from "@/components/contact/ContactChannels";
import { ContactForm } from "@/components/contact/ContactForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHeader } from "@/components/ui/PageHeader";
import { FileText, Mail } from "lucide-react";
import Link from "next/link";
import { pageMeta, siteConfig } from "@/lib/site";

const description =
  "Contact Brian Kareithi in Nairobi, Kenya about a project, a collaboration, his work, or anything else worth discussing.";

export const metadata: Metadata = pageMeta({
  title: "Contact",
  heading: "Contact",
  description,
  path: "/contact",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  url: `${siteConfig.url}/contact`,
  name: "Contact Brian Kareithi",
  description,
  mainEntity: {
    "@type": "Person",
    "@id": `${siteConfig.url}/#person`,
    name: siteConfig.name,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    address: { "@type": "PostalAddress", addressLocality: "Nairobi", addressCountry: "KE" },
  },
};

export default function ContactPage() {
  return (
    <div id="contact" className="q-page">
      <JsonLd data={jsonLd} />
      <div className="q-wrap">
        <div className="c-layout">
          <ContactChannels />
          <ContactForm />
        </div>

        <PageHeader
          cover
          label="Contact"
          title={<>Say <em>hello</em></>}
          description="Got a project, a question, or just want to say hi? I read every message myself, and I'll get back to you within a day."
          actions={
            <>
              <a href={`mailto:${siteConfig.email}`} className="q-btn" data-solid>
                <Mail aria-hidden="true" />
                Email me
              </a>
              <Link href="/resume" className="q-btn">
                <FileText aria-hidden="true" />
                Résumé
              </Link>
            </>
          }
          facts={[
            { label: "Status", value: siteConfig.availability.open ? siteConfig.availability.label : "Booked for now", note: "Roles, contracts and collaborations" },
            { label: "Replies", value: "Within a day", note: "Every message, read by me" },
            { label: "Time zone", value: "Nairobi · UTC+3", note: "Comfortable working remotely" },
          ]}
          ticker={["Open to new work", "Full-time roles", "Contracts", "Collaborations", "Remote", "Nairobi · UTC+3", "Replies within a day"]}
        />

      </div>
    </div>
  );
}
