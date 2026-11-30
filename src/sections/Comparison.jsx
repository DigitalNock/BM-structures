import React from "react";
import { LuCheck, LuMinus } from "react-icons/lu";
import SectionHeading from "../components/ui/SectionHeading";
import Reveal from "../components/ui/Reveal";
import { COMPARISON } from "../data/site";
import { useQuote } from "../components/QuoteContext";

/* Section 10: PEB vs conventional steel */
export default function Comparison() {
  const { openQuote } = useQuote();
  return (
    <section id="why-peb" className="py-20 sm:py-8">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.4fr] lg:gap-16">
        <div>
          <SectionHeading
            index="07"
            eyebrow="Why pre-engineered"
            title="Faster. Lighter."
            accent="Smarter."
            text="A PEB is designed member by member and built in a factory, so you pay for less steel, wait less time and get a building that can grow with you."
          />
          <Reveal
            delay={120}
            className="mt-10 grid grid-cols-2 gap-px bg-steel-200"
          >
            <div className="bg-brand-500 p-6 text-white">
              <div className="font-display text-4xl font-bold xl:text-5xl">
                30–50%
              </div>
              <div className="mt-1 text-[13px] text-brand-50">
                faster construction
              </div>
            </div>
            <div className="bg-navy-900 p-6 text-white">
              <div className="font-display text-4xl font-bold xl:text-5xl">
                20–30%
              </div>
              <div className="mt-1 text-[13px] text-steel-300">
                lighter structure
              </div>
            </div>
          </Reveal>
          <Reveal delay={180} className="mt-8">
            <button
              onClick={() => openQuote()}
              className="font-display text-[15px] font-semibold tracking-[0.12em] text-brand-500 uppercase underline-offset-4 hover:underline"
            >
              Talk to an engineer →
            </button>
          </Reveal>
        </div>

        <Reveal delay={80} className="overflow-x-auto">
          <p className="mb-3 font-mono text-[10px] tracking-[0.14em] text-steel-400 uppercase sm:hidden">
            Swipe to compare →
          </p>
          <table className="w-full min-w-[560px] border-collapse text-left">
            <thead>
              <tr className="font-display text-[15px] tracking-[0.1em] uppercase">
                <th className="w-[26%] border-b-2 border-navy-900 py-4 pr-4 text-steel-500">
                  Criteria
                </th>
                <th className="border-b-2 border-brand-500 bg-brand-500 px-5 py-4 text-white">
                  BMSES PEB
                </th>
                <th className="border-b-2 border-steel-300 px-5 py-4 text-steel-500">
                  Conventional steel
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON.rows.map(([k, a, b]) => (
                <tr key={k} className="border-b border-steel-200 align-top">
                  <th
                    scope="row"
                    className="py-5 pr-4 font-display text-[17px] font-bold tracking-wide text-navy-900 uppercase"
                  >
                    {k}
                  </th>
                  <td className="bg-brand-50/70 px-5 py-5 text-[15px] text-navy-900">
                    <span className="flex gap-3">
                      <LuCheck className="mt-0.5 shrink-0 text-brand-500" /> {a}
                    </span>
                  </td>
                  <td className="px-5 py-5 text-[15px] text-steel-500">
                    <span className="flex gap-3">
                      <LuMinus className="mt-0.5 shrink-0 text-steel-400" /> {b}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </div>
    </section>
  );
}
