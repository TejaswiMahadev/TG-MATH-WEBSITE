"use client";

import { useState, useEffect, useRef } from "react";
import { Copy, Check } from "lucide-react";

const codeExamples = [
  {
    label: "Apply",
    code: `NUAGE

> virtual incubation
> ML / AI / deep-tech
> stage-agnostic
> CTO engagement`,
  },
  {
    label: "Build",
    code: `RESOURCES

> AI/ML tools + cloud
> specialized frameworks
> datasets + hardware
> expert mentorship`,
  },
  {
    label: "Scale",
    code: `SCALE

> pitch sessions
> demo days
> investor meetings
> go-to-market support`,
  },
];

const features = [
  {
    title: "Cutting-edge resources",
    description: "AI/ML tools, cloud computing, and frameworks."
  },
  {
    title: "Expert guidance",
    description: "Mentorship on strategy, tech, and fundraising."
  },
  {
    title: "Investor
