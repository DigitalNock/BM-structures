import React from "react";
import { COMPANY } from "../data/site";
import { Link } from "../lib/router";

/**
 * Company logo (transparent PNGs in /public).
 *  variant="header" → frame mark + BMSES, with the full name beside it
 *  variant="full"   → complete logo with name and motto (footer, loader)
 */
export default function Logo({ variant = "header", className = "", onDark = false }) {
  if (variant === "full") {
    return (
      <Link to="/" className={`inline-flex shrink-0 ${onDark ? "rounded-sm bg-white p-3" : ""}`} aria-label={`${COMPANY.name}, home`}>
        <img src="/logo-full.png" alt={COMPANY.name} className={`w-auto object-contain ${className || "h-28"}`} width="900" height="710" />
      </Link>
    );
  }
  return (
    <Link to="/" className="inline-flex shrink-0 items-center gap-3" aria-label={`${COMPANY.name}, home`}>
      <img src="/logo-header.png" alt="BMSES" className={`w-auto object-contain ${className || "h-12"}`} width="360" height="232" />
      <span className="hidden border-l border-steel-200 pl-3 leading-tight sm:block lg:hidden 2xl:block">
        <span className="block font-display text-[15px] font-bold tracking-[0.04em] text-navy-900 uppercase">B M Structural</span>
        <span className="block font-display text-[12px] font-semibold tracking-[0.1em] text-steel-500 uppercase">Engineering Solutions</span>
      </span>
    </Link>
  );
}
