import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import {
  PageShell,
  PageHero,
  PageSection,
  SectionLabel,
} from "@/components/pages/page-shell";

export const metadata: Metadata = {
  title: {
    absolute: "AI Masterclass in Telangana | Practical AI Training | TGMath",
  },
  description:
    "Explore TGMath AI Masterclasses for startup founders, entrepreneurs, business leaders and MSMEs. Watch recorded sessions on practical AI applications, revenue growth, AI agents, and MSME finance.",
  alternates: {
    canonical: "/programs/ai-masterclass",
  },
  openGraph: {
    title: "AI Masterclass | Practical AI Training for Businesses | TGMath",
    description:
      "Learn how to apply artificial intelligence to business growth, automation and customer engagement through practical AI Masterclasses from TGMath.",
    url: "https://tgmath.org/programs/ai-masterclass",
    siteName: "TGMath",
    type: "website",
  },
};

const sessions = [
  {
    n: "01",
    status: "Completed",
    schedule: "Session 1",
    title: "Transform with Trust – The Practical AI Playbook for Small Business Owners",
    summary:
      "Guide MSMEs and non-tech businesses to leverage AI in marketing and GTM planning—covering AI-powered content creation, customer targeting, campaign automation, and plug-and-play workflows.",
    highlights: [
      "Simplifies marketing and outreach using AI",
      "Helps reach the right customers with precision and improved ROI",
      "Reduces dependency on large marketing teams",
      "Equips founders to execute data-driven campaigns faster",
    ],
    speaker: {
      name: "Lakshmi Narasimha Moorthy",
      role: "Co-Founder & CEO, nicheBrains | INSEAD Lecturer & Executive Coach",
      linkedin: "https://www.linkedin.com/in/lakshminarasimhamoorthyk/",
    },
    videoUrl: "https://youtu.be/W4Khl4eeWj8",
  },
  {
    n: "02",
    status: "Completed",
    schedule: "October 29th · 2:00 PM – 3:30 PM",
    title: "AI-Driven Business Growth: Leveraging AI as a Revenue Driver",
    summary:
      "Transform customer experience from an expense into a revenue engine with conversational AI—capturing leads 24/7, qualifying prospects automatically, and automating operations workflows.",
    highlights: [
      "Why 90%+ of customers prefer digital chat interaction",
      "Combining people and AI across operations automation",
      "Real case studies achieving 10–15x ROI in 30–60 days",
      "Live demonstration of AI driving lead qualification and booking",
    ],
    speaker: {
      name: "Gopi Krishna Lakkepuram",
      role: "Founder & CEO, Hyperleap AI | Ex-Microsoft, USA, India",
      linkedin: "https://www.linkedin.com/in/gopil/",
    },
    videoUrl: "https://www.youtube.com/watch?v=MlEiOxnggk8",
  },
  {
    n: "03",
    status: "Completed",
    schedule: "November 26th · 2:00 PM",
    title: "From Ideas to Agents: How to Build Your First AI Agent",
    summary:
      "Demystifying Agentic AI—exploring cognition, autonomy, memory, tool use, and feedback loops, plus a hands-on walkthrough of building and deploying AI Agents without code.",
    highlights: [
      "What AI Agents are and how they go beyond traditional chatbots",
      "Levels of agent autonomy from assistants to goal-driven systems",
      "Real-world use cases in marketing, operations, and compliance",
      "Building without code using Nagent AI’s No-Code Agent Builder",
    ],
    speaker: {
      name: "Pratap Behera",
      role: "Founder & CEO, Nagent.ai",
      linkedin: "https://www.linkedin.com/in/pratapbehera/",
    },
    videoUrl: "https://youtu.be/d1-cugXi4Yw",
  },
  {
    n: "04",
    status: "Completed",
    schedule: "January 21st, 2026 · 2:00 PM – 3:00 PM",
    title: "How MSMEs Can Use AI to Simplify Finance, Improve Cash Flow & Make Better Decisions",
    summary:
      "Learn how an AI Finance Co-Pilot supports day-to-day MSME finance operations without technical expertise—improving cash-flow visibility and automating reporting and reconciliations.",
    highlights: [
      "Improved visibility into cash flow and financial health in real time",
      "Automating reporting, reconciliations, and payment follow-ups",
      "Better decisions across pricing, expenses, inventory, and hiring",
      "A 7-day framework with ready-to-use tools and prompts",
    ],
    speaker: {
      name: "Sandeep Kunkunuru",
      role: "Co-Founder & CTO, Profintech Technologies",
      linkedin: "https://www.linkedin.com/in/sandeepkunkunuru/",
    },
    videoUrl: "https://youtu.be/EVhiZSaDHMQ",
  },
];

