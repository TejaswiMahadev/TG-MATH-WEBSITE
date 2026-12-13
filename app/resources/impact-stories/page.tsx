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
    initial: "R",
    headline: "The AI-Powered GTM Co-Founder Helping Startups Launch Faster",
    focus: "AI GTM platform",
    videoUrl: "https://www.youtube.com/shorts/gRoiWK79hgs",
  },
  {
    company: "Adya",
    initial: "A",
    headline: "Building 12,000+ AI Agent Systems Within the TG MATH Ecosystem",
    focus: "12,000+ agent systems",
    videoUrl: "https://www.youtube.com/shorts/hM9wETuHMnk",
  },
  {
    company: "Hire++",
    initial: "H",
    headline: "The AI Hiring Copilot Transforming Modern Recruitment",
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
        <div className="grid gap-6 md:grid-cols-3">
          {stories.map((story) => (
            <a
              key={story.company}
              href={story.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-background border border-foreground/10 rounded-2xl p-8 lg:p-10 group hover:border-foreground/25 hover:bg-foreground/[0.02] transition-all flex flex-col"
            >
              <div className="flex items-center justify-between gap-3 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-foreground/5 border border-foreground/10 flex items-center justify-center font-display text-lg text-foreground group-hover:bg-foreground group-hover:text-background transition-colors">
                    {story.initial}
                  </div>
                  <span className="font-display text-xl text-foreground">
                    {story.company}
                  </span>
                </div>
                <span className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase border border-foreground/15 rounded-full px-3 py-1 whitespace-nowrap">
                  {story.focus}
                </span>
              </div>

              <h2 className="font-display text-2xl leading-snug flex-1 text-foreground/90">
                {story.headline}
              </h2>

              <span className="mt-8 pt-6 border-t border-foreground/10 inline-flex items-center justify-between text-sm font-medium">
                <span>View impact story</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </a>
          ))}
        </div>
        <p className="mt-8 text-sm text-muted-foreground">
          Each story uses verified metrics only, confirmed with the company before publication.
        </p>
      </PageSection>
    </PageShell>
  );
}
