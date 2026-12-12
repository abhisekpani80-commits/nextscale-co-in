"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { Pause, Play, Volume2, X, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { HOME_COPY } from "@/content/home";
import { ROUTES } from "@/lib/routes";
import { MagmaPillButton, StarburstIcon } from "@/components/ui/EditorialPrimitives";
import { DitherField } from "@/components/ui/DitherField";
import { StaticMagmaRibbonFallback } from "@/components/webgl/HeroMagmaRibbon";
import { VoiceDemoSynth, getWaveformBars } from "@/lib/voiceAudioEngine";
import { cn } from "@/lib/utils";

const HeroMagmaRibbon = dynamic(
  () =>
    import("@/components/webgl/HeroMagmaRibbon").then(
      (mod) => mod.HeroMagmaRibbon
    ),
  {
    ssr: false,
    loading: () => <StaticMagmaRibbonFallback />,
  }
);

export function Band1HeroSplit() {
  const { hero, voiceDemo } = HOME_COPY;

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  const synthRef = useRef<VoiceDemoSynth | null>(null);
  const elapsedRef = useRef(0);

  useEffect(() => {
    elapsedRef.current = elapsed;
  }, [elapsed]);

  useEffect(() => {
    return () => {
      synthRef.current?.stop();
      synthRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!isPlaying) {
      synthRef.current?.stop();
      return;
    }

    if (!synthRef.current) {
      synthRef.current = new VoiceDemoSynth();
    }
    synthRef.current.start(() => elapsedRef.current);

    const timer = window.setInterval(() => {
      setElapsed((prev) => {
        const next = prev + 0.25;
        if (next >= voiceDemo.totalDuration) {
          setIsPlaying(false);
          return 0;
        }
        return next;
      });
    }, 250);

    return () => {
      window.clearInterval(timer);
      synthRef.current?.stop();
    };
  }, [isPlaying, voiceDemo.totalDuration]);

  const toggleAudioDrawer = () => {
    if (!drawerOpen) {
      setDrawerOpen(true);
      setIsPlaying(true);
    } else {
      setIsPlaying((prev) => !prev);
    }
  };

  const closeDrawer = () => {
    setIsPlaying(false);
    setDrawerOpen(false);
  };

  const progressRatio = elapsed / voiceDemo.totalDuration;
  const bars = useMemo(
    () => getWaveformBars(42, isPlaying ? progressRatio : 0.12),
    [isPlaying, progressRatio]
  );

  const activeLineIndex = voiceDemo.transcript.findIndex(
    (line) => elapsed >= line.timeStart && elapsed < line.timeEnd
  );

  return (
    <section
      id="band-hero"
      className="relative overflow-hidden border-b border-[#D8D3C8] bg-[#F5F3EF] pb-16 pt-28 md:pb-24 md:pt-36"
    >
      <div className="container-editorial">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column (55% ~ 7 cols): Typography, Punch Subhead, Dual Action Bar */}
          <div className="flex min-w-0 flex-col justify-between gap-8 lg:col-span-7 lg:pr-6">
            <div className="flex min-w-0 flex-col gap-6">
              {/* Eyebrow Tag */}
              <div className="inline-flex w-fit max-w-full items-center gap-2 rounded-full border border-[#D8D3C8] bg-[#EAE6DE] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#615E58] sm:text-[11px] sm:tracking-[0.16em]">
                <span className="size-1.5 shrink-0 rounded-full bg-[#FF5500]" />
                <span className="leading-snug">{hero.eyebrow}</span>
              </div>

              {/* Giant Architectural Display H1 */}
              <motion.h1
                initial={{ opacity: 1, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: "spring", stiffness: 220, damping: 26 }}
                className="hero-display-h1 max-w-full uppercase text-[#111111]"
              >
                <span className="block">{hero.headlineLead}</span>
                <span className="block text-[#FF5500]">{hero.headlinePunch}</span>
              </motion.h1>

              {/* Crisp Subheadline */}
              <p className="editorial-body text-[#615E58]">
                {hero.subheadline}
              </p>

              {/* Dual Action Bar */}
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <MagmaPillButton href={hero.primaryCta.href} variant="magma">
                  {hero.primaryCta.label}
                </MagmaPillButton>

                <button
                  type="button"
                  onClick={toggleAudioDrawer}
                  data-cursor-label="LISTEN"
                  aria-expanded={drawerOpen}
                  className={cn(
                    "group inline-flex items-center gap-3 rounded-full border px-4 py-2.5 text-left transition-colors cursor-pointer",
                    drawerOpen
                      ? "border-[#111111] bg-[#111111] text-[#F5F3EF]"
                      : "border-[#D8D3C8] bg-[#EAE6DE] text-[#111111] hover:border-[#111111]"
                  )}
                >
                  <span
                    className={cn(
                      "flex size-9 shrink-0 items-center justify-center rounded-full transition-colors",
                      isPlaying
                        ? "bg-[#FF5500] text-[#F5F3EF]"
                        : "bg-[#111111] text-[#F5F3EF] group-hover:bg-[#FF5500]"
                    )}
                  >
                    {isPlaying ? (
                      <Pause className="size-3.5" />
                    ) : (
                      <Play className="size-3.5 translate-x-[1px]" />
                    )}
                  </span>
                  <span className="pr-1 text-xs font-semibold tracking-[-0.01em] md:text-sm">
                    {hero.secondaryCta.label}
                  </span>
                </button>
              </div>

              {/* Instant Inline Voice AI Audio Drawer */}
              <AnimatePresence initial={false}>
                {drawerOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ type: "spring", stiffness: 280, damping: 30 }}
                    className="overflow-hidden"
                  >
                    <div
                      data-cursor-surface="dark"
                      className="mt-2 rounded-2xl border border-[#D8D3C8]/20 bg-[#1C1B1A] p-5 text-[#F5F3EF]"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D8D3C8]/15 pb-3">
                        <div className="flex items-center gap-2.5">
                          <Volume2 className="size-4 text-[#FF5500]" />
                          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D8D3C8]">
                            {voiceDemo.scenarioTitle} · {voiceDemo.languageTag}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs text-[#FF5500] tabular-nums">
                            0:{String(Math.floor(elapsed)).padStart(2, "0")} / 0:
                            {voiceDemo.totalDuration}
                          </span>
                          <button
                            type="button"
                            onClick={closeDrawer}
                            aria-label="Close audio preview"
                            className="inline-flex size-7 items-center justify-center rounded-full border border-[#D8D3C8]/20 text-[#D8D3C8] hover:border-[#FF5500] hover:text-[#FF5500] cursor-pointer"
                          >
                            <X className="size-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Playable Interactive Waveform */}
                      <div className="mt-4 flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setIsPlaying((p) => !p)}
                          aria-label={isPlaying ? "Pause sample" : "Play sample"}
                          className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#FF5500] text-[#F5F3EF] transition-transform hover:scale-105 cursor-pointer"
                        >
                          {isPlaying ? (
                            <Pause className="size-4" />
                          ) : (
                            <Play className="size-4 translate-x-[1px]" />
                          )}
                        </button>

                        <div
                          role="slider"
                          aria-label="Seek call audio"
                          aria-valuemin={0}
                          aria-valuemax={voiceDemo.totalDuration}
                          aria-valuenow={Math.round(elapsed)}
                          tabIndex={0}
                          onClick={(e) => {
                            const rect = e.currentTarget.getBoundingClientRect();
                            const ratio = Math.min(
                              1,
                              Math.max(0, (e.clientX - rect.left) / rect.width)
                            );
                            setElapsed(ratio * voiceDemo.totalDuration);
                          }}
                          className="flex h-10 flex-1 items-center gap-[3px] cursor-pointer"
                        >
                          {bars.map((height, idx) => {
                            const activeBar =
                              idx / bars.length <= progressRatio;
                            return (
                              <span
                                key={idx}
                                className={cn(
                                  "flex-1 rounded-full transition-all duration-150",
                                  activeBar ? "bg-[#FF5500]" : "bg-[#615E58]/45"
                                )}
                                style={{ height: `${Math.round(height * 100)}%` }}
                              />
                            );
                          })}
                        </div>
                      </div>

                      {/* Synced Live Transcript */}
                      <div className="mt-4 flex flex-col gap-2 border-t border-[#D8D3C8]/15 pt-3">
                        {voiceDemo.transcript.map((line, idx) => {
                          const isCurrent =
                            idx === activeLineIndex ||
                            (activeLineIndex === -1 && idx === 0);
                          return (
                            <div
                              key={idx}
                              onClick={() => setElapsed(line.timeStart)}
                              className={cn(
                                "flex items-start gap-3 rounded-lg px-2.5 py-1.5 text-xs transition-colors cursor-pointer",
                                isCurrent
                                  ? "bg-[#111111] text-[#F5F3EF]"
                                  : "text-[#615E58] hover:text-[#D8D3C8]"
                              )}
                            >
                              <span
                                className={cn(
                                  "shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] pt-0.5",
                                  line.speaker === "AI AGENT"
                                    ? "text-[#FF5500]"
                                    : "text-[#D8D3C8]"
                                )}
                              >
                                {line.speaker}
                              </span>
                              <span className="leading-relaxed">{line.text}</span>
                            </div>
                          );
                        })}
                      </div>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#D8D3C8]/15 pt-3">
                        <div className="flex flex-wrap gap-2">
                          {voiceDemo.badges.map((badge) => (
                            <span
                              key={badge}
                              className="rounded-full border border-[#D8D3C8]/15 bg-[#111111] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#D8D3C8]"
                            >
                              {badge}
                            </span>
                          ))}
                        </div>
                        <Link
                          href={ROUTES.PROOF_VOICE}
                          className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#FF5500] hover:underline"
                        >
                          <span>Full Voice Simulator</span>
                          <ArrowUpRight className="size-3.5" />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Micro-Proof Strip */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#D8D3C8] pt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#615E58]">
              {hero.microProof.map((item, idx) => (
                <div key={item} className="flex items-center gap-2">
                  {idx > 0 && (
                    <span className="hidden text-[#D8D3C8] sm:inline">/</span>
                  )}
                  <span className="text-[#111111]">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column (45% ~ 5 cols): High-Contrast Monochrome Silhouette + OGL Magma Light-Ribbon */}
          <div className="min-w-0 lg:col-span-5">
            <div
              data-cursor-surface="dark"
              data-cursor-label="INSPECT"
              className="relative flex min-h-[400px] h-full flex-col justify-between overflow-hidden rounded-3xl bg-[#111111] p-6 text-[#F5F3EF] md:min-h-[540px] md:p-8"
            >
              <DitherField intensity={0.055} />

              {/* High-Contrast Monochrome Editorial Architectural Portrait / Silhouette */}
              <svg
                viewBox="0 0 420 520"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-90"
              >
                {/* Architectural grid lines */}
                <line x1="60" y1="0" x2="60" y2="520" stroke="#F5F3EF" strokeOpacity="0.06" />
                <line x1="210" y1="0" x2="210" y2="520" stroke="#F5F3EF" strokeOpacity="0.06" />
                <line x1="360" y1="0" x2="360" y2="520" stroke="#F5F3EF" strokeOpacity="0.06" />
                <line x1="0" y1="140" x2="420" y2="140" stroke="#F5F3EF" strokeOpacity="0.06" />
                <line x1="0" y1="360" x2="420" y2="360" stroke="#F5F3EF" strokeOpacity="0.06" />

                {/* Monochrome Brutalist Operator Silhouette & Monolith */}
                <circle cx="215" cy="175" r="98" fill="#1C1B1A" stroke="#F5F3EF" strokeOpacity="0.14" />
                <path
                  d="M110 520V355C110 295 156 248 215 248C274 248 320 295 320 355V520H110Z"
                  fill="#1C1B1A"
                />
                <circle cx="215" cy="172" r="52" fill="#EAE6DE" fillOpacity="0.88" />
                <path
                  d="M150 520V385C150 342 179 308 215 308C251 308 280 342 280 385V520H150Z"
                  fill="#0B0B0B"
                />
                {/* Crisp editorial horizon framing */}
                <rect x="28" y="28" width="364" height="464" rx="18" stroke="#F5F3EF" strokeOpacity="0.08" />
              </svg>

              {/* Interactive OGL Magma Light-Ribbon Shader */}
              <HeroMagmaRibbon />

              {/* Top Telemetry Bar */}
              <div className="relative z-10 flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#F5F3EF]/15 bg-[#1C1B1A]/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#EAE6DE] backdrop-blur-sm">
                  <span className="size-1.5 rounded-full bg-[#FF5500]" />
                  {hero.visualCard.tag}
                </span>
                <StarburstIcon size={20} color="#FF5500" />
              </div>

              {/* Bottom Telemetry Strip */}
              <div className="relative z-10 mt-auto rounded-2xl border border-[#F5F3EF]/12 bg-[#1C1B1A]/85 p-4 backdrop-blur-md">
                <div className="mb-3 flex items-center justify-between border-b border-[#F5F3EF]/10 pb-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#D8D3C8]">
                    {hero.visualCard.caption}
                  </span>
                  <span className="font-mono text-[10px] text-[#FF5500]">
                    01 / 04
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {hero.visualCard.metrics.map((m) => (
                    <div key={m.label} className="flex flex-col gap-0.5">
                      <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#615E58]">
                        {m.label}
                      </span>
                      <span className="font-mono text-sm font-medium text-[#F5F3EF] tabular-nums md:text-base">
                        {m.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
