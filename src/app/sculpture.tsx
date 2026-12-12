"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play, MoveHorizontal } from "lucide-react";
import { metal } from "./metal";

const names = ["Knot", "Orbit", "Infinity"];

export function Sculpture({ small = false }: { small?: boolean }) {
  const [form, setForm] = useState(small ? 2 : 0);
  const [paused, pause] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const controls = useRef({ form, paused, drag: false, last: 0, yaw: 0, tilt: 0, hover: 0, dirty: true });
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    Object.assign(controls.current, { form, paused, dirty: true });
  }, [form, paused]);

  useEffect(() => {
    const el = canvas.current!;
    const art = metal(el);
    const state = controls.current;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const mix = names.map((_, i) => Number(i === state.form));
    let visible = true, time = 0, prev = 0, frame = 0;
    const lost = () => {
      cancelAnimationFrame(frame);
      setFallback(true);
      el.style.opacity = "0";
    };
    if (!art) {
      frame = requestAnimationFrame(lost);
      return () => cancelAnimationFrame(frame);
    }
    el.addEventListener("webglcontextlost", lost);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      state.dirty = true;
    });
    observer.observe(el);
    const resize = new ResizeObserver(() => {
      el.width = el.height = Math.min(1400, Math.round(el.clientWidth * devicePixelRatio));
      state.dirty = true;
    });
    resize.observe(el);
    function paint(now: number) {
      frame = requestAnimationFrame(paint);
      const still = motion.matches || state.paused;
      if (!visible || (still && !state.dirty) || now-prev < 25) return;
      const dt = Math.min(now-prev, 64) / 1000;
      prev = now;
      state.dirty = false;
      if (!still && !state.drag) time += dt;
      const scroll = still ? 0 : Math.min(1,scrollY / innerHeight);
      for (let i=0; i<mix.length; i++) {
        const target = Number(state.form === i);
        mix[i] += (target-mix[i]) * (still ? 1 : 1-Math.exp(-dt*6));
      }
      art!.draw(mix, .17 + state.tilt + .15*Math.sin(time*.53) + scroll*.9,
        -.13 + state.yaw + state.hover + .22*Math.sin(time*.3),
        .37 + time*.105 + scroll*.82, time*.34, scroll);
      el.style.opacity = "1";
    }
    frame = requestAnimationFrame(paint);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      observer.disconnect();
      el.removeEventListener("webglcontextlost", lost);
      art.dispose();
    };
  }, []);

  return <div className="art">
    <div className="object" style={{ backgroundImage: "url(/shape-" + form + ".webp)" }}>
      <canvas ref={canvas} width="740" height="740" aria-hidden="true"
        onPointerDown={e => {
          Object.assign(controls.current,{drag:true,last:e.clientX});
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onLostPointerCapture={() => {controls.current.drag = false}}
        onPointerLeave={() => {controls.current.hover = controls.current.tilt = 0}}
        onPointerMove={e => {
          const s = controls.current;
          if (s.drag) {
            s.yaw += (e.clientX-s.last)*.012;
            s.last = e.clientX;
            s.dirty = true;
          } else if (e.pointerType === "mouse" && !s.paused) {
            const box = e.currentTarget.getBoundingClientRect();
            s.hover = .36*((e.clientX-box.left)/box.width-.5);
            s.tilt = .32*((e.clientY-box.top)/box.height-.5);
          }
        }}/>
    </div>
    <div className="artTools">
      {!fallback && <span className="hint"><MoveHorizontal size={16}/> Drag to rotate</span>}
      <button aria-label="Previous sculpture" onClick={() => setForm((form+2)%3)}><ArrowLeft/></button>
      <span aria-live="polite"><b>0{form+1}</b> / {names[form]}</span>
      <button aria-label="Next sculpture" onClick={() => setForm((form+1)%3)}><ArrowRight/></button>
      {!fallback && <button className="pause" aria-label={paused?"Play motion":"Pause motion"} onClick={() => pause(!paused)}>{paused?<Play/>:<Pause/>}</button>}
    </div>
  </div>
}
