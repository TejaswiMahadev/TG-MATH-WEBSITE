"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const commonQuestions = [
  {
    q: "What is TG MATH?",
    a: "TG MATH is an AI Centre of Excellence focused on machine learning, startup enablement, collaboration, and practical AI adoption—incorporated under Section 8 of the Companies Act, 2013, established by the Government of Telangana under the Planning Department, and supported by DST, GoI (NIDHI initiative).",
  },
  {
    q: "Who can connect with the Centre?",
    a: "AI-first startups, founders, researchers, academic institutions, enterprises, government departments, mentors, and investors looking to build or adopt AI solutions.",
  },
  {
    q: "What kinds of support can startups explore?",
    a: "Startups can explore virtual and physical incubation (MATH Nuage & Co-working Space at T-Hub), expert mentorship, AI masterclasses, enterprise pilot connections, and investor introductions.",
  },
  {
    q: "Does TG MATH offer technical infrastructure?",
    a: "Yes. TG MATH provides access to cloud credits ($2M+ partner credits), GPU compute resources, curated datasets via the Data Lake, and technical engineering guidance.",
  },
  {
    q: "How do I learn about current programs?",
    a: "Use the Programs menu to visit the MATH Nuage page, or contact TG MATH to ask about current opportunities and eligibility. Email reachus@tgmath.org.",
  },
  {
    q: "What is MATH Nuage?",
    a: "MATH Nuage is TG MATH's flagship 12-month virtual acceleration and incubation programme designed to support AI/ML startups with mentorship, technical infrastructure, and funding readiness.",
  },
  {
    q: "Does joining guarantee funding?",
    a: "Joining TG MATH does not guarantee direct funding, but startups gain structured investor readiness support, demo days, and direct introductions to our investor network.",
  },
  {
    q: "How can I get in touch?",
    a: "Click Contact TG MATH below to submit an enquiry, or write directly to reachus@tgmath.org.",
  },
];

export function FaqHomeSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faqs" className="relative py-24 lg:py-32 border-t border-foreground/10">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6 uppercase tracking-widest">
              <span className="w-8 h-px bg-foreground/30" />
              Common Questions
            </span>
            <h2 className="text-4xl lg:text-5xl font-display tracking-tight mb-6">
              What would you
              <br />
              like to know?
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8 max-w-md">
              Find a starting point for understanding the Centre, its programs, services,
              and ways to connect.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="mailto:reachus@tgmath.org"
                className="inline-flex items-center justify-center px-6 h-12 rounded-full border border-foreground/20 text-sm font-medium hover:bg-foreground/5 transition-colors"
              >
                Ask us a question
              </a>
              <a
                href="/#contact"
                className="inline-flex items-center justify-center px-6 h-12 rounded-full bg-foreground text-background text-sm font-medium hover:bg-foreground/90 transition-colors"
              >
                Contact TG MATH
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-foreground/10 border-t border-b border-foreground/10">
            {commonQuestions.map((item, idx) => {
              const open = openIndex === idx;
              return (
                <div key={item.q} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(open ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left"
                  >
                    <span className="font-display text-xl lg:text-2xl">{item.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 text-muted-foreground transition-transform duration-300 ${
                        open ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {open && (
                    <p className="mt-3 text-muted-foreground leading-relaxed pr-8">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
