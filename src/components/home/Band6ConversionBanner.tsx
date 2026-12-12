"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HOME_COPY } from "@/content/home";
import { MagmaPillButton } from "@/components/ui/EditorialPrimitives";
import { DitherField } from "@/components/ui/DitherField";
import { useCurrency } from "@/context/currency";

export function Band6ConversionBanner() {
  const { closingBanner } = HOME_COPY;
  const { formatRetainer } = useCurrency();

  return (
    <section
      id="band-conversion"
      className="bg-[#F5F3EF] pt-16 pb-6 md:pt-24"
    >
      <div className="container-editorial">
        <div
          data-cursor-surface="dark"
          className="relative overflow-hidden rounded-[2rem] bg-[#111111] px-6 py-14 text-[#F5F3EF] md:px-14 md:py-20"
        >
          <DitherField intensity={0.05} />

          {/* Subtle Magma Horizontal Light Flare Across Lower Seam */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px]"
            style={{
              background:
                "linear-gradient(90deg, transparent 5%, #FF5500 35%, #FF7A29 55%, #FF5500 72%, transparent 95%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 -bottom-14 h-28 rounded-full opacity-45 blur-3xl"
            style={{
              background:
                "radial-gradient(ellipse at center, #FF5500 0%, #FF7A29 45%, transparent 75%)",
            }}
          />

          <div className="relative z-10 flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <div className="flex max-w-3xl flex-col gap-5">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#D8D3C8]">
                {closingBanner.eyebrow}
              </span>

              <h2 className="editorial-h2 text-[#F5F3EF]">
                {closingBanner.headlineLead}{" "}
                <span className="text-[#FF5500]">
                  {closingBanner.headlinePunch}
                </span>
              </h2>
            </div>

            <div className="flex flex-col items-start gap-4 lg:items-end">
              <div className="flex flex-wrap items-center gap-3">
                <MagmaPillButton
                  href={closingBanner.ctaHref}
                  variant="magma"
                  className="px-7 py-4 text-base"
                >
                  {closingBanner.ctaLabel}
                </MagmaPillButton>

                <Link
                  href={closingBanner.secondaryCtaHref}
                  className="inline-flex items-center gap-2 rounded-full border border-[#F5F3EF]/20 px-5 py-3.5 text-sm font-medium text-[#F5F3EF] transition-colors hover:border-[#FF5500] hover:text-[#FF5500]"
                >
                  <span>{closingBanner.secondaryCtaLabel}</span>
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>

              <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#D8D3C8]">
                Single Engine starts at {formatRetainer(25000, 1500)} · Rolling monthly
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
