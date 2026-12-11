export type NavLinkItem = {
  name: string;
  href: string | null;
};

export type NavGroup = {
  title: string;
  href: string | null;
  links: NavLinkItem[];
};

export const navGroups: NavGroup[] = [
  {
    title: "About",
    href: "/about",
    links: [
      { name: "About MATH", href: "/about" },
      { name: "Board of Directors", href: "/board-of-directors" },
      { name: "Mentors", href: "/mentors" },
      { name: "Events", href: "/events" },
      { name: "FAQs", href: "/faqs" },
    ],
  },
  {
    title: "Programs",
    href: "/programs",
    links: [
      { name: "MATH Nuage", href: "/programs/nuage" },
      { name: "AI Masterclass", href: "/programs/ai-masterclass" },
      { name: "Corporate Innovation", href: "/programs/corporate-innovation" },
    ],
  },
  {
    title: "Platforms",
    href: null,
    links: [
      { name: "AI Career Finder", href: null },
      { name: "Careers", href: "/careers" },
      { name: "CaseLab (Beta)", href: null },
      { name: "Data Lake", href: null },
    ],
  },
  {
    title: "Resources",
    href: "/resources/impact-stories",
    links: [
      { name: "Blog", href: "/resources/blog" },
      { name: "Watch Stories", href: "/resources/impact-stories" },
      { name: "Event Gallery", href: "/events/gallery" },
      { name: "Startup Directory", href: "/marketplace" },
    ],
  },
];

export const navTabs = [
  { name: "Co-working Space", href: "/co-working" },
  { name: "In the News", href: "/media" },
  { name: "Tenders", href: "/tenders" },
];
