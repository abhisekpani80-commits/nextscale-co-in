import { Tool } from "../tool";
import { Grader } from "./grader";
import { breadcrumbJsonLd, webAppJsonLd } from "@/lib/seo";

export const metadata = {
  title: "Free Website Grader (SEO, Speed & Mobile Booking Audit)",
  description:
    "Audit any live website URL for HTTPS, server response speed, mobile viewport, SEO tags, Schema.org markup, and WhatsApp booking links. Instant results, no signup.",
  alternates: { canonical: "/free/website-grader" },
};

export default function WebsiteGraderPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webAppJsonLd("Website Grader", metadata.description, "/free/website-grader")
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
              { name: "Website grader", path: "/free/website-grader" },
            ])
          ),
        }}
      />
      <Tool
        title="Website grader"
        intro="Enter any public website URL. We fetch the live HTML to score mobile setup, response speed, SEO tags, JSON-LD schema, and booking readiness."
        article="mobile-booking"
        articleTitle="Walk through a mobile booking"
      >
        <Grader />
      </Tool>
    </>
  );
}
