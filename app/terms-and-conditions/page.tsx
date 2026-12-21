import type { Metadata } from "next";
import {
  PageShell,
  PageHero,
  PageSection,
  SectionLabel,
} from "@/components/pages/page-shell";

export const metadata: Metadata = {
  title: "Terms & Conditions — TG MATH AI Centre of Excellence",
  description:
    "Terms and Conditions governing the use of the TG MATH AI Centre of Excellence website, programs, and services.",
};

const sections = [
  {
    title: "1. Acceptance of Terms",
    body: "By accessing or using the TG MATH AI Centre of Excellence website and services, you agree to comply with and be bound by these Terms and Conditions and all applicable laws of India.",
  },
  {
    title: "2. Programs, Co-Working & Tenders",
    body: "Participation in TG MATH programs (including Nuage, AI Masterclass, and Co-working Space) and procurement tenders is subject to eligibility verification, formal onboarding agreements, and applicable terms published in respective program or tender documents.",
  },
  {
    title: "3. Intellectual Property",
    body: "All trademarks, logos, editorial content, and platform materials displayed on this website belong to TG MATH AI Centre of Excellence or its respective partners and may not be reproduced or redistributed without prior written permission.",
  },
  {
    title: "4. User Submissions",
    body: "You are responsible for ensuring that all information, applications, resumes, and tender documents submitted through this website are accurate, lawful, and free
