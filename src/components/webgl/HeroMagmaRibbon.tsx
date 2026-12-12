"use client";

import React, { useEffect, useRef, useState } from "react";
import { Renderer, Program, Mesh, Triangle } from "ogl";
import { WebGLErrorBoundary } from "@/components/webgl/WebGLErrorBoundary";

const VERTEX_SHADER = /* glsl */ `
  attribute vec2 uv;
  attribute vec2 position;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  precision highp float;
  varying vec2 vUv;

  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uVelocity;
  uniform float uScroll;

  void main() {
    vec2 uv = vUv;
    float aspect = 0.85;
    vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

    // Diagonal kinetic magma ribbon piercing monochrome space
    float tilt = -0.62 + (uMouse.x - 0.5) * 0.14;
    float curve = sin(p.y * 4.2 + uTime * 1.15 + uScroll * 2.5) * (0.09 + uVelocity * 0.05);
    float dist = abs(p.x - (p.y * tilt + curve));

    // Core Magma Orange (#FF5500 -> rgb(1.0, 0.333, 0.0)) + Ember Glow (#FF7A29)
    float coreRibbon = smoothstep(0.055, 0.004, dist);
    float emberAura = smoothstep(0.26, 0.015, dist) * 0.52;

    // Secondary harmonic thread
    float subCurve = cos(p.y * 6.0 - uTime * 0.9 + (uMouse.y - 0.5) * 2.0) * 0.06;
    float subDist = abs(p.x - (p.y * tilt - 0.08 + subCurve));
    float subThread = smoothstep(0.018, 0.002, subDist) * 0.65;

    vec3 magma = vec3(1.0, 0.333, 0.0);
    vec3 ember = vec3(1.0, 0.478, 0.161);
    vec3 highlight = vec3(0.961, 0.953, 0.937); // Warm Alabaster core flash

    vec3 color = magma * emberAura + ember * subThread + mix(magma, highlight, 0.35) * coreRibbon;
    float alpha = clamp(coreRibbon * 0.95 + emberAura + subThread * 0.7, 0.0, 0.94);

    // Edge vignette fade so the ribbon bleeds cleanly inside the editorial card
    float vignette = smoothstep(0.0, 0.14, uv.x) * smoothstep(1.0, 0.86, uv.x)
                   * smoothstep(0.0, 0.12, uv.y) * smoothstep(1.0, 0.88, uv.y);

    gl_FragColor = vec4(color, alpha * vignette);
  }
`;

export function StaticMagmaRibbonFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div
        className="absolute -inset-12 rotate-[-28deg] opacity-85"
        style={{
          background:
            "radial-gradient(ellipse 18% 90% at 52% 50%, rgba(255,85,0,0.92) 0%, rgba(255,122,41,0.35) 38%, transparent 72%)",
        }}
      />
    </div>
  );
}

function MagmaRibbonCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fallbackMode, setFallbackMode] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const lowCores =
      typeof navigator.hardwareConcurrency === "number" &&
      navigator.hardwareConcurrency <= 2;

    if (prefersReduced || lowCores) {
      setFallbackMode(true);
      return;
    }

    let renderer: Renderer;
    try {
      renderer = new Renderer({
        alpha: true,
        antialias: true,
        dpr: Math.min(window.devicePixelRatio || 1, 2),
      });
    } catch {
      setFallbackMode(true);
      return;
    }

    const gl = renderer.gl;
    gl.clearColor(0, 0, 0, 0);
    gl.canvas.style.width = "100%";
    gl.canvas.style.height = "100%";
    gl.canvas.style.display = "block";
    container.appendChild(gl.canvas);

    const geometry = new Triangle(gl);
    const program = new Program(gl, {
      vertex: VERTEX_SHADER,
      fragment: FRAGMENT_SHADER,
      transparent: true,
      uniforms: {
        uTime: { value: 0 },
        uMouse: { value: [0.5, 0.5] },
        uVelocity: { value: 0 },
        uScroll: { value: 0 },
      },
    });

    const mesh = new Mesh(gl, { geometry, program });

    const resize = () => {
      if (!container) return;
      renderer.setSize(container.clientWidth || 400, container.clientHeight || 500);
    };
    resize();

    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    let lastMouseX = 0.5;
    let lastMouseY = 0.5;
    let velocity = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = Math.min(1, Math.max(0, (e.clientX - rect.left) / (rect.width || 1)));
      const ny = Math.min(1, Math.max(0, 1 - (e.clientY - rect.top) / (rect.height || 1)));
      const delta = Math.hypot(nx - lastMouseX, ny - lastMouseY);
      velocity = Math.min(1.5, velocity + delta * 6);
      lastMouseX = nx;
      lastMouseY = ny;
      program.uniforms.uMouse.value = [nx, ny];
    };

    const onScroll = () => {
      const max = Math.max(1, window.innerHeight);
      program.uniforms.uScroll.value = Math.min(1.5, window.scrollY / max);
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    let rafId = 0;
    const startTime = performance.now();

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      velocity *= 0.92;
      program.uniforms.uTime.value = (now - startTime) * 0.001;
      program.uniforms.uVelocity.value = velocity;
      renderer.render({ scene: mesh });
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      if (gl.canvas.parentNode === container) {
        container.removeChild(gl.canvas);
      }
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  if (fallbackMode) {
    return <StaticMagmaRibbonFallback />;
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
    />
  );
}

export function HeroMagmaRibbon() {
  return (
    <WebGLErrorBoundary fallback={<StaticMagmaRibbonFallback />}>
      <MagmaRibbonCanvas />
    </WebGLErrorBoundary>
  );
}
