"use client";

import { useEffect, useRef, useState } from "react";

const features = [
  {
    number: "01",
    tag: "AI Core",
    title: "Innovation Catalyst",
    description:
      "Help AI/ML teams explore real problems, test new ideas, and learn from research and technology expertise.",
  },
  {
    number: "02",
    tag: "Enablement",
    title: "Startup Enablement",
    description:
      "Support founders as they refine products, strengthen execution, and prepare for their next stage of growth.",
  },
  {
    number: "03",
    tag: "Infrastructure",
    title: "Technical Foundations",
    description:
      "Connect teams with technical guidance, GPU compute, and infrastructure options relevant to their product needs.",
  },
  {
    number: "04",
    tag: "Adoption",
    title: "Market Pathways",
    description:
      "Encourage validation, pilot conversations, and practical routes from product development to enterprise and public-sector adoption.",
  },
  {
    number: "05",
    tag: "Collaboration",
    title: "Ecosystem Connections",
    description:
      "Bring founders, industry, academia, public institutions, and investors into closer collaboration.",
  },
];

export function FeaturesSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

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

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 lg:py-32 border-t border-foreground/10"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-end mb-16 lg:mb-20">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6 uppercase tracking-widest">
              <span className="w-8 h-px bg-foreground/30" />
              Who We Are · Why TG MATH
            </span>
            <h2
              className={`text-4xl lg:text-6xl font-display tracking-tight transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              The Cradle of AI/ML Brilliance.
              <br />
              <span className="text-muted-foreground">
                A connected path from idea to impact.
              </span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-lg text-muted-foreground leading-relaxed">
            Building the next generation of AI innovation from Telangana to the world.
            TG MATH is dedicated to nurturing AI-first startups and accelerating the adoption
            of Artificial Intelligence across sectors through innovation, research, collaboration,
            and impactful AI-driven solutions.
          </p>
        </div>

        {/* Clean Editorial Grid */}
        <div className="grid gap-px bg-foreground/10 md:grid-cols-2 lg:grid-cols-3 border border-foreground/10">
          {features.map((feature, index) => (
            <div
              key={feature.number}
              className={`bg-background p-8 lg:p-10 group hover:bg-foreground/[0.02] transition-all duration-700 flex flex-col justify-between ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              } ${index === 4 ? "md:col-span-2 lg:col-span-2" : ""}`}
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <div className="flex items-center justify-between mb-8">
                <span className="font-mono text-xs text-muted-foreground">
                  {feature.number}
                </span>
                <span className="font-mono text-[10px] tracking-widest uppercase text-muted-foreground border border-foreground/15 px-2.5 py-1">
                  {feature.tag}
                </span>
              </div>
              <div>
                <h3 className="text-2xl lg:text-3xl font-display mb-3 group-hover:translate-x-1 transition-transform duration-300">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
