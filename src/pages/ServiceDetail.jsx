import React, { useState } from "react";
import {
  LuArrowRight,
  LuCheck,
  LuPhone,
  LuMessageCircle,
  LuZoomIn,
  LuChevronRight,
} from "react-icons/lu";
import { Link, usePageMeta } from "../lib/router";
import { COMPANY } from "../data/site";
import { SERVICE_PAGES } from "../data/pages";
import { useQuote } from "../components/QuoteContext";
import PageHero from "../components/page/PageHero";
import CtaBand from "../components/page/CtaBand";
import Lightbox from "../components/page/Lightbox";
import Reveal from "../components/ui/Reveal";
import NotFound from "./NotFound";

/**
 * /services/<slug>: one template for every service and product.
 * All text comes from SERVICE_PAGES in data/pages.js.
 * Main image: add `cover: "/services/<file>.webp"` to a service in data/pages.js.
 * Until then the placeholder image below is shown.
 */
const DUMMY_IMAGE =
  "https://placehold.co/1200x675/e4e8ed/7e8a9a?text=Service+Image"; // TODO: replace with real photos
const STEPS = [
  ["Requirement", "Site visit or drawings, loads, size and timeline."],
  ["Design & quote", "Engineering, drawings and a clear, itemised quote."],
  [
    "Fabricate / supply",
    "Made or supplied to approved drawings, checked before dispatch.",
  ],
  [
    "Install & handover",
    "Erected and finished by our crews, then handed over.",
  ],
];

