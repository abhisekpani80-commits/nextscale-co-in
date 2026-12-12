import type { MetadataRoute } from "next";
import { SITE_IDENTITY as site } from "@/lib/routes";
import { articles } from "./insights/articles";

const LAST_UPDATED = new Date("2026-12-13");

export default function sitemap(): MetadataRoute.Sitemap {
  const highPriority = ["/", "/services", "/pricing", "/work", "/free", "/start"];
  const standard = [
    "/about",
    "/insights",
    "/careers",
    ...articles.map((a) => "/insights/" + a.slug),
    "/free/website-grader",
    "/free/website-cost-calculator",
    "/free/ai-automation-finder",
    "/free/competitor-analyser",
    "/free/website-blueprint-generator",
    "/free/booking-check",
    "/free/whatsapp-link",
    "/free/enquiry-calculator",
  ];
  const legal = [
    "/legal/privacy",
    "/legal/terms",
    "/legal/refund",
    "/legal/cookies",
    "/legal/disclaimer",
  ];

  return [
    ...highPriority.map((path) => ({
      url: site.domain + path,
      lastModified: LAST_UPDATED,
      changeFrequency: "weekly" as const,
      priority: path === "/" ? 1 : 0.9,
    })),
    ...standard.map((path) => ({
      url: site.domain + path,
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...legal.map((path) => ({
      url: site.domain + path,
      lastModified: LAST_UPDATED,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];
}
