import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageShell, PageHero, PageSection } from "@/components/pages/page-shell";

export const metadata: Metadata = {
  title: "Watch Stories — MATH at T-Hub",
  description:
    "Watch how startups in the TG MATH ecosystem are using AI and collaboration to build solutions and grow.",
};

const stories = [
  {
    company: "Rava AI",
    headline: "The AI-powered GTM co-founder helping startups launch faster.",
    focus: "AI GTM platform",
    videoUrl: "https://www.youtube.com/shorts/gRoiWK79hgs",
  },
  {
    company: "Adya",
    headline: "How Adya built 12,000+ AI agent systems with T-Hub.",
    focus: "12,000+ agent systems",
    videoUrl: "https://www.youtube.com/shorts/hM9wETuHMnk",
  },
  {
    company: "Hire++",
    headline: "The AI hiring copilot transforming recruitment.",
    focus: "AI hiring copilot",
    videoUrl: "https://www.youtube.com/shorts/Nx-mAfz8hZY",
  },
];

export default function ImpactStoriesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Watch Stories"
        title={
          <>
            Watch
            <br />
            stories.
          </>
        }
        lead="Watch how startups in the TG MATH ecosystem are using technology and collaboration to build solutions and grow."
      />

      <PageSection className="border-b-0">
        <div className="grid gap-px bg-foreground/10 md:grid-cols-3">
          {stories.map((story, idx) => (
            <a
              key={story.company}
              href={story.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-background p-8 lg:p-10 group hover:bg-foreground/[0.02] transition-colors flex flex-col"
            >
              <div className="flex items-center justify-between mb-8">
                <span className="font-mono text-xs text-muted-foreground">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
                  {story.focus}
                </span>
              </div>
              <p className="text-sm text-muted-foreground mb-2">{story.company}</p>
              <h2 className="font-display text-2xl lg:text-3xl leading-snug flex-1">
                {story.headline}
              </h2>
              <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium group-hover:gap-3 transition-all">
                Watch story
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </a>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted-foreground">
          Each story uses verified metrics only, confirmed with the company before publication.
        </p>
      </PageSection>
    </PageShell>
  );
}