export default function ServiceDetail({ slug }) {
  const x = SERVICE_PAGES.find((s) => s.slug === slug);
  const { openQuote } = useQuote();
  const [open, setOpen] = useState(null);
  usePageMeta(
    x ? `${x.title} | ${COMPANY.name}` : `Page not found | ${COMPANY.name}`,
    x ? x.short : "",
  );
  if (!x) return <NotFound />;

  const photos = x.gallery.map((n, i) => ({
    img: `/projects/${n}-sm.webp`,
    full: `/projects/${n}.webp`,
    title: `${x.title} · ${String(i + 1).padStart(2, "0")}`,
  }));
  const idx = SERVICE_PAGES.indexOf(x);
  const next = SERVICE_PAGES[(idx + 1) % SERVICE_PAGES.length];
  const whatsapp = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(`Hello BMSES, I would like details about ${x.title}.`)}`;

  return (
    <>
      <PageHero
        eyebrow={x.group === "Product" ? "Our products" : "Our services"}
        title={x.title}
        text={x.short}
        crumbs={[["Services", "/services"], [x.title]]}
        image={x.hero}
      ></PageHero>

      <section className="bg-white py-16 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-14">
          {/* main column */}
          <div className="min-w-0">
            {/* service image */}
            <Reveal className="relative mb-10">
              <div className="pointer-events-none absolute -right-3 -bottom-3 size-full border border-steel-300" />
              <div className="relative aspect-[16/9] overflow-hidden bg-steel-100">
                <img
                  src={x.cover || DUMMY_IMAGE}
                  alt={x.title}
                  className="size-full object-cover"
                />
              </div>
            </Reveal>

            <Reveal>
              <div className="eyebrow">Overview</div>
              <h2 className="mt-3 text-3xl leading-tight font-bold uppercase sm:text-4xl">
                {x.title}
              </h2>
              {x.intro.map((p) => (
                <p
                  key={p}
                  className="mt-4 text-[17px] leading-relaxed text-steel-500"
                >
                  {p}
                </p>
              ))}
            </Reveal>

            <Reveal className="mt-12">
              <h3 className="text-2xl font-bold uppercase">What's included</h3>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {x.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-3 border border-steel-200 bg-steel-50 px-4 py-3.5 text-[15px] text-navy-900"
                  >
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center bg-brand-500 text-white">
                      <LuCheck size={13} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="mt-12">
              <h3 className="text-2xl font-bold uppercase">Specifications</h3>
              <dl className="mt-5 border-t border-steel-200">
                {x.specs.map(([k, v]) => (
                  <div
                    key={k}
                    className="grid gap-1 border-b border-steel-200 py-4 sm:grid-cols-[200px_1fr] sm:gap-6"
                  >
                    <dt className="font-mono text-[12px] tracking-[0.12em] text-steel-400 uppercase">
                      {k}
                    </dt>
                    <dd className="text-[16px] font-medium text-navy-900">
                      {v}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal className="mt-12">
              <h3 className="text-2xl font-bold uppercase">Applications</h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {x.applications.map((a) => (
                  <span
                    key={a}
                    className="border border-steel-200 px-4 py-2 text-[14px] text-navy-800"
                  >
                    {a}
                  </span>
                ))}
              </div>
            </Reveal>

            {/* how we deliver */}
            <Reveal className="mt-12">
              <h3 className="text-2xl font-bold uppercase">How we deliver</h3>
              <ol className="mt-5 grid gap-px bg-steel-200 sm:grid-cols-2 xl:grid-cols-4">
                {STEPS.map(([t, d], i) => (
                  <li key={t} className="bg-white p-5">
                    <span className="font-display text-3xl font-bold text-steel-300">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h4 className="mt-1 text-lg font-bold uppercase">{t}</h4>
                    <p className="mt-1 text-[14px] leading-relaxed text-steel-500">
                      {d}
                    </p>
                  </li>
                ))}
              </ol>
            </Reveal>

            {/* photos */}
            <Reveal className="mt-12">
              <h3 className="text-2xl font-bold uppercase">Photos</h3>
              <div className="mt-5 grid grid-cols-2 gap-3">
                {photos.map((ph, i) => (
                  <button
                    key={ph.full + i}
                    onClick={() => setOpen(i)}
                    className="group relative aspect-[4/3] overflow-hidden bg-steel-200"
                    aria-label={`Open photo ${i + 1}`}
                  >
                    <img
                      src={ph.img}
                      alt={ph.title}
                      loading="lazy"
                      className="size-full object-cover transition duration-700 group-hover:scale-110"
                    />
                    <span className="absolute inset-0 grid place-items-center bg-navy-950/50 text-white opacity-0 transition group-hover:opacity-100">
                      <LuZoomIn size={28} />
                    </span>
                  </button>
                ))}
              </div>
            </Reveal>

            {/* next */}
            <Link
              to={`/services/${next.slug}`}
              className="group mt-12 flex items-center justify-between gap-4 border border-steel-200 p-6 transition hover:border-navy-900"
            >
              <span>
                <span className="font-mono text-[11px] tracking-[0.14em] text-steel-400 uppercase">
                  Next {next.group.toLowerCase()}
                </span>
                <span className="mt-1 block font-display text-2xl font-bold uppercase">
                  {next.title}
                </span>
              </span>
              <span className="grid size-12 shrink-0 place-items-center bg-navy-900 text-white transition group-hover:bg-brand-500">
                <LuArrowRight className="transition group-hover:translate-x-0.5" />
              </span>
            </Link>
          </div>

          {/* sidebar */}
          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <nav className="border border-steel-200" aria-label="All services">
              <div className="bg-navy-900 px-5 py-4 font-display text-lg font-bold tracking-wide text-white uppercase">
                All services & products
              </div>
              <ul>
                {SERVICE_PAGES.map((s) => {
                  const on = s.slug === x.slug;
                  return (
                    <li
                      key={s.slug}
                      className="border-t border-steel-200 first:border-t-0"
                    >
                      <Link
                        to={`/services/${s.slug}`}
                        className={`group flex items-center gap-3 px-5 py-3.5 font-display text-[14px] font-semibold tracking-[0.06em] capitalize transition ${on ? "bg-steel-50 text-brand-500" : "text-navy-900 hover:bg-steel-50 hover:text-brand-500"}`}
                        aria-current={on ? "page" : undefined}
                      >
                        <LuChevronRight
                          className={`shrink-0 transition ${on ? "text-brand-500" : "text-steel-400 group-hover:translate-x-0.5"}`}
                        />
                        <span className="flex-1">{s.title}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="blueprint relative overflow-hidden bg-navy-900 p-6 text-white">
              <div className="font-mono text-[11px] tracking-[0.16em] text-steel-300 uppercase">
                Need this for your site?
              </div>
              <h3 className="mt-2 text-2xl leading-tight font-bold text-white uppercase">
                Talk to an engineer
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-steel-300">
                Free site visit and quotation for projects in and around
                Bengaluru.
              </p>
              <div className="mt-5 space-y-2.5">
                <button
                  onClick={() =>
                    openQuote({ details: `${x.group}: ${x.title}` })
                  }
                  className="flex w-full items-center justify-center gap-2 bg-brand-500 py-3.5 font-display text-[14px] font-semibold tracking-[0.1em] uppercase transition hover:bg-brand-600"
                >
                  Request a quote <LuArrowRight />
                </button>
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 border border-white/20 py-3.5 font-display text-[14px] font-semibold tracking-[0.1em] uppercase transition hover:bg-white/10"
                >
                  <LuMessageCircle /> WhatsApp us
                </a>
                <a
                  href={COMPANY.phoneHref}
                  className="flex w-full items-center justify-center gap-2 py-2 font-display text-[16px] font-semibold tracking-[0.06em] text-steel-200 transition hover:text-white"
                >
                  <LuPhone /> {COMPANY.phone}
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <Lightbox items={photos} index={open} onChange={setOpen} />
    </>
  );
}
