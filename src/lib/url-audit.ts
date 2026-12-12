import net from "node:net";

export interface SiteAuditResult {
  url: string;
  finalUrl: string;
  ok: boolean;
  error?: string;
  statusCode: number;
  ttfbMs: number;
  https: boolean;
  title: string;
  titleLength: number;
  description: string;
  descriptionLength: number;
  canonical: string;
  hasViewport: boolean;
  h1Count: number;
  firstH1: string;
  h2Count: number;
  imgCount: number;
  missingAltCount: number;
  schemaTypes: string[];
  hasOgTags: boolean;
  hasWhatsAppCta: boolean;
  hasTelCta: boolean;
  hasForm: boolean;
  hasPricingSignal: boolean;
  wordCount: number;
  scores: {
    overall: number;
    mobileAndSpeed: number;
    seoAndMetadata: number;
    aiAndSchema: number;
    conversion: number;
  };
  strengths: string[];
  fixes: string[];
}

function isPrivateHost(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (
    host === "localhost" ||
    host.endsWith(".localhost") ||
    host.endsWith(".local") ||
    host.endsWith(".internal") ||
    host === "0.0.0.0" ||
    host === "::1"
  ) {
    return true;
  }
  const ipVersion = net.isIP(host);
  if (ipVersion === 4) {
    const parts = host.split(".").map(Number);
    if (parts[0] === 10 || parts[0] === 127 || parts[0] === 0) return true;
    if (parts[0] === 169 && parts[1] === 254) return true;
    if (parts[0] === 192 && parts[1] === 168) return true;
    if (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) return true;
  }
  if (ipVersion === 6) {
    if (host === "::1" || host.startsWith("fc") || host.startsWith("fd") || host.startsWith("fe80")) {
      return true;
    }
  }
  return false;
}

