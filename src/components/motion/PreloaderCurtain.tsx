"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

const SESSION_KEY = "nextscale_preloader_seen";

export function PreloaderCurtain() {
  const [shouldRender, setShouldRender] = useState(false);
  const [progress, setProgress] = useState(0);
  const curtainRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let seen = false;
    try {
      seen = window.sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      seen = false;
    }

    if (seen) return;

    setShouldRender(true);
    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage failures
    }
  }, []);

  useEffect(() => {
    if (!shouldRender || !curtainRef.current) return;

    const counter = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        setShouldRender(false);
      },
    });

    tl.to(counter, {
      val: 100,
      duration: 0.58,
      ease: "power2.out",
      onUpdate: () => {
        const nextVal = Math.round(counter.val);
        setProgress(nextVal);
        if (barRef.current) {
          barRef.current.style.transform = `scaleX(${nextVal / 100})`;
        }
      },
    }).to(
      curtainRef.current,
      {
        yPercent: -100,
        duration: 0.36,
        ease: "power4.inOut",
      },
      "+=0.05"
    );

    return () => {
      tl.kill();
    };
  }, [shouldRender]);

  if (!shouldRender) return null;

  return (
    <div
      ref={curtainRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#111111] px-6 py-8 text-[#F5F3EF] md:px-12 md:py-10"
    >
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-[#D8D3C8]">
        <span>NEXTSCALE // ACQUISITION STUDIO</span>
        <span>INDIA · GLOBAL</span>
      </div>

      <div className="my-auto flex flex-col gap-5">
        <div className="flex items-end justify-between">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#615E58]">
            CALIBRATING 4-GEAR ENGINE
          </span>
          <span className="font-mono text-5xl font-medium tabular-nums tracking-tight text-[#F5F3EF] md:text-7xl">
            {String(progress).padStart(2, "0")}
          </span>
        </div>

        <div className="h-[2px] w-full overflow-hidden bg-[#1C1B1A]">
          <div
            ref={barRef}
            className="h-full w-full origin-left scale-x-0 bg-[#FF5500]"
          />
        </div>
      </div>

      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-[#615E58]">
        <span>01 / SIGNAL · AUTHORITY · ADS · VOICE</span>
        <span className="text-[#FF5500]">LIVE IN 14 DAYS</span>
      </div>
    </div>
  );
}
