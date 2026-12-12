import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageShell, PageHero, PageSection } from "@/components/pages/page-shell";

export const metadata: Metadata = {
  title: "Impact Stories — TG MATH",
  description:
    "Explore startup success journeys and see how AI-first startups in the TG MATH ecosystem build, scale, and transform industries.",
};

const stories = [
  {
    company: "Rava AI",
    headline: "Rava AI: The AI-Powered GTM Co-Founder Helping Startups Launch Faster",
    focus: "AI GTM platform",
    videoUrl: "https://www.youtube.com/shorts/gRoiWK79hgs",
  },
  {
    company: "Adya",
    headline: "How Adya Built 12,000+ AI Agent Systems | TG MATH",
    focus: "12,000+ agent systems",
    videoUrl: "https://www.youtube.com/shorts/hM9wETuHMnk",
  },
  {
    company: "Hire++",
    headline: "Hireplusplus (Hire++): The AI Hiring Copilot Transforming Recruitment",
    focus: "AI hiring copilot",
    videoUrl: "https://www.youtube.com/shorts/Nx-mAfz8hZY",
  },
];

export default function ImpactStoriesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Impact Stories"
        title={
          <>
            Impact
            <br />
            stories.
          </>
        }
        lead="Startup success journeys from the TG MATH ecosystem—highlighting how AI-first founders leverage compute, mentorship, and data infrastructure to build real-world solutions."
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
                View impact story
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
