import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageShell, PageHero, PageSection } from "@/components/pages/page-shell";


export const metadata: Metadata = {
  title: {
    absolute: "AI & Startup Programs | TGMath",
  },
  description:
    "Explore TG MATH's flagship Nuage virtual incubation program for AI, machine learning, and deep-tech startups.",
  alternates: {
    canonical: "/programs",
  },
  openGraph: {
    title: "AI & Startup Programs | TGMath",
    description:
      "Discover TG MATH's Nuage virtual incubation program for AI startups.",
    url: "https://tgmath.org/programs",
    siteName: "TGMath",
    type: "website",
  },
};


const programs = [
  {
    name: "Nuage",
    tag: "Virtual Incubation",
    description:
      "Build, validate, and scale your AI startup—virtually. Access guidance, resources, and ecosystem connections to help your startup progress.",
    href: "/programs/nuage",
  },
  {
    id: "ignite",
    name: "Ignite",
    tag: "Program",
    description: "Idea-to-PoC accelerator: validate your AI idea, find the right people and build it.",
    href: "/programs/ignite",
  },
  {
    id: "ai-impact-challenge",
    name: "AI Impact Challenge",
    tag: "Challenge",
    description: "Choose a real problem from government or industry and build a Proof of Concept.",
    href: "/programs/ai-impact-challenge",
  },
];

export default function ProgramsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Programs"
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Programs", href: "/programs" },
        ]}
        title={
          <>
            One ecosystem.
            <br />
            Many ways to grow.
          </>
        }
        lead="Through Nuage, TG MATH's virtual incubation program, founders move from experimentation to implementation and growth."
      />

      <PageSection className="border-b-0">
        <div className="grid gap-px bg-foreground/10 md:grid-cols-3">
          {programs.map((program, idx) => (
            <a
              key={program.name}
              id={program.id}
              href={program.href}
              className="scroll-mt-40 bg-background p-8 lg:p-12 group hover:bg-foreground/[0.02] transition-colors flex flex-col"
            >
              <div className="flex items-center justify-between mb-8">
                <span className="font-mono text-xs text-muted-foreground">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
                  {program.tag}
                </span>
              </div>
              <h2 className="font-display text-3xl lg:text-4xl mb-4">{program.name}</h2>
              <p className="text-muted-foreground leading-relaxed flex-1">{program.description}</p>
              {program.href && (
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium group-hover:gap-3 transition-all">
                  Learn more
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              )}
            </a>
          ))}
        </div>
      </PageSection>
    </PageShell>
  );
}
