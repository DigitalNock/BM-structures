import React, { useState } from "react";
import * as ToggleGroup from "@radix-ui/react-toggle-group";
import {
  LuPhone,
  LuMail,
  LuMapPin,
  LuSend,
  LuCircleCheck,
  LuGlobe,
  LuUser,
} from "react-icons/lu";
import SectionHeading from "../components/ui/SectionHeading";
import Reveal from "../components/ui/Reveal";
import { COMPANY, QUOTE_TYPES } from "../data/site";

/**
 * Section 15: closing CTA + contact form.
 * DEMO: shows a thank-you message. Connect handleSubmit to your mail
 * script (e.g. /api/contact.php) when going live.
 */
const field =
  "w-full border border-white/15 bg-white/5 px-4 py-3.5 text-[15px] text-white placeholder:text-steel-400 outline-none transition focus:border-brand-400 focus:bg-white/10";

export default function Contact() {
  const [type, setType] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: send FormData(e.currentTarget) + type to your mail endpoint
    setSent(true);
  };

  return (
    <section
      id="contact"
      className="blueprint relative overflow-hidden bg-navy-900 py-20 text-white sm:py-8"
    >
      <div className="pointer-events-none absolute -top-40 -right-40 size-[600px] rounded-full bg-steel-400/20 blur-[140px]" />
      <div className="container-x relative grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <SectionHeading
            index="11"
            eyebrow="Start a project"
            title="Let's build"
            accent="together."
            dark
            text="Tell us what you need to build. We'll come back with a preliminary layout, steel estimate and timeline, usually within one working day."
          />

          <Reveal delay={100} className="mt-10 space-y-px">
            {[
              [LuPhone, "Call", COMPANY.phone, COMPANY.phoneHref],
              [LuMail, "Email", COMPANY.email, `mailto:${COMPANY.email}`],
              [LuGlobe, "Website", COMPANY.website, COMPANY.websiteHref],
              [LuMapPin, "Office", COMPANY.office],
              [
                LuUser,
                "Contact person",
                `${COMPANY.contactPerson.name} · ${COMPANY.contactPerson.role}`,
              ],
            ].map(([I, k, v, href]) => {
              const Tag = href ? "a" : "div";
              return (
                <Tag
                  key={k}
                  href={href}
                  className="flex items-center gap-5 border border-white/10 bg-white/[0.03] p-5 transition hover:border-brand-400/50"
                >
                  <span className="grid size-11 shrink-0 place-items-center bg-brand-500 text-white">
                    <I size={19} />
                  </span>
                  <span>
                    <span className="block font-mono text-[10px] tracking-[0.16em] text-brand-300 uppercase">
                      {k}
                    </span>
                    <span className="text-[16px] text-white">{v}</span>
                  </span>
                </Tag>
              );
            })}
          </Reveal>
        </div>

        <Reveal
          delay={120}
          className="border border-white/10 bg-navy-950/70 p-6 backdrop-blur sm:p-10"
        >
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
                <input name="company" placeholder="Company" className={field} />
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
                className="group flex w-full items-center justify-center gap-2.5 bg-brand-500 py-4 font-display text-[15px] font-semibold tracking-[0.1em] uppercase transition hover:bg-brand-400"
              >
                Send enquiry{" "}
                <LuSend className="transition group-hover:translate-x-1" />
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
