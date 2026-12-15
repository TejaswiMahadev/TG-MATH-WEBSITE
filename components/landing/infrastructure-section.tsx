"use client";

import { useEffect, useState, useRef } from "react";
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
    detail: "$2M+ cloud credits & GPU training infrastructure",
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

export function InfrastructureSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % services.length);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-14 lg:py-20 bg-foreground text-background overflow-hidden"
    >
      {/* Diagonal lines pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `repeating-linear-gradient(
              -45deg,
              transparent,
              transparent 40px,
              currentColor 40px,
              currentColor 41px
            )`,
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div
          className={`mb-10 lg:mb-12 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <h2 className="text-4xl lg:text-6xl font-display tracking-tight">
            Connecting ideas
            <br />
            <span className="text-background/50">to opportunity.</span>
          </h2>
          <p className="mt-6 text-lg text-background/70 max-w-2xl leading-relaxed">
            TG MATH brings founders, researchers, public institutions, and industry
            closer together—providing incubation, co-working spaces, GPU compute,
            curated datasets, masterclasses, and pilot pathways under one roof.
          </p>
        </div>

        {/* 3x2 Animated Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-background/15 border border-background/15">
          {services.map((service, index) => {
            const active = activeIndex === index;
            return (
              <a
                key={service.name}
                href={service.href}
                onMouseEnter={() => setActiveIndex(index)}
                className={`text-left bg-foreground p-8 lg:p-10 transition-all duration-500 group flex flex-col justify-between ${
                  active ? "opacity-100" : "opacity-60 hover:opacity-90"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-display text-3xl text-background/40">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className="w-2 h-2 rounded-full bg-background/30 data-[active=true]:bg-green-400"
                      data-active={active}
                    />
                  </div>
                  <h3 className="text-2xl lg:text-3xl font-display mb-3 group-hover:translate-x-1 transition-transform duration-300">
                    {service.name}
                  </h3>
                  <p className="text-background/70 leading-relaxed mb-6">
                    {service.detail}
                  </p>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-background/60 uppercase tracking-wider">
                    {service.tag}
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </span>
                </div>

                <div className="mt-8 h-px bg-background/15 overflow-hidden">
                  {active && (
                    <div
                      className="h-full bg-background w-0"
                      style={{
                        animation: "progress 2.2s linear forwards",
                      }}
                    />
                  )}
                </div>
              </a>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        @keyframes progress {
          from {
            width: 0%;
          }
          to {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
}
