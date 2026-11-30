import React from "react";
import {
  LuLinkedin,
  LuYoutube,
  LuInstagram,
  LuFacebook,
  LuArrowUp,
  LuChevronRight,
  LuPhone,
  LuMail,
  LuGlobe,
  LuMapPin,
  LuUser,
  LuNavigation,
} from "react-icons/lu";
import Logo from "../components/Logo";
import { COMPANY, NAV, STANDARDS } from "../data/site";

/**
 * Section 16: footer
 *  1. Logo + about the company
 *  2. Quick links (same items, same order as the header menu)
 *  3. Contact details
 *  4. Google map of the office
 */
const MAP_QUERY = encodeURIComponent(
  `B M Structural Engineering Solutions, ${COMPANY.office}`,
);
const MAP_EMBED = `https://maps.google.com/maps?q=${MAP_QUERY}&z=15&output=embed`;
const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`;

const heading =
  "font-display text-[17px] font-bold tracking-[0.14em] text-white uppercase";
const underline = <span className="mt-3 block h-0.5 w-10 bg-brand-400" />;

export default function Footer() {
  return (
    <footer className="bg-navy-950 pt-16 pb-14 text-steel-300 md:pb-0">
      <div className="container-x grid gap-12 border-b border-white/10 pb-14 md:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_1.1fr_1.25fr] lg:gap-10">
        {/* 1 · logo + about */}
        <div>
          <Logo variant="full" className="h-32" onDark />
          <p className="mt-5 max-w-xs text-[15px] leading-relaxed">
            {COMPANY.tagline}
          </p>
          <p className="mt-3 font-display text-[15px] font-semibold tracking-[0.12em] text-brand-200 uppercase">
            {COMPANY.motto.join(" · ")}
          </p>
          <div className="mt-6 flex gap-2">
            {[
              [LuLinkedin, COMPANY.social.linkedin, "LinkedIn"],
              [LuYoutube, COMPANY.social.youtube, "YouTube"],
              [LuInstagram, COMPANY.social.instagram, "Instagram"],
              [LuFacebook, COMPANY.social.facebook, "Facebook"],
            ].map(([I, href, label]) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="grid size-10 place-items-center border border-white/10 text-white transition hover:border-brand-500 hover:bg-brand-500"
              >
                <I />
              </a>
            ))}
          </div>
        </div>

        {/* 2 · quick links (mirrors the header menu) */}
        <div>
          <h4 className={heading}>Quick links</h4>
          {underline}
          <ul className="mt-5 space-y-1 text-[15px]">
            {NAV.map((n) => (
              <li key={n.label}>
                <a
                  href={n.href}
                  className="group flex items-center gap-2 py-1 transition-colors hover:text-white"
                >
                  <LuChevronRight className="shrink-0 text-brand-300 transition-transform duration-200 group-hover:translate-x-1" />
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* 3 · contact */}
        <div>
          <h4 className={heading}>Contact</h4>
          {underline}
          <ul className="mt-5 space-y-4 text-[15px]">
            {[
              [LuPhone, COMPANY.phone, COMPANY.phoneHref],
              [LuMail, COMPANY.email, `mailto:${COMPANY.email}`],
              [LuGlobe, COMPANY.website, COMPANY.websiteHref],
              [LuMapPin, COMPANY.office],
              [
                LuUser,
                `${COMPANY.contactPerson.name} · ${COMPANY.contactPerson.role}`,
              ],
            ].map(([I, text, href]) => (
              <li key={text} className="flex gap-3">
                <span className="grid size-8 shrink-0 place-items-center bg-brand-500/25 text-brand-200">
                  <I size={15} />
                </span>
                {href ? (
                  <a
                    href={href}
                    className="self-center break-words transition-colors hover:text-white"
                  >
                    {text}
                  </a>
                ) : (
                  <span className="self-center leading-relaxed">{text}</span>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* 4 · map */}
        <div>
          <h4 className={heading}>Find us</h4>
          {underline}
          <div className="relative mt-5 aspect-[4/3] overflow-hidden border border-white/10 bg-navy-900">
            <iframe
              title="B M Structural Engineering Solutions on Google Maps"
              src={MAP_EMBED}
              className="absolute inset-0 h-full w-full grayscale-[30%]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <a
            href={MAP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-2 font-display text-[14px] font-semibold tracking-[0.12em] text-brand-200 uppercase transition-colors hover:text-white"
          >
            <LuNavigation /> Get directions
          </a>
        </div>
      </div>

      <div className="container-x flex flex-col items-center justify-between gap-4 py-6 text-center text-[13px] text-steel-400 sm:flex-row sm:text-left">
        <span>
          © {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
        </span>
        <span className="font-mono text-[11px] tracking-[0.12em] uppercase">
          Designed by{" "}
          <a href="https://digitalnockindia.com/" target="_blank">
            {STANDARDS.join(" · ")}
          </a>
        </span>
        <a href="#top" className="flex items-center gap-2 hover:text-white">
          Back to top <LuArrowUp />
        </a>
      </div>
    </footer>
  );
}
