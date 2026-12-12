"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useLenis } from "lenis/react";
import { NAV_ITEMS, ROUTES, SITE_IDENTITY } from "@/lib/routes";
import { useCurrency, type CurrencyCode } from "@/context/currency";
import { StarburstIcon } from "@/components/ui/EditorialPrimitives";
import { cn } from "@/lib/utils";

function CurrencyToggle({ dark = false }: { dark?: boolean }) {
  const { currency, setCurrency } = useCurrency();
  const options: CurrencyCode[] = ["INR", "USD"];

  return (
    <div
      role="group"
      aria-label="Currency selector"
      className={cn(
        "relative inline-flex items-center rounded-full border p-0.5",
        dark
          ? "border-[#D8D3C8]/25 bg-[#1C1B1A]"
          : "border-[#D8D3C8] bg-[#EAE6DE]"
      )}
    >
      {options.map((opt) => {
        const active = currency === opt;
        return (
          <button
            key={opt}
            type="button"
            onClick={() => setCurrency(opt)}
            aria-pressed={active}
            className={cn(
              "relative z-10 rounded-full px-2.5 py-1 font-mono text-[11px] font-medium tracking-[0.12em] transition-colors cursor-pointer",
              active
                ? "text-[#F5F3EF]"
                : dark
                  ? "text-[#D8D3C8] hover:text-[#F5F3EF]"
                  : "text-[#615E58] hover:text-[#111111]"
            )}
          >
            {active && (
              <motion.span
                layoutId={dark ? "currency-pill-mobile" : "currency-pill-nav"}
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
                className="absolute inset-0 -z-10 rounded-full bg-[#111111]"
                style={{
                  backgroundColor: dark ? "#FF5500" : "#111111",
                }}
              />
            )}
            {opt}
          </button>
        );
      })}
    </div>
  );
}

export function EditorialNavbar() {
  const pathname = usePathname();
  const lenis = useLenis();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!lenis) return;
    if (mobileOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [mobileOpen, lenis]);

  const mobileLinks: Array<{
    index: string;
    label: string;
    href: string;
    badgeCount?: number;
  }> = [
    { index: "01", label: "Home", href: ROUTES.HOME },
    ...NAV_ITEMS.map((item, idx) => ({
      index: String(idx + 2).padStart(2, "0"),
      label: item.label,
      href: item.href,
      badgeCount: item.badgeCount,
    })),
  ];

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 md:px-8 md:pt-4">
        <div
          className={cn(
            "mx-auto flex max-w-[1360px] items-center justify-between gap-4 rounded-full px-4 py-2.5 transition-all duration-300 md:px-6",
            scrolled
              ? "border border-[#D8D3C8] bg-[#F5F3EF]/85 backdrop-blur-md shadow-[0_8px_30px_rgba(17,17,17,0.06)]"
              : "border border-transparent bg-transparent"
          )}
        >
          {/* Left: Wordmark + Animated 8-Point Magma Starburst */}
          <Link
            href={ROUTES.HOME}
            className="group flex items-center gap-2.5 text-[#111111]"
            aria-label="NextScale Home"
          >
            <StarburstIcon
              size={22}
              color="#FF5500"
              spin
              className="transition-transform duration-300 group-hover:scale-110"
            />
            <span
              className="font-extrabold text-base tracking-[-0.03em] md:text-lg"
              style={{ fontFamily: "var(--font-wordmark)" }}
            >
              {SITE_IDENTITY.brand}
            </span>
          </Link>

          {/* Center: 5 Clean Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
                    active
                      ? "bg-[#EAE6DE] text-[#111111]"
                      : "text-[#615E58] hover:text-[#111111]"
                  )}
                >
                  <span>{item.label}</span>
                  {item.badgeCount ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FF5500]/12 px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#FF5500]">
                      <span className="size-1.5 rounded-full bg-[#FF5500]" />
                      {item.badgeCount}
                    </span>
                  ) : null}
                </Link>
              );
            })}
          </nav>

          {/* Right: Currency Pill + Book Audit Obsidian Pill */}
          <div className="flex items-center gap-2.5">
            <div className="hidden sm:block">
              <CurrencyToggle />
            </div>

            <Link
              href={ROUTES.PRICING_AUDIT_GATE}
              data-cursor="snap"
              className="group hidden items-center gap-2 rounded-full bg-[#111111] px-4 py-2 text-xs font-semibold tracking-[-0.01em] text-[#F5F3EF] transition-colors hover:bg-[#FF5500] sm:inline-flex md:px-5 md:py-2.5 md:text-sm"
            >
              <span>Book Audit</span>
              <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex size-10 items-center justify-center rounded-full border border-[#D8D3C8] bg-[#F5F3EF] text-[#111111] lg:hidden cursor-pointer"
            >
              {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Obsidian Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ type: "spring", stiffness: 260, damping: 30 }}
            data-cursor-surface="dark"
            className="fixed inset-0 z-[70] flex flex-col justify-between bg-[#111111] px-6 pb-8 pt-6 text-[#F5F3EF] lg:hidden overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-[#D8D3C8]/15 pb-4">
              <Link
                href={ROUTES.HOME}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2.5"
              >
                <StarburstIcon size={22} color="#FF5500" />
                <span className="font-display text-lg font-extrabold tracking-[-0.03em]">
                  {SITE_IDENTITY.brand}
                </span>
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex size-11 items-center justify-center rounded-full border border-[#D8D3C8]/25 text-[#F5F3EF] cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>

            <nav
              aria-label="Mobile Navigation"
              className="my-auto flex flex-col gap-2 py-6"
            >
              {mobileLinks.map((item, idx) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: 0.06 + idx * 0.045,
                    type: "spring",
                    stiffness: 300,
                    damping: 26,
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="group flex items-baseline justify-between border-b border-[#D8D3C8]/10 py-3"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-xs text-[#FF5500] tabular-nums">
                        {item.index}
                      </span>
                      <span className="font-display text-3xl font-bold tracking-[-0.03em] text-[#F5F3EF] transition-colors group-hover:text-[#FF5500]">
                        {item.label}
                      </span>
                    </div>
                    {item.badgeCount ? (
                      <span className="rounded-full bg-[#FF5500] px-2 py-0.5 font-mono text-[10px] font-medium text-[#F5F3EF]">
                        {item.badgeCount} OPEN
                      </span>
                    ) : (
                      <ArrowRight className="size-4 text-[#615E58] transition-transform group-hover:translate-x-1 group-hover:text-[#FF5500]" />
                    )}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="flex flex-col gap-4 border-t border-[#D8D3C8]/15 pt-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#615E58]">
                  BILLING REGION
                </span>
                <CurrencyToggle dark />
              </div>

              <Link
                href={ROUTES.PRICING_AUDIT_GATE}
                onClick={() => setMobileOpen(false)}
                className="flex h-12 items-center justify-center gap-2 rounded-full bg-[#FF5500] px-6 text-sm font-semibold text-[#F5F3EF]"
              >
                <span>Book 15-Min Pipeline Audit</span>
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
