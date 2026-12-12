import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { articles } from "./articles";
import { breadcrumbJsonLd } from "@/lib/seo";
import { SITE_IDENTITY as site } from "@/lib/routes";

export const metadata = {
  title: "AEO, SEO, Web Design & WhatsApp Booking Guides",
  description:
    "Practical guides on website pricing in India, WhatsApp appointment booking, mobile clinic UX, competitor audits, and ranking in Google AI Overviews and ChatGPT.",
  alternates: { canonical: "/insights" },
};

export default function Insights() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "NextScale Studio Notes & Guides",
    url: `${site.domain}/insights`,
    description: metadata.description,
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
              { name: "Articles", path: "/insights" },
            ])
          ),
        }}
      />
      <div className="label">
        <i /> Articles ({articles.length})
      </div>
      <h1>
        Studio <em>notes.</em>
      </h1>
      <p>
        Short guides for the people who answer customer messages, manage the calendar and pay for
        the ads.
      </p>
      <div className="resourceGrid">
        {articles.map((a) => (
          <Link key={a.slug} href={"/insights/" + a.slug}>
            <div className="label">{a.topic}</div>
            <h3>{a.title}</h3>
            <p>{a.intro}</p>
            <span className="under">
              Read article <ArrowUpRight />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
