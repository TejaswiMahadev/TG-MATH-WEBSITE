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
    name: "Co-Working Space at T-Hub",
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
    tag: "Learning",
    href: "/programs/ai-masterclass",
  },
  {
    name: "Corporate & Public-Sector Pilots",
    detail: "Enterprise connections, tenders & commercialization pathways",
    tag: "Adoption",
    href: "/programs/corporate-innovation",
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
    <section ref={sectionRef} className="relative py-24 lg:py-32 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: Content */}
          <div
            className={`transition-all duration-700 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6 uppercase tracking-widest">
              <span className="w-8 h-px bg-foreground/30" />
              Services Offered by TG MATH
            </span>
            <h2 className="text-4xl lg:text-6xl font-display tracking-tight mb-8">
              Connecting ideas
              <br />
              to opportunity.
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed mb-10">
              TG MATH brings founders, researchers, public institutions, and industry
              closer together—providing incubation, co-working spaces, GPU compute,
              curated datasets, masterclasses, and pilot pathways under one roof.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              <div>
                <div className="text-4xl lg:text-5xl font-display mb-2">$2M+</div>
                <div className="text-sm text-muted-foreground">Cloud credits</div>
              </div>
              <div>
                <div className="text-4xl lg:text-5xl font-display mb-2">GPU</div>
                <div className="text-sm text-muted-foreground">Compute access</div>
              </div>
              <div>
                <div className="text-4xl lg:text-5xl font-display mb-2">24/7</div>
                <div className="text-sm text-muted-foreground">Managed workspace</div>
              </div>
            </div>
          </div>

          {/* Right: Services list */}
          <div
            className={`transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
          >
            <div className="border border-foreground/10">
              <div className="px-6 py-4 border-b border-foreground/10 flex items-center justify-between">
                <span className="text-sm font-mono text-muted-foreground">
                  Core Services &amp; Offerings
                </span>
                <span className="flex items-center gap-2 text-xs font-mono text-green-600">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  Active
                </span>
              </div>

              <div>
                {services.map((service, index) => (
                  <a
                    key={service.name}
                    href={service.href}
                    className={`px-6 py-5 border-b border-foreground/5 last:border-b-0 flex items-center justify-between gap-4 transition-all duration-300 hover:bg-foreground/[0.03] group ${
                      activeIndex === index ? "bg-foreground/[0.02]" : ""
                    }`}
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <span
                        className={`w-2 h-2 rounded-full shrink-0 transition-colors duration-300 ${
                          activeIndex === index ? "bg-foreground" : "bg-foreground/20"
                        }`}
                      />
                      <div className="min-w-0">
                        <div className="font-medium group-hover:translate-x-0.5 transition-transform">
                          {service.name}
                        </div>
                        <div className="text-sm text-muted-foreground">{service.detail}</div>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground shrink-0">
                      {service.tag}
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
