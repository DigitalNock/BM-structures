import React, { useState } from "react";
import * as ToggleGroup from "@radix-ui/react-toggle-group";
import { LuSend, LuCircleCheck } from "react-icons/lu";
import { QUOTE_TYPES } from "../../data/site";
import { sendEnquiry, SPAM_TRAP_PROPS } from "../../lib/sendEnquiry";

/**
 * Project enquiry form (white card) used on the Contact page.
 * Sends the enquiry by email through /api/contact (api/contact.js).
 */
const field =
  "w-full border border-steel-200 bg-white px-4 py-3.5 text-[15px] text-navy-900 placeholder:text-steel-400 outline-none transition focus:border-brand-500 focus:ring-3 focus:ring-brand-500/15";

export default function EnquiryForm({ defaultMessage = "" }) {
  const [type, setType] = useState("");
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError("");
    const res = await sendEnquiry(e.currentTarget, { type, source: "Contact page" });
    setSending(false);
    if (res.ok) setSent(true);
    else setError(res.error);
  };

  if (sent) {
    return (
      <div className="flex min-h-[460px] flex-col items-center justify-center text-center">
        <LuCircleCheck className="size-14 text-brand-500" />
        <h3 className="mt-5 text-4xl font-bold uppercase">Enquiry received</h3>
        <p className="mt-2 max-w-sm text-steel-500">Thank you. Our engineering team will contact you within one working day.</p>
        <button onClick={() => setSent(false)} className="mt-6 font-display text-sm font-semibold tracking-[0.12em] text-brand-500 uppercase hover:underline">
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
<input {...SPAM_TRAP_PROPS} />
      <div className="grid gap-4 sm:grid-cols-2">
        <input required name="name" placeholder="Full name *" className={field} />
        <input name="company" placeholder="Company" className={field} />
        <input required name="phone" type="tel" placeholder="Phone *" className={field} />
        <input required name="email" type="email" placeholder="Email *" className={field} />
      </div>
      <div>
        <div className="mb-2 text-[13px] text-steel-500">What do you need?</div>
        <ToggleGroup.Root type="single" value={type} onValueChange={setType} className="flex flex-wrap gap-2" aria-label="Requirement type">
          {QUOTE_TYPES.map((t) => (
            <ToggleGroup.Item
              key={t}
              value={t}
              className="border border-steel-200 px-3.5 py-2 text-[14px] text-navy-800 transition hover:border-brand-500 data-[state=on]:border-brand-500 data-[state=on]:bg-brand-500 data-[state=on]:text-white"
            >
              {t}
            </ToggleGroup.Item>
          ))}
        </ToggleGroup.Root>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <input name="area" placeholder="Approx. area (sq ft)" className={field} />
        <input name="location" placeholder="Project location" className={field} />
      </div>
      <textarea name="message" rows={4} defaultValue={defaultMessage} placeholder="Tell us about your requirement…" className={field} />
      <button
        type="submit"
        disabled={sending}
        className="disabled:cursor-wait disabled:opacity-70 group flex w-full items-center justify-center gap-2.5 bg-brand-500 py-4 font-display text-[15px] font-semibold tracking-[0.1em] text-white uppercase transition hover:bg-brand-600"
      >
        {sending ? "Sending…" : "Send enquiry"} <LuSend className="transition group-hover:translate-x-1" />
      </button>
    {error && <p role="alert" className="text-[14px] text-red-600">{error}</p>}
</form>
  );
}
