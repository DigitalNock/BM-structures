import React, { useEffect, useState } from "react";
import { LuPhone, LuArrowRight } from "react-icons/lu";
import { FaWhatsapp } from "react-icons/fa";
import { COMPANY } from "../data/site";
import { useQuote } from "./QuoteContext";

/** Phones only: Call · WhatsApp · Get a quote bar that slides up after the hero. */
export default function MobileActionBar() {
  const { openQuote } = useQuote();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 0.7);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const msg = encodeURIComponent("Hi BM Structural, I'd like to discuss a pre-engineered building project.");
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1fr_1fr_1.4fr] border-t border-white/10 bg-navy-950/95 pb-[env(safe-area-inset-bottom)] text-white backdrop-blur transition-transform duration-500 md:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <a href={COMPANY.phoneHref} className="flex items-center justify-center gap-2 py-4 font-display text-[14px] font-semibold tracking-[0.1em] uppercase">
        <LuPhone /> Call
      </a>
      <a href={`https://wa.me/${COMPANY.whatsapp}?text=${msg}`} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 border-l border-white/10 py-4 font-display text-[14px] font-semibold tracking-[0.1em] uppercase">
        <FaWhatsapp className="text-[#25d366]" size={18} /> Chat
      </a>
      <button onClick={() => openQuote()} className="flex items-center justify-center gap-2 bg-brand-500 py-4 font-display text-[14px] font-semibold tracking-[0.1em] uppercase">
        Get a quote <LuArrowRight />
      </button>
    </div>
  );
}
