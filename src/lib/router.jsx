import React, { createContext, useContext, useEffect, useState } from "react";
import { ScrollTrigger } from "./gsap";

/**
 * Tiny router (no extra package needed).
 *  - Real site: clean URLs like /services/pyramid-structures using the History API.
 *    The server must send index.html for every path (see public/.htaccess).
 *  - Single-file demo preview (window.__BM_PREVIEW): pages switch in memory.
 *
 *  <Link to="/contact">Contact</Link>      → page link
 *  <Link to="/#faq">FAQ</Link>             → home page, then scroll to #faq
 *  const { path } = useRoute();
 */
const PREVIEW = typeof window !== "undefined" && !!window.__BM_PREVIEW;
let memPath = "/";
const listeners = new Set();

const clean = (p) => p.replace(/\/+$/, "") || "/";
const currentPath = () => (PREVIEW ? memPath : clean(window.location.pathname));

export function navigate(to) {
  const [rawPath, hash = ""] = to.split("#");
  const path = rawPath ? clean(rawPath) : currentPath();
  if (path !== currentPath()) {
    if (PREVIEW) memPath = path;
    else window.history.pushState({}, "", path + (hash ? "#" + hash : ""));
  }
  listeners.forEach((l) => l({ path, hash, n: Math.random() }));
}

const RouteCtx = createContext({ path: "/" });
export const useRoute = () => useContext(RouteCtx);

export function RouterProvider({ children }) {
  const [state, setState] = useState(() => ({
    path: currentPath(),
    hash: PREVIEW ? "" : window.location.hash.slice(1),
    n: 0,
  }));

  useEffect(() => {
    const l = (s) => setState(s);
    listeners.add(l);
    const onPop = () => setState({ path: currentPath(), hash: window.location.hash.slice(1), n: Math.random() });
    window.addEventListener("popstate", onPop);
    return () => {
      listeners.delete(l);
      window.removeEventListener("popstate", onPop);
    };
  }, []);

  // after every page change: scroll to the #section or to the top, refresh scroll animations
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const el = state.hash && document.getElementById(state.hash);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      else window.scrollTo({ top: 0, behavior: "instant" });
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(id);
  }, [state]);

  return <RouteCtx.Provider value={state}>{children}</RouteCtx.Provider>;
}

/** Internal page link. tel:, mailto:, http and plain #anchors pass straight through. */
export function Link({ to, onClick, children, ...rest }) {
  const internal = to && to.startsWith("/");
  return (
    <a
      href={to}
      onClick={(e) => {
        onClick && onClick(e);
        if (!internal || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || rest.target === "_blank") return;
        e.preventDefault();
        navigate(to);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}

/** Sets the browser tab title and meta description for a page. */
export function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title;
    let m = document.querySelector('meta[name="description"]');
    if (!m) {
      m = document.createElement("meta");
      m.name = "description";
      document.head.appendChild(m);
    }
    if (description) m.content = description;
  }, [title, description]);
}
