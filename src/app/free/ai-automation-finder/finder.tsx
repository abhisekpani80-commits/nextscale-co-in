"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const industries = [
  "Clinic / Dental / Healthcare",
  "Real Estate / Interior Design",
  "Coaching / Consulting / Legal",
  "Salon / Studio / Local Service",
] as const;

const bottlenecks = [
  { id: "after-hours", label: "Missed WhatsApp or phone enquiries after hours" },
  { id: "repeat-qa", label: "Staff repeating fees, location, and timing answers" },
  { id: "slow-followup", label: "Enquiries going cold before someone confirms a slot" },
  { id: "unqualified", label: "Time wasted chatting with low-intent leads" },
] as const;

const automationPlaybook: Record<
  (typeof bottlenecks)[number]["id"],
  { title: string; impact: string; automations: string[] }
> = {
  "after-hours": {
    title: "24/7 After-Hours WhatsApp Receptionist",
    impact: "Captures overnight enquiries before buyers message a competitor.",
    automations: [
      "Instant after-hours WhatsApp auto-reply stating opening hours and exact morning reply time.",
      "Automated prompt collecting requested service, preferred day, and one backup slot.",
      "Morning summary queued for one team member to confirm without asking twice.",
    ],
  },
  "repeat-qa": {
    title: "FAQ & Starting-Fee Prefill Flow",
    impact: "Cuts repetitive manual replies by putting answers upfront.",
    automations: [
      "Up to 10 common fee, timing, and address answers triggered automatically on WhatsApp.",
      "Service-specific prefilled WhatsApp links from every service card on your website.",
      "Direct Google Maps pin and first-visit fee card sent in one tap.",
    ],
  },
  "slow-followup": {
    title: "Structured Slot Capture & Team Handoff",
    impact: "Shortens time-to-confirm from hours to minutes.",
    automations: [
      "Enquiry brief form that formats service, budget, and preferred timing into one clean message.",
      "Instant WhatsApp + email alert when a high-intent visitor submits a booking request.",
      "2-alternative slot reply template so reception closes bookings in one turn.",
    ],
  },
  unqualified: {
    title: "Pre-Call Qualification Gate",
    impact: "Filters tire-kickers while keeping genuine buyers moving fast.",
    automations: [
      "Visible starting-fee selector before opening WhatsApp so price shoppers self-qualify.",
      "2-question scope filter (location + service needed) routed into the chat draft.",
      "Automated booking checklist sent prior to consultation calls.",
    ],
  },
};

export function AutomationFinder() {
  const [industry, setIndustry] = useState<(typeof industries)[number]>(industries[0]);
  const [bottleneck, setBottleneck] = useState<(typeof bottlenecks)[number]["id"]>("after-hours");
  const [weeklyEnquiries, setWeeklyEnquiries] = useState("35");
  const [hoursPerWeek, setHoursPerWeek] = useState("6");

  const enquiries = Math.max(1, Number(weeklyEnquiries) || 0);
  const manualHours = Math.max(1, Number(hoursPerWeek) || 0);
  const savedHoursWeek = +(manualHours * 0.65).toFixed(1);
  const savedHoursMonth = Math.round(savedHoursWeek * 4.3);
  const plan = automationPlaybook[bottleneck];

  return (
    <>
      <label>
        Business category
        <select value={industry} onChange={(e) => setIndustry(e.target.value as (typeof industries)[number])}>
          {industries.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>

      <div>
        <strong>Biggest daily bottleneck</strong>
        {bottlenecks.map((b) => (
          <label className="choice" key={b.id}>
            <input
              type="radio"
              name="bottleneck"
              checked={bottleneck === b.id}
              onChange={() => setBottleneck(b.id)}
            />
            <span>{b.label}</span>
          </label>
        ))}
      </div>

      <label>
        Weekly customer enquiries
        <input
          type="number"
          min="1"
          max="5000"
          value={weeklyEnquiries}
          onChange={(e) => setWeeklyEnquiries(e.target.value)}
        />
      </label>

      <label>
        Hours spent replying manually per week
        <input
          type="number"
          min="1"
          max="100"
          value={hoursPerWeek}
          onChange={(e) => setHoursPerWeek(e.target.value)}
        />
      </label>

      <div className="results" aria-live="polite">
        <h2>Top match: {plan.title}</h2>
        <div>
          Industry focus <b>{industry}</b>
        </div>
        <div>
          Weekly enquiry volume <b>{enquiries} / week</b>
        </div>
        <div>
          Estimated recoverable staff time <b>~{savedHoursWeek} hrs/week ({savedHoursMonth} hrs/month)</b>
        </div>
        <div>
          Starting implementation <b>₹12,000 one-time (WhatsApp booking)</b>
        </div>
        <p>{plan.impact}</p>
        <ol>
          {plan.automations.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <div className="actions">
          <Link className="pill" href="/start?plan=whatsapp">
            Build this automation <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </>
  );
}
