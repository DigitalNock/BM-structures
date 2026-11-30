import React, { useCallback, useEffect, useRef, useState } from "react";
import * as Tabs from "@radix-ui/react-tabs";
import * as Slider from "@radix-ui/react-slider";
import * as ToggleGroup from "@radix-ui/react-toggle-group";
import {
  LuMove3D,
  LuMousePointerClick,
  LuBox,
  LuLayers,
  LuMouse,
} from "react-icons/lu";
import SectionHeading from "../components/ui/SectionHeading";
import AnatomyScene from "../components/art/AnatomyScene";
import { ANATOMY } from "../data/site";
import {
  gsap,
  ScrollTrigger,
  useGsap,
  prefersReducedMotion,
} from "../lib/gsap";

/**
 * Section 08: Anatomy of a PEB. Scroll-driven 3D exploded view.
 *  - The view sticks while you scroll. Each scroll step highlights the next
 *    system: whole building → footings → frame → … → accessories.
 *  - The 3D part glows, the camera flies to it and the list updates.
 *  - Clicking a system (list, numbered pin or the 3D part) scrolls the page
 *    to that step, so scroll and clicks always agree.
 *  - Radix: Tabs (system list), ToggleGroup (assembled / exploded), Slider.
 */
const OVERVIEW = { orbit: 0.75, height: 30, radius: 92 };
const STEPS = ["all", ...ANATOMY.map((a) => a.key)];
const STEP_VH = 75; // scroll distance per system (in % of screen height)
const HEADER = 76; // sticky header height in px

