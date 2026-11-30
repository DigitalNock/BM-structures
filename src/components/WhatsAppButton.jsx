import React from "react";
import { FaWhatsapp } from "react-icons/fa";
import { COMPANY } from "../data/site";

/* Floating WhatsApp button (bottom-right on every screen) */
export default function WhatsAppButton() {
  const msg = encodeURIComponent("Hi BM Structural, I'd like to discuss a pre-engineered building project.");
  return (
    <a
      href={`https://wa.me/${COMPANY.whatsapp}?text=${msg}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed right-5 bottom-5 z-40 hidden size-14 md:grid place-items-center rounded-full bg-[#25d366] text-white shadow-[0_12px_30px_-8px_rgba(0,0,0,.45)] transition hover:scale-105"
    >
      <FaWhatsapp size={30} />
    </a>
  );
}
