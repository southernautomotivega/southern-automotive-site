import Link from "next/link";
import { Facebook, Instagram, Video, Phone, Mail, MapPin, Clock } from "lucide-react";
import { CONTACT as C } from "@/lib/contact";

const SOCIALS = [
  { name: "Facebook", url: "https://www.facebook.com/share/1RBcWLwdV5/?mibextid=wwXIfr", Icon: Facebook },
  { name: "Instagram", url: "https://www.instagram.com/southernautomotivegroup", Icon: Instagram },
  { name: "TikTok", url: "https://www.tiktok.com/@southernautomotivega", Icon: Video },
];

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/inventory", label: "Inventory" },
  { href: "/team", label: "Meet the Team" },
  { href: "/about", label: "About" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/contact", label: "Contact" },
];

const H = "font-display uppercase tracking-[0.14em] text-sm font-semibold text-brandGold mb-4";

export default function Footer() {
  return (
    <footer className="bg-navy900 text-white font-body">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.1fr_1fr_1.7fr_1.1fr]">
        <div>
          <Link href="/" className="font-display text-white text-xl font-semibold tracking-wide focus-ring">
            SOUTHERN <span className="text-brandOrange">AUTOMOTIVE GROUP</span>
          </Link>
          <p className="mt-3 text-sm leading-relaxed text-white/70">
            Vehicles worth owning. People worth trusting.
          </p>
          <div className="mt-5 flex items-center gap-2.5">
            {SOCIALS.map(({ name, url, Icon }) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                className="w-10 h-10 rounded-full flex items-center justify-center bg-white/10 border border-white/20 hover:opacity-75 transition focus-ring"
              >
                <Icon size={17} color="#fff" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className={H}>Visit Us</h3>
          <a href={C.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 text-[15px] leading-snug text-white/90 hover:text-white focus-ring">
            <MapPin size={17} className="text-brandOrange mt-0.5 shrink-0" aria-hidden />
            <span>
              {C.street}
              <br />
              {C.cityLine}
            </span>
          </a>
          <a href={C.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-block mt-3 ml-[29px] text-sm font-semibold text-brandGold underline underline-offset-2 hover:opacity-80 focus-ring">
            Get Directions
          </a>
        </div>

        <div>
          <h3 className={H}>Contact</h3>
          <ul className="flex flex-col gap-3 text-[15px]">
            <li>
              <a href={`tel:${C.phoneTel}`} className="flex items-center gap-3 font-semibold text-white hover:opacity-80 focus-ring">
                <Phone size={17} className="text-brandOrange shrink-0" aria-hidden />
                {C.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${C.email}`} className="flex items-start gap-3 text-white/90 hover:text-white break-words focus-ring">
                <Mail size={17} className="text-brandOrange mt-0.5 shrink-0" aria-hidden />
                {C.email}
              </a>
            </li>
            <li>
              <Link href="/contact" className="ml-[29px] inline-block text-sm font-semibold text-brandGold underline underline-offset-2 hover:opacity-80 focus-ring">
                Send us a message
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className={H}>Hours</h3>
          <ul className="flex flex-col gap-2 text-[15px]">
            {C.hours.map((h) => (
              <li key={h.days} className="flex items-center gap-3">
                <Clock size={17} className="text-brandOrange shrink-0" aria-hidden />
                <span className="flex-1 text-white/80">{h.days}</span>
                <span className="font-semibold text-white">{h.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/70">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-white focus-ring">
                {l.label}
              </Link>
            ))}
          </nav>
          <p className="text-xs text-[#9AA5BD]">
            © {new Date().getFullYear()} {C.legalName} · {C.street}, {C.cityLine}
          </p>
        </div>
      </div>
    </footer>
  );
}
