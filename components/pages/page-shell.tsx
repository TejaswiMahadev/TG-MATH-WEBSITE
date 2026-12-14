import type { ReactNode } from "react";
import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";
import {
  ArrowUpRight,
  Building2,
  Cpu,
  GraduationCap,
  Handshake,
  Lightbulb,
  Rocket,
  Sparkles,
  TrendingUp,
} from "lucide-react";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <main className="relative min-h-screen overflow-x-hidden noise-overlay">
      <Navigation />
      {children}
      <FooterSection />
    </main>
  );
}

type Crumb = { name: string; href: string };

export function PageHero({
  eyebrow: _eyebrow,
  title,
  lead,
  breadcrumbs,
  actions,
  singleLineTitle = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  breadcrumbs?: Crumb[];
  actions?: ReactNode;
  /** Keep a long title on one line on laptop screens and up (size scales with the page width). */
  singleLineTitle?: boolean;
}) {
  return (
    <section className="relative pt-40 lg:pt-48 pb-12 lg:pb-16 border-b border-foreground/10">
      <div className={`max-w-[1400px] mx-auto px-6 lg:px-12 ${singleLineTitle ? "@container" : ""}`}>
        <h1
          className={`font-display text-5xl md:text-6xl tracking-tight leading-[0.95] ${
            singleLineTitle ? "lg:text-[4.4cqw]" : "lg:text-7xl max-w-4xl"
          }`}
        >
          {title}
        </h1>

        {lead && (
          <p className="mt-8 text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-2xl">
            {lead}
          </p>
        )}

        {actions && <div className="mt-10 flex flex-col sm:flex-row items-start gap-4">{actions}</div>}
      </div>
    </section>
  );
}

export function PageSection({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`relative py-12 lg:py-16 border-b border-foreground/10 ${className}`}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">{children}</div>
    </section>
  );
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase block mb-6">
      {children}
    </span>
  );
}

export function PrimaryLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className="inline-flex items-center justify-center gap-2 bg-foreground text-background px-8 h-14 rounded-full text-base font-medium hover:bg-foreground/90 transition-colors group"
    >
      {children}
      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  );
}

export function OutlineLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className="inline-flex items-center justify-center gap-2 border border-foreground/20 px-8 h-14 rounded-full text-base font-medium hover:bg-foreground/5 hover:border-foreground/40 transition-colors"
    >
      {children}
    </a>
  );
}

const defaultGridIcons = [
  Rocket,
  Building2,
  Cpu,
  GraduationCap,
  Handshake,
  TrendingUp,
  Lightbulb,
  Sparkles,
];

export function FeatureGrid({
  items,
  columns = 2,
}: {
  items: { title: string; description: string; icon?: ReactNode }[];
  columns?: 2 | 3 | 4;
}) {
  const cardWidth =
    columns === 4
      ? "w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)]"
      : columns === 3
        ? "w-full md:w-[calc(33.333%-1rem)]"
        : "w-full md:w-[calc(50%-0.75rem)]";
  return (
    <div className="flex flex-wrap justify-center gap-6">
      {items.map((item, idx) => {
        const FallbackIcon = defaultGridIcons[idx % defaultGridIcons.length];
        return (
          <div
            key={item.title}
            className={`${cardWidth} bg-background border border-foreground/10 rounded-2xl p-8 lg:p-10 group hover:bg-foreground/[0.02] hover:border-foreground/20 transition-colors flex flex-col items-center text-center`}
          >
            <div className="w-12 h-12 rounded-xl bg-foreground/5 border border-foreground/10 flex items-center justify-center mb-5 group-hover:bg-foreground group-hover:text-background transition-colors duration-300">
              {item.icon ?? <FallbackIcon className="w-6 h-6" />}
            </div>
            <h3 className="font-display text-2xl mb-3">{item.title}</h3>
            <p className="text-muted-foreground leading-relaxed">{item.description}</p>
          </div>
        );
      })}
    </div>
  );
}
