"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const STAGES = [
  { id: "band-hero", label: "01", name: "OVERVIEW" },
  { id: "band-reality", label: "02", name: "REALITY" },
  { id: "band-gears", label: "03", name: "4 GEARS" },
  { id: "band-rollout", label: "04", name: "ROLLOUT" },
];

export function VerticalScrollRail() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const elements = STAGES.map((s) => document.getElementById(s.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = STAGES.findIndex((s) => s.id === entry.target.id);
            if (idx !== -1) setActiveIndex(idx);
          }
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const activeStage = STAGES[activeIndex] ?? STAGES[0];

  return (
    <aside
      aria-label="Section index indicator"
      className="pointer-events-none fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 xl:flex"
    >
      <span className="font-mono text-[10px] tracking-[0.2em] text-[#111111] tabular-nums [writing-mode:vertical-rl]">
        {activeStage.label} / 04
      </span>

      <div className="flex flex-col items-center gap-2 py-2">
        {STAGES.map((stage, idx) => {
          const isActive = idx === activeIndex;
          return (
            <span
              key={stage.id}
              className={cn(
                "block w-[2px] rounded-full transition-all duration-300",
                isActive ? "h-6 bg-[#FF5500]" : "h-2.5 bg-[#D8D3C8]"
              )}
            />
          );
        })}
      </div>

      <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#615E58] [writing-mode:vertical-rl]">
        {activeStage.name}
      </span>
    </aside>
  );
}
