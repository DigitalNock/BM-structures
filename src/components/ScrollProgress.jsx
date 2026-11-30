import React, { useEffect, useRef } from "react";
import { ScrollTrigger } from "../lib/gsap";

/** Thin blue bar at the very top showing how far down the page you are. */
export default function ScrollProgress() {
  const bar = useRef(null);
  useEffect(() => {
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (s) => bar.current && (bar.current.style.transform = `scaleX(${s.progress})`),
    });
    return () => st.kill();
  }, []);
  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px]" aria-hidden="true">
      <div ref={bar} className="h-full origin-left scale-x-0 bg-gradient-to-r from-brand-500 to-brand-300" />
    </div>
  );
}
