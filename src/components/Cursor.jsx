import React, { useEffect, useRef } from "react";
import { gsap } from "../lib/gsap";

/**
 * Engineering crosshair cursor (desktop mouse only).
 * Grows over links/buttons; shows "DRAG" over [data-cursor="drag"].
 */
export default function Cursor() {
  const ring = useRef(null);
  const dot = useRef(null);
  const label = useRef(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const r = ring.current,
      d = dot.current;
    r.style.display = "grid";
    d.style.display = "block";
    const rx = gsap.quickTo(r, "x", { duration: 0.45, ease: "power3.out" });
    const ry = gsap.quickTo(r, "y", { duration: 0.45, ease: "power3.out" });
    const dx = gsap.quickTo(d, "x", { duration: 0.08 });
    const dy = gsap.quickTo(d, "y", { duration: 0.08 });

    const move = (e) => {
      rx(e.clientX);
      ry(e.clientY);
      dx(e.clientX);
      dy(e.clientY);
      const t = e.target.closest?.("a, button, [role=slider], [data-cursor]");
      const drag = e.target.closest?.('[data-cursor="drag"]');
      r.dataset.state = drag ? "drag" : t ? "hover" : "";
      label.current.textContent = drag ? "Drag" : "";
    };
    const leave = () => gsap.to([r, d], { opacity: 0, duration: 0.2 });
    const enter = () => gsap.to([r, d], { opacity: 1, duration: 0.2 });
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("mouseleave", leave);
    document.addEventListener("mouseenter", enter);
    document.documentElement.classList.add("has-cursor");
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("mouseleave", leave);
      document.removeEventListener("mouseenter", enter);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  return (
    <>
      <div ref={ring} className="bm-cursor-ring" aria-hidden="true">
        <span ref={label} />
      </div>
      <div ref={dot} className="bm-cursor-dot" aria-hidden="true" />
    </>
  );
}
