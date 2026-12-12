import { useRef } from "react";
import {
  LuWarehouse,
  LuCar,
  LuPill,
  LuWheat,
  LuZap,
  LuServer,
  LuShoppingBag,
  LuFuel,
  LuArrowUpRight,
} from "react-icons/lu";
import SectionHeading from "../components/ui/SectionHeading";
import { INDUSTRIES } from "../data/site";
import { useQuote } from "../components/QuoteContext";
import {
  gsap,
  ScrollTrigger,
  useGsap,
  prefersReducedMotion,
} from "../lib/gsap";

/**
 * Section 11: industries served. Image cards.
 * Images live in /public/industries/ (matched by the `icon` key in data/site.js).
 * GSAP: cards wipe in one after another as you scroll; on hover the photo
 * zooms, a blue wash comes up and the arrow turns.
 */
const ICONS = {
  warehouse: LuWarehouse,
  car: LuCar,
  pill: LuPill,
  wheat: LuWheat,
  zap: LuZap,
  server: LuServer,
  bag: LuShoppingBag,
  fuel: LuFuel,
};
const IMAGES = {
  warehouse: "/industries/logistics.webp",
  car: "/industries/automotive.webp",
  pill: "/industries/pharma-cold-chain.webp",
  wheat: "/industries/food-agri.webp",
  zap: "/industries/power-energy.webp",
  server: "/industries/data-centres.webp",
  bag: "/industries/retail-ecommerce.webp",
  fuel: "/industries/fuel-infrastructure.webp",
};

export default function Industries() {
  const root = useRef(null);
  const { openQuote } = useQuote();

  useGsap(() => {
    if (prefersReducedMotion()) return;
    gsap.set(".ind-card", { clipPath: "inset(100% 0% 0% 0%)" });
    gsap.set(".ind-card img", { scale: 1.25 });
    ScrollTrigger.batch(".ind-card", {
      start: "top 90%",
      once: true,
      onEnter: (els) => {
        gsap.to(els, {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.1,
          ease: "power4.inOut",
          stagger: 0.1,
        });
        gsap.to(
          els.map((e) => e.querySelector("img")),
          { scale: 1, duration: 1.6, ease: "power3.out", stagger: 0.1 },
        );
        gsap.from(
          els.map((e) => e.querySelector(".ind-text")),
          {
            y: 30,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.1,
            delay: 0.5,
          },
        );
      },
    });
  }, root);

  return (
    <section
      ref={root}
      id="industries"
      className="blueprint relative overflow-hidden bg-navy-900 py-20 text-white sm:py-8"
    >
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            index="08"
            eyebrow="Industries we serve"
            title="Built around"
            accent="your operations."
            dark
          />
          <p className="max-w-sm text-steel-300">
            From temperature-controlled pharma stores to heavy-crane engineering
            plants, we design for how the building will be used.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.map((x, i) => {
            const I = ICONS[x.icon];
            const src = IMAGES[x.icon];
            return (
              <button
                key={x.t}
                type="button"
                onClick={() => openQuote({ details: `Industry: ${x.t}` })}
                className="ind-card group relative aspect-[4/3] overflow-hidden bg-navy-800 text-left outline-none focus-visible:ring-3 focus-visible:ring-brand-300"
                aria-label={`${x.t}: enquire about a building`}
              >
                {src && (
                  <img decoding="async"
                    src={src}
                    alt={`${x.t} pre-engineered building`}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                )}

                {/* shading: dark at the bottom for the title, blue wash on hover */}
                <span className="absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-950/35 to-transparent" />
                <span className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-900/30 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                {/* top row: number + arrow */}
                <span className="absolute top-3 left-3 bg-navy-950/70 px-2 py-1 font-mono text-[10px] text-white backdrop-blur-sm">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="absolute top-3 right-3 grid size-9 place-items-center bg-white/90 text-navy-900 transition duration-300 group-hover:rotate-45 group-hover:bg-brand-500 group-hover:text-white">
                  <LuArrowUpRight />
                </span>

                {/* title */}
                <span className="ind-text absolute inset-x-0 bottom-0 flex items-end gap-3 p-4 sm:p-5">
                  <span className="grid size-10 shrink-0 place-items-center border border-white/25 bg-navy-950/50 text-brand-200 backdrop-blur-sm transition group-hover:border-white/60 group-hover:text-white">
                    <I size={19} strokeWidth={1.6} />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-base leading-tight font-bold tracking-wide text-white capitalize [overflow-wrap:anywhere] lg:text-lg xl:text-base">
                      {x.t}
                    </span>
                    <span className="block max-h-0 overflow-hidden font-mono text-[10px] tracking-[0.14em] text-brand-100 uppercase opacity-0 transition-all duration-300 group-hover:max-h-6 group-hover:opacity-100">
                      Enquire for this sector →
                    </span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
