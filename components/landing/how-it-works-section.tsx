"use client";

import { useEffect, useRef, useState } from "react";

const steps = [
  {
    number: "01",
    title: "Discover",
    description:
      "Identify meaningful challenges where data and intelligent systems can make a difference.",
    highlights: [
      "Real-world problem statements",
      "Public & enterprise challenges",
      "Applied AI research",
    ],
  },
  {
    number: "02",
    title: "Develop",
    description:
      "Shape and test AI/ML products with practical technical direction and development resources.",
    highlights: [
      "Cloud + GPU compute",
      "Curated data lake",
      "AI/ML frameworks & mentorship",
    ],
  },
  {
    number: "03",
    title: "Collaborate",
    description:
      "Work across startup, research, industry, and public-sector communities to strengthen solutions.",
    highlights: [
      "Startups + founders",
      "Research + academia",
      "Industry + government pilots",
    ],
  },
  {
    number: "04",
    title: "Grow",
    description:
      "Prepare solutions for pilots, partnerships, and responsible adoption at greater scale.",
    highlights: [
      "Market pathways",
      "Pilot deployments",
      "Investor & enterprise access",
    ],
  },
];

export function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState(0);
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

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-foreground text-background overflow-hidden"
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
        <div className="mb-16 lg:mb-20">
          <span className="inline-flex items-center gap-3 text-sm font-mono text-background/50 mb-6 uppercase tracking-widest">
            <span className="w-8 h-px bg-background/30" />
            From Possibility to Progress
          </span>
          <h2
            className={`text-4xl lg:text-6xl font-display tracking-tight transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            Move AI ideas into
            <br />
            <span className="text-background/50">the real world.</span>
          </h2>
          <p className="mt-6 text-lg text-background/70 max-w-2xl">
            Support can meet teams at different points in their innovation journey.
          </p>
        </div>

        {/* 2x2 Editorial Grid */}
        <div className="grid md:grid-cols-2 gap-px bg-background/15 border border-background/15">
          {steps.map((step, index) => {
            const active = activeStep === index;
            return (
              <button
                key={step.number}
                type="button"
                onClick={() => setActiveStep(index)}
                className={`text-left bg-foreground p-8 lg:p-12 transition-all duration-500 group flex flex-col justify-between ${
                  active ? "opacity-100" : "opacity-60 hover:opacity-90"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-display text-3xl text-background/40">
                      {step.number}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-background/30 data-[active=true]:bg-green-400" data-active={active} />
                  </div>
                  <h3 className="text-2xl lg:text-3xl font-display mb-3 group-hover:translate-x-1 transition-transform duration-300">
                    {step.title}
                  </h3>
                  <p className="text-background/70 leading-relaxed mb-6">
                    {step.description}
                  </p>
                  <ul className="space-y-1.5 font-mono text-xs text-background/55">
                    {step.highlights.map((item) => (
                      <li key={item}>— {item}</li>
                    ))}
                  </ul>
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
              </button>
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
