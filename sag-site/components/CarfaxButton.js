"use client";
import { useEffect, useRef, useState } from "react";
import { ExternalLink } from "lucide-react";
import { carfaxLink } from "@/lib/carfax";

// The official "Show me the CARFAX" button, linked to this vehicle's report.
// If Carfax's image ever fails to load, a plain text button shows instead.
export default function CarfaxButton({ v, stopClick = false, className = "" }) {
  const [broken, setBroken] = useState(false);
  const imgRef = useRef(null);
  // The image can fail before the page finishes loading, so check once on load too.
  useEffect(() => {
    const im = imgRef.current;
    if (im && im.complete && im.naturalWidth === 0) setBroken(true);
  }, []);
  const href = carfaxLink(v);
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Show me the CARFAX report"
      onClick={stopClick ? (e) => e.stopPropagation() : undefined}
      className={`inline-block focus-ring ${className}`}
    >
      {broken ? (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2.5 rounded-md border border-borderTan text-navy900 hover:bg-black/5 transition">
          View CARFAX Report <ExternalLink size={12} aria-hidden />
        </span>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={imgRef}
          src="https://www.carfaxonline.com/assets/subscriber/showmethecarfax.jpg"
          alt="Show me the CARFAX"
          width={155}
          height={56}
          onError={() => setBroken(true)}
          className="block"
        />
      )}
    </a>
  );
}
