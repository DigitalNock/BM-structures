import React from "react";

const VARIANTS = {
  primary: "bg-brand-500 text-white hover:bg-brand-600 shadow-[0_10px_30px_-10px_rgba(54,83,163,.7)]",
  dark: "bg-navy-900 text-white hover:bg-navy-800",
  outline: "border border-navy-900/20 text-navy-900 hover:border-brand-500 hover:text-brand-500",
  ghostLight: "border border-white/25 text-white hover:border-white hover:bg-white/5",
  white: "bg-white text-navy-900 hover:bg-brand-50",
};

/** <Button href="#x"> renders a link, otherwise a <button>. */
export default function Button({ variant = "primary", href, className = "", children, icon, ...rest }) {
  const cls = `group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 font-display text-[15px] font-semibold tracking-[0.08em] uppercase transition-all duration-200 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand-300 ${VARIANTS[variant]} ${className}`;
  const content = (
    <>
      {children}
      {icon && <span className="transition-transform duration-200 group-hover:translate-x-1">{icon}</span>}
    </>
  );
  return href ? (
    <a href={href} className={cls} {...rest}>
      {content}
    </a>
  ) : (
    <button type="button" className={cls} {...rest}>
      {content}
    </button>
  );
}
