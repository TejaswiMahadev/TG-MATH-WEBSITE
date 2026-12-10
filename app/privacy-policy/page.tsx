import type { Metadata } from "next";
import {
  PageShell,
  PageHero,
  PageSection,
  SectionLabel,
} from "@/components/pages/page-shell";

export const metadata: Metadata = {
  title: "Privacy Policy — TG MATH AI Centre of Excellence",
  description:
    "Privacy Policy for TG MATH AI Centre of Excellence, detailing how we collect, use, store, and protect your personal information.",
};

const sections = [
  {
    title: "1. Information We Collect",
    body: "When you submit an enquiry, apply for incubation, co-working spaces, programs, tenders, or careers at TG MATH AI Centre of Excellence, we may collect personal and organizational details including your name, email address, phone number, organization name, startup details, and uploaded documents such as resumes or tender submissions.",
  },
  {
    title: "2. How We Use Information",
    body: "We use the information collected solely to evaluate program and co-working applications, process career applications, administer procurement tenders, respond to enquiries, and deliver ecosystem communications and services.",
  },
  {
    title: "3. Data Storage & Security",
    body: "Submitted records and documents are stored securely in access-controlled databases and encrypted cloud storage. Access to administrative records is restricted to authorized TG MATH personnel.",
  },
  {
    title: "4. Information Sharing",
    body: "TG MATH AI Centre of Excellence does not sell or rent your personal data. Information may be shared only with authorized government stakeholders (Planning Department, Government of Telangana; DST, GoI) or programme mentors/evaluators where required for programme administration or legal compliance.",
  },
  {
    title: "5. Contact & Data Requests",
    body: "To request access, correction, or deletion of your personal data, please contact us at Reachus@tgmath.org or visit our office at T-Hub, 7th Floor, Raidurgam, Knowledge City, Hyderabad 500081.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Legal · Privacy"
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Privacy Policy", href: "/privacy-policy" },
        ]}
        title={
          <>
            Privacy
            <br />
            Policy.
          </>
        }
        lead="How TG MATH AI Centre of Excellence collects, uses, and safeguards personal and organizational information."
      />

      <PageSection className="border-b-0">
        <div className="max-w-3xl space-y-12">
          <div>
            <SectionLabel>Effective 2026</SectionLabel>
            <p className="text-muted-foreground leading-relaxed">
              TG MATH AI Centre of Excellence is a not-for-profit company incorporated under
              Section 8 of the Companies Act, 2013, established by the Government of Telangana
              under the Planning Department, supported by DST, GoI (NIDHI initiative).
            </p>
          </div>

          {sections.map((section) => (
            <div key={section.title} className="pt-8 border-t border-foreground/10">
              <h2 className="font-display text-2xl lg:text-3xl mb-3">{section.title}</h2>
              <p className="text-muted-foreground leading-relaxed">{section.body}</p>
            </div>
          ))}
        </div>
      </PageSection>
    </PageShell>
  );
}
