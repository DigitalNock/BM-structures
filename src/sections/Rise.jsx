import React, { useRef, useState } from "react";
import { LuScroll, LuVideo } from "react-icons/lu";
import PebCanvas from "../components/art/PebCanvas";
import { RISE } from "../data/site";
import {
  gsap,
  ScrollTrigger,
  useGsap,
  prefersReducedMotion,
} from "../lib/gsap";

/**
 * Section: "Watch it rise". 10-stage scroll story.
 * The view sticks while you scroll. Each stage builds the next part of the
 * 3D building and moves the camera (top view, low angle, orbit, pan…).
 * Stage text, camera positions and facts live in RISE in data/site.js.
 * Uses CSS sticky (no GSAP pin), so it never shifts the layout.
 * Phones (below 640px): only the 3D build shows; all text and counters are hidden.
 */
const TOTAL_DAYS = 60; // TODO: typical programme for the sample building
const TOTAL_STEEL = 240; // MT, sample building
const STAGE_VH = 80; // scroll distance per stage (% of screen height)

export default function Rise() {
  const root = useRef(null);
  const first = RISE[0].cam;
  const view = useRef({
    P: 0,
    ...first,
    radiusMobile: first.radius * 1.3,
    targetX: 0,
    fov: 30,
    fovMobile: 62, // wider lens on phones so the whole building stays in view
    offsetX: -0.06,
  });
  const [idx, setIdx] = useState(0);
  const idxRef = useRef(0);
  const barRef = useRef(null);
  const dayRef = useRef(null);
  const steelRef = useRef(null);

  useGsap(() => {
    const v = view.current;
    if (prefersReducedMotion()) {
      const last = RISE[RISE.length - 1];
      Object.assign(v, {
        P: 1,
        ...last.cam,
        radiusMobile: last.cam.radius * 1.3,
      });
      setIdx(RISE.length - 1);
      return;
    }
    // one timeline: build progress + a camera move per stage, scrubbed by scroll
    const n = RISE.length;
    const seg = 1 / n;
    const tl = gsap.timeline({ defaults: { ease: "none" } });
    tl.to(v, { P: 1, duration: 1 }, 0);
    RISE.forEach((s, i) => {
      const at = i * seg;
      const cam = { targetZ: 0, ...s.cam, radiusMobile: s.cam.radius * 1.3 };
      if (i > 0)
        tl.to(v, { ...cam, duration: seg * 0.45, ease: "sine.inOut" }, at);
      if (s.camEnd) {
        const end = { ...s.camEnd };
        if (end.radius) end.radiusMobile = end.radius * 1.3;
        tl.to(
          v,
          { ...end, duration: seg * 0.5, ease: "sine.inOut" },
          at + seg * 0.45,
        );
      }
    });

    ScrollTrigger.create({
      trigger: root.current,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.8,
      animation: tl,
      onUpdate: (self) => {
        const p = self.progress;
        const i = Math.min(n - 1, Math.floor(p * n));
        if (i !== idxRef.current) {
          idxRef.current = i;
          setIdx(i);
        }
        if (barRef.current) barRef.current.style.transform = `scaleY(${p})`;
        if (dayRef.current)
          dayRef.current.textContent = String(
            Math.max(1, Math.round(p * TOTAL_DAYS)),
          ).padStart(2, "0");
        // steel arrives from the foundation stage and is all erected by roof sheeting
        if (steelRef.current)
          steelRef.current.textContent = String(
            Math.round(
              Math.min(1, Math.max(0, (p - 0.25) / 0.4)) * TOTAL_STEEL,
            ),
          );
      },
    });
  }, root);

  // stage text animation whenever the stage changes
  useGsap(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        ".rise-chapter > *",
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.07, ease: "power3.out" },
      );
    },
    root,
    [idx],
  );

  const c = RISE[idx];
  const pad = (x) => String(x).padStart(2, "0");

  return (
    <section
      ref={root}
      id="rise"
      className="relative bg-navy-950 text-white"
      style={{ height: `${RISE.length * STAGE_VH}vh` }}
      aria-label="Watch a building rise"
    >
      <div className="blueprint sticky top-0 h-svh overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgba(126,138,154,.28),transparent_60%)]" />
        <PebCanvas
          view={view}
          className="absolute inset-0"
          modelOptions={{ roofCover: 1, wallCover: 1, bothWalls: true }}
        />
        {/* soft shade behind the text and the stage list */}
        <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[55%] bg-gradient-to-r from-navy-950/85 via-navy-950/30 to-transparent sm:block" />
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[30%] bg-gradient-to-l from-navy-950/80 to-transparent lg:block" />

        {/* top label (hidden on phones) */}
        <div className="container-x pointer-events-none relative hidden pt-28 sm:block">
          <div className="eyebrow text-brand-300">
            <span className="text-white/50">PEB in motion /</span> Watch it rise
            <span className="h-px w-10 bg-brand-300/50" />
          </div>
        </div>

        {/* stage copy (hidden on phones: only the 3D build shows there) */}
        <div className="container-x pointer-events-none absolute inset-x-0 top-1/2 hidden -translate-y-1/2 sm:block">
          <div
            key={idx}
            className="rise-chapter max-w-lg bg-navy-950/70 p-5 backdrop-blur-sm sm:bg-transparent sm:p-0 sm:backdrop-blur-none"
          >
            <div className="font-mono text-[12px] tracking-[0.16em] text-brand-300 uppercase">
              Stage {pad(idx + 1)}{" "}
              <span className="text-white/40">of {pad(RISE.length)}</span> ·{" "}
              {c.t}
            </div>
            <h2 className="mt-3 font-display text-[34px] leading-[1.25] font-extrabold text-white uppercase sm:text-1xl">
              {c.h}
            </h2>
            <p className="mt-4 text-[10x] leading-relaxed text-steel-300 sm:text-[17px]">
              {c.d}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-4 border border-brand-300/30 bg-white/5 px-4 py-2.5 font-mono text-[12px]">
                <span className="text-steel-400 uppercase">{c.k}</span>
                <span className="text-white">{c.v}</span>
              </span>
              <span className="hidden items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-brand-200/80 uppercase sm:inline-flex">
                <LuVideo /> {c.shot}
              </span>
            </div>
          </div>
        </div>

        {/* right rail: all 10 stages */}
        <div className="pointer-events-none absolute top-1/2 right-8 hidden -translate-y-1/2 lg:block">
          <div className="relative flex gap-5">
            <div className="relative w-px bg-white/15">
              <div
                ref={barRef}
                className="absolute inset-0 origin-top scale-y-0 bg-brand-400"
              />
            </div>
            <ol className="flex flex-col gap-3.5 py-1">
              {RISE.map((s, i) => (
                <li
                  key={s.t}
                  className={`font-display text-[12px] font-semibold tracking-[0.08em] uppercase transition-all duration-300 ${i === idx ? "translate-x-1 text-white" : i < idx ? "text-white/70" : "text-white/30"}`}
                >
                  <span
                    className={`mr-3 font-mono text-[10px] ${i === idx ? "text-brand-300" : "text-brand-300/50"}`}
                  >
                    {pad(i + 1)}
                  </span>
                  {s.t}
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* tablets: small stage dots */}
        <div className="pointer-events-none absolute top-28 right-5 hidden gap-1 sm:flex lg:hidden">
          {RISE.map((s, i) => (
            <span
              key={s.t}
              className={`h-1 w-3 transition-colors ${i <= idx ? "bg-brand-400" : "bg-white/20"}`}
            />
          ))}
        </div>

        {/* live counters (hidden on phones) */}
        <div className="pointer-events-none absolute right-0 bottom-14 left-0 hidden border-t border-white/10 bg-navy-950/60 backdrop-blur-sm sm:block md:bottom-0">
          <div className="container-x flex items-center justify-between gap-4 py-4 font-mono text-[11px] tracking-[0.14em] text-steel-400 uppercase">
            <span className="flex items-center gap-2">
              <LuScroll className="text-brand-300" />{" "}
              <span className="hidden sm:inline">Scroll to build</span>
            </span>
            <span>
              Day{" "}
              <b ref={dayRef} className="font-display text-2xl text-white">
                01
              </b>
              <span className="text-white/40"> / {TOTAL_DAYS}</span>
            </span>
            <span>
              Steel{" "}
              <b ref={steelRef} className="font-display text-2xl text-white">
                0
              </b>
              <span className="text-white/40"> / {TOTAL_STEEL} MT</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