const faqs = [
  {
    q: "What are the AI Masterclasses about?",
    a: "They help startup founders, business leaders, and SMEs turn AI from a buzzword into a practical business tool—through real examples, live demos, and step-by-step playbooks across marketing, operations, customer experience, and finance.",
  },
  {
    q: "Who were these sessions designed for?",
    a: "Startup founders, entrepreneurs, business leaders, and MSME owners who want to apply AI practically in their business—whether you are technical or not.",
  },
  {
    q: "Do I need prior AI knowledge to follow along?",
    a: "Not at all. All four sessions were built for non-technical participants, using practical examples and user-friendly tools you can apply immediately.",
  },
  {
    q: "How can I access the masterclass sessions?",
    a: "All four completed AI Masterclass sessions are available above with direct links to watch the full session recordings on YouTube.",
  },
];

export default function AiMasterclassPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="AI Masterclasses · Resources"
        title={
          <>
            Make AI work
            <br />
            for your business.
          </>
        }
        lead="The AI Masterclasses are designed for startup founders, business leaders, and SMEs who want to make AI work for their business. No jargon, no theory—just simple, practical ways to grow faster, work smarter, and stay competitive."
      />

      <PageSection>
        <div className="max-w-3xl mb-12">
          <SectionLabel>AI Masterclasses Overview</SectionLabel>
          <h2 className="font-display text-3xl lg:text-4xl tracking-tight mb-4">
            Practical playbooks from all four sessions.
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            With real examples, expert guidance, and live demos, each session walks through
            actionable strategies for marketing, operations, agentic workflows, and MSME
            finance. Explore the completed sessions and watch each recording below.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {sessions.map((s) => (
            <div
              key={s.n}
              className="bg-background border border-foreground/10 rounded-2xl p-8 lg:p-10 flex flex-col"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <span className="font-mono text-xs text-muted-foreground">
                  Session {s.n} · {s.schedule}
                </span>
                <span className="font-mono text-[10px] tracking-widest uppercase border border-foreground/20 text-muted-foreground rounded-full px-3 py-1">
                  {s.status}
                </span>
              </div>

              <h3 className="font-display text-2xl leading-snug mb-4">{s.title}</h3>
              <p className="text-muted-foreground leading-relaxed mb-5">{s.summary}</p>

              <ul className="space-y-2 mb-6 flex-1 text-sm text-muted-foreground">
                {s.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-foreground/40 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="border-t border-foreground/10 pt-5 space-y-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground block mb-1">
                    Speaker
                  </span>
                  <a
                    href={s.speaker.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
                  >
                    {s.speaker.name}
                    <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground" />
                  </a>
                  <p className="text-xs text-muted-foreground mt-0.5">{s.speaker.role}</p>
                </div>

                <a
                  href={s.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium bg-foreground text-background px-5 py-2.5 rounded-full hover:bg-foreground/90 transition-colors group"
                >
                  Watch Session {Number(s.n)} Recording
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </PageSection>

      <PageSection className="border-b-0">
        <div className="max-w-2xl mb-12">
          <SectionLabel>Frequently asked questions</SectionLabel>
          <h2 className="font-display text-4xl lg:text-5xl tracking-tight">Good to know.</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {faqs.map((f) => (
            <div
              key={f.q}
              className="bg-background border border-foreground/10 rounded-2xl p-8"
            >
              <h3 className="font-display text-xl mb-3">{f.q}</h3>
              <p className="text-muted-foreground leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </PageSection>
    </PageShell>
  );
}
