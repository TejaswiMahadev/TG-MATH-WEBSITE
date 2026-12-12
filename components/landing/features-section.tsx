"use client";

import { useEffect, useRef, useState } from "react";
import {
  Cpu,
  GraduationCap,
  Handshake,
  Lightbulb,
  Rocket,
  TrendingUp,
} from "lucide-react";

const features = [
  {
    number: "01",
    tag: "AI Core",
    title: "Innovation Catalyst",
    icon: Lightbulb,
    description:
      "Help AI/ML teams explore real problems, test new ideas, and learn from research and technology expertise.",
  },
  {
    number: "02",
    tag: "Enablement",
    title: "Startup Enablement",
    icon: Rocket,
    description:
      "Support founders as they refine products, strengthen execution, and prepare for their next stage of growth.",
  },
  {
    number: "03",
    tag: "Infrastructure",
    title: "Technical Foundations",
    icon: Cpu,
    description:
      "Connect teams with technical guidance, GPU compute, and infrastructure options relevant to their product needs.",
  },
  {
    number: "04",
    tag: "Adoption",
    title: "Market Pathways",
    icon: TrendingUp,
    description:
      "Encourage validation, pilot conversations, and practical routes from product development to enterprise and public-sector adoption.",
  },
  {
    number: "05",
    tag: "Collaboration",
    title: "Ecosystem Connections",
    icon: Handshake,
    description:
      "Bring founders, industry, academia, public institutions, and investors into closer collaboration.",
  },
  {
    number: "06",
    tag: "Talent",
    title: "Talent & Learning",
    icon: GraduationCap,
    description:
      "Cultivate AI/ML practitioners through masterclasses, hackathons, and hands-on engineering workshops.",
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
      className="relative py-14 lg:py-20 border-t border-foreground/10"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center mb-10 lg:mb-12">
          <div>
            <h2
              className={`text-2xl sm:text-3xl lg:text-[clamp(1.45rem,2.3vw,2.25rem)] font-display tracking-tight leading-tight transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <span className="block lg:whitespace-nowrap">
                The Cradle of AI/ML Brilliance.
              </span>
              <span className="block text-muted-foreground lg:whitespace-nowrap">
                A connected path from idea to impact.
              </span>
            </h2>
          </div>
          <p className="text-base lg:text-lg text-muted-foreground leading-relaxed text-justify">
            Building the next generation of AI innovation from Telangana to the world.
            TG MATH is dedicated to nurturing AI-first startups and accelerating the adoption
            of Artificial Intelligence across sectors through innovation, research, collaboration,
            and impactful AI-driven solutions.
          </p>
        </div>

        {/* Clean Editorial Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.number}
                className={`bg-background border border-foreground/10 rounded-2xl p-8 lg:p-10 group hover:bg-foreground/[0.02] hover:border-foreground/20 transition-all duration-700 flex flex-col items-center text-center ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-foreground/5 border border-foreground/10 flex items-center justify-center mb-5 group-hover:bg-foreground group-hover:text-background transition-colors duration-300">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-2xl lg:text-3xl font-display mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
