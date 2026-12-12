"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Loader2 } from "lucide-react";
import type { SiteAuditResult } from "@/lib/url-audit";

export function Grader() {
  const [url, setUrl] = useState("https://nextscale.co.in");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<SiteAuditResult | null>(null);

  async function runAudit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/tools/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ urls: [url] }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to audit URL.");
        setResult(null);
      } else {
        const first = data.results?.[0] as SiteAuditResult | undefined;
        if (!first || !first.ok) {
          setError(first?.error || "Could not inspect this URL.");
          setResult(null);
        } else {
          setResult(first);
        }
      }
    } catch {
      setError("Network error while checking the website.");
      setResult(null);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <form onSubmit={runAudit}>
        <label>
          Website URL to audit
          <input
            type="text"
            placeholder="https://yourbusiness.in"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            required
          />
        </label>
        <div className="actions">
          <button className="pill" type="submit" disabled={loading}>
            {loading ? "Checking live page..." : "Grade my website"}
            {loading ? <Loader2 size={18} /> : <ArrowRight size={18} />}
          </button>
        </div>
      </form>

      {error && <p role="status">{error}</p>}

      {result && (
        <div className="results" aria-live="polite">
          <h2>Overall score: {result.scores.overall} / 100</h2>
          <div>
            Mobile &amp; speed <b>{result.scores.mobileAndSpeed} / 100</b>
          </div>
          <div>
            SEO &amp; metadata <b>{result.scores.seoAndMetadata} / 100</b>
          </div>
          <div>
            AI &amp; schema readiness <b>{result.scores.aiAndSchema} / 100</b>
          </div>
          <div>
            Conversion &amp; booking <b>{result.scores.conversion} / 100</b>
          </div>
          <div>
            Server response (TTFB) <b>{result.ttfbMs} ms</b>
          </div>
          <div>
            Title length <b>{result.titleLength} chars</b>
          </div>
          <div>
            Meta description <b>{result.descriptionLength} chars</b>
          </div>
          <div>
            Schema detected{" "}
            <b>{result.schemaTypes.length ? result.schemaTypes.join(", ") : "None"}</b>
          </div>
          <div>
            WhatsApp booking CTA <b>{result.hasWhatsAppCta ? "Found" : "Missing"}</b>
          </div>

          {result.fixes.length > 0 && (
            <>
              <h2>Priority fixes ({result.fixes.length})</h2>
              <ol>
                {result.fixes.map((fix) => (
                  <li key={fix}>{fix}</li>
                ))}
              </ol>
            </>
          )}

          {result.strengths.length > 0 && (
            <>
              <h2>What is already working</h2>
              <ol>
                {result.strengths.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            </>
          )}

          <div className="actions">
            <Link className="pill" href="/start?plan=website">
              Fix these with NextScale <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