export default function Anatomy() {
  const root = useRef(null);
  const track = useRef(null);
  const listRef = useRef(null);
  const fillRef = useRef(null);
  const pins = useRef({});
  const view = useRef({ explode: 0, ...OVERVIEW, orbit: -0.4, targetY: 4 });
  const [sel, setSel] = useState("all");
  const selRef = useRef("all");
  const [explode, setExplodeState] = useState(0);
  const tween = useRef(null);

  const focusKey = sel === "all" ? null : sel;
  const current = ANATOMY.find((a) => a.key === sel);
  const idx = ANATOMY.findIndex((a) => a.key === sel);

  /* animate explode amount (keeps slider + toggle in sync) */
  const animateExplode = useCallback((to, duration = 1.2) => {
    tween.current && tween.current.kill();
    const v = view.current;
    if (prefersReducedMotion() || duration === 0) {
      v.explode = to;
      setExplodeState(to);
      return;
    }
    tween.current = gsap.to(v, {
      explode: to,
      duration,
      ease: "power3.inOut",
      onUpdate: () => setExplodeState(Math.round(v.explode * 100) / 100),
    });
  }, []);

  /* scroll → selected system */
  useGsap(() => {
    // fly in + pull apart the first time it appears
    ScrollTrigger.create({
      trigger: track.current,
      start: "top 60%",
      once: true,
      onEnter: () => {
        if (prefersReducedMotion()) {
          Object.assign(view.current, OVERVIEW);
          animateExplode(0.85, 0);
          return;
        }
        gsap.to(view.current, {
          ...OVERVIEW,
          duration: 2,
          ease: "power3.inOut",
        });
        gsap.delayedCall(0.4, () => animateExplode(0.85, 1.6));
      },
    });
    // step through the systems while the view is stuck
    ScrollTrigger.create({
      trigger: track.current,
      start: `top top+=${HEADER}`,
      end: "bottom bottom",
      onUpdate: (self) => {
        const i = Math.min(
          STEPS.length - 1,
          Math.floor(self.progress * STEPS.length),
        );
        if (STEPS[i] !== selRef.current) {
          selRef.current = STEPS[i];
          setSel(STEPS[i]);
        }
        if (fillRef.current)
          fillRef.current.style.transform = `scaleY(${self.progress})`;
      },
    });
  }, root);

  /* jump the page to a system's scroll step (used by every click) */
  const goTo = useCallback((key) => {
    const i = STEPS.indexOf(key);
    const el = track.current;
    if (i < 0 || !el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - HEADER;
    const run = el.offsetHeight - (window.innerHeight - HEADER);
    window.scrollTo({
      top: top + run * ((i + 0.5) / STEPS.length),
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  }, []);

  const pick = (key) => goTo(selRef.current === key ? "all" : key);

  /* camera and list position when the system changes */
  useEffect(() => {
    const cam = (current && current.cam) || OVERVIEW;
    if (prefersReducedMotion()) Object.assign(view.current, cam);
    else {
      gsap.to(view.current, {
        ...cam,
        duration: 1.3,
        ease: "power3.inOut",
        overwrite: "auto",
      });
    }
    // phones: keep the active chip visible in the sideways list (no page jump)
    const list = listRef.current;
    const tab = list && list.querySelector('[data-state="active"]');
    if (list && tab && list.scrollWidth > list.clientWidth) {
      list.scrollTo({
        left: tab.offsetLeft - list.clientWidth / 2 + tab.offsetWidth / 2,
        behavior: "smooth",
      });
    }
  }, [sel, current]);

  return (
    <section
      ref={root}
      id="anatomy"
      className="blueprint relative overflow-x-clip border-t border-white/10 bg-navy-950 pt-20 text-white sm:pt-28"
    >
      <div className="pointer-events-none absolute top-40 left-1/4 size-[640px] rounded-full bg-steel-400/20 blur-[150px]" />

      <div className="container-x relative">
        <SectionHeading
          index="05"
          eyebrow="Anatomy of a PEB"
          title="Take it apart."
          accent="See how it works."
          dark
          text="Seven systems, engineered together. Keep scrolling to walk through each one, or click any part to jump to it."
        />
      </div>

      {/* tall scroll track: the inner view sticks while you scroll through it */}
      <div
        ref={track}
        className="relative mt-10"
        style={{ height: `${STEPS.length * STEP_VH}vh` }}
      >
        <div
          className="sticky flex flex-col justify-center overflow-hidden"
          style={{ top: HEADER, height: `calc(100svh - ${HEADER}px)` }}
        >
          <div className="container-x">
            <Tabs.Root
              value={sel}
              onValueChange={goTo}
              orientation="vertical"
              className="grid gap-4 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:gap-6"
            >
              {/* 3D viewport */}
              <div
                className="relative h-[46svh] min-w-0 overflow-hidden border border-white/10 bg-navy-950/50 lg:h-[calc(100svh-150px)] lg:max-h-[680px]"
                data-cursor="drag"
              >
                <AnatomyScene
                  view={view}
                  focus={focusKey}
                  onSelect={pick}
                  pins={pins}
                  className="absolute inset-0"
                />

                {/* numbered hotspots that follow each system */}
                <div className="pointer-events-none absolute inset-0">
                  {ANATOMY.map((a, i) => {
                    const on = sel === a.key;
                    return (
                      <button
                        key={a.key}
                        ref={(el) => (pins.current[a.key] = el)}
                        onClick={() => pick(a.key)}
                        className="group/pin pointer-events-auto absolute top-0 left-0 transition-opacity duration-200"
                        aria-label={a.title}
                      >
                        <span className="flex -translate-x-1/2 -translate-y-1/2 items-center">
                          <span
                            className={`relative grid size-8 place-items-center rounded-full border font-mono text-[11px] transition ${on ? "border-white bg-brand-500 text-white" : "border-brand-300/60 bg-navy-950/80 text-brand-200 hover:bg-brand-500 hover:text-white"}`}
                          >
                            {String(i + 1).padStart(2, "0")}
                            {on && (
                              <span className="absolute inset-0 animate-ping rounded-full border border-brand-300" />
                            )}
                          </span>
                          <span
                            className={`ml-2 hidden whitespace-nowrap bg-navy-950/85 px-2.5 py-1 font-display text-[13px] font-semibold tracking-[0.08em] uppercase transition sm:block ${
                              on
                                ? "text-white opacity-100"
                                : "text-steel-300 opacity-0 group-hover/pin:opacity-100"
                            }`}
                          >
                            {a.title}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* HUD */}
                <div className="pointer-events-none absolute top-4 left-4 font-mono text-[10px] tracking-[0.16em] text-brand-200 uppercase">
                  <div className="text-white/50">System</div>
                  <div className="mt-1 font-display text-3xl font-bold tracking-normal text-white">
                    {sel === "all" ? "ALL" : String(idx + 1).padStart(2, "0")}
                    <span className="text-brand-300">
                      {" "}
                      / {String(ANATOMY.length).padStart(2, "0")}
                    </span>
                  </div>
                </div>

                {/* view controls (Radix ToggleGroup + Slider) */}
                <div className="absolute bottom-3 left-3 w-[min(260px,calc(100%-24px))] space-y-2 bg-navy-950/70 p-2.5 backdrop-blur-sm sm:bottom-4 sm:left-4">
                  <ToggleGroup.Root
                    type="single"
                    value={explode > 0.5 ? "exploded" : "assembled"}
                    onValueChange={(v) =>
                      v && animateExplode(v === "exploded" ? 1 : 0)
                    }
                    className="grid grid-cols-2 border border-white/15"
                    aria-label="View mode"
                  >
                    {[
                      ["assembled", "Assembled", LuBox],
                      ["exploded", "Exploded", LuLayers],
                    ].map(([v, l, I]) => (
                      <ToggleGroup.Item
                        key={v}
                        value={v}
                        className="flex items-center justify-center gap-1.5 py-2 font-display text-[12px] font-semibold tracking-[0.1em] text-steel-300 uppercase transition data-[state=on]:bg-brand-500 data-[state=on]:text-white"
                      >
                        <I /> {l}
                      </ToggleGroup.Item>
                    ))}
                  </ToggleGroup.Root>
                  <Slider.Root
                    className="relative hidden h-5 w-full touch-none items-center select-none sm:flex"
                    value={[explode]}
                    min={0}
                    max={1}
                    step={0.01}
                    onValueChange={([v]) => {
                      tween.current && tween.current.kill();
                      view.current.explode = v;
                      setExplodeState(v);
                    }}
                    aria-label="Separation"
                  >
                    <Slider.Track className="relative h-1 grow bg-white/15">
                      <Slider.Range className="absolute h-full bg-brand-400" />
                    </Slider.Track>
                    <Slider.Thumb className="block size-4 border-[3px] border-brand-400 bg-white" />
                  </Slider.Root>
                </div>
                <div className="pointer-events-none absolute right-4 bottom-4 hidden flex-col items-end gap-1 font-mono text-[10px] tracking-[0.14em] text-steel-400 uppercase sm:flex">
                  <span className="flex items-center gap-2">
                    <LuMouse className="text-brand-300" /> Scroll for next
                  </span>
                  <span className="flex items-center gap-2">
                    <LuMove3D className="text-brand-300" /> Drag to orbit
                  </span>
                  <span className="flex items-center gap-2">
                    <LuMousePointerClick className="text-brand-300" /> Click a
                    part
                  </span>
                </div>
              </div>

              {/* system list + detail (Radix Tabs) */}
              <div className="flex min-w-0 flex-col lg:justify-center">
                <div className="relative flex lg:gap-4">
                  {/* scroll progress rail (desktop) */}
                  <div className="relative hidden w-px bg-white/10 lg:block">
                    <div
                      ref={fillRef}
                      className="absolute inset-0 origin-top scale-y-0 bg-brand-400"
                    />
                  </div>
                  <Tabs.List
                    ref={listRef}
                    aria-label="PEB systems"
                    className="-mx-5 flex flex-1 gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0 lg:pb-0"
                  >
                    <Tabs.Trigger
                      value="all"
                      className="shrink-0 border border-white/15 px-3.5 py-2 text-left font-display text-[14px] font-semibold tracking-[0.08em] text-steel-300 uppercase transition data-[state=active]:border-brand-400 data-[state=active]:bg-brand-500 data-[state=active]:text-white lg:border-0 lg:border-b lg:border-white/10 lg:px-2 lg:py-2.5 lg:text-[15px] lg:data-[state=active]:bg-white/5 lg:data-[state=active]:text-brand-300"
                    >
                      Whole building
                    </Tabs.Trigger>
                    {ANATOMY.map((a, i) => (
                      <Tabs.Trigger
                        key={a.key}
                        value={a.key}
                        className="group flex shrink-0 items-center gap-4 border border-white/15 px-3.5 py-2 text-left transition data-[state=active]:border-brand-400 data-[state=active]:bg-brand-500 lg:border-0 lg:border-b lg:border-white/10 lg:px-2 lg:py-2.5 lg:data-[state=active]:bg-white/5"
                      >
                        <span className="hidden font-mono text-[11px] text-steel-400 group-data-[state=active]:text-brand-300 lg:inline">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="flex-1 font-display text-[14px] font-semibold tracking-[0.08em] whitespace-nowrap text-white/60 uppercase transition-colors group-data-[state=active]:text-white lg:text-lg">
                          {a.title}
                        </span>
                        <span className="hidden h-px w-5 bg-white/20 transition-all group-data-[state=active]:w-10 group-data-[state=active]:bg-brand-400 lg:block" />
                      </Tabs.Trigger>
                    ))}
                  </Tabs.List>
                </div>
              </div>
            </Tabs.Root>
          </div>
        </div>
      </div>
    </section>
  );
}
