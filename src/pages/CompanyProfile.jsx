import React from "react";
import {
  LuArrowRight,
  LuCheck,
  LuHardHat,
  LuTarget,
  LuEye,
  LuAward,
  LuShieldCheck,
} from "react-icons/lu";
import { Link, usePageMeta } from "../lib/router";
import { ABOUT, COMPANY, STATS, STANDARDS, PROCESS } from "../data/site";
import { SERVICE_PAGES, WHY_US, PROFILE, ACCREDITATION } from "../data/pages";
import PageHero from "../components/page/PageHero";
import CtaBand from "../components/page/CtaBand";
import SectionHeading from "../components/ui/SectionHeading";
import Reveal from "../components/ui/Reveal";

/** /about/company-profile */
export default function CompanyProfile() {
  usePageMeta(
    `Company Profile | ${COMPANY.name}`,
    "About B M Structural Engineering Solutions, Bengaluru: turnkey steel buildings, fabrication, roofing and tanks.",
  );

  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Company"
        accent="profile."
        text={`${COMPANY.slogan} More than 15 years of structural fabrication, design and erection across Bangalore and India.`}
        crumbs={[["About Us", "/about/company-profile"], ["Company Profile"]]}
        image="/projects/warehouse-complete.webp"
      />

      {/* who we are */}
      <section className="bg-white py-20 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <SectionHeading
              index="01"
              eyebrow="Who we are"
              title="Shaping the future"
              accent="of steel."
            />
            {ABOUT.text.map((t) => (
              <Reveal
                key={t}
                as="p"
                className="mt-5 text-[17px] leading-relaxed text-steel-500"
              >
                {t}
              </Reveal>
            ))}
            <Reveal
              as="p"
              className="mt-5 text-[17px] leading-relaxed text-steel-500"
            >
              {PROFILE.design}
            </Reveal>
            <Reveal className="mt-8">
              <div className="font-mono text-[11px] tracking-[0.16em] text-steel-400 uppercase">
                What we offer
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {PROFILE.offers.map((o) => (
                  <span
                    key={o}
                    className="flex items-center gap-2 border border-steel-200 bg-steel-50 px-3.5 py-2 text-[14px] text-navy-900"
                  >
                    <LuCheck className="text-brand-500" /> {o}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
          <Reveal delay={120} className="relative">
            <div className="pointer-events-none absolute -right-3 -bottom-3 size-full border border-steel-300" />
            <div className="relative aspect-[4/5] overflow-hidden bg-steel-200">
              <img
                src="/projects/pyramid-interior.webp"
                alt="Pyramid structure interior built by BMSES"
                loading="lazy"
                className="size-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/90 to-transparent p-6 text-white">
                <div className="font-mono text-[11px] tracking-[0.16em] text-steel-300 uppercase">
                  Led by
                </div>
                <div className="mt-1 font-display text-2xl font-bold uppercase">
                  {COMPANY.contactPerson.name}
                </div>
                <div className="text-[14px] text-steel-200">
                  {COMPANY.contactPerson.role} · Founder
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* numbers */}
      <section className="border-y border-steel-200 bg-steel-50">
        <div className="container-x grid grid-cols-2 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 80}
              className={`px-4 py-10 text-center ${i % 2 ? "border-l" : ""} border-steel-200 lg:border-l lg:first:border-l-0`}
            >
              <div className="font-display text-4xl font-bold text-navy-900 sm:text-5xl">
                {s.value.toLocaleString("en-IN")}
                <span className="text-brand-500">{s.suffix}</span>
              </div>
              <div className="mt-2 font-mono text-[11px] tracking-[0.14em] text-steel-500 uppercase">
                {s.label}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Hindalco accreditation */}
      <section className="bg-white pt-20 sm:pt-28">
        <div className="container-x">
          <Reveal className="flex flex-col items-start gap-5 border-l-4 border-brand-500 bg-steel-50 p-6 sm:flex-row sm:items-center sm:p-8">
            <span className="grid size-14 shrink-0 place-items-center bg-navy-900 text-white">
              <LuShieldCheck size={28} />
            </span>
            <div>
              <div className="font-mono text-[11px] tracking-[0.16em] text-steel-400 uppercase">
                Accreditation
              </div>
              <p className="mt-1 font-display text-xl leading-snug font-bold text-navy-900 capitalize sm:text-xl">
                {ACCREDITATION}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* mission / vision / values */}
      <section className="bg-white py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading
            index="02"
            eyebrow="What drives us"
            title="Vision, mission"
            accent="& quality."
            align="center"
          />
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {[
              [LuEye, "Our vision", PROFILE.vision],
              [LuTarget, "Our mission", PROFILE.mission],
              [LuAward, "Quality & satisfaction", PROFILE.quality],
            ].map(([I, t, d], i) => (
              <Reveal
                key={t}
                delay={i * 100}
                className="group border border-steel-200 p-8 transition hover:-translate-y-1 hover:border-steel-300 hover:shadow-[0_24px_50px_-28px_rgba(31,36,43,.45)]"
              >
                <span className="grid size-14 place-items-center bg-navy-900 text-white transition group-hover:bg-brand-500">
                  <I size={26} />
                </span>
                <h3 className="mt-6 text-2xl font-bold uppercase">{t}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-steel-500">
                  {d}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* what we do */}
      <section className="blueprint bg-navy-950 py-20 text-white sm:py-28">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              index="03"
              eyebrow="What we do"
              title="Services"
              accent="& products."
              dark
            />
            <Link
              to="/services"
              className="group inline-flex items-center gap-2 font-display text-[15px] font-semibold tracking-[0.1em] text-white uppercase"
            >
              All services{" "}
              <LuArrowRight className="transition group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="mt-12 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICE_PAGES.map((x, i) => (
              <Link
                key={x.slug}
                to={`/services/${x.slug}`}
                className="group flex items-center gap-4 bg-navy-950 p-6 transition hover:bg-navy-900"
              >
                <span className="font-mono text-[11px] text-steel-500">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex-1">
                  <span className="block font-display text-xl font-bold uppercase">
                    {x.title}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.14em] text-steel-400 uppercase">
                    {x.group}
                  </span>
                </span>
                <LuArrowRight className="text-steel-400 transition group-hover:translate-x-1 group-hover:text-white" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* why choose us */}
      <section className="bg-white py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading
            index="04"
            eyebrow="Why BMSES"
            title="Why clients"
            accent="choose us."
          />
          <div className="mt-12 grid gap-x-10 gap-y-2 md:grid-cols-2 lg:grid-cols-3">
            {WHY_US.map(([t, d], i) => (
              <Reveal
                key={t}
                delay={(i % 3) * 80}
                className="border-t border-steel-200 py-6"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[12px] text-brand-500">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-xl font-bold uppercase">{t}</h3>
                </div>
                <p className="mt-2 text-[15px] leading-relaxed text-steel-500">
                  {d}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* how we work */}
      <section className="border-t border-steel-200 bg-steel-50 py-20 sm:py-24">
        <div className="container-x">
          <SectionHeading
            index="05"
            eyebrow="How we work"
            title="From brief"
            accent="to handover."
          />
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((s, i) => (
              <Reveal
                as="li"
                key={s.t}
                delay={(i % 4) * 70}
                className="relative border border-steel-200 bg-white p-6"
              >
                <span className="font-display text-4xl font-bold text-steel-200">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-lg font-bold uppercase">{s.t}</h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-steel-500">
                  {s.d}
                </p>
              </Reveal>
            ))}
          </ol>
          <Reveal className="mt-10 flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-steel-500 uppercase">
              <LuHardHat className="text-brand-500" /> Designed to
            </span>
            {STANDARDS.map((s) => (
              <span
                key={s}
                className="border border-steel-200 bg-white px-3 py-1.5 font-mono text-[12px] text-navy-800"
              >
                {s}
              </span>
            ))}
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
