import type { Metadata } from "next";
import {
  PageShell,
  PageHero,
  PageSection,
  SectionLabel,
} from "@/components/pages/page-shell";

export const metadata: Metadata = {
  title: "Terms & Conditions — TG MATH AI Centre of Excellence",
  description:
    "Terms and Conditions governing the use of the TG MATH AI Centre of Excellence website, programs, and services.",
};

const sections = [
  {
    title: "1. Acceptance of Terms",
    body: "By accessing or using the TG MATH AI Centre of Excellence website and services, you agree to comply with and be bound by these Terms and Conditions and all applicable laws of India.",
  },
  {
    title: "2. Programs, Co-Working & Tenders",
    body: "Participation in TG MATH programs (including MATH Nuage, AI Masterclass, and Co-working Space) and procurement tenders is subject to eligibility verification, formal onboarding agreements, and applicable terms published in respective program or tender documents.",
  },
  {
    title: "3. Intellectual Property",
    body: "All trademarks, logos, editorial content, and platform materials displayed on this website belong to TG MATH AI Centre of Excellence or its respective partners and may not be reproduced or redistributed without prior written permission.",
  },
  {
    title: "4. User Submissions",
    body: "You are responsible for ensuring that all information, applications, resumes, and tender documents submitted through this website are accurate, lawful, and free of infringing or malicious content.",
  },
  {
    title: "5. Governing Law & Jurisdiction",
    body: "These Terms and Conditions are governed by the laws of India, and any disputes arising in connection with them shall be subject to the exclusive jurisdiction of the courts in Hyderabad, Telangana.",
  },
];

export default function TermsAndConditionsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Legal · Terms"
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Terms & Conditions", href: "/terms-and-conditions" },
        ]}
        title={
          <>
            Terms &amp;
            <br />
            Conditions.
          </>
        }
        lead="Terms governing access to the TG MATH AI Centre of Excellence website, programs, facilities, and procurement portal."
      />

      <PageSection className="border-b-0">
        <div className="max-w-3xl space-y-12">
          <div>
            <SectionLabel>Effective 2026</SectionLabel>
            <p className="text-muted-foreground leading-relaxed">
              Please read these Terms and Conditions carefully before using our website or
              submitting applications for programs, co-working seats, careers, or tenders.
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
