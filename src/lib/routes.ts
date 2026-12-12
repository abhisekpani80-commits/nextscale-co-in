export const ROUTES = {
  HOME: "/",
  SYSTEMS: "/systems",
  SYSTEM_GEAR_01: "/systems#gear-01",
  SYSTEM_GEAR_02: "/systems#gear-02",
  SYSTEM_GEAR_03: "/systems#gear-03",
  SYSTEM_GEAR_04: "/systems#gear-04",
  SYSTEM_CALCULATOR: "/systems#calculator",
  PROOF: "/proof",
  PROOF_VOICE: "/proof#voice",
  PROOF_LEADS: "/proof#leads",
  PROOF_AUTHORITY: "/proof#authority",
  PROOF_ADS: "/proof#ads",
  ABOUT: "/about",
  CAREERS: "/careers",
  PRICING: "/pricing",
  PRICING_AUDIT_GATE: "/pricing#audit-gate",
  INSIGHTS: "/insights",
  INSIGHT_ARTICLE: (slug: string) => `/insights/${slug}` as const,
  PRIVACY: "/legal/privacy",
  TERMS: "/legal/terms",
} as const;

export type AppRoute =
  | typeof ROUTES.HOME
  | typeof ROUTES.SYSTEMS
  | typeof ROUTES.PROOF
  | typeof ROUTES.ABOUT
  | typeof ROUTES.CAREERS
  | typeof ROUTES.PRICING
  | typeof ROUTES.INSIGHTS
  | typeof ROUTES.PRIVACY
  | typeof ROUTES.TERMS;

export interface NavItem {
  label: string;
  href: string;
  index: string;
  badgeCount?: number;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Systems", href: ROUTES.SYSTEMS, index: "01" },
  { label: "Proof", href: ROUTES.PROOF, index: "02" },
  { label: "About", href: ROUTES.ABOUT, index: "03" },
  { label: "Insights", href: ROUTES.INSIGHTS, index: "04" },
  { label: "Careers", href: ROUTES.CAREERS, index: "05", badgeCount: 2 },
];

export interface FooterColumn {
  heading: string;
  links: { label: string; href: string }[];
}

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: "Explore",
    links: [
      { label: "Acquisition Home", href: ROUTES.HOME },
      { label: "Live Playground", href: ROUTES.PROOF },
      { label: "Pricing & Audit Gate", href: ROUTES.PRICING },
      { label: "Insights Hub", href: ROUTES.INSIGHTS },
    ],
  },
  {
    heading: "Systems",
    links: [
      { label: "01 / Lead Extractor", href: ROUTES.SYSTEM_GEAR_01 },
      { label: "02 / Founder Authority", href: ROUTES.SYSTEM_GEAR_02 },
      { label: "03 / Paid Ads Lab", href: ROUTES.SYSTEM_GEAR_03 },
      { label: "04 / AI Voice Agent", href: ROUTES.SYSTEM_GEAR_04 },
      { label: "Pipeline Leak Calculator", href: ROUTES.SYSTEM_CALCULATOR },
    ],
  },
  {
    heading: "Studio & Careers",
    links: [
      { label: "About the Founder", href: ROUTES.ABOUT },
      { label: "Careers (2 Open)", href: ROUTES.CAREERS },
      { label: "Book 15-Min Audit", href: ROUTES.PRICING_AUDIT_GATE },
      { label: "Voice AI Sample", href: ROUTES.PROOF_VOICE },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy (DPDP)", href: ROUTES.PRIVACY },
      { label: "Terms of Service", href: ROUTES.TERMS },
    ],
  },
];

export const SITE_IDENTITY = {
  brand: "NEXTSCALE",
  legalName: "NextScale Studio",
  domain: "https://nextscale.co.in",
  founder: "Abhisek Pani",
  location: "Bhubaneswar, Odisha, India",
  msmeLabel: "MSME-Registered Studio",
  email: "hello@nextscale.co.in",
  salesEmail: "sales@nextscale.co.in",
  whatsappNumber: "919556436685",
  whatsappDisplay: "+91 95564 36685",
  whatsappUrl:
    "https://wa.me/919556436685?text=Hi%20Abhisek%2C%20I%20want%20to%20audit%20my%20client%20acquisition%20pipeline.",
  socials: {
    linkedin: "https://www.linkedin.com/in/abhisek-pani-1b3592329/",
    youtube: "https://youtube.com/@nextscale",
    x: "https://x.com/abhisekpani",
    github: "https://github.com/abhisekpani80-commits",
  },
} as const;
