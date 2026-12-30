import type { Metadata } from "next";
import { PageShell } from "@/components/pages/page-shell";
import { ChallengeContent } from "./content";

export const metadata: Metadata = {
  title: { absolute: "AI Impact Challenge | TGMath" },
  description: "Choose a real problem from government or industry, build a Proof of Concept and put your AI skills to work.",
  alternates: { canonical: "/programs/ai-impact-challenge" },
};

export default function ChallengePage() {
  return (
    <PageShell>
      <ChallengeContent />
    </PageShell>
  );
}
