"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Loader2 } from "lucide-react";
import type { SiteAuditResult } from "@/lib/url-audit";

export function CompetitorAnalyser() {
  const [yours, setYours] = useState("");
  const [competitor, setCompetitor] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [pair, setPair] = useState<[SiteAuditResult, SiteAuditResult] | null>(null);

  async function compare(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/tools/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ urls: [yours, competitor] }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not compare websites.");
        setPair(null);
      } else {
        const [a, b] = (data.results ?? []) as SiteAuditResult[];
        if (!a?.ok) {
          setError(`Your site error: ${a?.error || "Unreachable"}`);
          setPair(null);
        } else if (!b?.ok) {
          setError(`Competitor error: ${b?.error || "Unreachable"}`);
          setPair(null);
        } else {
          setPair([a, b]);
        }
      }
    } catch {
      setError("Network error while comparing websites.");
      setPair(null);
    } finally {
      setLoading(false);
    }
  }

  const rows =
    pair &&
    ([
      ["Overall score", `${pair[0].scores.overall} / 100`, `${pair[1].scores.overall} / 100`],
      ["Response speed (TTFB)", `${pair[0].ttfbMs} ms`, `${pair[1].ttfbMs} ms`],
      ["Mobile viewport", pair[0].hasViewport ? "Yes" : "No", pair[1].hasViewport ? "Yes" : "No"],
      ["Title length", `${pair[0].titleLength} chars`, `${pair[1].titleLength} chars`],
      ["Meta description", `${pair[0].descriptionLength} chars`, `${pair[1].descriptionLength} chars`],
      [
        "Schema markup",
        pair[0].schemaTypes.length ? pair[0].schemaTypes.join(", ") : "None",
        pair[1].schemaTypes.length ? pair[1].schemaTypes.join(", ") : "None",
      ],
      ["WhatsApp CTA", pair[0].hasWhatsAppCta ? "Yes" : "No", pair[1].hasWhatsAppCta ? "Yes" : "No"],
      ["Pricing/booking signal", pair[0].hasPricingSignal ? "Yes" : "No", pair[1].hasPricingSignal ? "Yes" : "No"],
      ["Visible word count", `${pair[0].wordCount}`, `${pair[1].wordCount}`],
    ] as const);

  return (
    <>
      <form onSubmit={compare}>
        <label>
          Your website URL
          <input
            type="text"
            placeholder="https://yoursite.in"
            value={yours}
            onChange={(e) => setYours(e.target.value)}
            required
          />
        </label>
        <label>
          Competitor website URL
          <input
            type="text"
            placeholder="https://competitor.in"
            value={competitor}
            onChange={(e) => setCompetitor(e.target.value)}
            required
          />
        </label>
        <div className="actions">
          <button className="pill" type="submit" disabled={loading}>
            {loading ? "Comparing live pages..." : "Compare websites"}
            {loading ? <Loader2 size={18} /> : <ArrowRight size={18} />}
          </button>
        </div>
      </form>

      {error && <p role="status">{error}</p>}

      {pair && rows && (
        <div className="results" aria-live="polite">
          <h2>
            {pair[0].scores.overall >= pair[1].scores.overall
              ? `You lead by ${pair[0].scores.overall - pair[1].scores.overall} points`
              : `Competitor leads by ${pair[1].scores.overall - pair[0].scores.overall} points`}
          </h2>
          {rows.map(([label, youVal, compVal]) => (
            <div key={label}>
              <span>{label}</span>
              <b>
                You: {youVal} · Competitor: {compVal}
              </b>
            </div>
          ))}
          {pair[0].fixes.length > 0 && (
            <>
              <h2>Fastest ways to pull ahead</h2>
              <ol>
                {pair[0].fixes.slice(0, 5).map((fix) => (
                  <li key={fix}>{fix}</li>
                ))}
              </ol>
            </>
          )}
          <div className="actions">
            <Link className="pill" href="/start?plan=website">
              Upgrade your site <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
