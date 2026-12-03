import React, { useRef } from "react";
import { gsap, useGsap, prefersReducedMotion } from "../lib/gsap";
import { LuCheck, LuArrowRight } from "react-icons/lu";
import SectionHeading from "../components/ui/SectionHeading";
import Reveal from "../components/ui/Reveal";
import PebSketch from "../components/art/PebSketch";
import Button from "../components/ui/Button";
import { ABOUT } from "../data/site";

/* Section 05: About / who we are */
export default function About() {
  const root = useRef(null);
  useGsap(() => {
    if (prefersReducedMotion()) return;
    // drawing sheet and badge drift at different speeds
    gsap.fromTo(
      ".ab-sheet",
      { y: 60 },
      {
        y: -30,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      },
    );
    gsap.fromTo(
      ".ab-badge",
      { y: 120 },
      {
        y: -40,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      },
    );
  }, root);
  return (
    <section ref={root} id="about" className="overflow-hidden py-20 sm:py-8">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* visual: drawing sheet */}
        <Reveal className="relative order-2 lg:order-1">
          <div className="ab-sheet blueprint-light relative border border-steel-200 bg-steel-50 p-6 sm:p-10">
            {/* title block like a drawing sheet */}
            <div className="mb-4 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-steel-500 uppercase">
              <span>DWG · GA-01 · Portal frame</span>
              <span>Scale NTS</span>
            </div>
            <PebSketch
              spans={1}
              bays={7}
              eave={0.6}
              crane
              dims
              spanLabel="30.0 M"
              eaveLabel="9.0 M"
              className="w-full"
            />
            <div className="mt-4 grid grid-cols-3 border-t border-steel-200 pt-4 font-mono text-[11px] text-steel-500">
              <div>
                <div className="text-steel-400">Crane</div>
                <div className="text-navy-900">10 T EOT</div>
              </div>
              <div>
                <div className="text-steel-400">Bays</div>
                <div className="text-navy-900">7 × 7.5 m</div>
              </div>
              <div>
                <div className="text-steel-400">Steel</div>
                <div className="text-navy-900">E350</div>
              </div>
            </div>
          </div>
          {/* floating badge */}

          <div className="absolute -top-3 -left-3 h-16 w-16 border-t-4 border-l-4 border-oxide-700 sm:-top-5 sm:-left-5" />
        </Reveal>

        {/* text */}
        <div className="order-1 lg:order-2">
          <SectionHeading index="01" eyebrow="Who we are" title={ABOUT.title} />
          <Reveal
            delay={100}
            className="mt-6 space-y-4 text-[17px] leading-relaxed text-steel-500"
          >
            {ABOUT.text.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </Reveal>
          <Reveal
            as="ul"
            delay={180}
            className="mt-8 grid gap-3 sm:grid-cols-2"
          >
            {ABOUT.points.map((pt) => (
              <li
                key={pt}
                className="flex gap-3 border border-steel-200 bg-white p-4 text-[15px] font-medium text-navy-900"
              >
                <span className="grid size-6 shrink-0 place-items-center bg-brand-50 text-brand-500">
                  <LuCheck size={15} />
                </span>
                {pt}
              </li>
            ))}
          </Reveal>
          <Reveal delay={240} className="mt-9">
            <Button
              href="about/company-profile"
              variant="dark"
              icon={<LuArrowRight />}
            >
              See how we work
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
