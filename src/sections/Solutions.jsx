import React, { useRef } from "react";
import { LuArrowUpRight, LuCircleCheck } from "react-icons/lu";
import SectionHeading from "../components/ui/SectionHeading";
import PebSketch from "../components/art/PebSketch";
import { SOLUTIONS } from "../data/site";
import { useQuote } from "../components/QuoteContext";
import {
  gsap,
  ScrollTrigger,
  useGsap,
  prefersReducedMotion,
} from "../lib/gsap";

/**
 * Section 06: what we build.
 * Each card shows a finished-building image. Hover it (or scroll it into
 * view on a phone) and the building is constructed from scratch on a
 * blueprint: footings → frames → … → finishing. At the end the finished
 * image wipes back in, so the drawing "becomes" the real building.
 *
 * Images live in /public/solutions/. To change one, replace the file or
 * edit IMAGES below. A card without an image shows its drawing instead.
 */
const IMAGES = {
  warehouse: "/solutions/warehouse.webp",
  factory: "/solutions/factory.webp",
  multispan: "/solutions/multi-span.webp",
  cold: "/solutions/cold-storage.webp",
  commercial: "/solutions/showroom.webp",
  special: null, // TODO: add an image for Canopies & Special Structures
};

/* build sequence for one building type (based on its drawing options) */
function stepsFor(art) {
  return [
    { g: ["foundation"], label: "Footings & anchor bolts" },
    { g: ["primary"], label: "Primary steel frames" },
    art.crane && { g: ["crane"], label: "Crane runway & girder" },
    { g: ["secondary"], label: "Purlins & girts" },
    { g: ["bracing"], label: "X-bracing" },
    {
      g: ["roof"],
      label: art.insulated ? "Insulated roof panels" : "Roof sheeting",
    },
    !art.openSides && {
      g: ["wall"],
      label: art.insulated
        ? "PUF wall panels"
        : art.glazed
          ? "Glazed façade"
          : "Wall cladding",
    },
    {
      g: ["accessories"],
      label: art.canopy ? "Canopy & accessories" : "Shutters & ventilators",
    },
  ].filter(Boolean);
}

/**
 * Paused GSAP timeline:
 * image out → blueprint in → draw each group → image wipes back in.
 */
