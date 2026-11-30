import React, { useMemo, useState } from "react";
import * as Slider from "@radix-ui/react-slider";
import * as ToggleGroup from "@radix-ui/react-toggle-group";
import { LuArrowRight, LuInfo } from "react-icons/lu";
import SectionHeading from "../components/ui/SectionHeading";
import Reveal from "../components/ui/Reveal";
import PebSketch from "../components/art/PebSketch";
import { useQuote } from "../components/QuoteContext";

/* Section 07: interactive PEB estimator (Radix Slider + ToggleGroup) */

const CRANES = [0, 5, 10, 20, 30];
const ROOFS = [
  { v: "single", label: "Single skin" },
  { v: "insulated", label: "Insulated sheet" },
  { v: "puf", label: "PUF panel" },
];

/* Indicative only: tune these factors with the client's engineer. */
function estimate({ span, length, eave, crane, roof }) {
  const area = span * length; // m²
  const craneAdd = { 0: 0, 5: 3, 10: 5.5, 20: 9, 30: 13 }[crane];
  const roofAdd = { single: 0, insulated: 0.6, puf: 1.6 }[roof];
  const kgm2 = Math.max(
    18,
    16 + 0.28 * span + 1.1 * (eave - 6) + craneAdd + roofAdd,
  );
  const steel = (area * kgm2) / 1000; // MT
  const fab = Math.max(3, Math.ceil(steel / 120));
  const erect = Math.max(2, Math.ceil(area / 3000));
  const weeks = 2 + fab + erect - 1;
  const spans = span > 72 ? 3 : span > 48 ? 2 : 1;
  const frame =
    spans > 1
      ? `Multi-span frame · ${spans} × ${(span / spans).toFixed(1)} m`
      : span > 30
        ? "Clear-span tapered frame"
        : "Clear-span portal frame";
  return { area, sqft: area * 10.7639, kgm2, steel, weeks, spans, frame };
}

function Control({ label, value, unit, min, max, step, onChange }) {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <label className="text-[13px] font-medium tracking-[0.12em] text-steel-300 uppercase">
          {label}
        </label>
        <div className="font-display text-2xl font-bold text-white">
          {value}
          <span className="ml-1 text-base text-brand-300">{unit}</span>
        </div>
      </div>
      <Slider.Root
        className="relative mt-3 flex h-6 w-full touch-none items-center select-none"
        value={[value]}
        min={min}
        max={max}
        step={step}
        onValueChange={([v]) => onChange(v)}
        aria-label={label}
      >
        <Slider.Track className="relative h-1 grow bg-white/15">
          <Slider.Range className="absolute h-full bg-brand-400" />
        </Slider.Track>
        <Slider.Thumb className="block size-5 cursor-grab border-[3px] border-brand-400 bg-white shadow-[0_0_0_6px_rgba(126,138,154,.18)] active:cursor-grabbing" />
      </Slider.Root>
      <div className="mt-1 flex justify-between font-mono text-[10px] text-steel-400">
        <span>
          {min} {unit}
        </span>
        <span>
          {max} {unit}
        </span>
      </div>
    </div>
  );
}

const chip =
  "border border-white/15 px-3 py-2 text-[14px] text-steel-200 transition hover:border-brand-300 data-[state=on]:border-brand-400 data-[state=on]:bg-brand-500 data-[state=on]:text-white";

