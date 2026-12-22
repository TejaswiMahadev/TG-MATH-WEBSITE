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
      { name: "About TG MATH", href: "/about" },
      { name: "Board of Directors", href: "/board-of-directors" },
    ],
  },
  {
    title: "Programs",
    href: "/programs",
    links: [
      { name: "Nuage", href: "/programs/nuage" },
      { name: "Ignite", href: "/programs#ignite" },
      { name: "AI Impact Challenge", href: "/programs#ai-impact-challenge" },
    ],
  },
  {
    title: "Resources",
    href: "/resources/blog",
    links: [
      { name: "Blogs", href: "/resources/blog" },
      { name: "Data Lake", href: "/platforms/data-lake" },
      { name: "AI Masterclass", href: "/programs/ai-masterclass" },
    ],
  },
  {
    title: "Events",
    href: "/events",
    links: [
      { name: "Impact Stories", href: "/resources/impact-stories" },
      { name: "Event Gallery", href: "/events/gallery" },
    ],
  },
];

export const navTabs = [
  { name: "Marketplace", href: "/marketplace" },
  { name: "Co-working Space", href: "/co-working" },
  { name: "In the News", href: "/media" },
  { name: "Tenders", href: "/tenders" },
  { name: "Careers", href: "/careers" },
];
