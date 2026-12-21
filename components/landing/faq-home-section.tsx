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
    a: "Startups can explore virtual and physical incubation (Nuage & TG MATH Co-working Space), expert mentorship, AI masterclasses, enterprise pilot connections, and investor introductions.",
  },
  {
    q: "Does TG MATH offer technical infrastructure?",
    a: "Yes. TG MATH provides access to cloud credits ($2M+
