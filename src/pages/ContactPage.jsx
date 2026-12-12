import {
  LuPhone,
  LuMail,
  LuMapPin,
  LuClock,
  LuMessageCircle,
  LuNavigation,
  LuUser,
} from "react-icons/lu";
import { usePageMeta } from "../lib/router";
import { COMPANY } from "../data/site";
import PageHero from "../components/page/PageHero";
import EnquiryForm from "../components/page/EnquiryForm";
import Reveal from "../components/ui/Reveal";
/** /contact: contact cards, enquiry form, map. */
// exact office pin (from Google Maps → Share → Embed a map)
const MAP_EMBED =
  "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3071.8700519471226!2d77.54893!3d13.057972999999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTPCsDAzJzI4LjciTiA3N8KwMzInNTYuMiJF!5e0!3m2!1sen!2sin!4v1797056535877!5m2!1sen!2sin";
// "Get directions" opens Google Maps at the same pin
const MAP_LINK =
  "https://www.google.com/maps/dir/?api=1&destination=13.057973,77.54893";

export default function ContactPage() {
  usePageMeta(
    `Contact Us | ${COMPANY.name}`,
    `Call ${COMPANY.phone} or email ${COMPANY.email}. Office at Jalahalli, Bengaluru.`,
  );

  const cards = [
    [LuPhone, "Call us", COMPANY.phone, COMPANY.phoneHref],
    [
      LuMessageCircle,
      "WhatsApp",
      "Chat with our team",
      `https://wa.me/${COMPANY.whatsapp}`,
    ],
    [LuMail, "Email", COMPANY.email, `mailto:${COMPANY.email}`],
    [LuClock, "Working hours", COMPANY.hours],
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Let's build"
        accent="together."
        text="Tell us about your building, roof or structure. Our engineers reply within one working day."
        crumbs={[["Contact Us"]]}
        image="/projects/roof-sheeting.webp"
      />

      {/* quick contact cards */}
      <section className="relative z-10 -mt-10 sm:-mt-14">
        <div className="container-x grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(([I, t, v, href], i) => {
            const inner = (
              <>
                <span className="grid size-12 place-items-center bg-navy-900 text-white transition group-hover:bg-brand-500">
                  <I size={22} />
                </span>
                <div className="mt-4 font-mono text-[11px] tracking-[0.14em] text-steel-400 uppercase">
                  {t}
                </div>
                <div className="mt-1 font-display text-lg leading-snug font-bold break-words text-navy-900">
                  {v}
                </div>
              </>
            );
            return (
              <Reveal key={t} delay={i * 80}>
                {href ? (
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="group block h-full border border-steel-200 bg-white p-6 shadow-[0_24px_50px_-30px_rgba(31,36,43,.45)] transition hover:-translate-y-1"
                  >
                    {inner}
                  </a>
                ) : (
                  <div className="group h-full border border-steel-200 bg-white p-6 shadow-[0_24px_50px_-30px_rgba(31,36,43,.45)]">
                    {inner}
                  </div>
                )}
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* form + office */}
      <section className="bg-white py-16 sm:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-14">
          <Reveal className="border border-steel-200 p-6 sm:p-10">
            <div className="eyebrow">Project enquiry</div>
            <h2 className="mt-3 text-3xl font-bold capitalize sm:text-xl">
              Send us your requirement
            </h2>
            <p className="mt-2 mb-8 text-steel-500">
              Fields marked * are required.
            </p>
            <EnquiryForm />
          </Reveal>

          <Reveal delay={120} className="flex flex-col gap-6">
            <div className="blueprint bg-navy-900 p-6 text-white sm:p-8">
              <div className="font-mono text-[11px] tracking-[0.16em] text-steel-300 uppercase">
                Office
              </div>
              <p className="mt-3 flex gap-3 text-[16px] leading-relaxed text-steel-100">
                <LuMapPin className="mt-1 shrink-0 text-steel-300" />{" "}
                {COMPANY.office}
              </p>
              <p className="mt-4 flex gap-3 text-[16px] text-steel-100">
                <LuUser className="mt-1 shrink-0 text-steel-300" />
                <span>
                  {COMPANY.contactPerson.name}
                  <span className="block text-[14px] text-steel-400">
                    {COMPANY.contactPerson.role}
                  </span>
                </span>
              </p>
              <a
                href={MAP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 bg-brand-500 px-5 py-3 font-display text-[14px] font-semibold tracking-[0.1em] uppercase transition hover:bg-brand-600"
              >
                <LuNavigation /> Get directions
              </a>
            </div>
            <div className="relative min-h-[320px] flex-1 overflow-hidden border border-steel-200 bg-steel-100">
              <iframe
                title="BMSES office on Google Maps"
                src={MAP_EMBED}
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
