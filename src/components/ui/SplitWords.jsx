import React from "react";

/**
 * Splits text into masked words so GSAP can slide each one up.
 * Animate the inner spans with the selector ".sw-w".
 */
export default function SplitWords({ text, className = "", wordClass = "" }) {
  const words = String(text).split(" ");
  return (
    <span className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <span className={`sw-w inline-block will-change-transform ${wordClass}`}>{w}</span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </span>
  );
}
