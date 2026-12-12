"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useMotionValue, useSpring } from "motion/react";
import { HOME_COPY, type GearCardData } from "@/content/home";
import {
  CircularArrowBadge,
  HairlineSectionHeader,
  MagmaPillButton,
} from "@/components/ui/EditorialPrimitives";
import { DitherField } from "@/components/ui/DitherField";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

function GearAbstractArtwork({ index }: { index: string }) {
  return (
    <svg
      viewBox="0 0 320 120"
      fill="none"
      aria-hidden="true"
      className="h-24 w-full opacity-90"
    >
      {index === "01" && (
        <>
          <line x1="0" y1="60" x2="320" y2="60" stroke="#F5F3EF" strokeOpacity="0.12" />
          <circle cx="72" cy="60" r="34" stroke="#F5F3EF" strokeOpacity="0.22" />
          <circle cx="155" cy="60" r="22" stroke="#FF5500" strokeOpacity="0.85" strokeWidth="1.5" />
          <circle cx="155" cy="60" r="6" fill="#FF5500" />
          <circle cx="242" cy="60" r="38" stroke="#F5F3EF" strokeOpacity="0.14" strokeDasharray="4 4" />
        </>
      )}
      {index === "02" && (
        <>
          <path d="M20 96 L95 44 L165 68 L290 18" stroke="#FF5500" strokeWidth="2.2" />
          <path d="M20 96 L95 44 L165 68 L290 18 L290 110 L20 110 Z" fill="#FF5500" fillOpacity="0.12" />
          <circle cx="290" cy="18" r="5" fill="#FF5500" />
        </>
      )}
      {index === "03" && (
        <>
          <rect x="24" y="20" width="90" height="76" rx="10" stroke="#F5F3EF" strokeOpacity="0.2" />
          <rect x="118" y="14" width="92" height="88" rx="10" stroke="#FF5500" strokeOpacity="0.85" />
          <rect x="214" y="28" width="84" height="68" rx="10" stroke="#F5F3EF" strokeOpacity="0.2" />
          <line x1="136" y1="42" x2="192" y2="42" stroke="#FF5500" strokeWidth="2" />
          <line x1="136" y1="58" x2="178" y2="58" stroke="#F5F3EF" strokeOpacity="0.35" strokeWidth="2" />
        </>
      )}
      {index === "04" && (
        <>
          {Array.from({ length: 24 }).map((_, i) => {
            const h = 14 + Math.abs(Math.sin(i * 0.7)) * 68;
            const isHot = i > 7 && i < 16;
            return (
              <rect
                key={i}
                x={20 + i * 12}
                y={60 - h / 2}
                width="5"
                height={h}
                rx="2.5"
                fill={isHot ? "#FF5500" : "#F5F3EF"}
                fillOpacity={isHot ? 0.95 : 0.25}
              />
            );
          })}
        </>
      )}
    </svg>
  );
}

function GearWaveCard({
  card,
  staggerClass,
  parallaxTarget,
}: {
  card: GearCardData;
  staggerClass?: string;
  parallaxTarget: "left" | "right";
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rotX = useSpring(0, { stiffness: 220, damping: 26 });
  const rotY = useSpring(0, { stiffness: 220, damping: 26 });
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const [hovered, setHovered] = useState(false);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = cardRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    rotX.set((0.5 - ny) * 8);
    rotY.set((nx - 0.5) * 8);
    glareX.set(nx * 100);
    glareY.set(ny * 100);
  };

  const handleLeave = () => {
    setHovered(false);
    rotX.set(0);
    rotY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      data-gear-col={parallaxTarget}
      data-cursor-surface="dark"
      data-cursor-label="INSPECT"
      style={{
        rotateX: rotX,
        rotateY: rotY,
        transformPerspective: 900,
      }}
      onMouseMove={handleMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleLeave}
      className={cn(
        "group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#D8D3C8]/15 bg-[#111111] p-6 text-[#F5F3EF] transition-colors duration-300 hover:border-[#FF5500]/65 md:p-7",
        staggerClass
      )}
    >
      <DitherField intensity={0.04} />

      {/* Tactile Tilt Glare */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background:
            "radial-gradient(280px circle at 50% 25%, rgba(255,85,0,0.16), transparent 70%)",
        }}
      />

      <Link href={card.href} className="relative z-10 flex h-full flex-col justify-between gap-6">
        <div className="flex flex-col gap-5">
          {/* Index + Metric Tag */}
          <div className="flex items-center justify-between border-b border-[#F5F3EF]/12 pb-3">
            <span className="font-mono text-xs tracking-[0.18em] text-[#FF5500] tabular-nums">
              {card.index} / {card.tag}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D8D3C8]">
              {card.metric}
            </span>
          </div>

          {/* Monochrome + Magma Abstract Glass Artwork */}
          <div className="rounded-2xl border border-[#F5F3EF]/10 bg-[#1C1B1A]/75 p-3">
            <GearAbstractArtwork index={card.index} />
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="font-display text-xl font-bold tracking-[-0.025em] text-[#F5F3EF] md:text-2xl">
              {card.title}
            </h3>
            <p className="text-sm leading-relaxed text-[#D8D3C8]">
              {card.summary}
            </p>
          </div>
        </div>

        {/* Bottom Circular Arrow Trigger */}
        <div className="flex items-center justify-between border-t border-[#F5F3EF]/10 pt-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#615E58] transition-colors group-hover:text-[#F5F3EF]">
            INSPECT ARCHITECTURE
          </span>
          <CircularArrowBadge label={`Explore ${card.title}`} dark />
        </div>
      </Link>
    </motion.div>
  );
}

export function Band3FourGearShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const { gears } = HOME_COPY;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const leftCards = el.querySelectorAll('[data-gear-col="left"]');
      const rightCards = el.querySelectorAll('[data-gear-col="right"]');

      gsap.fromTo(
        leftCards,
        { yPercent: 4 },
        {
          yPercent: -6,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.7,
          },
        }
      );

      gsap.fromTo(
        rightCards,
        { yPercent: -4 },
        {
          yPercent: 6,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.7,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="band-gears"
      className="border-b border-[#D8D3C8] bg-[#F5F3EF] py-20 md:py-28"
    >
      <div className="container-editorial">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Sticky Editorial Intro Column */}
          <div className="flex flex-col gap-6 lg:sticky lg:top-28 lg:col-span-4">
            <HairlineSectionHeader
              label="THE 4-GEAR MACHINE"
              index={gears.indexLabel}
            />

            <h2 className="editorial-h2 text-[#111111]">
              <span className="block">{gears.headline}</span>
              <span className="block text-[#FF5500]">{gears.headlineAccent}</span>
            </h2>

            <p className="editorial-body text-[#615E58]">{gears.description}</p>

            <div className="pt-2">
              <MagmaPillButton href={gears.ctaHref} variant="obsidian">
                {gears.ctaLabel}
              </MagmaPillButton>
            </div>
          </div>

          {/* Right Staggered Wave of 4 Elevated Cards */}
          <div className="grid gap-6 md:grid-cols-2 lg:col-span-8">
            <div className="flex flex-col gap-6">
              <GearWaveCard card={gears.cards[0]} parallaxTarget="left" />
              <GearWaveCard card={gears.cards[2]} parallaxTarget="left" />
            </div>

            <div className="flex flex-col gap-6 md:mt-16">
              <GearWaveCard card={gears.cards[1]} parallaxTarget="right" />
              <GearWaveCard card={gears.cards[3]} parallaxTarget="right" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
