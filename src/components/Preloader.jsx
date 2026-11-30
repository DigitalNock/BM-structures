import React, { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "../lib/gsap";
import { COMPANY } from "../data/site";

/**
 * Opening loader: a steel frame draws itself while a counter runs to 100,
 * then the screen lifts away. Fires window "bm:loaded" for the hero intro.
 */
const done = () => {
  window.__bmLoaded = true;
  window.dispatchEvent(new Event("bm:loaded"));
};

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
      const tl = gsap.timeline({
        onComplete: () => {
          document.documentElement.style.overflow = "";
          setGone(true);
        },
      });
      tl.from(".pl-frame path", { strokeDashoffset: 1, duration: 1.3, ease: "power2.inOut", stagger: 0.08 })
        .to(counter, { v: 100, duration: 1.6, ease: "power2.inOut", onUpdate: () => numRef.current && (numRef.current.textContent = String(Math.round(counter.v)).padStart(3, "0")) }, 0)
        .to(".pl-bar", { scaleX: 1, duration: 1.6, ease: "power2.inOut" }, 0)
        .to(".pl-inner", { opacity: 0, y: -30, duration: 0.45, ease: "power2.in" }, "+=0.15")
        .add(done)
        .to(ref.current, { yPercent: -100, duration: 0.9, ease: "power4.inOut" }, "-=0.1");
    }, ref);
    return () => {
      ctx.revert();
      document.documentElement.style.overflow = "";
    };
  }, []);

  if (gone) return null;
  return (
    <div ref={ref} className="blueprint fixed inset-0 z-[200] grid place-items-center bg-navy-900 text-white" role="status" aria-label="Loading">
      <div className="pl-inner flex w-[min(360px,80vw)] flex-col items-center">
        <svg viewBox="0 0 200 110" className="pl-frame w-48 text-brand-300" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
          <path pathLength="1" strokeDasharray="1" d="M20 100 V45" />
          <path pathLength="1" strokeDasharray="1" d="M180 100 V45" />
          <path pathLength="1" strokeDasharray="1" d="M20 45 L100 15 L180 45" />
          <path pathLength="1" strokeDasharray="1" d="M5 100 H195" stroke="#a9b3c0" strokeWidth="1.2" />
          <path pathLength="1" strokeDasharray="1" d="M60 30 V100 M140 30 V100" strokeWidth="1" opacity=".5" />
        </svg>
        <div className="mt-8 font-display text-6xl font-bold tabular-nums">
          <span ref={numRef}>000</span>
          <span className="text-brand-300">%</span>
        </div>
        <div className="mt-4 h-px w-full bg-white/15">
          <div className="pl-bar h-full origin-left scale-x-0 bg-brand-400" />
        </div>
        <div className="mt-4 font-mono text-[11px] tracking-[0.2em] text-steel-400 uppercase">{COMPANY.motto.join(" · ")}</div>
      </div>
    </div>
  );
}
