import { useCallback, useRef, useState } from "react";
import { LuArrowRight, LuCheck, LuMouse } from "react-icons/lu";
import SectionHeading from "../components/ui/SectionHeading";
import { SERVICES } from "../data/site";
import { useQuote } from "../components/QuoteContext";
import {
  gsap,
  ScrollTrigger,
  useGsap,
  prefersReducedMotion,
} from "../lib/gsap";

/**
 * Section: turnkey services (white background, scroll-driven).
 * Desktop: the list + photo stick while you scroll. Each scroll step makes the
 * next service active and wipes its photo in. Clicking a service scrolls the
 * page to its step, so scroll and clicks always agree. Uses CSS sticky (no GSAP pin).
 * Phones & tablets: each service is a card with its photo.
 */
const STEP_VH = 70; // scroll distance per service (% of screen height)
const HEADER = 76; // sticky header height in px

export default function Services() {
  const root = useRef(null);
  const track = useRef(null);
  const fillRef = useRef(null);
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);
  const { openQuote } = useQuote();
  const n = SERVICES.length;

  useGsap(() => {
    // scroll → active service (desktop only)
    ScrollTrigger.matchMedia({
      "(min-width: 1024px)": () => {
        ScrollTrigger.create({
          trigger: track.current,
          start: `top top+=${HEADER}`,
          end: "bottom bottom",
          onUpdate: (self) => {
            const i = Math.min(n - 1, Math.floor(self.progress * n));
            if (i !== activeRef.current) {
              activeRef.current = i;
              setActive(i);
            }
            if (fillRef.current)
              fillRef.current.style.transform = `scaleY(${self.progress})`;
          },
        });
      },
    });
    if (prefersReducedMotion()) return;
    // phone cards fade in
    gsap.set(".sv-card", { opacity: 0, y: 30 });
    ScrollTrigger.batch(".sv-card", {
      start: "top 90%",
      once: true,
      onEnter: (els) =>
        gsap.to(els, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.08,
        }),
    });
  }, root);

  // wipe the photo + caption in whenever the active service changes
  useGsap(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        ".sv-photo",
        { clipPath: "inset(0% 0% 0% 100%)", scale: 1.08 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          scale: 1,
          duration: 0.9,
          ease: "power4.inOut",
        },
      );
      gsap.fromTo(
        ".sv-caption > *",
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.06,
          delay: 0.3,
          ease: "power3.out",
        },
      );
    },
    root,
    [active],
  );

  // jump the page to a service's scroll step
  const goTo = useCallback(
    (i) => {
      const el = track.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY - HEADER;
      const run = el.offsetHeight - (window.innerHeight - HEADER);
      window.scrollTo({
        top: top + run * ((i + 0.5) / n),
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
    },
    [n],
  );

  const s = SERVICES[active];
  const pad = (x) => String(x).padStart(2, "0");

  return (
    <section
      ref={root}
      id="services"
      className="relative overflow-x-clip bg-white pt-20 pb-20 text-navy-900 sm:pt-28 lg:pb-0"
    >
      <div className="container-x relative">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            index="02"
            eyebrow="Turnkey projects"
            title="What we"
            accent="deliver."
          />
          <div className="flex flex-wrap gap-2 font-mono text-[11px] tracking-[0.14em] text-brand-600 uppercase">
            {["Design", "Fabrication", "Civil", "Installation"].map((t) => (
              <span
                key={t}
                className="border border-steel-200 bg-steel-50 px-3 py-1.5"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* desktop: tall scroll track, the list + photo stick while you scroll */}
      <div
        ref={track}
        className="relative mt-10 hidden lg:block"
        style={{ height: `${n * STEP_VH}vh` }}
      >
        <div
          className="sticky flex flex-col justify-center"
          style={{ top: HEADER, height: `calc(100svh - ${HEADER}px)` }}
        >
          <div className="container-x grid grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] gap-10">
            <div className="flex gap-5">
              {/* scroll progress rail */}
              <div className="relative w-px bg-steel-200">
                <div
                  ref={fillRef}
                  className="absolute inset-0 origin-top scale-y-0 bg-brand-400"
                />
              </div>
              <div className="flex-1">
                <ol className="border-t border-steel-200">
                  {SERVICES.map((x, i) => {
                    const on = i === active;
                    return (
                      <li key={x.key} className="border-b border-steel-200">
                        <button
                          onClick={() => goTo(i)}
                          className={`group flex w-full items-center gap-6 py-5 text-left transition-all duration-300 ${on ? "bg-steel-50 pl-4" : ""}`}
                          aria-pressed={on}
                        >
                          <span
                            className={`font-mono text-[12px] transition-colors ${on ? "text-brand-500" : "text-steel-400"}`}
                          >
                            {pad(i + 1)}
                          </span>
                          <span
                            className={`flex-1 font-display text-[12px] leading-tight font-semibold tracking-wide capitalize transition-colors xl:text-lg ${on ? "text-navy-900" : "text-steel-400 group-hover:text-navy-900"}`}
                          >
                            {x.title}
                          </span>
                          <span
                            className={`grid size-10 shrink-0 place-items-center border transition-all duration-300 ${on ? "border-brand-500 bg-brand-500 text-white" : "border-steel-200 text-steel-400"}`}
                          >
                            <LuArrowRight
                              className={`transition-transform duration-300 ${on ? "" : "-rotate-45"}`}
                            />
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
                <div className="mt-5 flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-steel-400 uppercase">
                  <LuMouse className="text-steel-500" /> Scroll to see each
                  service
                </div>
              </div>
            </div>

            <div className="relative h-[calc(100svh-150px)] max-h-[600px] min-h-[420px] overflow-hidden border border-steel-200 bg-navy-900">
              <img loading="lazy" decoding="async"
                key={s.img}
                src={s.img}
                alt={s.title}
                className="sv-photo absolute inset-0 h-full w-full object-cover"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-950/30 to-transparent" />
              <div className="absolute top-5 right-5 font-display text-5xl font-bold text-white/90">
                {pad(active + 1)}
                <span className="text-2xl text-white/40"> / {pad(n)}</span>
              </div>
              <div
                key={s.key}
                className="sv-caption absolute inset-x-0 bottom-0 p-8 text-white"
              >
                <h3 className="font-display text-3xl leading-tight font-bold text-white capitalize sm:text-xl">
                  {s.title}
                </h3>
                <p className="mt-3 max-w-lg text-[16px] leading-relaxed text-steel-200">
                  {s.text}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {s.points.map((p) => (
                    <li
                      key={p}
                      className="flex items-center gap-1.5 border border-white/20 bg-white/10 px-3 py-1.5 text-[13px] backdrop-blur-sm"
                    >
                      <LuCheck className="text-steel-200" /> {p}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => openQuote({ details: `Service: ${s.title}` })}
                  className="group mt-6 inline-flex items-center gap-2 bg-brand-500 px-5 py-3 font-display text-[14px] font-semibold tracking-[0.1em] text-white uppercase hover:bg-brand-400"
                >
                  Enquire about this{" "}
                  <LuArrowRight className="transition group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* phones & tablets: cards */}
      <div className="container-x relative mt-12 grid gap-5 sm:grid-cols-2 lg:hidden">
        {SERVICES.map((x, i) => (
          <article
            key={x.key}
            className="sv-card overflow-hidden border border-steel-200 bg-white"
          >
            <div className="relative aspect-[16/10]">
              <img decoding="async"
                src={x.img}
                alt={x.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <span className="absolute top-3 left-3 bg-brand-500 px-2 py-1 font-mono text-[10px] text-white">
                {pad(i + 1)}
              </span>
            </div>
            <div className="p-5">
              <h3 className="font-display text-2xl leading-tight font-bold text-navy-900 uppercase">
                {x.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-steel-500">
                {x.text}
              </p>
              <button
                onClick={() => openQuote({ details: `Service: ${x.title}` })}
                className="mt-4 font-display text-[14px] font-semibold tracking-[0.12em] text-brand-500 uppercase hover:text-brand-600"
              >
                Enquire →
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
