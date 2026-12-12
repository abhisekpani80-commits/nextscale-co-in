import { Tool } from "../tool";
import { CostCalculator } from "./cost";
import { breadcrumbJsonLd, webAppJsonLd } from "@/lib/seo";

export const metadata = {
  title: "Free Website Cost Calculator in India (INR)",
  description:
    "Estimate your website build cost in rupees based on page count, copywriting, WhatsApp booking automation, local SEO schema, and launch speed.",
  alternates: { canonical: "/free/website-cost-calculator" },
};

export default function WebsiteCostCalculatorPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webAppJsonLd(
              "Website Cost Calculator",
              metadata.description,
              "/free/website-cost-calculator"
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
              { name: "Website cost calculator", path: "/free/website-cost-calculator" },
            ])
          ),
        }}
      />
      <Tool
        title="Website cost calculator"
        intro="Select your pages, copywriting, WhatsApp booking flow, and timeline to estimate a realistic budget in INR."
        article="mobile-booking"
        articleTitle="Can a stranger book from a phone?"
      >
        <CostCalculator />
      </Tool>
    </>
  );
}
