import React from "react";
import { LuArrowRight } from "react-icons/lu";
import { Link, usePageMeta } from "../lib/router";
import { COMPANY } from "../data/site";

/** Shown for any address that does not match a page. */
export default function NotFound() {
  usePageMeta(`Page not found | ${COMPANY.name}`, "");
  return (
    <section className="blueprint flex min-h-[70svh] items-center bg-navy-900 text-white">
      <div className="container-x py-24 text-center">
        <div className="font-display text-[120px] leading-none font-bold text-white/15 sm:text-[180px]">404</div>
        <h1 className="mt-2 text-4xl font-bold text-white uppercase sm:text-5xl">Page not found</h1>
        <p className="mx-auto mt-3 max-w-md text-steel-300">The page you are looking for has moved or does not exist.</p>
        <Link to="/" className="group mt-8 inline-flex items-center gap-2 bg-brand-500 px-6 py-4 font-display font-semibold tracking-[0.1em] uppercase transition hover:bg-brand-600">
          Back to home <LuArrowRight className="transition group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
}
