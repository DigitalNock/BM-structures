import React, { useState } from "react";
import * as Accordion from "@radix-ui/react-accordion";
import * as ToggleGroup from "@radix-ui/react-toggle-group";
import { LuPlus, LuPhone, LuSend, LuCircleCheck } from "react-icons/lu";
import SectionHeading from "../components/ui/SectionHeading";
import Reveal from "../components/ui/Reveal";
import { FAQS, COMPANY, QUOTE_TYPES } from "../data/site";
import { sendEnquiry, SPAM_TRAP_PROPS } from "../lib/sendEnquiry";

/**
 * Section 14: FAQ (Radix Accordion) + project enquiry form + FAQPage schema.
 * The form card carries id="contact", so the header / footer "Contact"
 * links scroll straight to it.
 * The form sends the enquiry by email through /api/contact (api/contact.js).
 */
const field =
  "w-full border border-white/15 bg-white/5 px-4 py-3.5 text-[15px] text-white placeholder:text-steel-400 outline-none transition focus:border-brand-400 focus:bg-white/10";

export default function Faq() {
  const [type, setType] = useState("");
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError("");
    const res = await sendEnquiry(e.currentTarget, {
      type,
      source: "Home page FAQ form",
    });
    setSending(false);
    if (res.ok) setSent(true);
    else setError(res.error);
  };

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section id="faq" className="bg-steel-50 py-20 sm:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
        {/* Left: heading + accordion */}
        <div>
          <SectionHeading
            index="10"
            eyebrow="FAQ"
            title="Questions,"
            accent="answered."
          />

          <Reveal delay={80} className="mt-10">
            <Accordion.Root
              type="single"
              collapsible
              defaultValue="q0"
              className="border-t border-steel-200"
            >
              {FAQS.map((f, i) => (
                <Accordion.Item
                  key={f.q}
                  value={`q${i}`}
                  className="border-b border-steel-200"
                >
                  <Accordion.Header>
                    <Accordion.Trigger className="group flex w-full items-center gap-5 py-6 text-left">
                      <span className="font-mono text-[12px] text-steel-400 group-data-[state=open]:text-brand-500">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="flex-1 font-display text-xl font-bold tracking-wide text-navy-900 uppercase sm:text-lg">
                        {f.q}
                      </span>
                      <span className="grid size-9 shrink-0 place-items-center border border-steel-300 text-navy-900 transition group-data-[state=open]:border-brand-500 group-data-[state=open]:bg-brand-500 group-data-[state=open]:text-white">
                        <LuPlus className="transition-transform duration-300 group-data-[state=open]:rotate-45" />
                      </span>
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                    <p className="pr-12 pb-6 pl-10 text-[16px] leading-relaxed text-steel-500">
                      {f.a}
                    </p>
                  </Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </Reveal>
        </div>

        {/* Right: project enquiry form (stays in view while scrolling the FAQs) */}
        <div
          id="contact"
          className="scroll-mt-28 lg:sticky lg:top-28 lg:self-start"
        >
          <Reveal
            delay={120}
            className="blueprint relative overflow-hidden border border-white/10 bg-navy-900 p-6 text-white sm:p-10"
          >
            <div className="pointer-events-none absolute -top-32 -right-32 size-[360px] rounded-full bg-steel-400/25 blur-[110px]" />
            <div className="relative">
              {sent ? (
                <div className="flex min-h-[460px] flex-col items-center justify-center text-center">
                  <LuCircleCheck className="size-14 text-brand-300" />
                  <h3 className="mt-5 text-4xl font-bold text-white uppercase">
                    Enquiry received
                  </h3>
                  <p className="mt-2 max-w-sm text-steel-300">
                    Thank you. Our engineering team will contact you within one
                    working day.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="mt-6 font-display text-sm font-semibold tracking-[0.12em] text-brand-300 uppercase hover:underline"
                  >
                    Send another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input {...SPAM_TRAP_PROPS} />
                  <div className="font-display text-2xl font-bold text-white uppercase">
                    Project enquiry
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input
                      required
                      name="name"
                      placeholder="Full name *"
                      className={field}
                    />
                    <input
                      name="company"
                      placeholder="Company"
                      className={field}
                    />
                    <input
                      required
                      name="phone"
                      type="tel"
                      placeholder="Phone *"
                      className={field}
                    />
                    <input
                      required
                      name="email"
                      type="email"
                      placeholder="Email *"
                      className={field}
                    />
                  </div>
                  <div>
                    <div className="mb-2 text-[13px] text-steel-300">
                      What are you building?
                    </div>
                    <ToggleGroup.Root
                      type="single"
                      value={type}
                      onValueChange={setType}
                      className="flex flex-wrap gap-2"
                      aria-label="Building type"
                    >
                      {QUOTE_TYPES.map((t) => (
                        <ToggleGroup.Item
                          key={t}
                          value={t}
                          className="border border-white/15 px-3.5 py-2 text-[14px] text-steel-200 transition hover:border-brand-300 data-[state=on]:border-brand-400 data-[state=on]:bg-brand-500 data-[state=on]:text-white"
                        >
                          {t}
                        </ToggleGroup.Item>
                      ))}
                    </ToggleGroup.Root>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input
                      name="area"
                      placeholder="Approx. area (sq ft)"
                      className={field}
                    />
                    <input
                      name="location"
                      placeholder="Project location"
                      className={field}
                    />
                  </div>
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Span, height, crane, timeline…"
                    className={field}
                  />
                  <button
                    type="submit"
                    disabled={sending}
                    className="disabled:cursor-wait disabled:opacity-70 group flex w-full items-center justify-center gap-2.5 bg-brand-500 py-4 font-display text-[15px] font-semibold tracking-[0.1em] text-white uppercase transition hover:bg-brand-400"
                  >
                    {sending ? "Sending…" : "Send enquiry"}{" "}
                    <LuSend className="transition group-hover:translate-x-1" />
                  </button>
                  {error && (
                    <p role="alert" className="text-[14px] text-red-300">
                      {error}
                    </p>
                  )}
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </section>
  );
}
