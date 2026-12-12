import Link from "next/link";
import {
  ArrowUpRight,
  Bot,
  Calculator,
  ClipboardCheck,
  Gauge,
  GitCompareArrows,
  IndianRupee,
  LayoutTemplate,
  MessageCircle,
} from "lucide-react";
import { breadcrumbJsonLd } from "@/lib/seo";
import { SITE_IDENTITY as site } from "@/lib/routes";

export const metadata = {
  title: "Free Website, SEO & WhatsApp Booking Tools",
  description:
    "Eight free browser tools for service businesses: website grader, competitor analyser, website cost calculator, AI automation finder, blueprint generator, WhatsApp link maker, booking check, and cost per booking.",
  alternates: { canonical: "/free" },
};

const tools = [
  {
    url: "website-grader",
    category: "Auditor",
    title: "Website grader",
    icon: Gauge,
    description:
      "Audit any live URL for mobile readiness, TTFB speed, SEO tags, JSON-LD schema, and WhatsApp CTAs.",
  },
  {
    url: "website-cost-calculator",
    category: "Calculator",
    title: "Website cost calculator",
    icon: IndianRupee,
    description:
      "Estimate your build budget in rupees by page count, copywriting, WhatsApp automation, and timeline.",
  },
  {
    url: "ai-automation-finder",
    category: "Diagnostic",
    title: "AI automation finder",
    icon: Bot,
    description:
      "Spot repetitive WhatsApp and booking tasks and estimate recoverable weekly staff hours.",
  },
  {
    url: "competitor-analyser",
    category: "Auditor",
    title: "Competitor analyser",
    icon: GitCompareArrows,
    description:
      "Compare your live site side-by-side against a competitor on speed, metadata, schema, and booking flow.",
  },
  {
    url: "website-blueprint-generator",
    category: "Generator",
    title: "Website blueprint generator",
    icon: LayoutTemplate,
    description:
      "Generate a sitemap, hero copy, page structure, schema stack, and prefilled WhatsApp draft.",
  },
  {
    url: "whatsapp-link",
    category: "Generator",
    title: "WhatsApp link maker",
    icon: MessageCircle,
    description:
      "Create a link with a ready-to-send enquiry for your website or Instagram bio.",
  },
  {
    url: "booking-check",
    category: "Checklist",
    title: "Booking page check",
    icon: ClipboardCheck,
    description:
      "Walk through your site on a phone. Get a short list of changes based on what you find.",
  },
  {
    url: "enquiry-calculator",
    category: "Calculator",
    title: "Cost per booking",
    icon: Calculator,
    description:
      "Compare your total campaign cost with enquiries and confirmed bookings.",
  },
];

export default function Tools() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "NextScale Free Tools for Service Businesses",
    url: `${site.domain}/free`,
    description: metadata.description,
    hasPart: tools.map((t) => ({
      "@type": "WebApplication",
      name: t.title,
      url: `${site.domain}/free/${t.url}`,
      applicationCategory: "BusinessApplication",
    })),
  };

  return (
    <section className="wrap inner">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Free tools", path: "/free" },
            ])
          ),
        }}
      />
      <div className="label">
        <i /> Free tools ({tools.length})
      </div>
      <h1>
        Try it <em>yourself.</em>
      </h1>
      <p>No sign-up. Instant results you can use on your site today.</p>
      <div className="resourceGrid">
        {tools.map(({ url, category, title, icon: Icon, description }) => (
          <Link href={"/free/" + url} key={url}>
            <div className="label">
              <Icon size={20} strokeWidth={1.7} /> {category}
            </div>
            <h3>{title}</h3>
            <p>{description}</p>
            <span className="under">
              Open tool <ArrowUpRight />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
