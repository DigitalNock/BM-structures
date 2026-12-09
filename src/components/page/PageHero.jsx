import React, { useRef } from "react";
import { LuChevronRight, LuHouse } from "react-icons/lu";
import { Link } from "../../lib/router";
import SplitWords from "../ui/SplitWords";
import { gsap, useGsap, prefersReducedMotion } from "../../lib/gsap";

/**
 * Banner at the top of every inner page.
 *  crumbs: [["Services", "/services"], ["Pyramid Structures"]]  (last one = current page)
 *  image:  optional background photo (shown with a dark shade)
 */
export default function PageHero({
  eyebrow,
  title,
  accent,
  text,
  crumbs = [],
  image,
  children,
}) {
  const root = useRef(null);

  useGsap(() => {
    if (prefersReducedMotion()) return;
    const tl = gsap.timeline();
    tl.from(".ph-bg", { scale: 1.12, duration: 1.6, ease: "power3.out" })
      .from(".ph-crumb", { opacity: 0, y: 10, duration: 0.5 }, 0.1)
      .from(".ph-eye", { opacity: 0, x: -14, duration: 0.5 }, 0.15)
      .from(
        ".sw-w",
        {
          yPercent: 115,
          rotate: 3,
          duration: 0.9,
          ease: "power4.out",
          stagger: 0.05,
        },
        0.2,
      )
      .from(".ph-text", { opacity: 0, y: 16, duration: 0.7 }, 0.45)
      .from(".ph-extra", { opacity: 0, y: 16, duration: 0.7 }, 0.55);
  }, root);

  return (
    <section
      ref={root}
      className="blueprint relative overflow-hidden bg-navy-900 text-white"
    >
      {image && (
        <>
          <img
            src={image}
            alt=""
            className="ph-bg absolute inset-0 h-full w-full object-cover opacity-45"
          />
          <span className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/80 to-navy-950/30" />
        </>
      )}
      {/* drawing marks */}
      <span className="pointer-events-none absolute top-8 right-8 hidden size-16 border-t border-r border-white/20 md:block" />
      <span className="pointer-events-none absolute bottom-8 left-8 hidden size-16 border-b border-l border-white/20 md:block" />

      <div className="container-x relative py-16 sm:py-24 lg:py-28">
        <nav
          aria-label="Breadcrumb"
          className="ph-crumb flex flex-wrap items-center gap-1.5 font-mono text-[11px] tracking-[0.14em] text-steel-300 uppercase"
        >
          <Link
            to="/"
            className="flex items-center gap-1.5 transition hover:text-white"
          >
            <LuHouse /> Home
          </Link>
          {crumbs.map(([label, href]) => (
            <React.Fragment key={label}>
              <LuChevronRight className="text-steel-500" />
              {href ? (
                <Link to={href} className="transition hover:text-white">
                  {label}
                </Link>
              ) : (
                <span className="text-white" aria-current="page">
                  {label}
                </span>
              )}
            </React.Fragment>
          ))}
        </nav>

        <h1 className="mt-4 max-w-4xl text-[40px] leading-[1.02] font-bold text-white capitalize sm:text-6xl lg:text-[42px]">
          <SplitWords text={title} />
          {accent && (
            <>
              {" "}
              <SplitWords text={accent} wordClass="text-steel-300" />
            </>
          )}
        </h1>

        {children && <div className="ph-extra mt-8">{children}</div>}
      </div>
    </section>
  );
}
