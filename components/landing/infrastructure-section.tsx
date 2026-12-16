"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const services = [
  {
    name: "MATH Nuage Acceleration",
    detail: "12-month virtual AI incubation, mentorship & funding readiness",
    tag: "Program",
    href: "/programs/nuage",
  },
  {
    name: "TG MATH Co-Working Space",
    detail: "Managed seats, private cabins, meeting rooms & event spaces",
    tag: "Workspace",
    href: "/co-working",
  },
  {
    name: "GPU & Cloud Compute",
    detail: "Scale cloud credits & GPU training infrastructure",
    tag: "Compute",
    href: "/platforms",
  },
  {
    name: "Data Lake & CaseLab",
    detail: "Curated datasets, AI challenges & startup problem matching",
    tag: "Platforms",
    href: "/platforms/data-lake",
  },
  {
    name: "AI Masterclasses & Mentorship",
    detail: "Hands-on AI/ML workshops, seminars & expert guidance",
    tag: "Resources",
    href: "/programs/ai-masterclass",
  },
  {
    name: "Enterprise & Public-Sector Pilots",
    detail: "Industry connections, tenders & commercialization pathways",
    tag: "Adoption",
    href: "/#contact",
  },
];

const FILL_MS = 2200;

export function InfrastructureSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Move to the next card once the current card's line has filled.
  useEffect(() => {
    const timer = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % services.length);
    }, FILL_MS);
    return () => clearTimeout(timer);
  }, [activeIndex]);

  return (
    <section className="relative py-14 lg:py-20 bg-[#FAFAF9] text-[#00085F]">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="mb-10 lg:mb-12">
          <h2 className="font-sans font-bold tracking-[-0.03em] leading-[1.02] text-[#00085F] text-5xl sm:text-6xl lg:text-7xl">
            Connecting ideas
            <br />
            <span className="text-[#3153A0]">to opportunity.</span>
          </h2>
          <p className="mt-8 max-w-3xl text-base lg:text-lg leading-snug text-[#3153A0]">
            TG MATH brings founders, researchers, public institutions, and
            industry closer together—providing incubation, co-working spaces,
            GPU compute, curated datasets, masterclasses, and pilot pathways
            under one roof.
          </p>
        </div>

        {/* 3x2 grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Link
              key={service.name}
              href={service.href}
              onMouseEnter={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
              className="group flex flex-col justify-between rounded-lg border-2 border-[#3153A0] bg-[#FAFAF9] p-6 lg:p-7 min-h-[300px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3153A0]"
            >
              <div>
                <div className="flex items-start justify-between">
                  <span className="font-sans text-4xl lg:text-[2.6rem] font-bold leading-none tracking-tight text-[#00085F]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    aria-hidden="true"
                    className="mt-1 h-2.5 w-2.5 rounded-full bg-[#3153A0]"
                  />
                </div>
                <h3 className="mt-6 font-sans text-2xl lg:text-[1.75rem] font-bold leading-[1.15] tracking-tight text-[#00085F]">
                  {service.name}
                </h3>
                <p className="mt-4 text-base lg:text-lg leading-snug text-[#3153A0]">
                  {service.detail}
                </p>
              </div>

              <div className="mt-8">
                <span className="inline-flex items-center gap-1.5 font-mono text-sm lg:text-base font-bold uppercase tracking-wide text-[#3153A0]">
                  {service.tag}
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={2.5}
                  />
                </span>
                <div className="mt-3 h-0.5 w-full overflow-hidden bg-[#3153A0]/25">
                  {activeIndex === index && (
                    <div className="infra-fill h-full bg-[#00085F]" />
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes infra-fill {
          from { width: 0%; }
          to { width: 100%; }
        }
        .infra-fill {
          width: 0%;
          animation: infra-fill ${FILL_MS}ms linear forwards;
        }
        @media (prefers-reduced-motion: reduce) {
          .infra-fill { animation: none; width: 100%; }
        }
      `}</style>
    </section>
  );
}
