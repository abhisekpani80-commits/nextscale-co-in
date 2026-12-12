"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { HOME_COPY } from "@/content/home";
import { HairlineSectionHeader } from "@/components/ui/EditorialPrimitives";
import { StaticTorusFallback } from "@/components/webgl/ObsidianTorusRing";
import { cn } from "@/lib/utils";

const ObsidianTorusRing = dynamic(
  () =>
    import("@/components/webgl/ObsidianTorusRing").then(
      (mod) => mod.ObsidianTorusRing
    ),
  {
    ssr: false,
    loading: () => <StaticTorusFallback activeStep={0} />,
  }
);

export function Band5RolloutTorus() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  const { rollout } = HOME_COPY;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const viewport = window.innerHeight || 800;
      const raw = (viewport - rect.top) / (viewport + rect.height);
      const clamped = Math.min(1, Math.max(0, raw));
      setScrollProgress(clamped);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="band-rollout"
      className="border-b border-[#D8D3C8] bg-[#F5F3EF] py-20 md:py-28"
    >
      <div className="container-editorial flex flex-col gap-12">
        <HairlineSectionHeader
          label="14-DAY DEPLOYMENT CADENCE"
          index={rollout.indexLabel}
        />

        {/* 3-Column Horizontal Composition */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left: Interactive R3F 3D Obsidian-Magma Torus Ring */}
          <div className="lg:col-span-4">
            <div className="relative flex h-[300px] items-center justify-center overflow-hidden rounded-3xl border border-[#D8D3C8] bg-[#EAE6DE] md:h-[340px]">
              <ObsidianTorusRing
                activeStep={activeStep}
                scrollProgress={scrollProgress}
              />
              <span className="pointer-events-none absolute bottom-3 left-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#615E58]">
                PHASE 0{activeStep + 1} // R3F FRESNEL TORUS
              </span>
            </div>
          </div>

          {/* Center: Bold Punch Headline */}
          <div className="flex flex-col gap-5 lg:col-span-4 lg:px-4">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#D8D3C8] bg-[#EAE6DE] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#111111]">
              <span className="size-1.5 rounded-full bg-[#FF5500]" />
              WEEKLY EXECUTION SPRINT
            </span>

            <h2 className="editorial-h2 text-[#111111]">
              <span className="block">{rollout.headlineLead}</span>
              <span className="block text-[#FF5500]">
                {rollout.headlinePunch}
              </span>
            </h2>

            <p className="text-sm leading-relaxed text-[#615E58]">
              {rollout.subnote}
            </p>
          </div>

          {/* Right: Clean Numbered Milestones */}
          <div className="flex flex-col divide-y divide-[#D8D3C8] border-y border-[#D8D3C8] lg:col-span-4">
            {rollout.steps.map((step, idx) => {
              const isActive = idx === activeStep;
              return (
                <button
                  key={step.index}
                  type="button"
                  onMouseEnter={() => setActiveStep(idx)}
                  onClick={() => setActiveStep(idx)}
                  className={cn(
                    "group flex w-full flex-col gap-2 py-5 text-left transition-colors cursor-pointer",
                    isActive ? "bg-[#EAE6DE]/65 px-4 -mx-0 rounded-xl" : "px-1"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs tracking-[0.16em] text-[#FF5500] tabular-nums">
                      {step.index} {step.window}
                    </span>
                    <span
                      className={cn(
                        "size-2 rounded-full transition-colors",
                        isActive ? "bg-[#FF5500]" : "bg-[#D8D3C8]"
                      )}
                    />
                  </div>
                  <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-[#111111]">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#615E58]">
                    {step.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
