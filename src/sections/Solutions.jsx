import { useRef } from "react";
import { LuArrowUpRight, LuArrowRight } from "react-icons/lu";
import SectionHeading from "../components/ui/SectionHeading";
import { SERVICE_PAGES } from "../data/pages";
import { Link } from "../lib/router";
import { useQuote } from "../components/QuoteContext";
import {
  gsap,
  ScrollTrigger,
  useGsap,
  prefersReducedMotion,
} from "../lib/gsap";

/**
 * Section 06: our services & products (all 11, from SERVICE_PAGES in data/pages.js).
 * Each card shows the service photo, which zooms gently on hover.
 * Clicking a card opens that service's page; "Enquire" opens the quote form.
 * Photo: the service's `img` in data/pages.js (set `cover` there to use a
 * different photo).
 */
const SERVICES = SERVICE_PAGES.map((x) => ({
  key: x.slug,
  title: x.title,
  text: x.short,
  group: x.group,
  img: x.cover || x.img,
}));

function tilt(e) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width,
    y = (e.clientY - r.top) / r.height;
  el.style.setProperty("--mx", `${x * 100}%`);
  el.style.setProperty("--my", `${y * 100}%`);
  if (window.matchMedia("(pointer: fine)").matches)
    gsap.to(el, {
      rotateY: (x - 0.5) * 6,
      rotateX: (0.5 - y) * 6,
      duration: 0.5,
      ease: "power2.out",
    });
}

function SolutionCard({ s, i, onEnquire }) {
  return (
    <article
      onPointerMove={tilt}
      onPointerLeave={(e) =>
        gsap.to(e.currentTarget, {
          rotateY: 0,
          rotateX: 0,
          duration: 0.7,
          ease: "elastic.out(1,0.6)",
        })
      }
      className="sol-card group relative flex flex-col overflow-hidden border border-steel-200 bg-white transition-colors duration-300 [transform-style:preserve-3d] hover:border-navy-900 hover:bg-navy-900"
    >
      <span
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--mx,50%) var(--my,50%), rgba(126,138,154,.18), transparent 45%)",
        }}
      />

      {/* photo */}
      <Link
        to={`/services/${s.key}`}
        aria-label={`View ${s.title}`}
        className="relative block aspect-[16/9] overflow-hidden bg-navy-900"
      >
        {s.img && (
          <img decoding="async"
            src={s.img}
            alt={`${s.title} by BM Structural`}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
          />
        )}
        <span className="absolute inset-0 bg-gradient-to-t from-navy-950/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <span className="absolute top-3 left-3 z-[1] bg-navy-950/70 px-2 py-1 font-mono text-[10px] text-white backdrop-blur-sm">
          {String(i + 1).padStart(2, "0")} · {s.group}
        </span>
        <span className="absolute top-3 right-3 z-[1] grid size-9 place-items-center bg-white/90 text-navy-900 transition group-hover:rotate-45 group-hover:bg-brand-500 group-hover:text-white">
          <LuArrowUpRight />
        </span>
      </Link>

      {/* text */}
      <div className="relative flex flex-1 flex-col p-6 sm:p-7">
        <h3
          className="text-lg font-bold capitalize transition-colors group-hover:text-white"
          style={{ textAlign: "center" }}
        >
          <Link to={`/services/${s.key}`}>{s.title}</Link>
        </h3>
        <p
          className="mt-2 text-[15px] leading-relaxed text-steel-500 transition-colors group-hover:text-steel-300"
          style={{ textAlign: "center" }}
        >
          {s.text}
        </p>
        <div className="mt-auto flex items-center justify-between pt-5">
          <Link
            to={`/services/${s.key}`}
            className="inline-flex items-center gap-1.5 font-display text-[14px] font-semibold tracking-[0.12em] text-brand-500 uppercase underline-offset-4 group-hover:text-white hover:underline"
          >
            View details <LuArrowRight />
          </Link>
          <button
            onClick={() => onEnquire(`${s.group}: ${s.title}`)}
            className="font-display text-[13px] font-semibold tracking-[0.12em] text-steel-500 uppercase underline-offset-4 group-hover:text-steel-300 hover:underline"
          >
            Enquire
          </button>
        </div>
      </div>
    </article>
  );
}

export default function Solutions() {
  const { openQuote } = useQuote();
  const root = useRef(null);

  useGsap(() => {
    if (prefersReducedMotion()) return;
    gsap.set(".sol-card", { opacity: 0, y: 60 });
    ScrollTrigger.batch(".sol-card", {
      start: "top 88%",
      once: true,
      onEnter: (els) =>
        gsap.to(els, {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.1,
        }),
    });
  }, root);

  return (
    <section ref={root} id="solutions" className="bg-steel-50 py-20 sm:py-28">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            index="03"
            eyebrow="Our services"
            title="Services &"
            accent="products."
          />
          <p className="max-w-sm text-[16px] text-steel-500">
            From fabrication and erection to pyramids and roofing sheets,
            delivered by one team.
          </p>
        </div>

        <div className="mt-14 grid gap-5 [perspective:1200px] sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <SolutionCard
              key={s.key}
              s={s}
              i={i}
              onEnquire={(details) => openQuote({ details })}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
