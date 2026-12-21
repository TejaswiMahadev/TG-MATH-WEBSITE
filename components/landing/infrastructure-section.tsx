"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const services = [
  {
    name: "Nuage Acceleration",
    detail: "12-month virtual AI incubation, mentorship & funding readiness",
    tag: "Program",
    href: "/programs/nuage",
  },
  {
    name: "TG MATH Co-Working Space",
    detail: "Managed seats, private cabins, meeting rooms & event spaces",
    tag: "Workspace",
    href: "/co-working",
  },
  {
    name: "GPU & Cloud Compute",
    detail: "Scale cloud credits & GPU training infrastructure",
    tag: "Compute",
    href: "/platforms",
  },
  {
    name: "Data Lake &
