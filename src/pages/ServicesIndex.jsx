import { useRef } from "react";
import { LuArrowRight } from "react-icons/lu";
import { Link, usePageMeta } from "../lib/router";
import { COMPANY } from "../data/site";
import { SERVICE_PAGES } from "../data/pages";
import PageHero from "../components/page/PageHero";
import CtaBand from "../components/page/CtaBand";
import SectionHeading from "../components/ui/SectionHeading";
import {
  gsap,
  ScrollTrigger,
  useGsap,
  prefersReducedMotion,
} from "../lib/gsap";

/** /services: all services and products, grouped. */
export default function ServicesIndex() {
  usePageMeta(
    `Services & Products | ${COMPANY.name}`,
    "Fabrication & erection, civil works with aluminium sheet, tubular structures, pyramids and roofing sheets by BMSES, Bengaluru.",
  );
  const root = useRef(null);

  useGsap(() => {
    if (prefersReducedMotion()) return;
    gsap.set(".svc-card", { opacity: 0, y: 40 });
    ScrollTrigger.batch(".svc-card", {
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

  const groups = [
    [
      "Service",
      "Services",
      "Design, fabrication, erection and civil works by our own teams.",
    ],
    [
      "Product",
      "Products",
      "Roofing and cladding sheets supplied and installed with all accessories.",
    ],
  ];

  return (
    <>
      <PageHero
        eyebrow="What we offer"
        title="Services"
        accent="& products."
        text="From steel fabrication and erection to pyramids and roofing sheets, one team delivers the complete job."
        crumbs={[["Services"]]}
        image="/projects/truss-erection.webp"
      />

      <div ref={root}>
        {groups.map(([key, label, text], gi) => (
          <section
            key={key}
            className={`py-20 sm:py-24 ${gi ? "border-t border-steel-200 bg-steel-50" : "bg-white"}`}
          >
            <div className="container-x">
              <SectionHeading
                index={String(gi + 1).padStart(2, "0")}
                eyebrow={label}
                title={`Our`}
                accent={label.toLowerCase() + "."}
                text={text}
              />
              <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {SERVICE_PAGES.filter((x) => x.group === key).map((x) => {
                  const n = SERVICE_PAGES.indexOf(x) + 1;
                  return (
                    <Link
                      key={x.slug}
                      to={`/services/${x.slug}`}
                      className="svc-card group flex flex-col overflow-hidden border border-steel-200 bg-white transition hover:-translate-y-1 hover:shadow-[0_28px_60px_-30px_rgba(31,36,43,.5)]"
                    >
                      <div className="relative aspect-[16/10] overflow-hidden bg-steel-200">
                        <img decoding="async"
                          src={x.img}
                          alt={x.title}
                          loading="lazy"
                          className="size-full object-cover transition duration-700 group-hover:scale-110"
                        />
                        <span className="absolute inset-0 bg-gradient-to-t from-navy-950/60 to-transparent opacity-0 transition group-hover:opacity-100" />
                        <span className="absolute top-3 left-3 bg-navy-900 px-2 py-1 font-mono text-[10px] text-white">
                          {String(n).padStart(2, "0")}
                        </span>
                      </div>
                      <div className="flex flex-1 flex-col p-6">
                        <h3 className="text-2xl leading-tight font-bold capitalize transition group-hover:text-brand-500">
                          {x.title}
                        </h3>
                        <p className="mt-2 flex-1 text-[15px] leading-relaxed text-steel-500">
                          {x.short}
                        </p>
                        <span className="mt-5 inline-flex items-center gap-2 font-display text-[14px] font-semibold tracking-[0.12em] text-navy-900 uppercase">
                          View details{" "}
                          <LuArrowRight className="text-brand-500 transition group-hover:translate-x-1" />
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>
        ))}
      </div>

      <CtaBand />
    </>
  );
}
