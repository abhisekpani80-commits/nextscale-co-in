"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Copy } from "lucide-react";

const sectors = [
  {
    id: "clinic",
    label: "Dental / Skin / Medical Clinic",
    pages: ["/", "/treatments", "/doctors", "/pricing", "/book"],
    hero: (name: string, city: string, offer: string) =>
      `${name}: Clear treatment fees & same-day WhatsApp booking in ${city}`,
    cta: "Ask for an evening slot on WhatsApp",
    schema: ["MedicalClinic", "FAQPage", "BreadcrumbList"],
    sections: (offer: string) => [
      "Hero: Specialty, neighborhood in headline, starting consultation fee, and 1-tap WhatsApp CTA.",
      `Core Treatments & Fees: Separate cards for top services (${offer || "Consultation from ₹500"}) with duration and what the fee includes.`,
      "Doctor Credentials & Clinic Hours: Photo, registration details, exact evening/weekend hours, and Google Maps pin.",
      "After-Hours Booking FAQ: What happens when a patient messages after closing.",
    ],
  },
  {
    id: "realestate",
    label: "Real Estate / Interior Studio",
    pages: ["/", "/projects", "/services", "/pricing", "/contact"],
    hero: (name: string, city: string, offer: string) =>
      `${name}: Verified spaces & site visits in ${city}`,
    cta: "Request floor plan & visit slot",
    schema: ["RealEstateAgent", "Service", "BreadcrumbList"],
    sections: (offer: string) => [
      "Hero: Property/project type, micro-market, starting budget range, and WhatsApp site-visit request.",
      `Portfolio & Packages: Filterable spaces or packages (${offer || "Site visits & turn-key quotes"}) with timelines.`,
      "Process & Transparency: 4-step walkthrough from site inspection to handover.",
      "Local Area Guide & FAQ: RERA/location clarity and direct founder contact.",
    ],
  },
  {
    id: "b2b",
    label: "B2B Agency / CA / Consulting",
    pages: ["/", "/services", "/case-studies", "/pricing", "/start"],
    hero: (name: string, city: string, offer: string) =>
      `${name}: Predictable ${offer || "growth"} systems for teams in ${city}`,
    cta: "Book a 15-minute scope call",
    schema: ["ProfessionalService", "OfferCatalog", "FAQPage"],
    sections: (offer: string) => [
      "Hero: Specific outcome, who you serve, starting retainer/project fee, and 1-click brief CTA.",
      `Service Pillars: Clear scope, deliverables, and exclusions (${offer || "Starting packages in INR"}).`,
      "Proof & Case Metrics: Concrete before/after numbers and client quotes.",
      "Qualification Brief: 3-question intake before WhatsApp or email handoff.",
    ],
  },
  {
    id: "local",
    label: "Salon / Coaching / Local Service",
    pages: ["/", "/services", "/pricing", "/reviews", "/book"],
    hero: (name: string, city: string, offer: string) =>
      `${name} in ${city}: ${offer || "Book your appointment in 30 seconds"}`,
    cta: "Message us on WhatsApp",
    schema: ["LocalBusiness", "OfferCatalog", "BreadcrumbList"],
    sections: (offer: string) => [
      "Hero: Service + locality, opening hours, starting fee, and prefilled WhatsApp button.",
      `Service Menu: Clean fee table (${offer || "Transparent local rates"}) so visitors don't hesitate.`,
      "Location & Landmarks: Embedded map, parking info, and phone tap button.",
      "Booking Policy & FAQ: Rescheduling rules, batch timings, and instant chat draft.",
    ],
  },
] as const;

export function BlueprintGenerator() {
  const [business, setBusiness] = useState("Bright Dental Studio");
  const [city, setCity] = useState("Bhubaneswar");
  const [sectorId, setSectorId] = useState<(typeof sectors)[number]["id"]>("clinic");
  const [startingOffer, setStartingOffer] = useState("First consultation from ₹500");
  const [status, setStatus] = useState("");

  const sector = sectors.find((s) => s.id === sectorId) ?? sectors[0];
  const headline = sector.hero(business || "Your Business", city || "India", startingOffer);
  const sectionPlan = sector.sections(startingOffer);
  const waMessage = `Hi ${business || "team"}, I'd like to ask about ${startingOffer || "an appointment"} in ${city || "your area"}.`;

  const blueprintText = [
    `WEBSITE BLUEPRINT — ${business} (${city})`,
    `Category: ${sector.label}`,
    `Recommended Sitemap (${sector.pages.length} pages): ${sector.pages.join(", ")}`,
    `Hero Headline: ${headline}`,
    `Primary CTA: ${sector.cta}`,
    `Prefilled WhatsApp Draft: "${waMessage}"`,
    `Recommended Schema.org: ${sector.schema.join(", ")}`,
    `Recommended Stack: Next.js + Tailwind CSS + Prefilled WhatsApp Flow (Business Website from ₹15,000 + WhatsApp Booking from ₹12,000)`,
    "",
    "Page Sections:",
    ...sectionPlan.map((s, i) => `${i + 1}. ${s}`),
  ].join("\n");

  async function copyBlueprint() {
    try {
      await navigator.clipboard.writeText(blueprintText);
      setStatus("Blueprint copied to clipboard.");
    } catch {
      setStatus("Select the blueprint below and copy it manually.");
    }
  }

  return (
    <>
      <label>
        Business name
        <input
          type="text"
          value={business}
          maxLength={80}
          onChange={(e) => {
            setBusiness(e.target.value);
            setStatus("");
          }}
        />
      </label>

      <label>
        City / service area
        <input
          type="text"
          value={city}
          maxLength={60}
          onChange={(e) => {
            setCity(e.target.value);
            setStatus("");
          }}
        />
      </label>

      <label>
        Industry
        <select
          value={sectorId}
          onChange={(e) => {
            setSectorId(e.target.value as (typeof sectors)[number]["id"]);
            setStatus("");
          }}
        >
          {sectors.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </select>
      </label>

      <label>
        Core offer or starting fee
        <input
          type="text"
          value={startingOffer}
          maxLength={100}
          onChange={(e) => {
            setStartingOffer(e.target.value);
            setStatus("");
          }}
        />
      </label>

      <div className="results" aria-live="polite">
        <h2>Recommended blueprint</h2>
        <div>
          Sitemap ({sector.pages.length} pages) <b>{sector.pages.join(" · ")}</b>
        </div>
        <div>
          Hero headline <b>{headline}</b>
        </div>
        <div>
          Primary CTA button <b>{sector.cta}</b>
        </div>
        <div>
          Schema markup <b>{sector.schema.join(", ")}</b>
        </div>
        <div>
          Recommended NextScale plan <b>Business Website (₹15,000) + WhatsApp Booking (₹12,000)</b>
        </div>

        <h2>Homepage section plan</h2>
        <ol>
          {sectionPlan.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>

        <pre className="draft">{blueprintText}</pre>

        <div className="actions">
          <button className="pill" type="button" onClick={copyBlueprint}>
            Copy blueprint <Copy size={18} />
          </button>
          <Link className="under" href="/start?plan=website">
            Build this with NextScale <ArrowUpRight size={18} />
          </Link>
        </div>
        {status && <p role="status">{status}</p>}
      </div>
    </>
  );
}
