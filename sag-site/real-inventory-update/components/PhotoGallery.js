"use client";
import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, Maximize2 } from "lucide-react";

export default function PhotoGallery({ images, alt, children }) {
  const [i, setI] = useState(0);
  const [open, setOpen] = useState(false);
  const n = images.length;

  const prev = useCallback(() => setI((x) => (x - 1 + n) % n), [n]);
  const next = useCallback(() => setI((x) => (x + 1) % n), [n]);

  useEffect(() => {
    if (!open) return;
    function onKey(e) {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    }
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, prev, next]);

  const arrow =
    "absolute top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center bg-[rgba(16,26,48,0.7)] text-white hover:bg-[rgba(16,26,48,0.9)] transition focus-ring";

  return (
    <div>
      <div className="relative h-[420px] sm:h-[560px] bg-navy900 overflow-hidden">
        {/* blurred copy fills the side bars so portrait photos still look full */}
        <Image src={images[i]} alt="" fill sizes="100vw" aria-hidden className="object-cover blur-2xl scale-110 opacity-40" />
        <button
          onClick={() => setOpen(true)}
          aria-label="View photo full screen"
          className="absolute inset-0 cursor-zoom-in focus-ring"
        >
          <Image
            src={images[i]}
            alt={`${alt} - photo ${i + 1} of ${n}`}
            fill
            sizes="(min-width:896px) 896px, 100vw"
            className="object-contain"
            priority={i === 0}
          />
        </button>
        {n > 1 && (
          <>
            <button onClick={prev} aria-label="Previous photo" className={`${arrow} left-3`}><ChevronLeft size={20} /></button>
            <button onClick={next} aria-label="Next photo" className={`${arrow} right-3`}><ChevronRight size={20} /></button>
          </>
        )}
        <span className="absolute bottom-3 right-3 text-xs font-semibold px-2.5 py-1.5 rounded bg-[rgba(16,26,48,0.85)] text-white flex items-center gap-1.5">
          <Maximize2 size={12} /> {i + 1} / {n}
        </span>
        {children}
      </div>

      {n > 1 && (
        <div className="flex gap-2 overflow-x-auto p-3 bg-navy900">
          {images.map((src, idx) => (
            <button
              key={src}
              onClick={() => setI(idx)}
              aria-label={`Show photo ${idx + 1}`}
              className={`relative shrink-0 w-20 h-16 rounded overflow-hidden focus-ring border-2 ${idx === i ? "border-brandOrange" : "border-transparent opacity-70 hover:opacity-100"}`}
            >
              <Image src={src} alt="" fill sizes="80px" className="object-cover" />
            </button>
          ))}
        </div>
      )}

      {open && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full h-full" onClick={(e) => e.stopPropagation()}>
            <Image src={images[i]} alt={`${alt} - photo ${i + 1} of ${n}`} fill sizes="100vw" className="object-contain" />
          </div>
          <button onClick={() => setOpen(false)} aria-label="Close" className={`${arrow} !top-5 !translate-y-0 right-5`}><X size={20} /></button>
          {n > 1 && (
            <>
              <button onClick={(e) => { e.stopPropagation(); prev(); }} aria-label="Previous photo" className={`${arrow} left-4`}><ChevronLeft size={22} /></button>
              <button onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Next photo" className={`${arrow} right-4 !top-1/2`}><ChevronRight size={22} /></button>
            </>
          )}
          <span className="absolute bottom-5 left-1/2 -translate-x-1/2 text-sm font-semibold text-white">{i + 1} / {n}</span>
        </div>
      )}
    </div>
  );
}
