"use client";

import React from "react";
import { HOME_COPY } from "@/content/home";
import {
  HairlineSectionHeader,
  NumberTicker,
  StarburstIcon,
} from "@/components/ui/EditorialPrimitives";
import { DitherField } from "@/components/ui/DitherField";

export function Band2RealityCheck() {
  const { realityCheck } = HOME_COPY;

  return (
    <section
      id="band-reality"
      className="border-b border-[#D8D3C8] bg-[#F5F3EF] py-20 md:py-28"
    >
      <div className="container-editorial">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Rounded Dark Visual Card (Monochrome Architectural Silhouette + Glowing Magma Sun Disc) */}
          <div className="lg:col-span-5">
            <div
              data-cursor-surface="dark"
              className="relative flex aspect-[4/4.4] w-full flex-col justify-between overflow-hidden rounded-3xl bg-[#111111] p-7 text-[#F5F3EF]"
            >
              <DitherField intensity={0.05} />

              {/* Glowing Magma Sun Disc + Monochrome Architectural Silhouette */}
              <svg
                viewBox="0 0 400 440"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <defs>
                  <radialGradient id="ns-magma-sun" cx="50%" cy="42%" r="36%">
                    <stop offset="0%" stopColor="#FF7A29" stopOpacity="1" />
                    <stop offset="48%" stopColor="#FF5500" stopOpacity="0.9" />
                    <stop offset="82%" stopColor="#FF5500" stopOpacity="0.18" />
                    <stop offset="100%" stopColor="#111111" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Subtle solar halo */}
                <circle cx="200" cy="175" r="145" fill="url(#ns-magma-sun)" />
                {/* Solid crisp Magma sun disc */}
                <circle cx="200" cy="175" r="68" fill="#FF5500" />

                {/* Architectural skyline silhouettes cutting across sun */}
                <rect x="34" y="210" width="76" height="230" fill="#1C1B1A" />
                <rect x="118" y="162" width="64" height="278" fill="#111111" />
                <path
                  d="M190 440V196C190 176 206 160 226 160C246 160 262 176 262 196V440H190Z"
                  fill="#161514"
                />
                <rect x="270" y="182" width="96" height="258" fill="#1C1B1A" />

                {/* Horizon precision line */}
                <line
                  x1="24"
                  y1="322"
                  x2="376"
                  y2="322"
                  stroke="#F5F3EF"
                  strokeOpacity="0.16"
                  strokeWidth="1"
                />
              </svg>

              <div className="relative z-10 flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D8D3C8]">
                  SIGNAL INFRASTRUCTURE // 2026
                </span>
                <span className="size-2 rounded-full bg-[#FF5500]" />
              </div>

              <div className="relative z-10 mt-auto rounded-2xl border border-[#F5F3EF]/10 bg-[#111111]/85 px-4 py-3 backdrop-blur-sm">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D8D3C8]">
                  &ldquo;WE PREFER AI OVER THIS&rdquo; ENDED BROCHURE AGENCIES.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Editorial Statement + 8-Point Starburst + 3 Tabular Proof Counters */}
          <div className="flex flex-col gap-7 lg:col-span-7">
            <HairlineSectionHeader
              label={realityCheck.sectionLabel}
              index="01 / 04"
            />

            <div className="flex items-start gap-4">
              <StarburstIcon
                size={32}
                color="#FF5500"
                className="mt-1 shrink-0"
              />
              <h2 className="editorial-h2 text-[#111111]">
                {realityCheck.headlineLead}{" "}
                <span className="text-[#FF5500]">
                  {realityCheck.headlinePunch}
                </span>
              </h2>
            </div>

            <p className="editorial-body text-[#615E58]">
              {realityCheck.body}
            </p>

            {/* 3 Tabular Proof Counters */}
            <div className="mt-2 grid gap-5 border-t border-[#D8D3C8] pt-8 sm:grid-cols-3">
              {realityCheck.counters.map((counter, idx) => (
                <div
                  key={counter.label}
                  className="flex flex-col gap-1.5 border-l border-[#D8D3C8] pl-4 first:border-l-0 first:pl-0 sm:first:border-l sm:first:pl-4"
                >
                  <div className="font-mono text-3xl font-medium tracking-tight text-[#111111] tabular-nums md:text-4xl">
                    <NumberTicker
                      value={counter.numericValue}
                      prefix={counter.prefix ?? ""}
                      suffix={counter.suffix}
                      delay={idx * 0.08}
                    />
                  </div>
                  <p className="text-xs font-medium leading-snug text-[#615E58] md:text-sm">
                    {counter.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
