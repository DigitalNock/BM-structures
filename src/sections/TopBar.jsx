import React from "react";
import {
  LuPhone,
  LuMail,
  LuClock,
  LuLinkedin,
  LuYoutube,
  LuInstagram,
} from "react-icons/lu";
import { COMPANY, STANDARDS } from "../data/site";

/* Section 01: thin utility bar above the header (hidden on phones) */
export default function TopBar() {
  return (
    <div className="hidden bg-navy-950 text-[13px] text-steel-300 lg:block">
      <div className="container-x flex h-10 items-center justify-between gap-6">
        <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] uppercase">
          <span className="flex items-center gap-2">
            <LuClock className="text-brand-300" /> {COMPANY.hours}
          </span>
          <a
            href={`mailto:${COMPANY.email}`}
            className="flex items-center gap-2 hover:text-white"
          >
            <LuMail className="text-brand-300" /> {COMPANY.email}
          </a>
          <a
            href={COMPANY.phoneHref}
            className="flex items-center gap-2 hover:text-white"
          >
            <LuPhone className="text-brand-300" /> {COMPANY.phone}
          </a>
        </div>
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-3 border-l border-white/10 pl-6">
            {[
              [LuLinkedin, COMPANY.social.linkedin, "LinkedIn"],
              [LuYoutube, COMPANY.social.youtube, "YouTube"],
              [LuInstagram, COMPANY.social.instagram, "Instagram"],
            ].map(([I, href, label]) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="hover:text-white"
              >
                <I />
              </a>
            ))}
          </span>
        </div>
      </div>
    </div>
  );
}
