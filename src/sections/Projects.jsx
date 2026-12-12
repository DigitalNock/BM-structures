import { useMemo, useRef, useState } from "react";
import * as Tabs from "@radix-ui/react-tabs";
import * as Dialog from "@radix-ui/react-dialog";
import {
  LuArrowUpRight,
  LuX,
  LuCheck,
  LuArrowRight,
  LuChevronLeft,
  LuChevronRight,
  LuExpand,
} from "react-icons/lu";
import SectionHeading from "../components/ui/SectionHeading";
import { PROJECTS } from "../data/site";
import { Link } from "../lib/router";
import { useQuote } from "../components/QuoteContext";
import { gsap, useGsap, prefersReducedMotion } from "../lib/gsap";

/**
 * Section 12: selected projects, with the client's own site photos.
 *  - Radix Tabs filter by category
 *  - first card is a large feature card on desktop
 *  - click a card → Radix Dialog with the full-size photo, scope and
 *    previous / next arrows (keyboard ← → works too)
 * Photos: /public/projects/<name>-sm.webp (cards) and <name>.webp (popup).
 */
export default function Projects() {
  const root = useRef(null);
  const cats = useMemo(
    () => ["All", ...new Set(PROJECTS.map((p) => p.cat))],
    [],
  );
  const [cat, setCat] = useState("All");
  const [openIdx, setOpenIdx] = useState(null);
  const { openQuote } = useQuote();
  const list = (
    cat === "All" ? PROJECTS : PROJECTS.filter((p) => p.cat === cat)
  ).slice(0, 9); // home shows 9; all on /projects
  const open = openIdx === null ? null : list[openIdx];

  // cards rise in whenever the filter changes
  useGsap(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        ".pj-card",
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.06 },
      );
    },
    root,
    [cat],
  );

  const step = (d) => setOpenIdx((i) => (i + d + list.length) % list.length);

  return (
    <section ref={root} id="projects" className="py-20 sm:py-28">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            index="09"
            eyebrow="Selected projects"
            title="Steel we've"
            accent="raised."
          />
          <Tabs.Root value={cat} onValueChange={setCat}>
            <Tabs.List
              aria-label="Filter projects"
              className="flex flex-wrap gap-2"
            >
              {cats.map((c) => (
                <Tabs.Trigger
                  key={c}
                  value={c}
                  className="border border-steel-200 px-4 py-2.5 font-display text-[14px] font-semibold tracking-[0.1em] text-steel-600 uppercase transition hover:border-navy-900 data-[state=active]:border-brand-500 data-[state=active]:bg-brand-500 data-[state=active]:text-white"
                >
                  {c}
                </Tabs.Trigger>
              ))}
            </Tabs.List>
          </Tabs.Root>
        </div>

        <div className="mt-12 grid grid-flow-dense gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => {
            const feature = i === 0 && list.length > 3;
            return (
              <article
                key={p.title}
                role="button"
                tabIndex={0}
                onClick={() => setOpenIdx(i)}
                onKeyDown={(e) =>
                  (e.key === "Enter" || e.key === " ") &&
                  (e.preventDefault(), setOpenIdx(i))
                }
                aria-label={`View ${p.title}`}
                className={`pj-card group relative cursor-pointer overflow-hidden bg-navy-900 outline-none focus-visible:ring-3 focus-visible:ring-brand-300 ${feature ? "sm:col-span-2 lg:row-span-2" : ""}`}
              >
                <div
                  className={`relative ${feature ? "aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[520px]" : "aspect-[4/3]"}`}
                >
                  <img decoding="async"
                    src={p.img}
                    alt={p.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent" />
                  <span className="absolute inset-0 bg-brand-500/0 transition-colors duration-500 group-hover:bg-brand-500/20" />

                  <span className="absolute top-4 left-4 bg-brand-500 px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-white uppercase">
                    {p.cat}
                  </span>
                  <span className="absolute top-4 right-4 grid size-10 place-items-center bg-white/90 text-navy-900 transition duration-300 group-hover:rotate-45 group-hover:bg-brand-500 group-hover:text-white">
                    <LuArrowUpRight />
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <h3
                      className={`font-display leading-tight font-bold text-white capitalize ${feature ? "text-xl sm:text-xl" : "text-xl"}`}
                    >
                      {p.title}
                    </h3>
                    <p
                      className={`mt-2 max-w-md text-[14px] leading-relaxed text-steel-200 ${feature ? "" : "line-clamp-2"}`}
                    >
                      {p.text}
                    </p>
                    <span className="mt-3 inline-flex max-h-0 items-center gap-2 overflow-hidden font-mono text-[11px] tracking-[0.14em] text-brand-100 uppercase opacity-0 transition-all duration-300 group-hover:max-h-6 group-hover:opacity-100">
                      <LuExpand /> View project
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <div className="mt-10 flex justify-center">
          <Link
            to="/projects"
            className="group inline-flex items-center gap-2.5 border border-navy-900 px-6 py-3.5 font-display text-[15px] font-semibold tracking-[0.08em] text-navy-900 uppercase transition hover:bg-navy-900 hover:text-white"
          >
            View all projects{" "}
            <LuArrowRight className="transition group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      {/* project popup */}
      <Dialog.Root open={!!open} onOpenChange={(o) => !o && setOpenIdx(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[90] bg-navy-950/85 backdrop-blur-sm data-[state=open]:animate-overlay-in" />
          {open && (
            <Dialog.Content
              onKeyDown={(e) =>
                e.key === "ArrowRight"
                  ? step(1)
                  : e.key === "ArrowLeft"
                    ? step(-1)
                    : null
              }
              className="fixed top-1/2 left-1/2 z-[91] max-h-[94svh] w-[min(1180px,95vw)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto bg-white shadow-2xl outline-none data-[state=open]:animate-dialog-in"
            >
              <div className="grid lg:grid-cols-[1.6fr_1fr]">
                <div className="relative bg-navy-950">
                  <img loading="lazy" decoding="async"
                    key={open.full}
                    src={open.full}
                    alt={open.title}
                    className="block max-h-[70svh] w-full animate-fade-up object-contain lg:h-full lg:max-h-[86svh]"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex justify-between p-3">
                    <button
                      onClick={() => step(-1)}
                      className="grid size-11 place-items-center bg-white/90 text-navy-900 hover:bg-brand-500 hover:text-white"
                      aria-label="Previous project"
                    >
                      <LuChevronLeft size={22} />
                    </button>
                    <button
                      onClick={() => step(1)}
                      className="grid size-11 place-items-center bg-white/90 text-navy-900 hover:bg-brand-500 hover:text-white"
                      aria-label="Next project"
                    >
                      <LuChevronRight size={22} />
                    </button>
                  </div>
                </div>
                <div className="relative flex flex-col p-6 sm:p-8">
                  <Dialog.Close
                    className="absolute top-3 right-3 grid size-10 place-items-center text-steel-500 hover:bg-steel-100 hover:text-navy-900"
                    aria-label="Close"
                  >
                    <LuX size={20} />
                  </Dialog.Close>
                  <span className="self-start bg-brand-50 px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-brand-600 uppercase">
                    {open.cat}
                  </span>
                  <Dialog.Title className="mt-3 pr-10 font-display text-3xl leading-tight font-bold text-navy-900 uppercase">
                    {open.title}
                  </Dialog.Title>
                  <Dialog.Description className="mt-3 text-[15px] leading-relaxed text-steel-600">
                    {open.text}
                  </Dialog.Description>
                  <div className="mt-6 font-mono text-[10px] tracking-[0.16em] text-steel-400 uppercase">
                    Our scope
                  </div>
                  <ul className="mt-3 space-y-2 text-[15px] text-steel-700">
                    {(open.scope || []).map((x) => (
                      <li key={x} className="flex gap-2.5">
                        <LuCheck className="mt-0.5 shrink-0 text-brand-500" />{" "}
                        {x}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 font-mono text-[11px] text-steel-400">
                    {openIdx + 1} / {list.length}
                  </div>
                  <button
                    onClick={() => {
                      const p = open;
                      setOpenIdx(null);
                      setTimeout(
                        () => openQuote({ details: `Similar to: ${p.title}` }),
                        200,
                      );
                    }}
                    className="group mt-auto inline-flex w-full items-center justify-center gap-2 bg-brand-500 py-4 font-display text-[15px] font-semibold tracking-[0.1em] text-white uppercase hover:bg-brand-600 lg:mt-8"
                  >
                    Build something similar{" "}
                    <LuArrowRight className="transition group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </Dialog.Content>
          )}
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
