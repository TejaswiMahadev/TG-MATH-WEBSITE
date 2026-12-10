"use client";

import { useEffect, useState, useRef } from "react";
import { ArrowRight } from "lucide-react";

const contributors = [
  { number: "01", title: "Startups & founders" },
  { number: "02", title: "Industry & enterprises" },
  { number: "03", title: "Research & academia" },
  { number: "04", title: "Government & public institutions" },
  { number: "05", title: "Technology & infrastructure" },
  { number: "06", title: "Mentors & investors" },
];

export function SecuritySection() {
  const [isVisible, setIsVisible] = useState(false);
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

  return (
    <section id="purpose" ref={sectionRef} className="relative py-24 lg:py-32 bg-foreground/[0.02] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left: Mission & Vision */}
          <div
            className={`transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6 uppercase tracking-widest">
              <span className="w-8 h-px bg-foreground/30" />
              Our Purpose · Mission &amp; Vision
            </span>
            <h2 className="text-4xl lg:text-6xl font-display tracking-tight mb-10">
              Intelligence. Innovation.
              <br />
              <span className="text-muted-foreground">Impact.</span>
            </h2>

            <div className="space-y-8 mb-10">
              <div className="border-l-2 border-foreground pl-6">
                <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground block mb-2">
                  Our Mission
                </span>
                <p className="text-lg text-foreground/90 leading-relaxed">
                  To foster cutting-edge AI innovation and empower startups to develop
                  impactful solutions across sectors. We aim to nurture talent, accelerate
                  AI adoption, and enable meaningful job creation within the AI ecosystem.
                </p>
              </div>

              <div className="border-l-2 border-foreground/30 pl-6">
                <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground block mb-2">
                  Our Vision
                </span>
                <p className="text-lg text-foreground/90 leading-relaxed">
                  &ldquo;AI Everywhere.&rdquo; To strengthen India&apos;s position in the global
                  AI landscape through research, innovation, collaboration, and world-class
                  infrastructure that makes AI accessible and useful for all.
                </p>
              </div>
            </div>

            <a
              href="/#contact"
              className="inline-flex items-center gap-2 bg-foreground text-background px-7 h-12 rounded-full text-sm font-medium hover:bg-foreground/90 transition-colors group"
            >
              Connect with TG MATH
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          {/* Right: Stronger AI Ecosystem */}
          <div>
            <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-4 uppercase tracking-widest">
              A Stronger AI Ecosystem
            </span>
            <h3 className="font-display text-3xl lg:text-4xl mb-4">
              Better outcomes happen together.
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-8">
              TG MATH works across a broad network of contributors to create more
              opportunities for useful, responsible AI innovation.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {contributors.map((item, index) => (
                <div
                  key={item.number}
                  className={`p-6 border border-foreground/10 bg-background hover:border-foreground/25 transition-all duration-500 ${
                    isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
                  }`}
                  style={{ transitionDelay: `${index * 80}ms` }}
                >
                  <span className="font-mono text-xs text-muted-foreground block mb-2">
                    {item.number}
                  </span>
                  <h4 className="font-display text-xl">{item.title}</h4>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
