import React, { useEffect } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { LuX, LuChevronLeft, LuChevronRight } from "react-icons/lu";

/**
 * Full-screen photo viewer (Radix Dialog) with previous / next and arrow keys.
 *  items: [{ full, img, title, cat }]   index: open photo (null = closed)
 */
export default function Lightbox({ items, index, onChange }) {
  const open = index !== null && index !== undefined;
  const item = open ? items[index] : null;
  const go = (d) => onChange((index + d + items.length) % items.length);

  useEffect(() => {
    if (!open) return;
    const k = (e) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  });

  return (
    <Dialog.Root open={open} onOpenChange={(o) => !o && onChange(null)}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[90] bg-navy-950/95 data-[state=open]:animate-overlay-in" />
        <Dialog.Content className="fixed inset-0 z-[91] flex flex-col outline-none" aria-describedby={undefined}>
          <div className="flex items-center justify-between gap-4 px-5 py-4 text-white">
            <Dialog.Title className="min-w-0 font-display text-lg font-bold tracking-wide uppercase sm:text-xl">
              <span className="mr-3 font-mono text-[11px] text-steel-400">
                {String((index ?? 0) + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </span>
              <span className="truncate">{item?.title}</span>
            </Dialog.Title>
            <Dialog.Close className="grid size-11 shrink-0 place-items-center border border-white/20 transition hover:bg-white/10" aria-label="Close">
              <LuX size={22} />
            </Dialog.Close>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-3 pb-6 sm:px-20">
            {item && <img key={item.full || item.img} src={item.full || item.img} alt={item.title} className="max-h-full max-w-full animate-fade-up object-contain shadow-2xl" />}
            {items.length > 1 && (
              <>
                <button onClick={() => go(-1)} className="absolute left-3 grid size-12 place-items-center bg-white/10 text-white backdrop-blur transition hover:bg-brand-500 sm:left-6" aria-label="Previous photo">
                  <LuChevronLeft size={24} />
                </button>
                <button onClick={() => go(1)} className="absolute right-3 grid size-12 place-items-center bg-white/10 text-white backdrop-blur transition hover:bg-brand-500 sm:right-6" aria-label="Next photo">
                  <LuChevronRight size={24} />
                </button>
              </>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
