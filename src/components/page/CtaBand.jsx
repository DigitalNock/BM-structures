import React from "react";
import { LuArrowRight, LuPhone } from "react-icons/lu";
import { COMPANY } from "../../data/site";
import { useQuote } from "../QuoteContext";
import Reveal from "../ui/Reveal";

/** "Start your project" call-to-action strip used at the bottom of inner pages. */
export default function CtaBand({
  title = "Planning a steel building or roof?",
  text = "Share your requirement and our engineers will get back within one working day.",
  details,
}) {
  const { openQuote } = useQuote();
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="container-x">
        <Reveal className="blueprint relative overflow-hidden bg-navy-900 px-6 py-10 text-white sm:px-12 sm:py-14">
          <span className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-steel-400/20 blur-[90px]" />
          <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="mt-3 text-3xl leading-tight font-bold text-white capitalize sm:text-xl">
                {title}
              </h2>
              <p className="mt-3 text-[16px] leading-relaxed text-steel-300">
                {text}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => openQuote(details ? { details } : {})}
                className="group inline-flex items-center gap-2.5 bg-brand-500 px-6 py-4 font-display text-[15px] font-semibold tracking-[0.08em] text-white uppercase transition hover:bg-brand-600"
              >
                Get a quote{" "}
                <LuArrowRight className="transition group-hover:translate-x-1" />
              </button>
              <a
                href={COMPANY.phoneHref}
                className="inline-flex items-center gap-2.5 border border-white/25 px-6 py-4 font-display text-[15px] font-semibold tracking-[0.08em] text-white uppercase transition hover:bg-white/10"
              >
                <LuPhone /> {COMPANY.phone}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
