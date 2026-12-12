"use client";

import React from "react";
import { cn } from "@/lib/utils";

/**
 * Subtle tactile paper-grain / monochrome-magma dither overlay
 * (Zero purple/cyan tones; uses SVG feTurbulence + subtle radial ember tint)
 */
export function DitherField({
  className,
  intensity = 0.04,
}: {
  className?: string;
  intensity?: number;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      <svg className="h-full w-full" style={{ opacity: intensity }}>
        <filter id="ns-editorial-noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#ns-editorial-noise)" />
      </svg>
    </div>
  );
}
