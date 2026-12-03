import React, { useRef } from "react";
import SplitWords from "./SplitWords";
import { gsap, useGsap, prefersReducedMotion } from "../../lib/gsap";

/**
 * Section title block with a GSAP word-by-word reveal.
 * index "03" → shown as 03 / EYEBROW · dark → for navy backgrounds
 */
export default function SectionHeading({
  index,
  eyebrow,
  title,
  accent,
  text,
  dark = false,
  align = "left",
  className = "",
}) {
  const ref = useRef(null);
  const center = align === "center";

  useGsap(() => {
    if (prefersReducedMotion()) return;
    const tl = gsap.timeline({
      scrollTrigger: { trigger: ref.current, start: "top 85%", once: true },
    });
    tl.from(".sh-line", {
      scaleX: 0,
      transformOrigin: "left center",
      duration: 0.7,
      ease: "power3.out",
    })
      .from(".sh-eye", { opacity: 0, x: -12, duration: 0.5 }, "<")
      .from(
        ".sw-w",
        {
          yPercent: 115,
          rotate: 3,
          duration: 0.85,
          ease: "power4.out",
          stagger: 0.045,
        },
        "-=0.35",
      )
      .from(
        ".sh-text",
        { opacity: 0, y: 16, duration: 0.7, ease: "power2.out" },
        "-=0.55",
      );
  }, ref);

  return (
    <div
      ref={ref}
      className={`${center ? "mx-auto text-center" : ""} max-w-3xl ${className}`}
    >
      <div
        className={`eyebrow ${dark ? "text-brand-300" : ""} ${center ? "justify-center" : ""}`}
      >
        {index && (
          <span
            className={`sh-eye ${dark ? "text-white/50" : "text-steel-400"}`}
          >
            {index} /
          </span>
        )}
        <span className="sh-eye">{eyebrow}</span>
        <span
          className={`sh-line h-px w-10 ${dark ? "bg-brand-300/50" : "bg-brand-500/40"}`}
        />
      </div>
      <h2
        className={`mt-4 text-4xl leading-[1.32] font-bold capitalize sm:text-5xl lg:text-[22px] section-title ${dark ? "text-white" : ""}`}
      >
        {title.split("\n").map((line, index) => (
          <React.Fragment key={index}>
            {index > 0 && <br />}
            <SplitWords text={line} />
          </React.Fragment>
        ))}

        {accent && (
          <>
            {" "}
            <SplitWords
              text={accent}
              wordClass={dark ? "text-brand-300" : "text-brand-500"}
            />
          </>
        )}
      </h2>
      {text && (
        <p
          className={`sh-text mt-5 text-[17px] leading-relaxed ${dark ? "text-steel-300" : "text-steel-500"} ${center ? "mx-auto max-w-2xl" : "max-w-2xl"}`}
        >
          {text}
        </p>
      )}
    </div>
  );
}
