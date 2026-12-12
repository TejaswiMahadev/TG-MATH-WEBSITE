import type { Metadata } from "next";
import {
  PageShell,
  PageHero,
  PageSection,
  SectionLabel,
  PrimaryLink,
  OutlineLink,
} from "@/components/pages/page-shell";

export const metadata: Metadata = {
  title: "Data Lake — Big Data Solutions | TG MATH",
  description:
    "A literal ‘lake’ where you can get access to a wide range of structured and unstructured data for your startup’s market research.",
};

const sectors = [
  "Administration",
  "Agriculture",
  "Animal Husbandry & Livestock",
  "Automobile",
  "Energy",
  "Irrigation",
  "Tourism & Culture",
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
  "Transport Department datasets",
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
    <div className="bg-background p-8 lg:p-10">
      <SectionLabel>{title}</SectionLabel>
      <ul className="space-y-4">
        {items.map((item) => (
          <li key={item} className="text-muted-foreground leading-relaxed">
            {item}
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
        eyebrow="Data Lake · Data"
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Platforms", href: "/platforms" },
          { name: "Data Lake", href: "/platforms/data-lake" },
        ]}
        title={
          <>
            Data Lake.
            <br />
            Centralized data repository.
          </>
        }
        lead="A literal ‘lake’ where you can get access to a wide range of structured and unstructured data for your startup’s market research."
        actions={
          <>
            <PrimaryLink href="/#contact">Apply now</PrimaryLink>
            <OutlineLink href="/#contact">Request dataset access</OutlineLink>
          </>
        }
      />

      <PageSection>
        <div className="max-w-3xl">
          <SectionLabel>Overview</SectionLabel>
          <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed">
            A centralised repository designed to store, monetise, process, and secure large
            amounts of structured, semi-structured, and unstructured data at any scale. This
            data lake enables startups to store data as-is, without the need to structure it
            beforehand, and provides a platform for analysing large volumes of data from
            various sources—empowering startups to harness the full potential of their data
            resources.
          </p>
        </div>
      </PageSection>

      <PageSection>
        <SectionLabel>Sectors</SectionLabel>
        <div className="flex flex-wrap gap-3">
          {sectors.map((sector) => (
            <span
              key={sector}
              className="border border-foreground/15 rounded-full px-5 py-2 text-sm text-muted-foreground hover:border-foreground/40 hover:text-foreground transition-colors"
            >
              {sector}
            </span>
          ))}
        </div>
      </PageSection>

      <PageSection>
        <div className="grid gap-px bg-foreground/10 md:grid-cols-3">
          <ListCard title="Featured datasets" items={datasets} />
          <ListCard title="Featured collections" items={collections} />
          <ListCard title="Featured APIs" items={apis} />
        </div>
        <p className="mt-6 text-sm text-muted-foreground">
          Dataset and API availability, licensing, and links are confirmed before access is granted.
        </p>
      </PageSection>
    </PageShell>
  );
}
