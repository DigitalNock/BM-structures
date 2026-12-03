import React, { useRef, useState } from "react";
import * as ToggleGroup from "@radix-ui/react-toggle-group";
import {
  LuZoomIn,
  LuMapPin,
  LuConstruction,
  LuCalendarCheck,
  LuTriangle,
} from "react-icons/lu";
import { Link, usePageMeta } from "../lib/router";
import { COMPANY, PROJECTS } from "../data/site";
import { PROJECTS_IN_HAND, HANDED_OVER, LOCATIONS } from "../data/pages";
import PageHero from "../components/page/PageHero";
import CtaBand from "../components/page/CtaBand";
import Lightbox from "../components/page/Lightbox";
import SectionHeading from "../components/ui/SectionHeading";
import Reveal from "../components/ui/Reveal";
import { gsap, useGsap, prefersReducedMotion } from "../lib/gsap";

/**
 * /projects            → everything
 * /projects/completed  → photos, recently handed over, locations
 * /projects/ongoing    → projects in hand
 * Lists: PROJECTS (data/site.js), PROJECTS_IN_HAND / HANDED_OVER / LOCATIONS (data/pages.js).
 */
const TABS = [
  ["all", "All projects", "/projects"],
  ["completed", "Completed", "/projects/completed"],
  ["ongoing", "Ongoing", "/projects/ongoing"],
];

function Tabs({ filter }) {
  const counts = {
    all: PROJECTS.length + PROJECTS_IN_HAND.length,
    completed: PROJECTS.length,
    ongoing: PROJECTS_IN_HAND.length,
  };
  return (
    <div
      className="flex flex-wrap gap-2 border-b border-steel-200 pb-6"
      role="tablist"
      aria-label="Project status"
    >
      {TABS.map(([k, label, href]) => {
        const on = k === filter;
        return (
          <Link
            key={k}
            to={href}
            role="tab"
            aria-selected={on}
            className={`inline-flex items-center gap-2 border px-5 py-3 font-display text-[14px] font-semibold tracking-[0.1em] uppercase transition ${on ? "border-navy-900 bg-navy-900 text-white" : "border-steel-200 text-navy-900 hover:border-navy-900"}`}
          >
            {label}
            <span
              className={`font-mono text-[11px] ${on ? "text-steel-300" : "text-steel-400"}`}
            >
              {String(counts[k]).padStart(2, "0")}
            </span>
          </Link>
        );
      })}
    </div>
  );
}

/* numbered list card (handed over / locations) */
function ListGrid({ items, icon: I }) {
  return (
    <div className="mt-10 grid gap-px border border-steel-200 bg-steel-200 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((x, i) => (
        <Reveal
          key={x.title + x.place}
          delay={(i % 3) * 50}
          className="flex items-start gap-4 bg-white p-5"
        >
          <span className="font-mono text-[12px] text-steel-400">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div className="min-w-0 flex-1">
            <h3 className="text-[17px] leading-snug font-bold capitalize ">
              {x.title}
            </h3>
            <p className="mt-1 flex items-center gap-1.5 text-[14px] text-steel-500">
              <LuMapPin className="shrink-0 text-steel-400" /> {x.place}
            </p>
          </div>
          <I className="mt-1 shrink-0 text-brand-500" />
        </Reveal>
      ))}
    </div>
  );
}

