import React from "react";
import { LuMapPin, LuQuote, LuDraftingCompass } from "react-icons/lu";
import { usePageMeta } from "../lib/router";
import { COMPANY, INDUSTRIES, STATS } from "../data/site";
import {
  CLIENTS,
  ARCHITECTS,
  TESTIMONIALS,
  ACCREDITATION,
} from "../data/pages";
import PageHero from "../components/page/PageHero";
import CtaBand from "../components/page/CtaBand";
import SectionHeading from "../components/ui/SectionHeading";
import Reveal from "../components/ui/Reveal";

/**
 * /clientele: regular clients, testimonials, architects & consultants, industries.
 * Lists live in data/pages.js (CLIENTS, ARCHITECTS, TESTIMONIALS).
 */
const IND_IMG = {
  "Logistics & 3PL": "/industries/logistics.webp",
  Automotive: "/industries/automotive.webp",
  "Pharma & Cold Chain": "/industries/pharma-cold-chain.webp",
  "Food & Agri": "/industries/food-agri.webp",
  "Power & Energy": "/industries/power-energy.webp",
  "Data Centres": "/industries/data-centres.webp",
  "Retail & E-commerce": "/industries/retail-ecommerce.webp",
  "Fuel & Infrastructure": "/industries/fuel-infrastructure.webp",
};

export default function Clientele() {
  usePageMeta(
    `Clientele | ${COMPANY.name}`,
    "Godrej Tyson Foods, Khoday India, Yuken India, Tenneco, PITTI Engineering, The Pyramid Spiritual Trust and more trust BMSES.",
  );

  return (
    <>
      <PageHero
        eyebrow="Clientele"
        title="Our regular"
        accent="clients."
        text="Major projects executed for manufacturers, sugar and food plants, institutions and spiritual trusts across South India."
        crumbs={[["Clientele"]]}
        image="/projects/factory-frames.webp"
      />

      {/* client list */}
      <section className="bg-white py-20 sm:py-28">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              index="01"
              eyebrow="Major projects executed"
              title="Clients who"
              accent="build with us."
            />
            <div className="font-display text-6xl font-bold text-steel-200">
              {CLIENTS.length}
              <span className="text-brand-500">+</span>
            </div>
          </div>
          <div className="mt-12 grid gap-px border border-steel-200 bg-steel-200 sm:grid-cols-2 lg:grid-cols-3">
            {CLIENTS.map((c, i) => (
              <Reveal
                key={c.name}
                delay={(i % 3) * 50}
                className="group flex items-center gap-4 bg-white p-5 transition hover:bg-steel-50"
              >
                {c.logo ? (
                  <span
                    className={`grid h-20 w-32 shrink-0 place-items-center border border-steel-200 p-2 sm:h-24 sm:w-40 ${c.darkLogo ? "bg-navy-900" : "bg-white"}`}
                  >
                    <img
                      src={c.logo}
                      alt={`${c.name} logo`}
                      loading="lazy"
                      className="max-h-full max-w-full object-contain"
                    />
                  </span>
                ) : (
                  <span className="grid h-20 w-32 shrink-0 place-items-center bg-navy-900 font-display text-2xl font-bold text-white transition group-hover:bg-brand-500 sm:h-24 sm:w-40">
                    {c.name
                      .replace(/^The /, "")
                      .split(/\s+/)
                      .slice(0, 2)
                      .map((w) => w[0])
                      .join("")}
                  </span>
                )}
                <div className="min-w-0">
                  <h3 className="text-[17px] leading-snug font-bold tracking-wide capitalize text-navy-900">
                    {c.name}
                  </h3>
                  <p className="mt-1 flex items-center gap-1.5 text-[13px] text-steel-500">
                    <LuMapPin className="shrink-0 text-steel-400" /> {c.place}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-8 border-l-4 border-brand-500 bg-steel-50 px-6 py-5 font-display text-lg font-bold text-navy-900 uppercase">
            {ACCREDITATION}
          </Reveal>
        </div>
      </section>

      {/* testimonials */}
      <section className="blueprint bg-navy-950 py-20 text-white sm:py-28">
        <div className="container-x">
          <SectionHeading
            index="02"
            eyebrow="In their words"
            title="What clients"
            accent="say."
            dark
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <Reveal
                key={t.by}
                delay={i * 100}
                className="flex flex-col border border-white/10 bg-white/[0.03] p-7"
              >
                <LuQuote size={34} className="text-steel-400" />
                <p className="mt-4 flex-1 text-[16px] leading-relaxed text-steel-200">
                  "{t.quote}"
                </p>
                <div className="mt-6 border-t border-white/10 pt-5">
                  <div className="font-display text-lg font-bold uppercase">
                    {t.org}
                  </div>
                  <div className="text-[13px] text-steel-400">{t.by}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* architects & consultants */}
      <section className="bg-white py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading
            index="03"
            eyebrow="Partners"
            title="Architects &"
            accent="structural engineers."
            text="Design professionals we regularly work with."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ARCHITECTS.map(([firm, person, logo], i) => (
              <Reveal
                key={firm + person}
                delay={(i % 3) * 60}
                className="flex items-center gap-4 border border-steel-200 p-5"
              >
                {logo ? (
                  <span className="grid h-20 w-32 shrink-0 place-items-center border border-steel-200 bg-white p-2 sm:h-24 sm:w-40">
                    <img
                      src={logo}
                      alt={`${firm} logo`}
                      loading="lazy"
                      className="max-h-full max-w-full object-contain"
                    />
                  </span>
                ) : (
                  <span className="grid h-20 w-32 shrink-0 place-items-center border border-steel-200 text-steel-400 sm:h-24 sm:w-40">
                    <LuDraftingCompass size={30} />
                  </span>
                )}
                <div>
                  <h3 className="text-[17px] leading-snug font-bold capitalize">
                    {firm}
                  </h3>
                  <p className="text-[14px] text-steel-500">{person}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Join our list of regular clients" />
    </>
  );
}
