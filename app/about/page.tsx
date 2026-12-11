import type { Metadata } from "next";
import {
  PageShell,
  PageHero,
  PageSection,
  SectionLabel,
  PrimaryLink,
  OutlineLink,
  FeatureGrid,
} from "@/components/pages/page-shell";



export const metadata: Metadata = {
  title: {
    absolute: "About TGMath | AI Innovation & Machine Learning",
  },
  description:
    "Learn about TGMath AI Centre of Excellence, established by the Government of Telangana. Discover our mission to empower AI startups, support research and accelerate AI innovation across industries.",

  alternates: {
    canonical: "/about",
  },

  openGraph: {
    title: "About TGMath | AI Innovation & Machine Learning",
    description:
      "Discover TGMath's mission, vision and role in empowering AI startups and advancing artificial intelligence innovation.",
    url: "https://tgmath.org/about",
    siteName: "TGMath",
    type: "website",
  },
};

const focusAreas = [
  {
    title: "Applied AI Venture Building",
    description:
      "Supporting AI-first founders from early prototype to enterprise-ready product through structured cohort programs like MATH Nuage.",
  },
  {
    title: "Public-Sector & Enterprise Adoption",
    description:
      "Working alongside Telangana government departments and industry leaders to identify high-impact problem statements and pilot responsible AI.",
  },
  {
    title: "Compute, Data & Research Access",
    description:
      "Lowering the capital barrier for deep-tech teams with partner cloud credits, GPU compute access, curated Data Lake datasets, and academic guidance.",
  },
  {
    title: "Talent & Community Development",
    description:
      "Hosting hands-on AI Masterclasses, hackathons, and ecosystem convenings that connect engineers, researchers, mentors, and hiring startups.",
  },
];

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="About TG MATH"
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "About", href: "/about" },
        ]}
        title={
          <>
            Telangana&apos;s dedicated
            <br />
            AI Centre of Excellence.
          </>
        }
        lead="Incorporated under Section 8 of the Companies Act, 2013, TG MATH (Telangana Machine Learning and Artificial Intelligence Technology Hub) is established by the Government of Telangana under the Planning Department and supported by DST, GoI (NIDHI initiative) to build a self-sustaining AI ecosystem from Hyderabad."
        actions={
          <>
            <PrimaryLink href="/board-of-directors">Board of Directors</PrimaryLink>
            <OutlineLink href="/programs">Explore Programs</OutlineLink>
          </>
        }
      />

      <PageSection>
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          <div>
            <SectionLabel>Institutional Mandate</SectionLabel>
            <p className="text-2xl lg:text-3xl font-display leading-snug">
              Public-purpose AI infrastructure built for real-world deployment.
            </p>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Operating from T-Hub in Hyderabad, TG MATH bridges public policy, academic
              research, and venture building. Rather than functioning as a traditional
              incubator alone, the Centre convenes government departments, global cloud
              providers, industry leaders, and early-stage founders around practical AI
              challenges.
            </p>
          </div>
          <div>
            <SectionLabel>Governance &amp; Transparency</SectionLabel>
            <p className="text-2xl lg:text-3xl font-display leading-snug">
              Constituted under G.O.Rt.No.275.
            </p>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Guided by leadership from the Government of Telangana&apos;s Planning
              Department, DST (GoI), T-Hub, and technology pioneers, TG MATH upholds open
              public-sector governance—publishing board oversight, open tenders, and
              career opportunities transparently.
            </p>
          </div>
        </div>
      </PageSection>

      <PageSection>
        <div className="max-w-2xl mb-16">
          <SectionLabel>What We Focus On</SectionLabel>
          <h2 className="font-display text-4xl lg:text-5xl tracking-tight">
            Four pillars of ecosystem execution.
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            How TG MATH turns regional AI ambition into measurable startups, pilots,
            and technical capability.
          </p>
        </div>
        <FeatureGrid items={focusAreas} columns={2} />
      </PageSection>

      <PageSection>
        <SectionLabel>At a Glance</SectionLabel>
        <div className="grid md:grid-cols-3 gap-8 pt-2">
          <div className="border-t border-foreground/15 pt-6">
            <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-2">
              Headquarters
            </div>
            <p className="font-display text-xl">T-Hub, 7th Floor</p>
            <p className="text-sm text-muted-foreground mt-1">
              Knowledge City, Raidurgam, Hyderabad 500081
            </p>
          </div>
          <div className="border-t border-foreground/15 pt-6">
            <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-2">
              Legal Structure
            </div>
            <p className="font-display text-xl">Section 8 Company</p>
            <p className="text-sm text-muted-foreground mt-1">
              Not-for-profit under the Companies Act, 2013
            </p>
          </div>
          <div className="border-t border-foreground/15 pt-6">
            <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-2">
              Institutional Backing
            </div>
            <p className="font-display text-xl">Govt. of Telangana &amp; DST</p>
            <p className="text-sm text-muted-foreground mt-1">
              Planning Department &amp; DST, GoI (NIDHI initiative)
            </p>
          </div>
        </div>
      </PageSection>

      <PageSection className="border-b-0">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div>
            <h2 className="font-display text-3xl lg:text-4xl tracking-tight max-w-xl">
              Partner with TG MATH.
            </h2>
            <p className="mt-4 text-muted-foreground max-w-xl">
              Whether you are building an AI startup, mentoring founders, or exploring
              enterprise and public-sector pilots, connect with our team.
            </p>
          </div>
          <div className="flex gap-4">
            <PrimaryLink href="/#contact">Contact us</PrimaryLink>
            <OutlineLink href="/mentors">Meet our mentors</OutlineLink>
          </div>
        </div>
      </PageSection>
    </PageShell>
  );
}
