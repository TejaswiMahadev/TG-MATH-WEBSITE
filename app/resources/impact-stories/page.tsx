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
    image: "/ravaai.jpeg",
    headline: "The AI-Powered GTM Co-Founder Helping Startups Launch Faster",
    focus: "AI GTM platform",
    videoUrl: "https://www.youtube.com/shorts/gRoiWK79hgs",
  },
  {
    company: "Adya",
    image: "/adyaai.jpeg",
    headline: "Building 12,000+ AI Agent Systems Within the TG MATH Ecosystem",
    focus: "12,000+ agent systems",
    videoUrl: "https://www.youtube.com/shorts/hM9wETuHMnk",
  },
  {
    company: "Hire++",
    image: "/hire==.jpeg",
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
              className="bg-background border border-foreground/10 rounded-2xl p-6 lg:p-8 group hover:border-foreground/25 hover:bg-foreground/[0.02] transition-all flex flex-col"
            >
              <div className="aspect-[16/10] w-full overflow-hidden rounded-xl mb-6 bg-foreground/[0.03] border border-foreground/10 flex items-center justify-center p-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={story.image}
                  alt={story.company}
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="font-display text-xl text-foreground">
                  {story.company}
                </span>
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
