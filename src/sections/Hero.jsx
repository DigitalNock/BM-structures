import React, { useCallback, useRef, useState } from "react";
import * as ToggleGroup from "@radix-ui/react-toggle-group";
import { LuArrowRight, LuCalculator, LuVideo, LuMouse } from "react-icons/lu";
import PebCanvas from "../components/art/PebCanvas";
import Button from "../components/ui/Button";
import SplitWords from "../components/ui/SplitWords";
import Magnetic from "../components/ui/Magnetic";
import { HERO } from "../data/site";
import { useQuote } from "../components/QuoteContext";
import { gsap, ScrollTrigger, useGsap, prefersReducedMotion } from "../lib/gsap";

/**
 * Section 03: hero.
 * 1. First a 3D pyramid structure builds itself: blueprint lines on the
 *    plinth → steel frame → purlins → silver roof sheets → entrance portal.
 * 2. When the visitor scrolls (desktop: the hero stays pinned while you
 *    scroll; phones: once the 3D panel scrolls up), it cross-fades to the PEB.
 *    The 3D PEB building flies in and finishes assembling, then a camera tour
 * shows it from every side: front, three-quarter, side, aerial, rear and
 * inside (looking down the bays and up at the roof frames).
 * Visitors can jump to any view with the buttons (Radix ToggleGroup);
 * the tour carries on by itself a few seconds later.
 *
 * Camera fields: orbit = angle around the building (0 = front),
 * radius = distance, height = camera height, targetY / targetZ = point
 * looked at (targetZ moves along the building's length, used for inside).
 */
const VIEWS = [
  {
    key: "front",
    label: "Front elevation",
    cam: { orbit: 0, radius: 62, height: 8, targetY: 4.5, targetZ: 0 },
  },
  {
    key: "three",
    label: "Three-quarter view",
    cam: { orbit: 0.75, radius: 68, height: 22, targetY: 3.5, targetZ: 0 },
  },
  {
    key: "side",
    label: "Side elevation",
    cam: { orbit: 1.5708, radius: 60, height: 7, targetY: 4.5, targetZ: 0 },
  },
  {
    key: "aerial",
    label: "Aerial view",
    cam: { orbit: 2.3, radius: 20, height: 74, targetY: 0, targetZ: 0 },
  },
  {
    key: "rear",
    label: "Rear three-quarter",
    cam: { orbit: 3.6, radius: 66, height: 15, targetY: 4, targetZ: 0 },
  },
  {
    key: "inside",
    label: "Inside: along the bays",
    cam: { orbit: 0, radius: 16, height: 4.5, targetY: 6.5, targetZ: -14 },
  },
  {
    key: "roof",
    label: "Inside: roof frames",
    cam: { orbit: 3.1416, radius: 12, height: 2, targetY: 10, targetZ: 8 },
  },
];
const BUTTONS = [
  ["front", "Front"],
  ["side", "Side"],
  ["aerial", "Top"],
  ["rear", "Rear"],
  ["inside", "Inside"],
];
/* pyramid build stages shown in the HUD (P = build progress 0 → 1) */
const PYR_STAGES = [
  [0, "Blueprint"],
  [0.14, "Steel frame"],
  [0.4, "Purlins"],
  [0.6, "Roof sheeting"],
  [0.85, "Entrance & finishing"],
  [0.99, "Complete"],
];
const PYR_CAM = { orbit: 0.55, radius: 68, height: 13, targetY: 10.5 };
const SWITCH_AT = 0.3; // desktop: share of the pinned scroll after which the PEB takes over

const TRAVEL = 2.4; // seconds moving between views
const HOLD = 2.8; // seconds resting on each view