export default function Estimator() {
  const { openQuote } = useQuote();
  const [span, setSpan] = useState(30);
  const [length, setLength] = useState(60);
  const [eave, setEave] = useState(9);
  const [crane, setCrane] = useState(0);
  const [roof, setRoof] = useState("single");

  const r = useMemo(
    () => estimate({ span, length, eave, crane, roof }),
    [span, length, eave, crane, roof],
  );
  const perSpan = span / r.spans;
  const sketch = {
    spans: r.spans,
    eave: Math.min(0.95, Math.max(0.3, (eave / perSpan) * 1.3)),
    bays: Math.round(
      Math.min(12, Math.max(3, (1.47 * length * r.spans) / span)),
    ),
    crane: crane > 0,
    insulated: roof === "puf",
  };

  const summary = `${span} m span × ${length} m length, ${eave} m eave, ${crane ? `${crane} T crane` : "no crane"}, ${ROOFS.find((x) => x.v === roof).label.toLowerCase()} · ~${Math.round(r.steel)} MT steel`;

  return (
    <section
      id="estimator"
      className="blueprint relative overflow-hidden bg-navy-900 py-20 text-white sm:py-8"
    >
      <div className="pointer-events-none absolute -bottom-40 -left-40 size-[560px] rounded-full bg-steel-400/20 blur-[130px]" />
      <div className="container-x relative">
        <SectionHeading
          index="04"
          eyebrow="PEB Estimator"
          title="Size your building"
          accent="in seconds."
          dark
          text="Move the sliders to see an indicative steel tonnage, frame type and lead time. Our engineers will refine it into a full design."
        />

        <div className="mt-14 grid gap-px bg-white/10 lg:grid-cols-[0.9fr_1.3fr]">
          {/* controls */}
          <Reveal className="space-y-7 bg-navy-900/95 p-6 sm:p-9">
            <Control
              label="Clear span"
              value={span}
              unit="m"
              min={12}
              max={90}
              step={1}
              onChange={setSpan}
            />
            <Control
              label="Building length"
              value={length}
              unit="m"
              min={24}
              max={300}
              step={6}
              onChange={setLength}
            />
            <Control
              label="Eave height"
              value={eave}
              unit="m"
              min={5}
              max={16}
              step={0.5}
              onChange={setEave}
            />

            <div>
              <div className="mb-3 text-[13px] font-medium tracking-[0.12em] text-steel-300 uppercase">
                Overhead crane
              </div>
              <ToggleGroup.Root
                type="single"
                value={String(crane)}
                onValueChange={(v) => v && setCrane(Number(v))}
                className="flex flex-wrap gap-2"
                aria-label="Crane capacity"
              >
                {CRANES.map((c) => (
                  <ToggleGroup.Item key={c} value={String(c)} className={chip}>
                    {c ? `${c} T` : "None"}
                  </ToggleGroup.Item>
                ))}
              </ToggleGroup.Root>
            </div>
            <div>
              <div className="mb-3 text-[13px] font-medium tracking-[0.12em] text-steel-300 uppercase">
                Roof system
              </div>
              <ToggleGroup.Root
                type="single"
                value={roof}
                onValueChange={(v) => v && setRoof(v)}
                className="flex flex-wrap gap-2"
                aria-label="Roof system"
              >
                {ROOFS.map((x) => (
                  <ToggleGroup.Item key={x.v} value={x.v} className={chip}>
                    {x.label}
                  </ToggleGroup.Item>
                ))}
              </ToggleGroup.Root>
            </div>
          </Reveal>

          {/* output */}
          <Reveal
            delay={100}
            className="flex flex-col bg-navy-950/60 p-6 sm:p-9"
          >
            <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-brand-300 uppercase">
              <span>Live preview</span>
              <span className="text-white/40">Indicative · not to scale</span>
            </div>
            <div className="mt-4 flex min-h-[230px] flex-1 items-center justify-center">
              <PebSketch
                {...sketch}
                tone="dark"
                dims
                spanLabel={`${span}.0 M`}
                eaveLabel={`${eave} M`}
                className="max-h-[300px] w-full"
              />
            </div>

            <div className="mt-6 grid grid-cols-2 gap-px bg-white/10 sm:grid-cols-4">
              {[
                [
                  "Floor area",
                  `${Math.round(r.sqft).toLocaleString("en-IN")}`,
                  "sq ft",
                ],
                [
                  "Steel (est.)",
                  `${Math.round(r.steel).toLocaleString("en-IN")}`,
                  "MT",
                ],
                ["Steel / m²", r.kgm2.toFixed(1), "kg"],
                ["Lead time", `${r.weeks}`, "weeks"],
              ].map(([k, v, u]) => (
                <div key={k} className="bg-navy-900 p-4">
                  <div className="font-mono text-[10px] tracking-[0.14em] text-steel-400 uppercase">
                    {k}
                  </div>
                  <div className="mt-1 font-display text-[26px] leading-tight font-bold whitespace-nowrap text-white xl:text-3xl">
                    {v}
                    <span className="ml-1 text-sm font-semibold text-brand-300">
                      {u}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-px flex flex-col gap-4 bg-navy-900 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="font-mono text-[10px] tracking-[0.14em] text-steel-400 uppercase">
                  Recommended frame
                </div>
                <div className="font-display text-xl font-bold text-white uppercase">
                  {r.frame}
                </div>
              </div>
              <button
                onClick={() => openQuote({ details: summary })}
                className="group inline-flex items-center justify-center gap-2 bg-brand-500 px-5 py-3.5 font-display text-[14px] font-semibold tracking-[0.1em] uppercase transition hover:bg-brand-400"
              >
                Request proposal{" "}
                <LuArrowRight className="transition group-hover:translate-x-1" />
              </button>
            </div>
            <p className="mt-4 flex gap-2 text-[12px] leading-relaxed text-steel-400">
              <LuInfo className="mt-0.5 shrink-0" /> Figures are indicative for
              early budgeting only. Final tonnage depends on wind & seismic
              zone, loads, codes and site conditions.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
