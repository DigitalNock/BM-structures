import { useRef, useState } from "react";
import * as ToggleGroup from "@radix-ui/react-toggle-group";
import { LuZoomIn } from "react-icons/lu";
import { usePageMeta } from "../lib/router";
import { COMPANY } from "../data/site";
import { GALLERY } from "../data/pages";
import PageHero from "../components/page/PageHero";
import CtaBand from "../components/page/CtaBand";
import Lightbox from "../components/page/Lightbox";
import { gsap, useGsap, prefersReducedMotion } from "../lib/gsap";

/** /gallery: masonry photo grid with a category filter (Radix ToggleGroup) and lightbox. */
export default function Gallery() {
  usePageMeta(
    `Gallery | ${COMPANY.name}`,
    "Photos of steel buildings, structures, roofing and solar projects by BMSES.",
  );
  const root = useRef(null);
  const [cat, setCat] = useState("All");
  const [open, setOpen] = useState(null);
  const cats = ["All", ...new Set(GALLERY.map((g) => g.cat))];
  const list = cat === "All" ? GALLERY : GALLERY.filter((g) => g.cat === cat);

  useGsap(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from(".gl-item", {
        opacity: 0,
        y: 30,
        scale: 0.97,
        duration: 0.6,
        ease: "power3.out",
        stagger: 0.05,
      });
    },
    root,
    [cat],
  );

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Built by"
        accent="BMSES."
        text="Photos from our sites: fabrication, erection, roofing and finished buildings."
        crumbs={[["Gallery"]]}
        image="/projects/arched-hangar.webp"
      />

      <section ref={root} className="bg-white py-16 sm:py-24">
        <div className="container-x">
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
                className="border border-steel-200 px-4 py-2.5 font-display text-[14px] font-semibold tracking-[0.1em] text-navy-900 uppercase transition hover:border-navy-900 data-[state=on]:border-navy-900 data-[state=on]:bg-navy-900 data-[state=on]:text-white"
              >
                {c}
              </ToggleGroup.Item>
            ))}
          </ToggleGroup.Root>

          <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3">
            {list.map((g, i) => (
              <button
                key={g.title}
                onClick={() => setOpen(i)}
                className="gl-item group relative mb-4 block w-full break-inside-avoid overflow-hidden bg-steel-200"
                aria-label={`Open ${g.title}`}
              >
                <img decoding="async"
                  src={g.img}
                  alt={g.title}
                  loading="lazy"
                  className={`w-full object-cover transition duration-700 group-hover:scale-105 ${i % 3 === 1 ? "aspect-[3/4]" : i % 3 === 2 ? "aspect-square" : "aspect-[4/3]"}`}
                />
                <span className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-navy-950/85 via-navy-950/10 to-transparent p-5 text-left text-white opacity-0 transition duration-300 group-hover:opacity-100">
                  <span className="font-mono text-[10px] tracking-[0.14em] text-steel-300 capitalize">
                    {g.cat}
                  </span>
                  <span className="mt-1 font-display text-xl font-bold capitalize">
                    {g.title}
                  </span>
                </span>
                <span className="absolute top-3 right-3 grid size-10 place-items-center bg-white/90 text-navy-900 opacity-0 transition group-hover:opacity-100">
                  <LuZoomIn />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <Lightbox items={list} index={open} onChange={setOpen} />
      <CtaBand />
    </>
  );
}
