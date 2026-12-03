import React, { useEffect, useRef, useState } from "react";
import { STATS } from "../data/site";

/* Section 04: count-up numbers strip */
function Counter({ to, suffix }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce) return setN(to);
    let raf;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (now) => {
        const k = Math.min(1, (now - t0) / 1600);
        setN(Math.round(to * (1 - Math.pow(1 - k, 3))));
        if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);
  return (
    <span ref={ref}>
      {n.toLocaleString("en-IN")}
      <span className="text-brand-500">{suffix}</span>
    </span>
  );
}

export default function Stats() {
  return (
    <section
      aria-label="Key figures"
      className="relative z-10 bg-white "
      style={{ paddingTop: "100px" }}
    >
      <div className="container-x">
        <div className="-mt-px grid grid-cols-2 border-x border-b border-steel-200 lg:-mt-12 lg:grid-cols-4 lg:border-t lg:bg-white lg:shadow-[0_30px_60px_-30px_rgba(31,36,43,.35)]">
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className={`relative px-5 py-7 sm:px-8 sm:py-9 ${i % 2 ? "border-l" : ""} ${i > 1 ? "border-t lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""} border-steel-200`}
            >
              <span className="absolute top-0 left-0 h-0.5 w-10 bg-brand-500" />
              <div className="font-display text-[34px] leading-tight font-bold text-navy-900 sm:text-5xl">
                <Counter to={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-1 text-[13px] font-medium tracking-[0.08em] text-steel-500 uppercase">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
