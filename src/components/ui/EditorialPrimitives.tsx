"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useInView, useMotionValue, useSpring } from "motion/react";
import Magnet from "@/components/Magnet";
import { cn } from "@/lib/utils";

/**
 * 8-Point Editorial Starburst SVG Icon (Strict Monochrome/Magma Geometry)
 */
export function StarburstIcon({
  className,
  size = 24,
  color = "#FF5500",
  spin = false,
}: {
  className?: string;
  size?: number;
  color?: string;
  spin?: boolean;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={cn(spin && "animate-starburst-slow", className)}
    >
      <path
        d="M16 1L18.6 11.4L26.6 5.4L20.6 13.4L31 16L20.6 18.6L26.6 26.6L18.6 20.6L16 31L13.4 20.6L5.4 26.6L11.4 18.6L1 16L11.4 13.4L5.4 5.4L13.4 11.4L16 1Z"
        fill={color}
      />
    </svg>
  );
}

/**
 * Primary Editorial Pill Button wrapped in React Bits Magnet physics.
 */
export function MagmaPillButton({
  href,
  children,
  variant = "magma",
  className,
  onClick,
  type = "button",
  cursorLabel,
}: {
  href?: string;
  children: React.ReactNode;
  variant?: "magma" | "obsidian" | "outline";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  cursorLabel?: string;
}) {
  const baseStyles = cn(
    "group relative inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-semibold tracking-[-0.01em] transition-colors duration-200 select-none cursor-pointer whitespace-nowrap",
    variant === "magma" &&
      "bg-[#FF5500] text-[#F5F3EF] hover:bg-[#111111] hover:text-[#F5F3EF]",
    variant === "obsidian" &&
      "bg-[#111111] text-[#F5F3EF] hover:bg-[#FF5500] hover:text-[#F5F3EF]",
    variant === "outline" &&
      "border border-[#D8D3C8] bg-transparent text-[#111111] hover:border-[#111111] hover:bg-[#EAE6DE]",
    className
  );

  const innerContent = (
    <>
      <span>{children}</span>
      <ArrowRight className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
    </>
  );

  return (
    <Magnet padding={40} magnetStrength={4} wrapperClassName="inline-block">
      {href ? (
        <Link
          href={href}
          className={baseStyles}
          data-cursor="snap"
          data-cursor-label={cursorLabel}
        >
          {innerContent}
        </Link>
      ) : (
        <button
          type={type}
          onClick={onClick}
          className={baseStyles}
          data-cursor="snap"
          data-cursor-label={cursorLabel}
        >
          {innerContent}
        </button>
      )}
    </Magnet>
  );
}

/**
 * Circular Arrow Trigger for Editorial Cards
 */
export function CircularArrowBadge({
  href,
  label,
  dark = false,
  className,
}: {
  href?: string;
  label: string;
  dark?: boolean;
  className?: string;
}) {
  const circleClass = cn(
    "inline-flex size-10 items-center justify-center rounded-full border transition-all duration-200",
    dark
      ? "border-[#D8D3C8]/25 bg-[#1C1B1A] text-[#F5F3EF] group-hover:border-[#FF5500] group-hover:bg-[#FF5500] group-hover:text-[#F5F3EF]"
      : "border-[#D8D3C8] bg-[#F5F3EF] text-[#111111] group-hover:border-[#111111] group-hover:bg-[#111111] group-hover:text-[#F5F3EF]",
    className
  );

  if (href) {
    return (
      <Link href={href} aria-label={label} className={circleClass}>
        <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </Link>
    );
  }

  return (
    <span aria-hidden="true" className={circleClass}>
      <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </span>
  );
}

/**
 * Hairline Section Header with quiet editorial index (01 / 04)
 */
export function HairlineSectionHeader({
  label,
  index,
  dark = false,
  className,
}: {
  label: string;
  index?: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-4 border-b pb-3",
        dark ? "border-[#D8D3C8]/20 text-[#D8D3C8]" : "border-[#D8D3C8] text-[#615E58]",
        className
      )}
    >
      <span className="font-mono text-[11px] uppercase tracking-[0.18em]">
        {label}
      </span>
      {index && (
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] tabular-nums">
          {index}
        </span>
      )}
    </div>
  );
}

/**
 * Tabular NumberTicker (Magic UI pattern adapted for Editorial Alabaster + reduced motion)
 */
export function NumberTicker({
  value,
  startValue = 0,
  prefix = "",
  suffix = "",
  delay = 0,
  decimalPlaces = 0,
  className,
}: {
  value: number;
  startValue?: number;
  prefix?: string;
  suffix?: string;
  delay?: number;
  decimalPlaces?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(startValue);
  const springValue = useSpring(motionValue, {
    damping: 50,
    stiffness: 110,
  });
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      motionValue.jump(value);
      return;
    }

    if (!isInView) return;
    const timer = window.setTimeout(() => {
      motionValue.set(value);
    }, delay * 1000);

    return () => window.clearTimeout(timer);
  }, [motionValue, isInView, delay, value]);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      if (!ref.current) return;
      const formatted = Intl.NumberFormat("en-US", {
        minimumFractionDigits: decimalPlaces,
        maximumFractionDigits: decimalPlaces,
      }).format(Number(latest.toFixed(decimalPlaces)));
      ref.current.textContent = `${prefix}${formatted}${suffix}`;
    });
  }, [springValue, decimalPlaces, prefix, suffix]);

  return (
    <span
      ref={ref}
      className={cn("inline-block font-mono tabular-nums tracking-tight", className)}
    >
      {`${prefix}${value}${suffix}`}
    </span>
  );
}
