import React, { useState } from "react";
import { LuFileBadge, LuZoomIn, LuShieldCheck, LuAward } from "react-icons/lu";
import { usePageMeta } from "../lib/router";
import { COMPANY } from "../data/site";
import { CERTIFICATES, ACCREDITATION } from "../data/pages";
import PageHero from "../components/page/PageHero";
import CtaBand from "../components/page/CtaBand";
import Lightbox from "../components/page/Lightbox";
import Reveal from "../components/ui/Reveal";

/** /about/certificates. Documents live in CERTIFICATES (data/pages.js), images in /public/certificates/. */
export default function Certificates() {
  usePageMeta(
    `Certificates | ${COMPANY.name}`,
    "Authorisation certificate, appreciation letters and Hindalco accreditation of B M Structural Engineering Solutions.",
  );
  const [open, setOpen] = useState(null);
  const withImg = CERTIFICATES.filter((c) => c.img).map((c) => ({
    ...c,
    full: c.img,
  }));

  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Certificates &"
        accent="appreciation."
        text="Authorisations and letters from the clients we have built for. Click any document to read it full size."
        crumbs={[["About Us", "/about/company-profile"], ["Certificates"]]}
        image="/projects/pyramid-white.webp"
      />

      <section className="bg-white py-20 sm:py-28">
        <div className="container-x">
          {/* accreditation */}
          <Reveal className="flex flex-col items-start gap-5 border-l-4 border-brand-500 bg-steel-50 p-6 sm:flex-row sm:items-center sm:p-8">
            <span className="grid size-14 shrink-0 place-items-center bg-navy-900 text-white">
              <LuAward size={28} />
            </span>
            <div>
              <div className="font-mono text-[11px] tracking-[0.16em] text-steel-400 uppercase">
                Accreditation
              </div>
              <p className="mt-1 font-display text-xl leading-snug font-bold text-navy-900 capitalize sm:text-xl">
                {ACCREDITATION}
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATES.map((c, i) => (
              <Reveal key={c.title} delay={(i % 3) * 90}>
                <button
                  onClick={() =>
                    c.img &&
                    setOpen(withImg.findIndex((x) => x.title === c.title))
                  }
                  className="group flex h-full w-full flex-col border border-steel-200 bg-white p-4 text-left transition hover:-translate-y-1 hover:border-steel-300 hover:shadow-[0_28px_60px_-30px_rgba(31,36,43,.5)]"
                  disabled={!c.img}
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-steel-100">
                    {c.img ? (
                      <img
                        src={c.img}
                        alt={c.title}
                        loading="lazy"
                        className="size-full object-contain p-3 transition duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="blueprint-light absolute inset-4 flex flex-col items-center justify-center border border-dashed border-steel-300">
                        <LuFileBadge size={44} className="text-steel-400" />
                      </div>
                    )}
                    {c.img && (
                      <span className="absolute right-3 bottom-3 flex items-center gap-2 bg-navy-900 px-3 py-2 font-mono text-[10px] tracking-[0.14em] text-white uppercase opacity-0 transition group-hover:opacity-100">
                        <LuZoomIn /> View
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 items-start gap-3 px-1 pt-5">
                    <LuShieldCheck
                      className="mt-1 shrink-0 text-brand-500"
                      size={20}
                    />
                    <div>
                      <h3 className="text-base leading-tight font-bold capitalize transition group-hover:text-brand-500">
                        {c.title}
                      </h3>
                      <p className="mt-1 font-mono text-[11px] tracking-[0.08em] text-steel-400 uppercase">
                        {c.by}
                      </p>
                      {c.text && (
                        <p className="mt-2 text-[14px] leading-relaxed text-steel-500">
                          {c.text}
                        </p>
                      )}
                    </div>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Lightbox items={withImg} index={open} onChange={setOpen} />
      <CtaBand
        title="Need our documents for vendor registration?"
        text="We can share copies of our authorisations, letters and registrations on request."
      />
    </>
  );
}
