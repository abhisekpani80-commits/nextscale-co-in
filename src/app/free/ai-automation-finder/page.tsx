import { Tool } from "../tool";
import { AutomationFinder } from "./finder";
import { breadcrumbJsonLd, webAppJsonLd } from "@/lib/seo";

export const metadata = {
  title: "Free AI Automation Finder for Service Businesses",
  description:
    "Identify repetitive enquiry and booking workflows you can automate on WhatsApp and estimate weekly recoverable staff hours.",
  alternates: { canonical: "/free/ai-automation-finder" },
};

export default function AiAutomationFinderPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webAppJsonLd(
              "AI Automation Finder",
              metadata.description,
              "/free/ai-automation-finder"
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
              { name: "AI automation finder", path: "/free/ai-automation-finder" },
            ])
          ),
        }}
      />
      <Tool
        title="AI automation finder"
        intro="Pick your business type, biggest enquiry bottleneck, and weekly reply hours to see which WhatsApp and booking automations save the most time."
        article="whatsapp-booking"
        articleTitle="What to say after hours"
      >
        <AutomationFinder />
      </Tool>
    </>
  );
}
