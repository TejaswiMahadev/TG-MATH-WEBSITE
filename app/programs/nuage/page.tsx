import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Check, ChevronDown } from "lucide-react";
import {
  PageShell,
  PageHero,
  PageSection,
  SectionLabel,
  PrimaryLink,
  OutlineLink,
  FeatureGrid,
} from "@/components/pages/page-shell";
import { ApplicationForm } from "@/components/co-working/application-form";


export const metadata: Metadata = {
  title: {
    absolute: "Nuage | Virtual AI Startup Incubation Program",
  },
  description:
    "Explore Nuage, a virtual incubation program for AI, machine learning and deep-tech startups. Access expert mentorship, technology resources, investor exposure and startup ecosystem connections.",
  alternates: {
    canonical: "/programs/nuage",
  },
  openGraph: {
    title: "Nuage | Virtual AI Startup Incubation Program",
    description:
      "Build, validate and scale your AI startup with virtual incubation, expert mentorship, technology resources and investor connections from Nuage.",
    url: "https://tgmath.org/programs/nuage",
    siteName: "TGMath",
    type: "website",
  },
};


const whyNuage = [
  {
    title: "Cutting-Edge Resources",
    description:
      "Access AI/ML tools, cloud computing, specialized frameworks, and technology infrastructure to support development and deployment.",
  },
  {
    title: "Expert Guidance",
    description:
      "Receive mentorship on product strategy, technical implementation, market positioning, and fundraising.",
  },
  {
    title: "Funding & Investor Exposure",
    description:
      "Present your progress through pitch sessions and demo days and connect with potential investors.",
  },
  {
    title: "A Vibrant Community",
    description:
      "Connect with entrepreneurs, investors, mentors, and industry experts to share knowledge and build relationships.",
  },
];

const offerings = [
  {
    title: "Expert Mentorship & Guidance",
    description:
      "Personalized support in product strategy, technical implementation, market positioning, and fundraising.",
  },
  {
    title: "Technology Resources & Infrastructure",
    description:
      "AI/ML tools, cloud resources, specialized frameworks, and hardware to support experimentation and development.",
  },
  {
    title: "Learning & Skill Development",
    description:
      "Build knowledge in AI/ML, entrepreneurship, product development, and business strategy through workshops and hands-on learning.",
  },
  {
    title: "Networking & Community",
    description:
      "Connect with entrepreneurs, investors, and industry experts across the innovation ecosystem.",
  },
  {
    title: "Investor Exposure",
    description:
      "Showcase your startup through pitch sessions, investor meetings, and demo days.",
  },
];

const outcomes = [
  { label: "Product refinement", detail: "Develop and improve your product or service with guidance and support." },
  { label: "Funding access", detail: "Opportunities to pitch to investors and pursue funding for growth." },
  { label: "Visibility", detail: "Build awareness within the startup ecosystem through showcases and pitch sessions." },
  { label: "Validation & credibility", detail: "Gain ecosystem validation through program participation." },
  { label: "Pilot opportunities", detail: "Explore pilots to test solutions, gather feedback, and establish credibility." },
  { label: "Business strategy", detail: "Strengthen go-to-market plans, revenue models, and competitive positioning." },
  { label: "Network expansion", detail: "Build connections with mentors, advisors, investors, and founders." },
  { label: "Partnerships", detail: "Explore strategic collaborations with established organizations." },
];

const eligibility = [
  { label: "Stage-agnostic growth", detail: "Startups at different stages of development." },
  { label: "Scalable solutions", detail: "Products with significant market potential and a path to sustainable growth." },
  { label: "Technical depth", detail: "Strong technology foundations, preferably leveraging advanced AI/ML." },
  { label: "Active technical engagement", detail: "Commitment from the CTO or key technical leaders to participate." },
];

const process = [
  "Complete the online application form.",
  "The selection committee reviews applications.",
  "Shortlisted startups are invited for interviews.",
  "Selected applicants receive an acceptance notification.",
];