export function normalizeAuditUrl(raw: string): URL | null {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 300) return null;
  const withProto = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(withProto);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
    if (!parsed.hostname || !parsed.hostname.includes(".")) return null;
    if (isPrivateHost(parsed.hostname)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function stripTags(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function extractAttr(tag: string, attr: string): string {
  const re = new RegExp(`${attr}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, "i");
  const m = tag.match(re);
  return (m?.[1] ?? m?.[2] ?? m?.[3] ?? "").trim();
}

function collectSchemaTypes(html: string): string[] {
  const types = new Set<string>();
  const re = /<script[^>]*type\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html)) !== null) {
    try {
      const parsed = JSON.parse(m[1]);
      const visit = (node: unknown) => {
        if (!node || typeof node !== "object") return;
        if (Array.isArray(node)) {
          node.forEach(visit);
          return;
        }
        const obj = node as Record<string, unknown>;
        if (typeof obj["@type"] === "string") types.add(obj["@type"]);
        else if (Array.isArray(obj["@type"])) {
          obj["@type"].forEach((t) => typeof t === "string" && types.add(t));
        }
        if (Array.isArray(obj["@graph"])) obj["@graph"].forEach(visit);
      };
      visit(parsed);
    } catch {
      // Ignore malformed JSON-LD block
    }
  }
  return Array.from(types);
}

export async function auditWebsiteUrl(rawUrl: string): Promise<SiteAuditResult> {
  const parsed = normalizeAuditUrl(rawUrl);
  if (!parsed) {
    return emptyErrorResult(rawUrl, "Enter a valid public website domain or URL (e.g. https://example.com).");
  }

  const start = Date.now();
  try {
    const res = await fetch(parsed.toString(), {
      method: "GET",
      redirect: "follow",
      signal: AbortSignal.timeout(8500),
      headers: {
        "User-Agent": "NextScaleSiteAuditBot/1.0 (+https://nextscale.co.in/free/website-grader)",
        Accept: "text/html,application/xhtml+xml",
      },
    });
    const ttfbMs = Date.now() - start;
    const finalParsed = new URL(res.url || parsed.toString());
    if (isPrivateHost(finalParsed.hostname)) {
      return emptyErrorResult(rawUrl, "Target host resolved to a restricted address.");
    }

    const contentType = res.headers.get("content-type") ?? "";
    if (!contentType.includes("text/html") && !contentType.includes("application/xhtml")) {
      return emptyErrorResult(parsed.toString(), `Received non-HTML response (${contentType || res.status}).`);
    }

    const html = (await res.text()).slice(0, 512_000);
    const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const title = (titleMatch?.[1] ?? "").replace(/\s+/g, " ").trim();

    const metaTags = html.match(/<meta\b[^>]*>/gi) ?? [];
    let description = "";
    let hasViewport = false;
    let hasOgTags = false;
    for (const tag of metaTags) {
      const name = extractAttr(tag, "name").toLowerCase();
      const prop = extractAttr(tag, "property").toLowerCase();
      if (name === "description" && !description) description = extractAttr(tag, "content");
      if (name === "viewport") hasViewport = true;
      if (prop === "og:title" || prop === "og:description") hasOgTags = true;
    }

    const linkTags = html.match(/<link\b[^>]*>/gi) ?? [];
    let canonical = "";
    for (const tag of linkTags) {
      if (extractAttr(tag, "rel").toLowerCase().split(/\s+/).includes("canonical")) {
        canonical = extractAttr(tag, "href");
        break;
      }
    }

    const h1Matches = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
    const h1Count = h1Matches.length;
    const firstH1 = h1Matches[0] ? stripTags(h1Matches[0][1]).slice(0, 140) : "";
    const h2Count = (html.match(/<h2\b[^>]*>/gi) ?? []).length;

    const imgTags = html.match(/<img\b[^>]*>/gi) ?? [];
    const imgCount = imgTags.length;
    const missingAltCount = imgTags.filter((tag) => {
      const hasAltAttr = /\balt\s*=/i.test(tag);
      return !hasAltAttr || extractAttr(tag, "alt") === "";
    }).length;

    const schemaTypes = collectSchemaTypes(html);
    const lower = html.toLowerCase();
    const hasWhatsAppCta = lower.includes("wa.me/") || lower.includes("api.whatsapp.com");
    const hasTelCta = /href\s*=\s*["']tel:/i.test(html);
    const hasForm = /<form\b/i.test(html);
    const hasPricingSignal = /(₹|\binr\b|\bpricing\b|\bstarting at\b|\bfrom\s+\$|book\s+now|book\s+a|appointment)/i.test(html);
    const text = stripTags(html);
    const wordCount = text ? text.split(/\s+/).length : 0;
    const https = finalParsed.protocol === "https:";

    // Score calculation (0-100 across 4 balanced pillars)
    let mobileAndSpeed = 0;
    if (https) mobileAndSpeed += 30;
    if (hasViewport) mobileAndSpeed += 35;
    if (ttfbMs <= 600) mobileAndSpeed += 35;
    else if (ttfbMs <= 1200) mobileAndSpeed += 25;
    else if (ttfbMs <= 2200) mobileAndSpeed += 12;

    let seoAndMetadata = 0;
    if (title.length >= 25 && title.length <= 65) seoAndMetadata += 25;
    else if (title.length > 0) seoAndMetadata += 12;
    if (description.length >= 90 && description.length <= 165) seoAndMetadata += 25;
    else if (description.length > 0) seoAndMetadata += 12;
    if (canonical) seoAndMetadata += 20;
    if (h1Count === 1) seoAndMetadata += 15;
    else if (h1Count > 1) seoAndMetadata += 7;
    if (imgCount === 0 || missingAltCount === 0) seoAndMetadata += 15;
    else if (missingAltCount < imgCount) seoAndMetadata += 7;

    let aiAndSchema = 0;
    if (schemaTypes.length >= 2) aiAndSchema += 40;
    else if (schemaTypes.length === 1) aiAndSchema += 25;
    if (hasOgTags) aiAndSchema += 20;
    if (h2Count >= 2) aiAndSchema += 20;
    if (wordCount >= 250) aiAndSchema += 20;
    else if (wordCount >= 100) aiAndSchema += 10;

    let conversion = 0;
    if (hasWhatsAppCta) conversion += 35;
    if (hasTelCta || hasForm) conversion += 30;
    if (hasPricingSignal) conversion += 20;
    if (res.status >= 200 && res.status < 300) conversion += 15;

    const overall = Math.round((mobileAndSpeed + seoAndMetadata + aiAndSchema + conversion) / 4);

    const strengths: string[] = [];
    const fixes: string[] = [];

    if (https) strengths.push("Served over HTTPS.");
    else fixes.push("Enable HTTPS/SSL across your domain so browsers and search engines trust the page.");

    if (hasViewport) strengths.push("Mobile viewport meta tag is configured.");
    else fixes.push("Add a responsive viewport meta tag so layouts scale cleanly on phones.");

    if (ttfbMs <= 800) strengths.push(`Fast server response (${ttfbMs} ms).`);
    else fixes.push(`Reduce initial server response time (${ttfbMs} ms observed; aim under 600 ms).`);

    if (title.length >= 25 && title.length <= 65) strengths.push(`Clean title tag (${title.length} chars).`);
    else fixes.push(title ? `Adjust title tag length (currently ${title.length} chars; aim for 30–60 chars with service + location).` : "Add a descriptive <title> tag.");

    if (description.length >= 90 && description.length <= 165) strengths.push(`Meta description is well-sized (${description.length} chars).`);
    else fixes.push(description ? `Tune meta description length (currently ${description.length} chars; aim for 110–160 chars).` : "Add a meta description summarizing your offer and call to action.");

    if (!canonical) fixes.push("Add a canonical link tag to prevent duplicate URL indexing.");
    if (h1Count !== 1) fixes.push(h1Count === 0 ? "Add one clear <h1> heading naming your service." : `Use a single <h1> heading (found ${h1Count}).`);
    if (missingAltCount > 0) fixes.push(`Add descriptive alt text to ${missingAltCount} image(s) missing alt attributes.`);

    if (schemaTypes.length > 0) strengths.push(`Structured data detected (${schemaTypes.join(", ")}).`);
    else fixes.push("Add JSON-LD Schema.org markup (Organization, Service, FAQPage) so Google and AI tools cite your business accurately.");

    if (hasWhatsAppCta) strengths.push("Direct WhatsApp enquiry link detected.");
    else fixes.push("Add a prefilled WhatsApp click-to-chat button so mobile visitors can enquire in one tap.");

    if (!hasForm && !hasTelCta) fixes.push("Provide a fallback contact form or tap-to-call link alongside chat.");
    if (!hasPricingSignal) fixes.push("State a starting price or clear booking expectation so high-intent visitors don't bounce.");

    return {
      url: parsed.toString(),
      finalUrl: res.url || parsed.toString(),
      ok: true,
      statusCode: res.status,
      ttfbMs,
      https,
      title,
      titleLength: title.length,
      description,
      descriptionLength: description.length,
      canonical,
      hasViewport,
      h1Count,
      firstH1,
      h2Count,
      imgCount,
      missingAltCount,
      schemaTypes,
      hasOgTags,
      hasWhatsAppCta,
      hasTelCta,
      hasForm,
      hasPricingSignal,
      wordCount,
      scores: { overall, mobileAndSpeed, seoAndMetadata, aiAndSchema, conversion },
      strengths,
      fixes,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Could not reach website.";
    return emptyErrorResult(parsed.toString(), `Could not fetch site (${message}). Verify the domain is public and online.`);
  }
}

function emptyErrorResult(url: string, error: string): SiteAuditResult {
  return {
    url,
    finalUrl: url,
    ok: false,
    error,
    statusCode: 0,
    ttfbMs: 0,
    https: false,
    title: "",
    titleLength: 0,
    description: "",
    descriptionLength: 0,
    canonical: "",
    hasViewport: false,
    h1Count: 0,
    firstH1: "",
    h2Count: 0,
    imgCount: 0,
    missingAltCount: 0,
    schemaTypes: [],
    hasOgTags: false,
    hasWhatsAppCta: false,
    hasTelCta: false,
    hasForm: false,
    hasPricingSignal: false,
    wordCount: 0,
    scores: { overall: 0, mobileAndSpeed: 0, seoAndMetadata: 0, aiAndSchema: 0, conversion: 0 },
    strengths: [],
    fixes: [],
  };
}
