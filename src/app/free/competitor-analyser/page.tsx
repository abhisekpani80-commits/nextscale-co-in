import { Tool } from "../tool";
import { CompetitorAnalyser } from "./analyser";
import { breadcrumbJsonLd, webAppJsonLd } from "@/lib/seo";

export const metadata = {
  title: "Free Competitor Website Analyser (SEO & Conversion Comparison)",
  description:
    "Compare your website side-by-side against a competitor on response speed, SEO tags, JSON-LD schema, WhatsApp booking CTAs, and mobile readiness.",
  alternates: { canonical: "/free/competitor-analyser" },
};

export default function CompetitorAnalyserPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webAppJsonLd(
              "Competitor Website Analyser",
              metadata.description,
              "/free/competitor-analyser"
            )
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Free tools", path: "/free" },
              { name: "Competitor analyser", path: "/free/competitor-analyser" },
            ])
          ),
        }}
      />
      <Tool
        title="Competitor analyser"
        intro="Compare your live website side-by-side with a competitor on speed, SEO metadata, structured data, pricing clarity, and WhatsApp booking links."
        article="mobile-booking"
        articleTitle="Can a stranger book from a phone?"
      >
        <CompetitorAnalyser />
      </Tool>
    </>
  );
}
