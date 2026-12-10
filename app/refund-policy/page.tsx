import type { Metadata } from "next";
import {
  PageShell,
  PageHero,
  PageSection,
  SectionLabel,
} from "@/components/pages/page-shell";

export const metadata: Metadata = {
  title: "Refund Policy — TG MATH AI Centre of Excellence",
  description:
    "Refund and cancellation policy for TG MATH AI Centre of Excellence programs, co-working memberships, events, and services.",
};

const sections = [
  {
    title: "1. Program & Cohort Fees",
    body: "Fees paid towards acceleration or cohort programs (such as MATH Nuage or AI Masterclasses) are generally non-refundable once the cohort or programme has commenced, except where a programme is cancelled or rescheduled by TG MATH.",
  },
  {
    title: "2. Co-Working Space & Facility Bookings",
    body: "Cancellations or seat modifications for co-working plans are governed by the executed workspace agreement. Security deposits, where applicable, are refunded upon completion of exit formalities and clearance of dues.",
  },
  {
    title: "3. Event Registrations & Tender Fees",
    body: "Event ticket fees and tender processing fees (if any) are non-refundable unless the event or tender is withdrawn by TG MATH prior to execution.",
  },
  {
    title: "4. Duplicate or Erroneous Transactions",
    body: "In the event of a duplicate payment or technical transaction error, please write to Reachus@tgmath.org within 7 business days with your transaction reference number. Verified refunds are processed to the original payment method within 10–14 working days.",
  },
];

export default function RefundPolicyPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Legal · Refunds"
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Refund Policy", href: "/refund-policy" },
        ]}
        title={
          <>
            Refund
            <br />
            Policy.
          </>
        }
        lead="Guidelines for cancellations, fee adjustments, and refunds across TG MATH programs, co-working spaces, and events."
      />

      <PageSection className="border-b-0">
        <div className="max-w-3xl space-y-12">
          <div>
            <SectionLabel>Effective 2026</SectionLabel>
            <p className="text-muted-foreground leading-relaxed">
              This policy outlines how TG MATH AI Centre of Excellence handles cancellations,
              duplicate payments, and refund requests.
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
