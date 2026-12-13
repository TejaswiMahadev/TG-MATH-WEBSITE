import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import {
  PageShell,
  PageHero,
  PageSection,
  SectionLabel,
} from "@/components/pages/page-shell";

const TELANGANA_OPEN_DATA_URL = "https://data.telangana.gov.in/";

export const metadata: Metadata = {
  title: "Data Lake — Data for the Next Generation | TG MATH",
  description:
    "Explore public datasets from across Telangana to support research, market understanding, and new product ideas.",
};

const sectors = [
  "Administration",
  "Agriculture",
  "Animal Husbandry and Livestock",
  "Automobile",
  "Energy",
  "Irrigation",
  "Tourism and Culture",
  "Transportation",
  "Urban",
  "Water Quality",
  "GITF",
  "Industries",
];

const datasets = [
  "Telangana Industries TS-iPASS Data",
  "Daily Prices of Market Yard Commodities in Telangana",
  "Regional Transport Authority Vehicle Online Sales Data",
];

const collections = [
  "Transport department datasets",
  "General Transit Feed Specification (GTFS) for Hyderabad",
  "Energy consumption data",
];

const apis = [
  "Telangana Industries TS-iPASS Data",
  "Daily Prices of Market Yard Commodities in Telangana",
  "Regional Transport Authority Vehicle Online Sales Data",
];

function ListCard({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="bg-background border border-foreground/10 rounded-2xl p-8 lg:p-10 flex flex-col">
      <SectionLabel>{title}</SectionLabel>
      <ul className="space-y-4">
        {items.map((item) => (
          <li key={item}>
            <a
              href={TELANGANA_OPEN_DATA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-start justify-between gap-2 w-full text-muted-foreground hover:text-foreground transition-colors leading-relaxed"
            >
              <span>{item}</span>
              <ArrowUpRight className="w-4 h-4 mt-1 shrink-0 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function DataLakePage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Data for the Next Generation"
        title="Data Lake"
        lead="Explore public datasets from across Telangana to support research, market understanding, and new product ideas."
        actions={
          <a
            href={TELANGANA_OPEN_DATA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-foreground text-background px-8 h-14 rounded-full text-base font-medium hover:bg-foreground/90 transition-colors group"
          >
            Explore Telangana Open Data
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        }
      />

      <PageSection>
        <div className="max-w-3xl">
          <SectionLabel>Data Lake</SectionLabel>
          <h2 className="font-display text-3xl lg:text-4xl tracking-tight mb-6">
            A shared resource for data-led innovation
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            A central repository can bring structured, semi-structured, and unstructured
            information together for secure storage and analysis. Discover data from
            different sources and use it to better understand needs, test ideas, and build
            useful solutions.
          </p>
        </div>
      </PageSection>

      <PageSection>
        <div className="max-w-2xl mb-10">
          <SectionLabel>Explore by Sector</SectionLabel>
          <h2 className="font-display text-3xl lg:text-4xl tracking-tight">
            Data across Telangana
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Browse sector areas represented in the open-data catalogue.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {sectors.map((sector) => (
            <a
              key={sector}
              href={TELANGANA_OPEN_DATA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 border border-foreground/10 rounded-xl bg-background px-5 py-4 text-sm font-medium text-foreground/85 hover:border-foreground/35 hover:bg-foreground/[0.02] hover:text-foreground transition-colors"
            >
              <span>{sector}</span>
              <ArrowUpRight className="w-4 h-4 shrink-0 text-muted-foreground opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </a>
          ))}
        </div>
      </PageSection>

      <PageSection>
        <div className="max-w-2xl mb-10">
          <SectionLabel>Open Data Catalogue</SectionLabel>
          <h2 className="font-display text-3xl lg:text-4xl tracking-tight">
            Featured data
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Open each listing in the Telangana Government data portal.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          <ListCard title="Featured Datasets" items={datasets} />
          <ListCard title="Featured Collections" items={collections} />
          <ListCard title="Featured APIs" items={apis} />
        </div>
      </PageSection>

      <PageSection className="border-b-0">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div>
            <SectionLabel>Need More Information?</SectionLabel>
            <h2 className="font-display text-3xl lg:text-4xl tracking-tight">
              Connect with TG MATH
            </h2>
            <p className="mt-4 text-muted-foreground max-w-xl">
              Contact our team to learn more about data resources for innovation.
            </p>
          </div>
          <a
            href="mailto:reachus@tgmath.org?subject=Data%20Lake%20enquiry"
            className="inline-flex items-center justify-center gap-2 bg-foreground text-background px-8 h-14 rounded-full text-base font-medium hover:bg-foreground/90 transition-colors group shrink-0"
          >
            Get in touch
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </PageSection>
    </PageShell>
  );
}
