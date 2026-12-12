"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { WebGLErrorBoundary } from "@/components/webgl/WebGLErrorBoundary";

const TORUS_VERTEX = /* glsl */ `
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;

  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const TORUS_FRAGMENT = /* glsl */ `
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;

  uniform float uIntensity;
  uniform float uTime;

  void main() {
    vec3 N = normalize(vNormalWorld);
    vec3 V = normalize(vViewDir);

    // Matte Obsidian core (#111111 -> 0.067)
    vec3 obsidian = vec3(0.067, 0.067, 0.067);
    // Crisp specular key light from top-left
    vec3 keyDir = normalize(vec3(-0.6, 0.8, 0.7));
    float keyLight = max(dot(N, keyDir), 0.0);

    // Fresnel Magma Orange rim (#FF5500) + Ember glow (#FF7A29)
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.65);
    float pulse = 0.88 + 0.12 * sin(uTime * 1.4);

    vec3 magma = vec3(1.0, 0.333, 0.0);
    vec3 ember = vec3(1.0, 0.478, 0.161);
    vec3 rimColor = mix(magma, ember, fresnel) * fresnel * (1.35 * uIntensity * pulse);

    vec3 baseColor = obsidian + vec3(0.09) * pow(keyLight, 3.0);
    vec3 finalColor = baseColor + rimColor;

    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

function TorusMesh({
  activeStep,
  scrollProgress,
}: {
  activeStep: number;
  scrollProgress: number;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const ringWireRef = useRef<THREE.Mesh>(null);

  const shaderMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      vertexShader: TORUS_VERTEX,
      fragmentShader: TORUS_FRAGMENT,
      uniforms: {
        uIntensity: { value: 1.0 },
        uTime: { value: 0 },
      },
    });
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    shaderMaterial.uniforms.uTime.value = state.clock.elapsedTime;
    shaderMaterial.uniforms.uIntensity.value = THREE.MathUtils.lerp(
      shaderMaterial.uniforms.uIntensity.value,
      1.0 + activeStep * 0.15,
      0.08
    );

    if (groupRef.current) {
      const targetRotY = scrollProgress * Math.PI * 1.4 + activeStep * 0.55;
      const targetRotX = 0.48 + state.pointer.y * 0.18;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY + state.clock.elapsedTime * 0.18,
        dt * 3.5
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        dt * 3.5
      );
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        state.pointer.x * 0.15 - 0.2,
        dt * 3.0
      );
    }

    if (ringWireRef.current) {
      ringWireRef.current.rotation.z -= dt * 0.25;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Matte Obsidian Torus with Magma Fresnel Shader */}
      <mesh material={shaderMaterial}>
        <torusGeometry args={[1.38, 0.44, 48, 128]} />
      </mesh>

      {/* Thin Orbital Magma Calibration Ring */}
      <mesh ref={ringWireRef} rotation={[Math.PI / 2.2, 0, 0]}>
        <torusGeometry args={[1.95, 0.012, 12, 96]} />
        <meshBasicMaterial color="#FF5500" transparent opacity={0.55} />
      </mesh>
    </group>
  );
}

export function StaticTorusFallback({ activeStep = 0 }: { activeStep?: number }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div
        className="relative flex size-52 items-center justify-center rounded-full border-[18px] border-[#111111] shadow-[0_0_50px_rgba(255,85,0,0.28)] transition-transform duration-500"
        style={{ transform: `rotate(${activeStep * 35}deg)` }}
      >
        <div className="absolute inset-0 rounded-full border border-[#FF5500]/65" />
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#615E58]">
          DAY {activeStep === 0 ? "01-03" : activeStep === 1 ? "04-10" : "11+"}
        </span>
      </div>
    </div>
  );
}

export function ObsidianTorusRing({
  activeStep = 0,
  scrollProgress = 0,
}: {
  activeStep?: number;
  scrollProgress?: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [useFallback, setUseFallback] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const lowCores =
      typeof navigator.hardwareConcurrency === "number" &&
      navigator.hardwareConcurrency <= 2;

    if (prefersReduced || lowCores) {
      setUseFallback(true);
      return;
    }

    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        setInView(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  if (useFallback) {
    return <StaticTorusFallback activeStep={activeStep} />;
  }

  return (
    <WebGLErrorBoundary fallback={<StaticTorusFallback activeStep={activeStep} />}>
      <div ref={containerRef} className="relative h-full w-full min-h-[280px]">
        <Canvas
          camera={{ position: [0, 0, 4.9], fov: 42 }}
          dpr={[1, 2]}
          frameloop={inView ? "always" : "never"}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <TorusMesh activeStep={activeStep} scrollProgress={scrollProgress} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
