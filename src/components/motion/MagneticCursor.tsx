"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export function MagneticCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pillLabel, setPillLabel] = useState<string | null>(null);
  const [isSnapped, setIsSnapped] = useState(false);
  const [onDarkSurface, setOnDarkSurface] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { damping: 28, stiffness: 420, mass: 0.45 });
  const springY = useSpring(mouseY, { damping: 28, stiffness: 420, mass: 0.45 });

  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isTouch || reduced) return;

    setEnabled(true);

    const handleMove = (e: MouseEvent) => {
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const labelEl = target?.closest<HTMLElement>("[data-cursor-label]");
      const snapEl = target?.closest<HTMLElement>('[data-cursor="snap"]');
      const darkEl = target?.closest<HTMLElement>('[data-cursor-surface="dark"]');

      setOnDarkSurface(Boolean(darkEl));

      if (labelEl) {
        setPillLabel(labelEl.getAttribute("data-cursor-label"));
      } else {
        setPillLabel(null);
      }

      if (snapEl) {
        const rect = snapEl.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const pullX = e.clientX + (centerX - e.clientX) * 0.28;
        const pullY = e.clientY + (centerY - e.clientY) * 0.28;
        mouseX.set(pullX);
        mouseY.set(pullY);
        setIsSnapped(true);
      } else {
        mouseX.set(e.clientX);
        mouseY.set(e.clientY);
        setIsSnapped(false);
      }
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
    };
  }, [mouseX, mouseY, visible]);

  if (!enabled || !visible) return null;

  const hasLabel = Boolean(pillLabel);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[90] -translate-x-1/2 -translate-y-1/2 select-none"
      style={{
        x: springX,
        y: springY,
      }}
    >
      <motion.div
        animate={{
          width: hasLabel ? "auto" : isSnapped ? 22 : 10,
          height: hasLabel ? 30 : isSnapped ? 22 : 10,
          paddingLeft: hasLabel ? 12 : 0,
          paddingRight: hasLabel ? 12 : 0,
          backgroundColor: hasLabel
            ? "#FF5500"
            : isSnapped
              ? "rgba(255, 85, 0, 0.22)"
              : onDarkSurface
                ? "#F5F3EF"
                : "#111111",
          borderColor: isSnapped ? "#FF5500" : "transparent",
        }}
        transition={{ type: "spring", stiffness: 360, damping: 28 }}
        className="flex items-center justify-center rounded-full border shadow-sm"
      >
        {hasLabel && (
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#F5F3EF] whitespace-nowrap">
            {pillLabel}
          </span>
        )}
      </motion.div>
    </motion.div>
  );
}
