import React, { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import * as Accordion from "@radix-ui/react-accordion";
import {
  LuMenu,
  LuX,
  LuArrowRight,
  LuPhone,
  LuChevronDown,
} from "react-icons/lu";
import Logo from "../components/Logo";
import { NAV, COMPANY } from "../data/site";
import { useQuote } from "../components/QuoteContext";
import { Link, useRoute } from "../lib/router";

/**
 * Sticky header (all pages).
 * Desktop: menu items with `children` (in NAV, data/site.js) open a dropdown
 * on hover or keyboard focus, and close on Escape or when you move away.
 * The current page's menu item is highlighted.
 * Phones: Radix Dialog drawer; dropdown groups expand with a Radix Accordion.
 */
export default function Navbar() {
  const { openQuote } = useQuote();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [drop, setDrop] = useState(null); // which desktop dropdown is open

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // highlight the menu item of the current page
  const { path } = useRoute();
  const isOn = (n) =>
    n.href === "/"
      ? path === "/"
      : path === n.href || path.startsWith(n.href + "/");
  useEffect(() => setDrop(null), [path]);

  return (
    <header
      className={`sticky top-0 z-50 bg-white/95 backdrop-blur transition-shadow ${scrolled ? "shadow-[0_8px_30px_-12px_rgba(31,36,43,.25)]" : ""}`}
    >
      <div className="container-x flex h-[76px] items-center justify-between gap-6">
        <Logo className="h-11 sm:h-[52px]" />

        <nav className="hidden items-center xl:flex xl:gap-1" aria-label="Main">
          {NAV.map((n) => {
            const on = isOn(n);
            const link = `relative flex items-center gap-1 px-2 py-2 font-display text-[14px] font-semibold tracking-[0.06em] whitespace-nowrap transition-colors xl:px-3.5 xl:text-[15px] ${on ? "text-brand-500" : "text-brand-700 hover:text-brand-500"}`;
            // every item carries an underline; the current page gets the thicker one
            const bar = (
              <span
                className={`absolute inset-x-2 -bottom-0.5 bg-brand-500 transition-all duration-300 xl:inset-x-3.5 ${on ? "h-[1px]" : "h-0.5"}`}
              />
            );
            if (!n.children) {
              return (
                <Link key={n.label} to={n.href} className={link}>
                  {n.label}
                  {bar}
                </Link>
              );
            }
            const open = drop === n.label;
            return (
              <div
                key={n.label}
                className="relative"
                onMouseEnter={() => setDrop(n.label)}
                onMouseLeave={() => setDrop(null)}
                onFocus={() => setDrop(n.label)}
                onBlur={(e) =>
                  !e.currentTarget.contains(e.relatedTarget) && setDrop(null)
                }
                onKeyDown={(e) => e.key === "Escape" && setDrop(null)}
              >
                <Link
                  to={n.href}
                  className={link}
                  aria-haspopup="true"
                  aria-expanded={open}
                >
                  {n.label}
                  <LuChevronDown
                    className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                  />
                  {bar}
                </Link>
                {/* dropdown panel (pt-3 keeps the hover bridge between link and panel) */}
                <div
                  className={`absolute top-full left-1/2 z-50 -translate-x-1/2 pt-3 ${n.children.length > 5 ? "w-[600px]" : "w-72"} transition-all duration-200 ${open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"}`}
                >
                  <div
                    className={`relative grid border border-steel-200 border-t-brand-500 bg-white p-2 shadow-[0_24px_50px_-20px_rgba(31,36,43,.45)] [border-top-width:3px] ${n.children.length > 5 ? "grid-cols-2" : ""}`}
                  >
                    {n.children.map((c, i) => (
                      <Link
                        key={c.label}
                        to={c.href}
                        onClick={() => setDrop(null)}
                        className="group/item flex items-start gap-3 px-2 py-2 transition-colors hover:bg-steel-50 focus-visible:bg-steel-50 focus-visible:outline-none"
                      >
                        <span className="flex-1">
                          <span
                            className={`block font-display font-semibold tracking-[0.06em] text-navy-900 capitalize group-hover/item:text-brand-500 ${n.children.length > 5 ? "text-[12px]" : "text-[12px]"}`}
                          >
                            {c.label}
                          </span>
                          {c.text && (
                            <span
                              className={`mt-0.5 block leading-snug text-steel-500 ${n.children.length > 5 ? "font-mono text-[10px] tracking-[0.12em] capitalize" : "text-[12px]"}`}
                            >
                              {c.text}
                            </span>
                          )}
                        </span>
                        <LuArrowRight className="mt-1 shrink-0 -translate-x-1 text-brand-500 opacity-0 transition group-hover/item:translate-x-0 group-hover/item:opacity-100" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => openQuote()}
            className="hidden items-center gap-2 bg-brand-500 px-5 py-3 font-display text-[14px] whitespace-nowrap font-semibold tracking-[0.1em] text-white uppercase transition hover:bg-brand-600 sm:inline-flex"
          >
            Get a quote <LuArrowRight />
          </button>

          {/* mobile drawer */}
          <Dialog.Root open={menu} onOpenChange={setMenu}>
            <Dialog.Trigger
              className="grid size-11 place-items-center text-navy-900 xl:hidden"
              aria-label="Open menu"
            >
              <LuMenu size={26} />
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-[80] bg-navy-950/60 data-[state=open]:animate-overlay-in" />
              <Dialog.Content className="blueprint fixed inset-y-0 right-0 z-[81] flex w-[min(360px,88vw)] flex-col bg-navy-900 p-6 text-white outline-none data-[state=open]:animate-fade-up">
                <div className="flex items-center justify-between">
                  <Dialog.Title className="font-mono text-[11px] tracking-[0.2em] text-brand-300 uppercase">
                    Menu
                  </Dialog.Title>
                  <Dialog.Description className="sr-only">
                    Site navigation
                  </Dialog.Description>
                  <Dialog.Close
                    className="grid size-11 place-items-center text-white"
                    aria-label="Close menu"
                  >
                    <LuX size={26} />
                  </Dialog.Close>
                </div>
                <nav
                  className="mt-6 flex-1 overflow-y-auto"
                  aria-label="Mobile"
                >
                  <Accordion.Root type="single" collapsible>
                    {NAV.map((n, i) => {
                      const num = (
                        <span className="font-mono text-[11px] text-brand-300">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      );
                      if (!n.children) {
                        return (
                          <Link
                            key={n.label}
                            to={n.href}
                            onClick={() => setMenu(false)}
                            className="flex items-baseline gap-4 border-b border-white/10 py-3 font-display text-[22px] font-bold uppercase transition hover:text-brand-300"
                          >
                            {num}
                            {n.label}
                          </Link>
                        );
                      }
                      return (
                        <Accordion.Item
                          key={n.label}
                          value={n.label}
                          className="border-b border-white/10"
                        >
                          <Accordion.Header className="m-0">
                            <Accordion.Trigger className="group flex w-full items-baseline gap-4 py-3 text-left font-display text-[22px] text-white font-bold uppercase transition hover:text-brand-300">
                              {num}
                              <span className="flex-1">{n.label}</span>
                              <LuChevronDown
                                size={22}
                                className="self-center transition-transform duration-300 group-data-[state=open]:rotate-180"
                              />
                            </Accordion.Trigger>
                          </Accordion.Header>
                          <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                            <div className="mb-3 ml-8 border-l border-brand-300/40">
                              {n.children.map((c) => (
                                <Link
                                  key={c.label}
                                  to={c.href}
                                  onClick={() => setMenu(false)}
                                  className="block py-2 pl-4 font-display text-[16px] font-semibold tracking-[0.06em] text-steel-200 uppercase transition hover:text-white"
                                >
                                  {c.label}
                                </Link>
                              ))}
                            </div>
                          </Accordion.Content>
                        </Accordion.Item>
                      );
                    })}
                  </Accordion.Root>
                </nav>
                <div className="space-y-3 pt-6">
                  <button
                    onClick={() => {
                      setMenu(false);
                      openQuote();
                    }}
                    className="flex w-full items-center justify-center gap-2 bg-brand-500 py-4 font-display font-semibold tracking-[0.1em] uppercase"
                  >
                    Get a quote <LuArrowRight />
                  </button>
                  <a
                    href={COMPANY.phoneHref}
                    className="flex w-full items-center justify-center gap-2 border border-white/20 py-4 font-display font-semibold tracking-[0.1em] uppercase"
                  >
                    <LuPhone /> Call us
                  </a>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
