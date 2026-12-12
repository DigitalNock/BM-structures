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
import { COMPANY, NAV } from "../data/site";
import { Link } from "../lib/router";

/**
 * Section 16: footer
 *  1. Logo + about the company
 *  2. Quick links (same items, same order as the header menu)
 *  3. Contact details
 *  4. Google map of the office
 */ /** /contact: contact cards, enquiry form, map. */
// exact office pin (from Google Maps → Share → Embed a map)
const MAP_EMBED =
  "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3071.8700519471226!2d77.54893!3d13.057972999999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTPCsDAzJzI4LjciTiA3N8KwMzInNTYuMiJF!5e0!3m2!1sen!2sin!4v1797056535877!5m2!1sen!2sin";
const MAP_LINK =
  "https://www.google.com/maps/dir/?api=1&destination=13.057973,77.54893";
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
                <Link
                  to={n.href}
                  className="group flex items-center gap-2 py-1 transition-colors hover:text-white"
                >
                  <LuChevronRight className="shrink-0 text-brand-300 transition-transform duration-200 group-hover:translate-x-1" />
                  {n.label}
                </Link>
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
              className="absolute inset-0 h-full w-full border-0 grayscale-[30%]"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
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
        <span className="text-[12px] font-medium tracking-[0.14em] text-brand-300 uppercase">
          Designed by DigitalNockIndia Pvt Ltd
        </span>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2 hover:text-white"
        >
          Back to top <LuArrowUp />
        </button>
      </div>
    </footer>
  );
}
