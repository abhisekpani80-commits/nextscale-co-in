import { Tool } from "../tool";
import { BlueprintGenerator } from "./blueprint";
import { breadcrumbJsonLd, webAppJsonLd } from "@/lib/seo";

export const metadata = {
  title: "Free Website Blueprint & Sitemap Generator",
  description:
    "Generate a structured sitemap, hero headline, page section plan, Schema.org stack, and prefilled WhatsApp enquiry flow for your service business.",
  alternates: { canonical: "/free/website-blueprint-generator" },
};

export default function WebsiteBlueprintGeneratorPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webAppJsonLd(
              "Website Blueprint Generator",
              metadata.description,
              "/free/website-blueprint-generator"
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
              { name: "Website blueprint generator", path: "/free/website-blueprint-generator" },
            ])
          ),
        }}
      />
      <Tool
        title="Website blueprint generator"
        intro="Enter your business name, city, and core offer to generate a practical sitemap, section plan, schema stack, and WhatsApp booking draft."
        article="mobile-booking"
        articleTitle="Can a stranger book from a phone?"
      >
        <BlueprintGenerator />
      </Tool>
    </>
  );
}
