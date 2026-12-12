"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Pause, Play } from "lucide-react";
import { HOME_COPY } from "@/content/home";
import { ROUTES } from "@/lib/routes";
import {
  CircularArrowBadge,
  HairlineSectionHeader,
} from "@/components/ui/EditorialPrimitives";
import { VoiceDemoSynth, getWaveformBars } from "@/lib/voiceAudioEngine";
import { cn } from "@/lib/utils";

export function Band4ReceiptsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { receipts, voiceDemo } = HOME_COPY;

  const [activeSlide, setActiveSlide] = useState(0);
  const [selectedMonth, setSelectedMonth] = useState(
    receipts.linkedinMilestones.length - 1
  );
  const [leadFilter, setLeadFilter] = useState<"ALL" | "B2B SaaS" | "Clinics & Healthcare">("ALL");

  // Embedded Audio Player state inside Card 2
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

  const scrollTrack = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const nextIndex = Math.max(0, Math.min(2, activeSlide + direction));
    setActiveSlide(nextIndex);
    const child = el.children[nextIndex] as HTMLElement | undefined;
    if (child) {
      el.scrollTo({ left: child.offsetLeft, behavior: "smooth" });
    }
  };

  const activeMilestone = receipts.linkedinMilestones[selectedMonth];
  const progressRatio = elapsed / voiceDemo.totalDuration;
  const waveformBars = useMemo(
    () => getWaveformBars(28, isPlaying ? progressRatio : 0.2),
    [isPlaying, progressRatio]
  );

  const currentLine =
    voiceDemo.transcript.find(
      (line) => elapsed >= line.timeStart && elapsed < line.timeEnd
    ) ?? voiceDemo.transcript[0];

  const visibleLeads =
    leadFilter === "ALL"
      ? receipts.leadRows
      : receipts.leadRows.filter((row) => row.sector === leadFilter);

  return (
    <section
      id="band-receipts"
      className="border-b border-[#D8D3C8] bg-[#F5F3EF] py-20 md:py-28"
    >
      <div className="container-editorial flex flex-col gap-10">
        <HairlineSectionHeader
          label="SHOW BEFORE YOU ASK"
          index={receipts.indexLabel}
        />

        {/* Header Row with Tactile < and > Controls */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex flex-col gap-3">
            <h2 className="editorial-h2 text-[#111111]">
              {receipts.headline}
            </h2>
            <p className="editorial-body text-[#615E58]">{receipts.subcopy}</p>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-[#615E58] tabular-nums">
              0{activeSlide + 1} / 03
            </span>
            <button
              type="button"
              onClick={() => scrollTrack(-1)}
              aria-label="Previous receipt card"
              className="inline-flex size-11 items-center justify-center rounded-full border border-[#D8D3C8] bg-[#EAE6DE] text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-[#F5F3EF] cursor-pointer"
            >
              <ArrowLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack(1)}
              aria-label="Next receipt card"
              className="inline-flex size-11 items-center justify-center rounded-full border border-[#111111] bg-[#111111] text-[#F5F3EF] transition-colors hover:border-[#FF5500] hover:bg-[#FF5500] cursor-pointer"
            >
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Track of 3 Dark-Framed Interactive Preview Cards */}
        <div
          ref={trackRef}
          onScroll={(e) => {
            const el = e.currentTarget;
            const idx = Math.round(el.scrollLeft / (el.clientWidth * 0.72));
            setActiveSlide(Math.max(0, Math.min(2, idx)));
          }}
          className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 lg:grid lg:grid-cols-3 lg:overflow-visible"
        >
          {/* Card 1: 0 to 10,000+ LinkedIn Followers in 6 Months */}
          <article
            data-cursor-surface="dark"
            data-cursor-label="INSPECT"
            className="group flex w-[88vw] shrink-0 snap-start flex-col justify-between gap-6 rounded-3xl border border-[#D8D3C8]/15 bg-[#1C1B1A] p-6 text-[#F5F3EF] lg:w-auto"
          >
            <div className="flex flex-col gap-5">
              <div className="flex items-center justify-between border-b border-[#F5F3EF]/10 pb-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#FF5500]">
                  RECEIPT 01 · AUTHORITY
                </span>
                <span className="font-mono text-[11px] text-[#D8D3C8]">
                  6 MONTHS
                </span>
              </div>

              <div>
                <h3 className="font-display text-xl font-bold tracking-[-0.02em]">
                  0 to 10,000+ LinkedIn Followers
                </h3>
                <p className="mt-1 text-xs text-[#D8D3C8]/80">
                  Click any month bar to inspect the winning founder hook.
                </p>
              </div>

              {/* Interactive Mini-Chart */}
              <div className="rounded-2xl border border-[#F5F3EF]/10 bg-[#111111] p-4">
                <div className="mb-3 flex items-baseline justify-between">
                  <span className="font-mono text-2xl font-medium text-[#F5F3EF] tabular-nums">
                    {activeMilestone.followers.toLocaleString("en-US")}
                  </span>
                  <span className="font-mono text-[11px] text-[#FF5500]">
                    {activeMilestone.impressions}
                  </span>
                </div>

                <div className="flex h-24 items-end gap-2">
                  {receipts.linkedinMilestones.map((pt, idx) => {
                    const heightPct = Math.max(
                      16,
                      Math.round((pt.followers / 10500) * 100)
                    );
                    const isSelected = idx === selectedMonth;
                    return (
                      <button
                        key={pt.month}
                        type="button"
                        onClick={() => setSelectedMonth(idx)}
                        aria-label={`Inspect ${pt.month}: ${pt.followers} followers`}
                        className="flex h-full flex-1 flex-col items-center justify-end gap-1.5 cursor-pointer"
                      >
                        <span
                          className={cn(
                            "w-full rounded-t-md transition-all duration-200",
                            isSelected
                              ? "bg-[#FF5500]"
                              : "bg-[#615E58]/50 hover:bg-[#D8D3C8]/65"
                          )}
                          style={{ height: `${heightPct}%` }}
                        />
                        <span
                          className={cn(
                            "font-mono text-[10px]",
                            isSelected ? "text-[#FF5500]" : "text-[#615E58]"
                          )}
                        >
                          {pt.month}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <p className="mt-3 border-t border-[#F5F3EF]/10 pt-2.5 font-mono text-[11px] text-[#D8D3C8]">
                  WINNING HOOK: {activeMilestone.hookWinner}
                </p>
              </div>
            </div>

            <Link
              href={ROUTES.PROOF_AUTHORITY}
              className="flex items-center justify-between border-t border-[#F5F3EF]/10 pt-4 text-xs font-mono uppercase tracking-[0.16em] text-[#D8D3C8] hover:text-[#FF5500]"
            >
              <span>Inspect Hook Teardown</span>
              <CircularArrowBadge label="Inspect LinkedIn Hook Teardown" dark />
            </Link>
          </article>

          {/* Card 2: Live Voice AI Call Sample */}
          <article
            data-cursor-surface="dark"
            data-cursor-label="LISTEN"
            className="group flex w-[88vw] shrink-0 snap-start flex-col justify-between gap-6 rounded-3xl border border-[#D8D3C8]/15 bg-[#1C1B1A] p-6 text-[#F5F3EF] lg:w-auto"
          >
            <div className="flex flex-col gap-5">
              <div className="flex items-center justify-between border-b border-[#F5F3EF]/10 pb-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#FF5500]">
                  RECEIPT 02 · VOICE AI
                </span>
                <span className="font-mono text-[11px] text-[#D8D3C8] tabular-nums">
                  PICKUP: 1.2s
                </span>
              </div>

              <div>
                <h3 className="font-display text-xl font-bold tracking-[-0.02em]">
                  Live Voice AI Call Sample
                </h3>
                <p className="mt-1 text-xs text-[#D8D3C8]/80">
                  Real telephony cadence converting a missed clinic call in 28s.
                </p>
              </div>

              {/* Embedded Playable Waveform */}
              <div className="rounded-2xl border border-[#F5F3EF]/10 bg-[#111111] p-4">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((prev) => !prev)}
                    aria-label={isPlaying ? "Pause call sample" : "Play call sample"}
                    className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#FF5500] text-[#F5F3EF] transition-transform hover:scale-105 cursor-pointer"
                  >
                    {isPlaying ? (
                      <Pause className="size-4" />
                    ) : (
                      <Play className="size-4 translate-x-[1px]" />
                    )}
                  </button>

                  <div className="flex h-10 flex-1 items-center gap-[2.5px]">
                    {waveformBars.map((h, i) => {
                      const lit = i / waveformBars.length <= progressRatio;
                      return (
                        <span
                          key={i}
                          className={cn(
                            "flex-1 rounded-full transition-colors duration-150",
                            lit ? "bg-[#FF5500]" : "bg-[#615E58]/45"
                          )}
                          style={{ height: `${Math.round(h * 100)}%` }}
                        />
                      );
                    })}
                  </div>

                  <span className="font-mono text-[11px] text-[#D8D3C8] tabular-nums">
                    0:{String(Math.floor(elapsed)).padStart(2, "0")}
                  </span>
                </div>

                {/* Live Synced Transcript Line */}
                <div className="mt-4 rounded-xl border border-[#F5F3EF]/10 bg-[#1C1B1A] p-3">
                  <div className="mb-1 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em]">
                    <span className="text-[#FF5500]">{currentLine.speaker}</span>
                    <span className="text-[#615E58]">CALENDAR BOOKED</span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#F5F3EF]">
                    &ldquo;{currentLine.text}&rdquo;
                  </p>
                </div>
              </div>
            </div>

            <Link
              href={ROUTES.PROOF_VOICE}
              className="flex items-center justify-between border-t border-[#F5F3EF]/10 pt-4 text-xs font-mono uppercase tracking-[0.16em] text-[#D8D3C8] hover:text-[#FF5500]"
            >
              <span>Open Full Call Simulator</span>
              <CircularArrowBadge label="Open Voice AI Call Simulator" dark />
            </Link>
          </article>

          {/* Card 3: Live Enriched Buyer Table Preview */}
          <article
            data-cursor-surface="dark"
            data-cursor-label="INSPECT"
            className="group flex w-[88vw] shrink-0 snap-start flex-col justify-between gap-6 rounded-3xl border border-[#D8D3C8]/15 bg-[#1C1B1A] p-6 text-[#F5F3EF] lg:w-auto"
          >
            <div className="flex flex-col gap-5">
              <div className="flex items-center justify-between border-b border-[#F5F3EF]/10 pb-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#FF5500]">
                  RECEIPT 03 · LEAD SIGNALS
                </span>
                <span className="font-mono text-[11px] text-[#D8D3C8]">
                  4 LIVE ROWS
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-xl font-bold tracking-[-0.02em]">
                  Live Enriched Buyer Table
                </h3>
                <div className="flex gap-1">
                  {(["ALL", "B2B SaaS", "Clinics & Healthcare"] as const).map(
                    (f) => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => setLeadFilter(f)}
                        className={cn(
                          "rounded-full px-2.5 py-1 font-mono text-[10px] transition-colors cursor-pointer",
                          leadFilter === f
                            ? "bg-[#FF5500] text-[#F5F3EF]"
                            : "bg-[#111111] text-[#615E58] hover:text-[#F5F3EF]"
                        )}
                      >
                        {f === "Clinics & Healthcare" ? "Clinics" : f}
                      </button>
                    )
                  )}
                </div>
              </div>

              {/* 4 Enriched Signal Rows */}
              <div className="flex flex-col divide-y divide-[#F5F3EF]/10 rounded-2xl border border-[#F5F3EF]/10 bg-[#111111]">
                {visibleLeads.map((row) => (
                  <div
                    key={row.company}
                    className="flex flex-col gap-1 p-3 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-[#F5F3EF]">
                        {row.company}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#FF5500]">
                        <CheckCircle2 className="size-3" />
                        VERIFIED
                      </span>
                    </div>
                    <span className="text-[11px] text-[#D8D3C8]/80">
                      {row.decisionMaker}
                    </span>
                    <span className="font-mono text-[10px] text-[#615E58]">
                      SIGNAL: {row.signal}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <Link
              href={ROUTES.PROOF_LEADS}
              className="flex items-center justify-between border-t border-[#F5F3EF]/10 pt-4 text-xs font-mono uppercase tracking-[0.16em] text-[#D8D3C8] hover:text-[#FF5500]"
            >
              <span>Filter Full Lead Sandbox</span>
              <CircularArrowBadge label="Filter Full Lead Sandbox" dark />
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}