/* shortest way round to an angle, so the camera never spins the long way */
const nearest = (from, to) =>
  from +
  ((((to - from + Math.PI) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)) -
  Math.PI;

export default function Hero() {
  const { openQuote } = useQuote();
  const root = useRef(null);
  const view = useRef({
    P: 0.5,
    orbit: 2.4,
    radius: 190,
    radiusMobile: 150,
    height: 70,
    targetY: 3,
    targetZ: 0,
    targetX: 0,
    fov: 32,
    fovMobile: 44,
    offsetX: 0,
    paused: true, // the PEB waits until the pyramid hands over
  });
  const pyrView = useRef({
    P: 0,
    orbit: -0.6,
    radius: 170,
    radiusMobile: 190,
    height: 48,
    targetY: 9,
    targetZ: 0,
    targetX: 0,
    fov: 32,
    fovMobile: 46,
    offsetX: 0,
    paused: false,
  });
  const panel = useRef(null);
  const pyrLabel = useRef(null);
  const pyrBar = useRef(null);
  const pebStarted = useRef(false);
  const stageRef = useRef("pyramid");
  const swapTimer = useRef(null);
  const [stage, setStage] = useState("pyramid");
  const tour = useRef(null);
  const resume = useRef(null);
  const [current, setCurrent] = useState(1);

  /* tween the camera to one view */
  const camTo = (i, duration = TRAVEL) => {
    const v = view.current;
    const c = VIEWS[i].cam;
    return gsap.to(v, {
      ...c,
      orbit: () => nearest(v.orbit, c.orbit),
      radiusMobile: c.radius * 1.25,
      duration,
      ease: "power2.inOut",
      onStart: () => setCurrent(i),
    });
  };

  /* endless tour, starting at view `start` */
  const startTour = useCallback((start = 0) => {
    tour.current && tour.current.kill();
    const tl = gsap.timeline({ repeat: -1, repeatRefresh: true });
    for (let k = 0; k < VIEWS.length; k++) {
      const i = (start + k) % VIEWS.length;
      tl.add(camTo(i)).to(view.current, {
        orbit: "+=0.14",
        duration: HOLD,
        ease: "none",
      });
    }
    tour.current = tl;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* button click: go straight to that view, then continue the tour */
  const jump = (key) => {
    const i = VIEWS.findIndex((v) => v.key === key);
    if (i < 0) return;
    tour.current && tour.current.kill();
    clearTimeout(resume.current);
    if (prefersReducedMotion()) {
      Object.assign(view.current, VIEWS[i].cam, {
        radiusMobile: VIEWS[i].cam.radius * 1.25,
      });
      setCurrent(i);
      return;
    }
    camTo(i, 1.8);
    resume.current = setTimeout(() => startTour((i + 1) % VIEWS.length), 6500);
  };

  /* PEB: fly in + finish assembling the first time, then the endless tour */
  const startPeb = () => {
    if (pebStarted.current) return;
    pebStarted.current = true;
    const v = view.current;
    if (prefersReducedMotion()) {
      Object.assign(v, { P: 1, ...VIEWS[1].cam, radiusMobile: VIEWS[1].cam.radius * 1.25 });
      setCurrent(1);
      return;
    }
    gsap
      .timeline()
      .to(v, { ...VIEWS[1].cam, radiusMobile: VIEWS[1].cam.radius * 1.25, duration: 2.8, ease: "power3.inOut", onStart: () => setCurrent(1) }, 0)
      .to(v, { P: 1, duration: 2.6, ease: "power1.inOut" }, 0.3)
      .add(() => gsap.delayedCall(HOLD, () => startTour(2)));
  };

  /* pyramid ↔ PEB cross-fade (the hidden canvas stops drawing) */
  const show = (next) => {
    if (stageRef.current === next) return;
    stageRef.current = next;
    setStage(next);
    clearTimeout(swapTimer.current);
    const on = next === "peb" ? view.current : pyrView.current;
    const off = next === "peb" ? pyrView.current : view.current;
    on.paused = false;
    swapTimer.current = setTimeout(() => (off.paused = true), 800);
    if (next === "peb") startPeb();
  };

  /* pyramid HUD: build stage name + progress bar, updated every frame */
  const onPyrFrame = (v) => {
    const label = PYR_STAGES.filter(([at]) => v.P >= at).pop()[1];
    if (pyrLabel.current && pyrLabel.current.textContent !== label) pyrLabel.current.textContent = label;
    if (pyrBar.current) pyrBar.current.style.transform = `scaleX(${v.P})`;
  };

  useGsap(() => {
    const pv = pyrView.current;

    // scroll → hand over from the pyramid to the PEB
    ScrollTrigger.matchMedia({
      "(min-width: 1024px)": () => {
        ScrollTrigger.create({
          trigger: root.current,
          start: "top top",
          end: "bottom bottom",
          onUpdate: (self) => show(self.progress > SWITCH_AT ? "peb" : "pyramid"),
        });
      },
      "(max-width: 1023px)": () => {
        ScrollTrigger.create({
          trigger: panel.current,
          start: "top 30%",
          onEnter: () => show("peb"),
          onLeaveBack: () => show("pyramid"),
        });
      },
    });

    if (prefersReducedMotion()) {
      Object.assign(pv, { P: 1, ...PYR_CAM, radiusMobile: PYR_CAM.radius * 1.25 });
      return;
    }
    // waits for the preloader (see components/Preloader.jsx)
    const tl = gsap.timeline({
      paused: true,
      defaults: { ease: "power4.out" },
    });
    tl.from(".hero-eyebrow", { opacity: 0, x: -20, duration: 0.8 })
      .from(
        ".hero-title .sw-w",
        { yPercent: 115, rotate: 4, duration: 1.1, stagger: 0.06 },
        "-=0.5",
      )
      .from(".hero-text", { opacity: 0, y: 20, duration: 0.9 }, "-=0.7")
      .from(
        ".hero-cta > *",
        { opacity: 0, y: 20, duration: 0.8, stagger: 0.08 },
        "-=0.6",
      )
      .from(
        ".hero-steps > *",
        { opacity: 0, y: 16, duration: 0.7, stagger: 0.08 },
        "-=0.5",
      )
      // pyramid: camera flies in while it builds from blueprint to finished
      .to(pv, { ...PYR_CAM, radiusMobile: PYR_CAM.radius * 1.25, duration: 3.2, ease: "power3.inOut" }, 0)
      .to(pv, { P: 1, duration: 6, ease: "power1.inOut" }, 0.4)
      .from(
        ".hero-hud > *",
        { opacity: 0, y: 14, duration: 0.7, stagger: 0.1 },
        1.6,
      )
      // then it turns slowly
      .add(() => gsap.to(pv, { orbit: "+=6.2832", duration: 60, ease: "none", repeat: -1 }));

    const play = () => tl.play();
    if (window.__bmLoaded) play();
    else window.addEventListener("bm:loaded", play, { once: true });

    // scroll away → copy drifts up (after the pinned part)
    gsap.to(".hero-copy", {
      yPercent: -12,
      opacity: 0.2,
      ease: "none",
      scrollTrigger: {
        trigger: root.current,
        start: "bottom bottom",
        end: "bottom top",
        scrub: true,
      },
    });
    return () => {
      window.removeEventListener("bm:loaded", play);
      tour.current && tour.current.kill();
      clearTimeout(resume.current);
      clearTimeout(swapTimer.current);
    };
  }, root);

  const activeKey =
    VIEWS[current].key === "roof"
      ? "inside"
      : VIEWS[current].key === "three"
        ? ""
        : VIEWS[current].key;

  return (
    <section
      ref={root}
      id="top"
      className="blueprint relative bg-navy-900 text-white lg:h-[175vh]"
    >
      {/* desktop: this part stays pinned while you scroll the hero */}
      <div className="relative overflow-hidden lg:sticky lg:top-[76px] lg:flex lg:h-[calc(100svh-76px)] lg:items-center">
      <div className="pointer-events-none absolute -top-40 right-[-10%] size-[720px] rounded-full bg-steel-400/25 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-40 w-full bg-gradient-to-t from-navy-950/70 to-transparent" />

      <div className="container-x relative grid w-full items-center gap-6 pt-14 pb-10 lg:min-h-[calc(109Fsvh-116px)] lg:grid-cols-[1fr_1.15fr] lg:gap-4 lg:py-12">
        <div className="hero-copy relative z-10">
          <div className="hero-eyebrow eyebrow text-brand-300">
            <span className="h-px w-10 bg-brand-300/60" /> {HERO.eyebrow}
          </div>
          <h1 className="hero-title mt-6 text-[46px] leading-[0.95] font-extrabold text-white uppercase sm:text-6xl xl:text-[50px]">
            <SplitWords text={HERO.titleA} className="block" />
            <SplitWords
              text={HERO.titleB}
              className="block"
              wordClass="text-brand-300"
            />
          </h1>
          <p className="hero-text mt-6 max-w-xl text-[17px] leading-relaxed text-steel-300 sm:text-lg">
            {HERO.text}
          </p>
          <div className="hero-cta mt-9 flex flex-wrap gap-3">
            <Magnetic>
              <Button onClick={() => openQuote()} icon={<LuArrowRight />}>
                Start your project
              </Button>
            </Magnetic>
            <Magnetic>
              <Button
                href="#estimator"
                variant="ghostLight"
                icon={<LuCalculator />}
              >
                Estimate your PEB
              </Button>
            </Magnetic>
          </div>
        </div>

        {/* 3D view: sits high in the column so it is fully visible on laptops */}
        <div ref={panel} className="relative -mx-5 h-[400px] sm:mx-0 sm:h-[480px] lg:-mt-6 lg:h-[min(600px,calc(100svh-190px))] lg:self-start">
          {/* 1 · pyramid structure */}
          <div className={`absolute inset-0 transition-opacity duration-700 ${stage === "pyramid" ? "opacity-100" : "pointer-events-none opacity-0"}`}>
            <PebCanvas view={pyrView} modelType="pyramid" onFrame={onPyrFrame} className="absolute inset-0" />
          </div>
          {/* 2 · PEB building with the camera tour */}
          <div className={`absolute inset-0 transition-opacity duration-700 ${stage === "peb" ? "opacity-100" : "pointer-events-none opacity-0"}`}>
            <PebCanvas view={view} className="absolute inset-0" />
          </div>

          {/* pyramid HUD */}
          <div className={`hero-hud pointer-events-none absolute inset-0 transition-opacity duration-500 ${stage === "pyramid" ? "opacity-100" : "opacity-0"}`}>
            <div className="absolute top-3 right-5 text-right sm:top-4 sm:right-2">
              <div className="font-mono text-[10px] tracking-[0.16em] text-white/50 uppercase">Our speciality</div>
              <div className="mt-1 flex items-center justify-end gap-2 font-display text-xl font-bold tracking-wide text-white uppercase sm:text-2xl">
                <LuVideo className="text-brand-300" /> Pyramid structures
              </div>
            </div>
            <div className="absolute right-3 bottom-3 left-3 border border-white/10 bg-navy-950/75 px-4 py-3 backdrop-blur-md sm:right-2 sm:left-auto sm:w-[320px]">
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase">
                <span ref={pyrLabel} className="text-white">Blueprint</span>
                <span className="flex items-center gap-1.5 text-white/50">
                  <LuMouse /> Scroll for PEB
                </span>
              </div>
              <div className="mt-2 h-px bg-white/15">
                <div ref={pyrBar} className="h-full origin-left scale-x-0 bg-brand-400" />
              </div>
            </div>
          </div>

          {/* PEB HUD */}
          <div className={`hero-hud pointer-events-none absolute inset-0 transition-opacity duration-500 ${stage === "peb" ? "opacity-100" : "opacity-0 [&_*]:!pointer-events-none"}`}>
            {/* current view name */}
            <div className="absolute top-3 right-5 text-right sm:top-4 sm:right-2">
              <div className="font-mono text-[10px] tracking-[0.16em] text-white/50 uppercase">
                View {String(current + 1).padStart(2, "0")} /{" "}
                {String(VIEWS.length).padStart(2, "0")}
              </div>
              <div
                key={current}
                className="mt-1 flex animate-fade-up items-center justify-end gap-2 font-display text-xl font-bold tracking-wide text-white uppercase sm:text-2xl"
              >
                <LuVideo className="text-brand-300" /> {VIEWS[current].label}
              </div>
            </div>

            {/* view buttons (Radix ToggleGroup) */}
            <div className="pointer-events-auto absolute right-3 bottom-3 left-3 sm:right-2 sm:left-auto">
              <ToggleGroup.Root
                type="single"
                value={activeKey}
                onValueChange={(k) => k && jump(k)}
                className="flex justify-between gap-1 border border-white/10 bg-navy-950/75 p-1 backdrop-blur-md sm:justify-end"
                aria-label="Camera view"
              >
                {BUTTONS.map(([k, l]) => (
                  <ToggleGroup.Item
                    key={k}
                    value={k}
                    className="flex-1 px-3 py-2 font-display text-[13px] font-semibold tracking-[0.1em] text-steel-300 uppercase transition hover:text-white data-[state=on]:bg-brand-500 data-[state=on]:text-white sm:flex-none sm:px-4"
                  >
                    {l}
                  </ToggleGroup.Item>
                ))}
              </ToggleGroup.Root>
            </div>
          </div>
        </div>
      </div>

      {/* scroll cue */}
      <a
        href="#about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-white/50 uppercase lg:flex"
      >
        Scroll
        <span className="relative h-10 w-px overflow-hidden bg-white/15">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_1.8s_ease-in-out_infinite] bg-brand-300" />
        </span>
      </a>
      </div>
    </section>
  );
}
