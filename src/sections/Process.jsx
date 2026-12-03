import React, { useEffect, useRef } from "react";
import {
  LuMessageSquare,
  LuPencilRuler,
  LuRuler,
  LuPackage,
  LuDrill,
  LuShieldCheck,
  LuTruck,
  LuAward,
} from "react-icons/lu";
import SectionHeading from "../components/ui/SectionHeading";
import { PROCESS } from "../data/site";
import { gsap, ScrollTrigger, prefersReducedMotion } from "../lib/gsap";

/**
 * Section 09: process.
 * Desktop: the steps slide sideways as you scroll down (sticky + GSAP scrub).
 * Mobile: a vertical timeline.
 */
const ICONS = [
  LuMessageSquare,
  LuPencilRuler,
  LuRuler,
  LuPackage,
  LuDrill,
  LuShieldCheck,
  LuTruck,
  LuAward,
];

export default function Process() {
  const section = useRef(null);
  const track = useRef(null);
  const fill = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      if (prefersReducedMotion()) return;
      const sec = section.current,
        tr = track.current;
      const distance = () => tr.scrollWidth - window.innerWidth + 64;
      const setH = () =>
        (sec.style.height = `${distance() + window.innerHeight}px`);
      setH();
      const tween = gsap.to(tr, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: sec,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          invalidateOnRefresh: true,
          onRefreshInit: setH,
          onUpdate: (s) =>
            fill.current &&
            (fill.current.style.transform = `scaleX(${s.progress})`),
        },
      });
      // cards lift in as they enter
      gsap.utils.toArray(".pc-card").forEach((card) => {
        gsap.from(card.querySelectorAll(".pc-in"), {
          y: 40,
          opacity: 0,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            containerAnimation: tween,
            start: "left 85%",
            toggleActions: "play none none reverse",
          },
        });
      });
      return () => (sec.style.height = "");
    });
    return () => mm.revert();
  }, []);

  useEffect(() => {
    const t = setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <section id="process" ref={section} className="relative bg-steel-50">
      <div className="lg:sticky lg:top-0 lg:flex lg:h-svh lg:flex-col lg:justify-center lg:overflow-hidden">
        <div className="container-x pt-20 sm:pt-28 lg:pt-0">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              index="06"
              eyebrow="How we work"
              title="From concept to"
              accent="handover."
              text="Eight controlled stages, one accountable team. You always know what's happening and what comes next."
            />
            <div className="hidden w-64 lg:block">
              <div className="flex justify-between font-mono text-[10px] tracking-[0.16em] text-steel-400 uppercase">
                <span>Progress</span>
                <span>08 stages</span>
              </div>
              <div className="mt-2 h-0.5 bg-steel-200">
                <div
                  ref={fill}
                  className="h-full origin-left scale-x-0 bg-brand-500"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pb-20 sm:pb-28 lg:pb-0">
          <ol
            ref={track}
            className="container-x relative flex flex-col gap-4 lg:w-max lg:max-w-none lg:flex-row lg:gap-5 lg:pr-[10vw]"
          >
            {PROCESS.map((s, i) => {
              const I = ICONS[i];
              return (
                <li
                  key={s.t}
                  className="pc-card group relative flex gap-5 border border-steel-200 bg-white p-6 transition-colors duration-300 hover:border-brand-500 lg:block lg:h-[340px] lg:w-[330px] lg:shrink-0 lg:p-8"
                >
                  <div className="pc-in flex items-start justify-between lg:mb-10">
                    <span className="grid size-12 shrink-0 place-items-center bg-brand-50 text-brand-500 transition group-hover:bg-brand-500 group-hover:text-white">
                      <I size={22} />
                    </span>
                  </div>
                  <span className="pointer-events-none absolute top-4 right-5 font-display text-[44px] opacity-60 lg:opacity-100 leading-none font-extrabold text-transparent [-webkit-text-stroke:1px_#b0bccb] lg:text-[96px]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="pc-in pr-12 font-display text-lg leading-tight font-bold capitalize lg:pr-0 lg:text-[12px]">
                      {s.t}
                    </h3>
                    <p className="pc-in mt-3 max-w-[30ch] text-[15px] leading-relaxed text-steel-500">
                      {s.d}
                    </p>
                  </div>
                  <span className="absolute bottom-0 left-0 h-1 w-0 bg-brand-500 transition-all duration-500 group-hover:w-full" />
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