function buildTimeline({ media, steps, hasImage }) {
  const img = media.querySelector(".sol-img");
  const bp = media.querySelector(".sol-bp");
  const svg = media.querySelector(".sol-bp svg");
  const cap = media.querySelector(".sol-cap");
  const label = cap.querySelector(".cap-label");
  const num = cap.querySelector(".cap-num");
  const bar = cap.querySelector(".cap-bar");
  const lines = svg.querySelectorAll(".sk-line");
  const fills = svg.querySelectorAll("polygon[data-g]");

  const tl = gsap.timeline({ paused: true });
  tl.set(lines, { strokeDasharray: 1, strokeDashoffset: 1 })
    .set(fills, { opacity: 0 })
    .set(bar, { scaleX: 0 })
    .call(() => {
      label.textContent = "Blueprint";
      num.textContent = "00 / " + String(steps.length).padStart(2, "0");
    })
    .to(bp, { opacity: 1, duration: 0.35, ease: "power2.out" }, 0)
    .to(cap, { opacity: 1, y: 0, duration: 0.3 }, 0.1);
  if (img)
    tl.to(
      img,
      { opacity: 0, scale: 1.04, duration: 0.4, ease: "power2.in" },
      0,
    );

  steps.forEach((st, i) => {
    const groupLines = svg.querySelectorAll(
      st.g.map((g) => `g[data-g="${g}"] .sk-line`).join(","),
    );
    const groupFills = svg.querySelectorAll(
      st.g.map((g) => `polygon[data-g="${g}"]`).join(","),
    );
    const at = `s${i}`;
    tl.addLabel(at, i === 0 ? 0.45 : ">")
      .call(
        () => {
          label.textContent = st.label;
          num.textContent =
            String(i + 1).padStart(2, "0") +
            " / " +
            String(steps.length).padStart(2, "0");
        },
        null,
        at,
      )
      .to(
        groupLines,
        {
          strokeDashoffset: 0,
          duration: 0.5,
          ease: "power2.out",
          stagger: { amount: Math.min(0.4, groupLines.length * 0.014) },
        },
        at,
      )
      .to(
        bar,
        { scaleX: (i + 1) / steps.length, duration: 0.45, ease: "power2.out" },
        at,
      );
    if (groupFills.length)
      tl.to(groupFills, { opacity: 1, duration: 0.45 }, `${at}+=0.15`);
  });

  // finished: the real building replaces the drawing
  tl.call(() => {
    label.textContent = "Complete · ready for handover";
    num.textContent = "✓";
  });
  if (hasImage && img) {
    tl.fromTo(
      img,
      { opacity: 1, scale: 1.08, clipPath: "inset(100% 0% 0% 0%)" },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        scale: 1,
        duration: 1,
        ease: "power3.inOut",
      },
      "+=0.25",
    )
      .to(bp, { opacity: 0, duration: 0.6 }, "<0.45")
      .to(cap, { opacity: 0, y: 6, duration: 0.4 }, "+=1.2");
  }
  return tl;
}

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
  const card = useRef(null);
  const media = useRef(null);
  const tl = useRef(null);
  const steps = stepsFor(s.art);
  const src = IMAGES[s.key];

  const play = () => {
    if (prefersReducedMotion() || !media.current) return;
    tl.current && tl.current.kill();
    tl.current = buildTimeline({
      media: media.current,
      steps,
      hasImage: !!src,
    });
    tl.current.play(0);
  };
  const stop = () => {
    tl.current && tl.current.kill();
    tl.current = null;
    const m = media.current;
    if (!m) return;
    // back to the resting state: image visible, drawing hidden (or finished drawing if no image)
    gsap.to(m.querySelector(".sol-cap"), { opacity: 0, y: 6, duration: 0.25 });
    if (src) {
      gsap.to(m.querySelector(".sol-img"), {
        opacity: 1,
        scale: 1,
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 0.45,
        ease: "power2.out",
      });
      gsap.to(m.querySelector(".sol-bp"), { opacity: 0, duration: 0.35 });
    } else {
      const svg = m.querySelector(".sol-bp svg");
      gsap.set(svg.querySelectorAll(".sk-line"), { strokeDashoffset: 0 });
      gsap.set(svg.querySelectorAll("polygon[data-g]"), { opacity: 1 });
    }
  };

  // phones/tablets have no hover: build when the card scrolls into view
  useGsap(() => {
    if (window.matchMedia("(pointer: fine)").matches) return;
    ScrollTrigger.create({
      trigger: card.current,
      start: "top 60%",
      onEnter: play,
      onEnterBack: play,
    });
  }, card);

  return (
    <article
      ref={card}
      onPointerEnter={(e) => e.pointerType === "mouse" && play()}
      onPointerMove={tilt}
      onPointerLeave={(e) => {
        gsap.to(e.currentTarget, {
          rotateY: 0,
          rotateX: 0,
          duration: 0.7,
          ease: "elastic.out(1,0.6)",
        });
        if (e.pointerType === "mouse") stop();
      }}
      className="sol-card group relative flex flex-col overflow-hidden border border-steel-200 bg-white transition-colors duration-300 [transform-style:preserve-3d] hover:border-navy-900 hover:bg-navy-900"
    >
      <span
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--mx,50%) var(--my,50%), rgba(126,138,154,.18), transparent 45%)",
        }}
      />

      {/* media: image ↔ blueprint build */}
      <div
        ref={media}
        className="relative aspect-[16/9] overflow-hidden bg-navy-900"
      >
        {src && (
          <img
            src={src}
            alt={`${s.title} built by BM Structural`}
            loading="lazy"
            className="sol-img absolute inset-0 h-full w-full object-cover"
          />
        )}
        <div
          className={`sol-bp blueprint absolute inset-0 grid place-items-center bg-navy-900 px-8 pt-4 pb-10 ${src ? "opacity-0" : "opacity-100"}`}
        >
          <PebSketch
            {...s.art}
            bays={6}
            tone="dark"
            className="h-full w-full"
          />
        </div>

        {/* stage caption */}
        <div className="sol-cap pointer-events-none absolute inset-x-0 bottom-0 translate-y-1.5 bg-gradient-to-t from-navy-950/90 to-transparent px-5 pt-6 pb-3 opacity-0">
          <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.12em] uppercase">
            <span className="cap-label flex items-center gap-1.5 text-brand-200">
              Blueprint
            </span>
            <span className="cap-num text-white/60">00 / 08</span>
          </div>
          <div className="mt-1.5 h-px bg-white/15">
            <div className="cap-bar h-full origin-left scale-x-0 bg-brand-300" />
          </div>
        </div>

        <span className="absolute top-3 left-3 z-[1] bg-navy-950/70 px-2 py-1 font-mono text-[10px] text-white backdrop-blur-sm">
          {String(i + 1).padStart(2, "0")}
        </span>
        <span className="absolute top-3 right-3 z-[1] grid size-9 place-items-center bg-white/90 text-navy-900 transition group-hover:rotate-45 group-hover:bg-brand-500 group-hover:text-white">
          <LuArrowUpRight />
        </span>
      </div>

      {/* text */}
      <div className="relative flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="text-xl font-bold uppercase transition-colors group-hover:text-white">
          {s.title}
        </h3>
        <p className="mt-2 text-[15px] leading-relaxed text-steel-500 transition-colors group-hover:text-steel-300">
          {s.text}
        </p>
        <div className="mt-auto flex items-center justify-between pt-5">
          <button
            onClick={() => onEnquire(s.quote)}
            className="font-display text-[14px] font-semibold tracking-[0.12em] text-brand-500 uppercase underline-offset-4 group-hover:text-brand-300 hover:underline"
          >
            Enquire →
          </button>
          <span className="hidden items-center gap-1.5 font-mono text-[10px] tracking-[0.12em] text-steel-400 uppercase sm:flex group-hover:text-brand-200">
            <LuCircleCheck /> {steps.length} build stages
          </span>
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
    <section ref={root} id="solutions" className="bg-steel-50 py-20 sm:py-8">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            index="03"
            eyebrow="What we build"
            title="Structures for every"
            accent="industry."
          />
          <p className="max-w-sm text-[16px] text-steel-500">
            Hover a building to watch it rise from blueprint to finished
            structure. Each one is engineered for its own loads, spans and
            services.
          </p>
        </div>

        <div className="mt-14 grid gap-5 [perspective:1200px] sm:grid-cols-2 lg:grid-cols-3">
          {SOLUTIONS.map((s, i) => (
            <SolutionCard
              key={s.key}
              s={s}
              i={i}
              onEnquire={(type) => openQuote({ type })}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
