"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { formatHours, img, recipes } from "@/lib/data";
import type { Recipe } from "@/lib/types";
import { trackClick } from "@/components/Tracked";

// Tonight's Pick (Kelly, Dec 22): one cook a day, same for everybody,
// rotating through the main dishes. Picked by the calendar date in
// Kentucky time so it changes at midnight, not when the site rebuilds.
const MAINS = new Set(["beef", "pork", "poultry", "fish", "venison", "game", "lamb", "mutton", "sausage", "gator"]);

function pickForToday(): Recipe | null {
  const pool = recipes.filter((r) => MAINS.has(r.protein) && r.image);
  if (!pool.length) return null;
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
  const [y, m, d] = parts.split("-").map(Number);
  const dayNumber = Math.floor(Date.UTC(y, m - 1, d) / 86400000);
  return pool[dayNumber % pool.length];
}

export default function TonightPick() {
  const [pick, setPick] = useState<Recipe | null>(null);
  useEffect(() => setPick(pickForToday()), []);
  if (!pick) return null;
  return (
    <section aria-label="Tonight's Pick" className="mt-6">
      <h3 className="text-center font-display text-3xl font-bold text-ink">Tonight&rsquo;s Pick</h3>
      <p className="mt-1 text-center text-base text-[#55663f]">One cook for tonight. A new one tomorrow.</p>
      <Link
        href={`/recipes/${pick.slug}`}
        onClick={() => trackClick("tonights_pick", { slug: pick.slug })}
        className="group mt-3 block overflow-hidden rounded-3xl border border-[#d8c9a8] bg-white shadow-sm"
      >
        <span className="relative block aspect-[16/9] sm:aspect-[21/9]">
          <Image src={img(pick.image)} alt={pick.title} fill sizes="(max-width: 640px) 100vw, 1152px" className="object-cover transition duration-500 group-hover:scale-105" />
          <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
          <span className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
            <span className="block font-display text-3xl font-bold leading-tight text-cream [text-shadow:0_2px_10px_rgba(0,0,0,0.9)] sm:text-4xl">{pick.title}</span>
            <span className="mt-1 block max-w-2xl text-base text-cream/90 [text-shadow:0_1px_6px_rgba(0,0,0,0.9)]">{pick.summary}</span>
            <span className="mt-3 inline-flex h-11 items-center rounded-full border border-[#44543a] bg-[#5f6f50] px-5 text-base font-semibold text-[#f3ead8] shadow-sm">
              Cook this tonight{formatHours(pick.hours) ? ` · ${formatHours(pick.hours)}` : ""} →
            </span>
          </span>
        </span>
      </Link>
    </section>
  );
}