const faqs: { q: string; a: ReactNode }[] = [
  {
    q: "Is there any fee to join this Nuage flagship program?",
    a: "Yes, the fee to join the Nuage program is Rs. 100,000/- plus GST (18%), which comes up to Rs. 118,000/-.",
  },
  {
    q: "Can I join the program even if I am not headquartered in Hyderabad?",
    a: "Yes, you can still join the program as it is a 12-month virtual program.",
  },
  {
    q: "What stage of startup is selected for this program?",
    a: "We consider startups at all stages. Our goal is to give hand-held support to each startup based on their requirements.",
  },
  {
    q: "Can startups that are not yet registered also apply?",
    a: "Yes, you can still apply for this program.",
  },
  {
    q: "What does the program include?",
    a: "We focus on the startup's needs and coordinate tailored support, including mentoring, workshops, networking, technical infrastructure and getting them funding ready.",
  },
  {
    q: "What is the technical support that I get after joining this program?",
    a: "You will get technical infrastructure from Google, AWS and Microsoft Azure, and GPU support from E2E and Pi-Data.",
  },
  {
    q: "How can I connect with the relevant person for more details regarding the program?",
    a: (
      <>
        You can reach out through{" "}
        <a href="/#contact" className="underline underline-offset-4 hover:text-foreground">
          Contact us
        </a>{" "}
        for more details. Our program team will guide you throughout your application. You
        will be assigned a POC once you apply for the program, and your POC will help you
        with all the support.
      </>
    ),
  },
];

export default function NuagePage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Nuage · Virtual Incubation"
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Programs", href: "/programs" },
          { name: "Nuage", href: "/programs/nuage" },
        ]}
        title={
          <>
            Build, validate, and scale
            <br />
            your AI startup—virtually.
          </>
        }
        lead="Nuage provides a virtual incubation platform for entrepreneurs building machine learning, artificial intelligence, and deep-tech solutions. Access guidance, resources, and ecosystem connections to help your startup progress."
        actions={<PrimaryLink href="#apply">Apply now</PrimaryLink>}
      />

      <PageSection>
        <div className="max-w-2xl mb-16">
          <SectionLabel>Why choose Nuage</SectionLabel>
          <h2 className="font-display text-4xl lg:text-5xl tracking-tight">
            Everything you need, wherever you are.
          </h2>
        </div>
        <FeatureGrid items={whyNuage} columns={4} />
      </PageSection>

      <PageSection>
        <div className="max-w-2xl mb-16">
          <SectionLabel>Program offerings</SectionLabel>
          <h2 className="font-display text-4xl lg:text-5xl tracking-tight">
            Support across every dimension.
          </h2>
        </div>
        <FeatureGrid items={offerings} columns={3} />
      </PageSection>

      <PageSection>
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          <div>
            <SectionLabel>Expected outcomes</SectionLabel>
            <ul className="space-y-6">
              {outcomes.map((item) => (
                <li key={item.label} className="flex gap-4">
                  <Check className="w-5 h-5 mt-0.5 shrink-0" />
                  <span>
                    <span className="font-medium">{item.label}:</span>{" "}
                    <span className="text-muted-foreground">{item.detail}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionLabel>Eligibility — who we&apos;re looking for</SectionLabel>
            <ul className="space-y-6 mb-12">
              {eligibility.map((item) => (
                <li key={item.label} className="flex gap-4">
                  <Check className="w-5 h-5 mt-0.5 shrink-0" />
                  <span>
                    <span className="font-medium">{item.label}:</span>{" "}
                    <span className="text-muted-foreground">{item.detail}</span>
                  </span>
                </li>
              ))}
            </ul>

            <SectionLabel>Application process</SectionLabel>
            <ol className="space-y-4">
              {process.map((step, idx) => (
                <li key={step} className="flex gap-4">
                  <span className="font-mono text-xs text-muted-foreground mt-1">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="text-muted-foreground">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </PageSection>

      <PageSection>
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionLabel>FAQs</SectionLabel>
            <h2 className="font-display text-4xl lg:text-5xl tracking-tight">
              Frequently asked questions.
            </h2>
          </div>
          <div className="lg:col-span-8 divide-y divide-foreground/10 border-y border-foreground/10">
            {faqs.map((item, idx) => (
              <details key={item.q} open={idx === 0} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
                  <span className="font-display text-base lg:text-lg leading-snug">{item.q}</span>
                  <ChevronDown className="w-4 h-4 shrink-0 text-muted-foreground transition-transform duration-300 group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-sm lg:text-base text-muted-foreground leading-relaxed pr-8">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </PageSection>

      <PageSection id="apply" className="border-b-0">
        <div className="max-w-2xl mb-12">
          <SectionLabel>Apply to Nuage</SectionLabel>
          <h2 className="font-display text-4xl lg:text-5xl tracking-tight">
            Tell us about your startup.
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            Six quick steps—founder, startup, product, team, market, and funding details—so the
            selection committee can review your application for virtual incubation.
          </p>
        </div>
        <ApplicationForm defaultProgram="Virtual Incubation" />
        <div className="mt-12">
          <OutlineLink href="/programs">All programs</OutlineLink>
        </div>
      </PageSection>
    </PageShell>
  );
}
