import React, { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "../lib/gsap";
import { COMPANY } from "../data/site";

/**
 * Opening loader built from the BMSES logo, in 3D:
 *  1. The five portal frames of the logo draw themselves, spread out in
 *     depth like the frames of a real building, seen at an angle.
 *  2. The view swings to the front and the frames slide together into the logo.
 *  3. "BMSES" flips up letter by letter, a light sweep passes over it.
 *  4. The screen splits open and lifts away.
 * A counter runs to 100 meanwhile. Fires window "bm:loaded" for the hero intro.
 */
const done = () => {
  window.__bmLoaded = true;
  window.dispatchEvent(new Event("bm:loaded"));
};

/* the five frames of the logo (viewBox 0 0 360 170): legs + sloping roof */
const FRAMES = [0, 1, 2, 3, 4].map((i) => {
  const apex = 10 + i * 20;
  const w = 168 - i * 20;
  const eave = 58 + i * 15;
  const base = 164;
  return `M${180 - w} ${base} L${180 - w} ${eave} L180 ${apex} L${180 + w} ${eave} L${180 + w} ${base}`;
});
const DEPTH = 70; // px between frames while spread out

export default function Preloader() {
  const ref = useRef(null);
  const numRef = useRef(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setGone(true);
      done();
      return;
    }
    document.documentElement.style.overflow = "hidden";
    const counter = { v: 0 };
    const ctx = gsap.context(() => {
      const layers = gsap.utils.toArray(".pl-layer");
      // spread the frames in depth and look at the "building" from an angle
      gsap.set(".pl-scene", { rotateY: -38, rotateX: 18, scale: 0.82 });
      layers.forEach((el, i) => gsap.set(el, { z: -i * DEPTH }));
      gsap.set(".pl-line", { strokeDasharray: 1, strokeDashoffset: 1 });
      gsap.set(".pl-face", { opacity: 0 });
      gsap.set(".pl-letter", { yPercent: 110, rotateX: -90, opacity: 0 });

      const tl = gsap.timeline({
        onComplete: () => {
          document.documentElement.style.overflow = "";
          setGone(true);
        },
      });
      tl
        // 1 · frames draw one after another, front to back, while the view turns
        .to(".pl-line", { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut", stagger: 0.12 }, 0)
        .to(".pl-face", { opacity: 1, duration: 0.5, stagger: 0.06 }, 0.45)
        .to(".pl-scene", { rotateY: -24, duration: 1.2, ease: "sine.inOut" }, 0)
        // 2 · swing to the front and slide the frames together into the logo
        .to(".pl-scene", { rotateY: 0, rotateX: 0, scale: 1, duration: 0.9, ease: "power3.inOut" }, 1.15)
        .to(layers, { z: 0, duration: 0.9, ease: "power3.inOut", stagger: 0.03 }, 1.15)
        // 3 · letters flip up, then a light sweep
        .to(".pl-letter", { yPercent: 0, rotateX: 0, opacity: 1, duration: 0.7, ease: "back.out(1.6)", stagger: 0.07 }, 1.6)
        .fromTo(".pl-shine", { xPercent: -120 }, { xPercent: 120, duration: 0.9, ease: "power2.inOut" }, 2.15)
        // counter + bar across the whole intro
        .to(
          counter,
          {
            v: 100,
            duration: 2.6,
            ease: "power2.inOut",
            onUpdate: () => numRef.current && (numRef.current.textContent = String(Math.round(counter.v)).padStart(3, "0")),
          },
          0,
        )
        .to(".pl-bar", { scaleX: 1, duration: 2.6, ease: "power2.inOut" }, 0)
        // 4 · exit: logo pushes forward and fades, the screen splits open
        .to(".pl-inner", { scale: 1.08, opacity: 0, duration: 0.45, ease: "power2.in" }, "+=0.2")
        .add(done)
        .to(".pl-top", { yPercent: -100, duration: 0.85, ease: "power4.inOut" }, "-=0.1")
        .to(".pl-bottom", { yPercent: 100, duration: 0.85, ease: "power4.inOut" }, "<");
    }, ref);
    return () => {
      ctx.revert();
      document.documentElement.style.overflow = "";
    };
  }, []);

  if (gone) return null;
  return (
    <div ref={ref} className="fixed inset-0 z-[200] text-white" role="status" aria-label="Loading">
      {/* two halves that split open at the end */}
      <div className="pl-top blueprint absolute inset-x-0 top-0 h-1/2 bg-navy-900" />
      <div className="pl-bottom blueprint absolute inset-x-0 bottom-0 h-1/2 bg-navy-900" />

      <div className="pl-inner absolute inset-0 grid place-items-center">
        <div className="pointer-events-none absolute top-1/2 left-1/2 size-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-500/15 blur-[120px]" />
        <div className="relative flex w-[min(380px,82vw)] flex-col items-center">
          {/* 3D logo frames */}
          <div className="relative w-full [perspective:900px]">
            <div className="pl-scene relative aspect-[360/170] w-full [transform-style:preserve-3d]">
              {FRAMES.map((d, i) => (
                <svg
                  key={i}
                  viewBox="0 0 360 170"
                  className="pl-layer absolute inset-0 h-full w-full overflow-visible"
                  fill="none"
                  aria-hidden="true"
                >
                  {/* steel thickness (shadow side) */}
                  <path className="pl-face" d={d} stroke="#2a3038" strokeWidth="13" strokeLinejoin="miter" transform="translate(3 4)" />
                  {/* main frame */}
                  <path className="pl-line" pathLength="1" d={d} stroke={i % 2 ? "#8a96a6" : "#a4aebb"} strokeWidth="11" strokeLinejoin="miter" />
                  {/* highlight edge */}
                  <path className="pl-face" d={d} stroke="#e4e8ed" strokeWidth="1.2" strokeLinejoin="miter" transform="translate(-2 -3)" opacity=".55" />
                </svg>
              ))}
            </div>
          </div>

          {/* BMSES letters */}
          <div className="relative mt-1 overflow-hidden px-1 [perspective:600px]">
            <div className="flex font-display text-[64px] leading-none font-extrabold tracking-[0.02em] sm:text-[78px]" aria-label={COMPANY.short}>
              {COMPANY.short.split("").map((ch, i) => (
                <span key={i} className="pl-letter inline-block origin-bottom bg-gradient-to-b from-[#7590dc] to-brand-500 bg-clip-text text-transparent [filter:drop-shadow(0_6px_18px_rgba(54,83,163,.55))]">
                  {ch}
                </span>
              ))}
            </div>
            <span className="pl-shine pointer-events-none absolute inset-y-0 left-0 w-full bg-gradient-to-r from-transparent via-white/50 to-transparent mix-blend-overlay" />
          </div>

          {/* motto + counter */}
          <div className="mt-6 flex w-full items-end justify-between gap-4 font-mono text-[11px] tracking-[0.2em] text-steel-400 uppercase">
            <span>{COMPANY.motto.join(" · ")}</span>
            <span className="font-display text-2xl font-bold tracking-normal text-white tabular-nums">
              <span ref={numRef}>000</span>
              <span className="text-steel-400">%</span>
            </span>
          </div>
          <div className="mt-2 h-px w-full bg-white/15">
            <div className="pl-bar h-full origin-left scale-x-0 bg-brand-400" />
          </div>
        </div>
      </div>
    </div>
  );
}
