import React, { useEffect, useRef } from "react";
import { PROMISE } from "../data/site";
import { gsap, ScrollTrigger, prefersReducedMotion } from "../lib/gsap";

/* Section 13: promise band. Two rows run in opposite directions and
   speed up / skew with your scroll speed. */
function Row({ items, reverse, rowRef }) {
  const list = [...items, ...items, ...items];
  return (
    <div className="flex w-max gap-10 whitespace-nowrap will-change-transform" ref={rowRef}>
      {list.map((t, i) => (
        <span key={i} className={`flex items-center gap-10 font-display text-4xl font-bold tracking-wide uppercase sm:text-6xl ${reverse ? "text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,.6)]" : ""}`}>
          {t}
          <svg viewBox="0 0 24 24" className="size-7 text-brand-200 sm:size-9" aria-hidden="true">
            <path d="M2 20 L12 6 L22 20 Z" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M7 20 L12 13 L17 20" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </span>
      ))}
    </div>
  );
}

export default function PromiseBand() {
  const a = useRef(null),
    b = useRef(null),
    wrap = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const third = (el) => el.scrollWidth / 3;
    const xa = { v: 0 },
      xb = { v: 0 };
    let speed = 1;
    const tick = () => {
      xa.v -= 0.6 * speed;
      xb.v += 0.6 * speed;
      const wa = third(a.current),
        wb = third(b.current);
      if (-xa.v >= wa) xa.v += wa;
      if (xb.v >= 0) xb.v -= wb;
      gsap.set(a.current, { x: xa.v });
      gsap.set(b.current, { x: xb.v });
      speed += (1 - speed) * 0.05;
    };
    xb.v = -third(b.current);
    gsap.ticker.add(tick);
    const skewTo = gsap.quickTo(wrap.current, "skewX", { duration: 0.4, ease: "power3.out" });
    const st = ScrollTrigger.create({
      onUpdate: (s) => {
        const v = s.getVelocity() / 300;
        speed = 1 + Math.min(8, Math.abs(v));
        skewTo(gsap.utils.clamp(-8, 8, v * -0.6));
      },
    });
    return () => {
      gsap.ticker.remove(tick);
      st.kill();
    };
  }, []);

  return (
    <section aria-label="Our promise" className="overflow-hidden border-y border-navy-700 bg-navy-900 py-8 text-white">
      <div ref={wrap} className="space-y-3">
        <Row items={PROMISE} rowRef={a} />
        <Row items={[...PROMISE].reverse()} reverse rowRef={b} />
      </div>
    </section>
  );
}
