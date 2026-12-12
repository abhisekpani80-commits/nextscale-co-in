"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const scopes = [
  { id: "landing", label: "Single-offer landing page (1 page)", base: 7500, plan: "landing" },
  { id: "website", label: "Business website (up to 5 pages)", base: 15000, plan: "website" },
  { id: "growth", label: "Multi-service site (6–10 pages)", base: 24000, plan: "website" },
] as const;

export function CostCalculator() {
  const [scopeId, setScopeId] = useState<(typeof scopes)[number]["id"]>("website");
  const [needsCopy, setNeedsCopy] = useState(true);
  const [whatsappFlow, setWhatsappFlow] = useState(true);
  const [localSeoPack, setLocalSeoPack] = useState(false);
  const [rushLaunch, setRushLaunch] = useState(false);

  const selected = scopes.find((s) => s.id === scopeId) ?? scopes[1];
  const copyFee = needsCopy ? (scopeId === "landing" ? 2000 : 3500) : 0;
  const waFee = whatsappFlow ? 12000 : 0;
  const seoFee = localSeoPack ? 4500 : 0;
  const subtotal = selected.base + copyFee + waFee + seoFee;
  const rushFee = rushLaunch ? Math.round(subtotal * 0.2) : 0;
  const total = subtotal + rushFee;
  const upperEstimate = Math.round((total * 1.15) / 500) * 500;

  return (
    <>
      <div>
        <strong>1. Website scope</strong>
        {scopes.map((s) => (
          <label className="choice" key={s.id}>
            <input
              type="radio"
              name="scope"
              checked={scopeId === s.id}
              onChange={() => setScopeId(s.id)}
            />
            <span>{s.label}</span>
            <small>{inr.format(s.base)}</small>
          </label>
        ))}
      </div>

      <div>
        <strong>2. Add-ons &amp; launch speed</strong>
        <label className="choice">
          <input
            type="checkbox"
            checked={needsCopy}
            onChange={(e) => setNeedsCopy(e.target.checked)}
          />
          <span>Copywriting &amp; offer editing</span>
          <small>+{inr.format(scopeId === "landing" ? 2000 : 3500)}</small>
        </label>
        <label className="choice">
          <input
            type="checkbox"
            checked={whatsappFlow}
            onChange={(e) => setWhatsappFlow(e.target.checked)}
          />
          <span>Automated WhatsApp booking flow</span>
          <small>+{inr.format(12000)}</small>
        </label>
        <label className="choice">
          <input
            type="checkbox"
            checked={localSeoPack}
            onChange={(e) => setLocalSeoPack(e.target.checked)}
          />
          <span>Schema markup &amp; local SEO pages</span>
          <small>+{inr.format(4500)}</small>
        </label>
        <label className="choice">
          <input
            type="checkbox"
            checked={rushLaunch}
            onChange={(e) => setRushLaunch(e.target.checked)}
          />
          <span>Priority 7-day launch (+20%)</span>
          <small>+{inr.format(rushFee)}</small>
        </label>
      </div>

      <div className="results" aria-live="polite">
        <h2>
          Estimated budget: {inr.format(total)} – {inr.format(upperEstimate)}
        </h2>
        <div>
          Base build ({selected.label}) <b>{inr.format(selected.base)}</b>
        </div>
        {copyFee > 0 && (
          <div>
            Copywriting &amp; editing <b>{inr.format(copyFee)}</b>
          </div>
        )}
        {waFee > 0 && (
          <div>
            WhatsApp booking automation <b>{inr.format(waFee)}</b>
          </div>
        )}
        {seoFee > 0 && (
          <div>
            Schema &amp; local SEO setup <b>{inr.format(seoFee)}</b>
          </div>
        )}
        {rushFee > 0 && (
          <div>
            Priority 7-day sprint <b>{inr.format(rushFee)}</b>
          </div>
        )}
        <p>
          Domain registration, hosting, and WhatsApp Business API messaging fees are billed
          separately at cost. Final quote is confirmed before kickoff.
        </p>
        <div className="actions">
          <Link className="pill" href={`/start?plan=${selected.plan}`}>
            Lock in a custom quote <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </>
  );
}
