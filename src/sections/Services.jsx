import React, { useRef, useState } from "react";
import { LuArrowRight, LuCheck } from "react-icons/lu";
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
 * Section: turnkey services (the company's own service list).
 * Desktop: an interactive list on the left; hovering / clicking a service
 * swaps the large photo on the right with a GSAP wipe.
 * Phones: each service is a card with its photo.
 */
export default function Services() {
  const root = useRef(null);
  const [active, setActive] = useState(0);
  const { openQuote } = useQuote();

  useGsap(() => {
    if (prefersReducedMotion()) return;
    gsap.set(".sv-row", { opacity: 0, x: -30 });
    ScrollTrigger.batch(".sv-row", {
      start: "top 88%",
      once: true,
      onEnter: (els) =>
        gsap.to(els, {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.08,
        }),
    });
  }, root);

  // wipe the photo in whenever the active service changes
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

  const s = SERVICES[active];

  return (
    <section
      ref={root}
      id="services"
      className="relative bg-white py-20 sm:py-8"
    >
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            index="02"
            eyebrow="Turnkey projects"
            title="What we"
            accent="deliver."
            text="From the first drawing to the last sheet, one team takes responsibility for the whole job."
          />
          <div className="flex flex-wrap gap-2 font-mono text-[11px] tracking-[0.14em] text-brand-600 uppercase">
            {["Design", "Fabrication", "Civil", "Installation"].map((t) => (
              <span
                key={t}
                className="border border-brand-200 bg-brand-50 px-3 py-1.5"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* desktop: list + large photo */}
        <div className="mt-14 hidden gap-10 lg:grid lg:grid-cols-[1fr_1.15fr]">
          <ol className="border-t border-steel-200">
            {SERVICES.map((x, i) => {
              const on = i === active;
              return (
                <li key={x.key} className="sv-row border-b border-steel-200">
                  <button
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    className={`group flex w-full items-center gap-6 py-6 text-left transition-all duration-300 ${on ? "pl-4" : ""}`}
                    aria-pressed={on}
                  >
                    <span
                      className={`font-mono text-[12px] transition-colors ${on ? "text-brand-500" : "text-steel-400"}`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`flex-1 font-display text-[26px] leading-tight font-bold uppercase transition-colors xl:text-xl ${on ? "text-brand-500" : "text-navy-900 group-hover:text-brand-500"}`}
                    >
                      {x.title}
                    </span>
                    <span
                      className={`grid size-11 shrink-0 place-items-center border transition-all duration-300 ${on ? "border-brand-500 bg-brand-500 text-white" : "border-steel-200 text-steel-400"}`}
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

          <div className="relative min-h-[520px] overflow-hidden bg-navy-900">
            <img
              key={s.img}
              src={s.img}
              alt={s.title}
              className="sv-photo absolute inset-0 h-full w-full object-cover"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/25 to-transparent" />
            <div
              key={s.key}
              className="sv-caption absolute inset-x-0 bottom-0 p-8 text-white"
            >
              <div className="font-mono text-[11px] tracking-[0.16em] text-brand-200 uppercase">
                Service {String(active + 1).padStart(2, "0")} /{" "}
                {String(SERVICES.length).padStart(2, "0")}
              </div>
              <p className="mt-3 max-w-lg text-[17px] leading-relaxed text-steel-100">
                {s.text}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {s.points.map((p) => (
                  <li
                    key={p}
                    className="flex items-center gap-1.5 border border-white/25 bg-white/10 px-3 py-1.5 text-[13px] backdrop-blur-sm"
                  >
                    <LuCheck className="text-brand-200" /> {p}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => openQuote({ details: `Service: ${s.title}` })}
                className="group mt-6 inline-flex items-center gap-2 bg-brand-500 px-5 py-3 font-display text-[14px] font-semibold tracking-[0.1em] uppercase hover:bg-brand-400"
              >
                Enquire about this{" "}
                <LuArrowRight className="transition group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>

        {/* phones & tablets: cards */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:hidden">
          {SERVICES.map((x, i) => (
            <article
              key={x.key}
              className="sv-row overflow-hidden border border-steel-200 bg-white"
            >
              <div className="relative aspect-[16/10]">
                <img
                  src={x.img}
                  alt={x.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <span className="absolute top-3 left-3 bg-brand-500 px-2 py-1 font-mono text-[10px] text-white">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-display text-2xl leading-tight font-bold uppercase">
                  {x.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-steel-500">
                  {x.text}
                </p>
                <button
                  onClick={() => openQuote({ details: `Service: ${x.title}` })}
                  className="mt-4 font-display text-[14px] font-semibold tracking-[0.12em] text-brand-500 uppercase"
                >
                  Enquire →
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
