import React, { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import * as ToggleGroup from "@radix-ui/react-toggle-group";
import { LuX, LuCircleCheck, LuSend } from "react-icons/lu";
import { COMPANY, QUOTE_TYPES } from "../data/site";
import { sendEnquiry, SPAM_TRAP_PROPS } from "../lib/sendEnquiry";

const field =
  "w-full border border-steel-200 bg-white px-3.5 py-3 text-[15px] text-navy-900 placeholder:text-steel-400 outline-none transition focus:border-brand-500 focus:ring-3 focus:ring-brand-500/15";

/**
 * "Get a Quote" popup (Radix Dialog). Opened from anywhere via useQuote().
 * Sends the enquiry by email through /api/contact (api/contact.js).
 */
export default function QuoteDialog({ open, onOpenChange, prefill = {} }) {
  const [type, setType] = useState(prefill.type || "");
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (open) {
      setType(prefill.type || "");
      setSent(false);
    }
  }, [open, prefill]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError("");
    const res = await sendEnquiry(e.currentTarget, {
      type,
      source: "Quote popup",
    });
    setSending(false);
    if (res.ok) setSent(true);
    else setError(res.error);
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[90] bg-navy-950/75 backdrop-blur-sm data-[state=open]:animate-overlay-in" />
        <Dialog.Content className="fixed top-1/2 left-1/2 z-[91] max-h-[92svh] w-[min(940px,94vw)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto bg-white shadow-2xl outline-none data-[state=open]:animate-dialog-in">
          <div className="grid md:grid-cols-[0.9fr_1.4fr]">
            {/* left panel */}
            <div className="blueprint relative hidden bg-navy-900 p-8 text-white md:block">
              <div className="eyebrow text-brand-300">Free consultation</div>
              <Dialog.Title className="mt-4 font-display text-4xl leading-none font-bold text-white capitalize sm:text-xl">
                Let's engineer your building
              </Dialog.Title>
              <Dialog.Description className="mt-4 text-[15px] leading-relaxed text-steel-300">
                Share a few details. Our engineer will call you back within one
                working day with a preliminary layout and budget range.
              </Dialog.Description>
              <ul className="mt-8 space-y-3 text-[15px] text-steel-200">
                {[
                  "Preliminary design & steel estimate",
                  "Indicative budget and timeline",
                  "No obligation, no spam",
                ].map((t) => (
                  <li key={t} className="flex gap-3">
                    <LuCircleCheck className="mt-0.5 shrink-0 text-brand-300" />{" "}
                    {t}
                  </li>
                ))}
              </ul>
              {prefill.details && (
                <div className="mt-8 border border-brand-300/30 bg-white/5 p-4 font-mono text-[12px] leading-relaxed text-brand-100">
                  <div className="mb-1 text-[10px] tracking-[0.18em] text-brand-300 uppercase">
                    From your estimate
                  </div>
                  {prefill.details}
                </div>
              )}
              <div className="mt-10 border-t border-white/10 pt-6 text-sm text-steel-300">
                Prefer to talk?{" "}
                <a
                  className="font-semibold text-white underline-offset-4 hover:underline"
                  href={COMPANY.phoneHref}
                >
                  {COMPANY.phone}
                </a>
              </div>
            </div>

            {/* form */}
            <div className="relative p-6 sm:p-8">
              <Dialog.Close
                className="absolute top-4 right-4 grid size-10 place-items-center text-steel-500 transition hover:bg-steel-100 hover:text-navy-900"
                aria-label="Close"
              >
                <LuX size={20} />
              </Dialog.Close>

              {sent ? (
                <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                  <div className="grid size-16 place-items-center rounded-full bg-brand-50 text-brand-500">
                    <LuCircleCheck size={34} />
                  </div>
                  <h3 className="mt-5 text-3xl font-bold uppercase">
                    Thank you
                  </h3>
                  <p className="mt-2 max-w-sm text-steel-500">
                    Your enquiry has reached our engineering team. We'll get
                    back to you within one working day.
                  </p>
                  <Dialog.Close className="mt-7 bg-navy-900 px-6 py-3 font-display text-sm font-semibold tracking-[0.1em] text-white uppercase hover:bg-navy-800">
                    Close
                  </Dialog.Close>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input {...SPAM_TRAP_PROPS} />
                  <div className="md:hidden">
                    <div className="eyebrow">Free consultation</div>
                    <h3 className="mt-2 text-3xl font-bold uppercase">
                      Get a quote
                    </h3>
                  </div>
                  <div className="hidden text-sm font-semibold tracking-[0.14em] text-navy-900 uppercase md:block">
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
                    <div className="mb-2 text-[13px] font-medium text-steel-500">
                      Building type
                    </div>
                    <ToggleGroup.Root
                      type="single"
                      value={type}
                      onValueChange={(v) => setType(v)}
                      className="flex flex-wrap gap-2"
                      aria-label="Building type"
                    >
                      {QUOTE_TYPES.map((t) => (
                        <ToggleGroup.Item
                          key={t}
                          value={t}
                          className="border border-steel-200 px-3.5 py-2 text-[14px] text-steel-600 transition hover:border-brand-500 data-[state=on]:border-brand-500 data-[state=on]:bg-brand-500 data-[state=on]:text-white"
                        >
                          {t}
                        </ToggleGroup.Item>
                      ))}
                    </ToggleGroup.Root>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <input
                      name="area"
                      placeholder="Approx. built-up area (sq ft)"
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
                    defaultValue={
                      prefill.details
                        ? `Estimator inputs: ${prefill.details}\n`
                        : ""
                    }
                    placeholder="Tell us about your project"
                    className={field}
                  />

                  <button
                    type="submit"
                    disabled={sending}
                    className="disabled:cursor-wait disabled:opacity-70 group inline-flex w-full items-center justify-center gap-2.5 bg-brand-500 px-6 py-4 font-display text-[15px] font-semibold tracking-[0.1em] text-white uppercase transition hover:bg-brand-600"
                  >
                    {sending ? "Sending…" : "Send enquiry"}{" "}
                    <LuSend className="transition group-hover:translate-x-1" />
                  </button>
                  <p className="text-center text-[12px] text-steel-400">
                    By submitting you agree to be contacted about your enquiry.
                  </p>
                  {error && (
                    <p
                      role="alert"
                      className="text-center text-[14px] text-red-600"
                    >
                      {error}
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
