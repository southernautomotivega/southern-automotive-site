"use client";
import { useEffect, useState } from "react";
import { Snowflake } from "lucide-react";
import { CHRISTMAS_UNTIL } from "@/lib/christmas";
import "./christmas.css";

// Only shown while the date is before CHRISTMAS_UNTIL (checked in the
// visitor's browser, so it expires on time without a redeploy).
export default function ChristmasLayer() {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const on = new Date() < new Date(`${CHRISTMAS_UNTIL}T00:00:00`);
    setActive(on);
    if (on) document.documentElement.setAttribute("data-christmas", "on");
    return () => document.documentElement.removeAttribute("data-christmas");
  }, []);

  if (!active) return null;

  return (
    <>
      <div className="xmas-banner" role="region" aria-label="Holiday greeting">
        <div className="max-w-6xl mx-auto px-4 pt-2.5 pb-2 sm:pt-3.5 sm:pb-3 text-center">
          <p style={{ textWrap: "balance" }} className="font-display uppercase tracking-[0.12em] sm:tracking-[0.08em] text-sm sm:text-2xl lg:text-3xl font-semibold text-brandGold flex items-center justify-center gap-3 sm:gap-4">
            <Snowflake size={26} aria-hidden className="hidden sm:block shrink-0" />
            Merry Christmas from Southern Automotive Group
            <Snowflake size={26} aria-hidden className="hidden sm:block shrink-0" />
          </p>
          <p className="hidden sm:block font-body text-base lg:text-xl mt-1 text-white/90">
            Wishing you and your family a blessed holiday season.
          </p>
        </div>
        <div className="xmas-strand" aria-hidden />
      </div>
      <div className="xmas-snow" aria-hidden />
    </>
  );
}
