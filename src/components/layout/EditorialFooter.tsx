"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, MessageCircle, ShieldCheck } from "lucide-react";
import { FOOTER_COLUMNS, ROUTES, SITE_IDENTITY } from "@/lib/routes";
import { StarburstIcon } from "@/components/ui/EditorialPrimitives";
import { useCurrency } from "@/context/currency";

function LiveIstClock() {
  const [timeStr, setTimeStr] = useState<string>("--:--:-- IST");

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date());
        setTimeStr(`${formatted} IST`);
      } catch {
        setTimeStr("LIVE IST");
      }
    };
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return <span className="font-mono tabular-nums">{timeStr}</span>;
}

export function EditorialFooter() {
  const { formatRetainer } = useCurrency();

  return (
    <footer className="mt-16 border-t border-[#D8D3C8] bg-[#F5F3EF] pb-10 pt-10 text-[#111111]">
      <div className="container-editorial flex flex-col gap-12">
        {/* Top Rounded Obsidian CTA Bar */}
        <div
          data-cursor-surface="dark"
          className="flex flex-col justify-between gap-6 rounded-3xl bg-[#111111] px-6 py-8 text-[#F5F3EF] md:flex-row md:items-center md:px-10 md:py-10"
        >
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FF5500]">
              READY IN 14 DAYS · FROM {formatRetainer(25000, 1500)}
            </span>
            <h2 className="font-display text-2xl font-bold tracking-[-0.03em] md:text-4xl">
              Stop leaking warm leads to voicemail.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={ROUTES.PRICING_AUDIT_GATE}
              data-cursor="snap"
              className="group inline-flex items-center gap-2 rounded-full bg-[#FF5500] px-6 py-3.5 text-sm font-semibold text-[#F5F3EF] transition-colors hover:bg-[#F5F3EF] hover:text-[#111111]"
            >
              <span>Book Pipeline Audit</span>
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <a
              href={SITE_IDENTITY.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#D8D3C8]/25 px-5 py-3.5 text-sm font-medium text-[#F5F3EF] transition-colors hover:border-[#FF5500] hover:text-[#FF5500]"
            >
              <MessageCircle className="size-4" />
              <span>WhatsApp Founder</span>
            </a>
          </div>
        </div>

        {/* 4-Column Link Grid + Brand Telemetry */}
        <div className="grid gap-10 border-b border-[#D8D3C8] pb-12 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-6 lg:col-span-4">
            <div className="flex flex-col gap-4">
              <Link href={ROUTES.HOME} className="inline-flex items-center gap-2.5">
                <StarburstIcon size={22} color="#FF5500" />
                <span className="font-display text-lg font-extrabold tracking-[-0.03em]">
                  {SITE_IDENTITY.brand}
                </span>
              </Link>
              <p className="max-w-sm text-sm leading-relaxed text-[#615E58]">
                Full-stack client acquisition studio installing signal-based lead
                pipelines, founder authority, conversion labs, and 24/7 AI voice
                telephony.
              </p>
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#D8D3C8] bg-[#EAE6DE] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#111111]">
                <ShieldCheck className="size-3.5 text-[#FF5500]" />
                <span>{SITE_IDENTITY.msmeLabel}</span>
              </div>
            </div>

            {/* Direct Founder Contacts */}
            <div className="flex flex-col gap-2 text-sm">
              <a
                href={`mailto:${SITE_IDENTITY.email}`}
                className="inline-flex w-fit items-center gap-2 font-mono text-xs text-[#111111] hover:text-[#FF5500]"
              >
                <Mail className="size-3.5 text-[#FF5500]" />
                <span>{SITE_IDENTITY.email}</span>
              </a>
              <a
                href={SITE_IDENTITY.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2 font-mono text-xs text-[#615E58] hover:text-[#111111]"
              >
                <span>Direct WhatsApp: {SITE_IDENTITY.whatsappDisplay}</span>
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </div>

          {/* 4 Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading} className="flex flex-col gap-3">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#615E58]">
                  {col.heading}
                </h3>
                <ul className="flex flex-col gap-2.5">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm font-medium text-[#111111] transition-colors hover:text-[#FF5500]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Legal & Live IST Status */}
        <div className="flex flex-col justify-between gap-4 text-xs text-[#615E58] sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>
              © 2026 {SITE_IDENTITY.legalName} · Founded by{" "}
              <Link
                href={ROUTES.ABOUT}
                className="font-medium text-[#111111] underline decoration-[#D8D3C8] underline-offset-4 hover:decoration-[#FF5500]"
              >
                {SITE_IDENTITY.founder}
              </Link>
            </span>
            <span className="hidden sm:inline">·</span>
            <span>{SITE_IDENTITY.location}</span>
            <span className="hidden sm:inline">·</span>
            <LiveIstClock />
          </div>

          <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.14em]">
            <a
              href={SITE_IDENTITY.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FF5500]"
            >
              LinkedIn
            </a>
            <a
              href={SITE_IDENTITY.socials.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FF5500]"
            >
              YouTube
            </a>
            <a
              href={SITE_IDENTITY.socials.x}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FF5500]"
            >
              X
            </a>
            <a
              href={SITE_IDENTITY.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FF5500]"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
