import { Phone, MapPin } from "lucide-react";
import { CONTACT as C } from "@/lib/contact";

// Address + tap-to-call number shown opposite the logo on the home page intro.
export default function HeroContact() {
  return (
    <div className="text-right font-body">
      <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-brandGold mb-1.5">
        Call or visit us
      </p>
      <a
        href={`tel:${C.phoneTel}`}
        className="inline-flex items-center gap-1.5 sm:gap-2.5 whitespace-nowrap font-bold text-white text-base sm:text-3xl leading-none hover:opacity-80 focus-ring"
      >
        <Phone className="w-4 h-4 sm:w-6 sm:h-6 text-brandOrange shrink-0" aria-hidden />
        {C.phoneDisplay}
      </a>
      <a
        href={C.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2.5 flex items-start justify-end gap-1.5 text-[12px] min-[360px]:text-[13px] sm:text-base leading-snug text-[#C9D0DE] hover:text-white focus-ring"
      >
        <MapPin className="hidden min-[360px]:block w-3.5 h-3.5 sm:w-4 sm:h-4 mt-0.5 text-brandOrange shrink-0" aria-hidden />
        <span className="whitespace-nowrap">
          {C.street}
          <br />
          {C.cityLine}
        </span>
      </a>
    </div>
  );
}