function InHand() {
  return (
    <div className="mt-10 grid gap-6 md:grid-cols-2">
      {PROJECTS_IN_HAND.map((p, i) => (
        <Reveal
          key={p.place}
          delay={i * 100}
          className="blueprint relative overflow-hidden bg-navy-900 p-8 text-white"
        >
          <LuTriangle
            className="pointer-events-none absolute -right-6 -bottom-8 size-52 text-white/[0.06]"
            strokeWidth={1}
          />
          <span className="inline-flex items-center gap-2 bg-brand-500 px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] uppercase">
            <span className="size-1.5 animate-pulse rounded-full bg-white" /> In
            progress
          </span>
          <h3 className="mt-6 text-3xl leading-tight font-bold text-white capitalize">
            {p.title}
          </h3>
          <p className="mt-2 flex items-center gap-2 text-[16px] text-steel-300">
            <LuMapPin /> {p.place}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {["Structural fabrication", "Roofing", "Erection"].map((t) => (
              <span
                key={t}
                className="border border-white/15 px-3 py-1.5 text-[13px] text-steel-200"
              >
                {t}
              </span>
            ))}
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export default function ProjectsPage({ filter = "all" }) {
  const root = useRef(null);
  const [open, setOpen] = useState(null);
  const [cat, setCat] = useState("All");
  const cats = ["All", ...new Set(PROJECTS.map((p) => p.cat))];
  const photos =
    cat === "All" ? PROJECTS : PROJECTS.filter((p) => p.cat === cat);
  const titles = {
    all: ["Our", "projects."],
    completed: ["Completed", "projects."],
    ongoing: ["Ongoing", "projects."],
  };
  usePageMeta(
    `${titles[filter][0]} Projects | ${COMPANY.name}`,
    "Pyramids, factory buildings, warehouses, roofing and steel structures delivered by BMSES across South India.",
  );

  useGsap(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from(".pj-card", {
        opacity: 0,
        y: 40,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.05,
        delay: 0.05,
      });
    },
    root,
    [filter, cat],
  );

  const showCompleted = filter !== "ongoing";
  const showOngoing = filter !== "completed";

  return (
    <>
      <PageHero
        eyebrow="Our work"
        title={titles[filter][0]}
        accent={titles[filter][1]}
        text={
          filter === "ongoing"
            ? "Projects our teams are building right now."
            : filter === "completed"
              ? "Buildings, pyramids, roofs and steel structures we have built and handed over."
              : "Pyramids, factory buildings, warehouses, roofing and steel structures across South India."
        }
        crumbs={
          filter === "all"
            ? [["Projects"]]
            : [
                ["Projects", "/projects"],
                [filter === "ongoing" ? "Ongoing" : "Completed"],
              ]
        }
        image="/projects/pyramid-interior.webp"
      />

      <section ref={root} className="bg-white pt-16 sm:pt-24">
        <div className="container-x">
          <Tabs filter={filter} />
        </div>

        {/* ongoing */}
        {showOngoing && (
          <div className="container-x pt-12">
            <SectionHeading
              index="01"
              eyebrow="Projects in hand"
              title="Building"
              accent="right now."
            />
            <InHand />
          </div>
        )}

        {/* completed: photos */}
        {showCompleted && (
          <div className="container-x pt-20">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <SectionHeading
                index={filter === "all" ? "02" : "01"}
                eyebrow="From our sites"
                title="Project"
                accent="photos."
              />
              <ToggleGroup.Root
                type="single"
                value={cat}
                onValueChange={(v) => v && setCat(v)}
                className="flex flex-wrap gap-2"
                aria-label="Filter photos"
              >
                {cats.map((c) => (
                  <ToggleGroup.Item
                    key={c}
                    value={c}
                    className="border border-steel-200 px-3.5 py-2 font-display text-[13px] font-semibold tracking-[0.1em] text-navy-900 uppercase transition hover:border-navy-900 data-[state=on]:border-navy-900 data-[state=on]:bg-navy-900 data-[state=on]:text-white"
                  >
                    {c}
                  </ToggleGroup.Item>
                ))}
              </ToggleGroup.Root>
            </div>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {photos.map((p, i) => (
                <article
                  key={p.title}
                  className="pj-card group flex flex-col border border-steel-200 bg-white"
                >
                  <button
                    onClick={() => setOpen(i)}
                    className="relative aspect-[4/3] overflow-hidden bg-steel-200"
                    aria-label={`View ${p.title}`}
                  >
                    <img
                      src={p.img}
                      alt={p.title}
                      loading="lazy"
                      className="size-full object-cover transition duration-700 group-hover:scale-110"
                    />
                    <span className="absolute inset-0 grid place-items-center bg-navy-950/45 text-white opacity-0 transition group-hover:opacity-100">
                      <LuZoomIn size={30} />
                    </span>
                    <span className="absolute top-3 left-3 bg-white px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-navy-900 capitalize">
                      {p.cat}
                    </span>
                  </button>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-lg leading-tight font-bold capitalize">
                      {p.title}
                    </h3>
                    <p className="mt-2 flex-1 text-[15px] leading-relaxed text-steel-500">
                      {p.text}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {p.scope.map((s) => (
                        <span
                          key={s}
                          className="bg-steel-50 px-2.5 py-1 text-[12px] text-steel-600"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* completed: lists */}
        {showCompleted && (
          <div className="mt-20 border-t border-steel-200 bg-steel-50 py-20">
            <div className="container-x">
              <SectionHeading
                eyebrow="Recently handed over"
                title="Handed"
                accent="over."
              />
              <ListGrid items={HANDED_OVER} icon={LuCalendarCheck} />
            </div>
            <div className="container-x pt-20">
              <SectionHeading
                eyebrow="Across South India"
                title="Where we've"
                accent="built."
                text="Projects handled in different locations."
              />
              <ListGrid items={LOCATIONS} icon={LuConstruction} />
            </div>
          </div>
        )}
        {!showCompleted && <div className="pb-8" />}
      </section>

      <Lightbox items={photos} index={open} onChange={setOpen} />
      <CtaBand title="Have a project in mind?" />
    </>
  );
}
