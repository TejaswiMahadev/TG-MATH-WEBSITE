import type { Metadata } from "next";
import { PageShell } from "@/components/pages/page-shell";
import { IgniteContent } from "./content";

export const metadata: Metadata = {
  title: { absolute: "Ignite: Idea-to-PoC Accelerator | TGMath" },
  description: "Ignite helps you take an AI idea to a Proof of Concept with mentors, collaborators and technical guidance.",
  alternates: { canonical: "/programs/ignite" },
};

export default function IgnitePage() {
  return (
    <PageShell>
      <IgniteContent />
    </PageShell>
  );
}
