"use client";
import Image from "next/image";
import Link from "next/link";
import type { Recipe } from "@/lib/types";
import { formatHours, img, regionLabel } from "@/lib/data";
import { useLiveRecipe } from "@/components/LiveCatalog";
import { trackClick } from "@/components/Tracked";

const diffStyles: Record<string, string> = {
  easy: "bg-[#33502f]/90 text-[#c9e8c2]",
  medium: "bg-ember/90 text-ink",
  hard: "bg-[#8a2b1d]/95 text-[#ffd9c7]",
};

// Temporary bypass until the resizer allowance resets (~Nov 5): these
// pictures are refused fresh resizes, so load the raw file directly.
const rawSlugs = new Set([
  "country-apple-dumplings",
  "ember-pumpkin-pecan-cobbler",
  "brunos-double-smoked-ham",
  "ember-candied-jalapenos",
  "georgia-brunswick-stew",
  "kellys-stuffed-pork-loin-fatty",
]);

export default function RecipeCard({ recipe, large = false, section }: { recipe: Recipe; large?: boolean; section?: string }) {
  const live = useLiveRecipe(recipe);
  const href = live.protein === "desserts" ? `/desserts/${live.slug}` : `/recipes/${live.slug}`;
  const diff = (live.difficulty || "").toLowerCase();
  const badge = diffStyles[diff] || "bg-ash/90 text-parchment";
  return (
    <Link href={href} onClick={() => section && trackClick(`recipe_card_${section}`, { slug: live.slug })} className="group overflow-hidden rounded-2xl border border-[#d8c9a8] bg-[#f3ead8] shadow-[0_6px_24px_rgba(43,32,21,0.18)] transition duration-300 hover:-translate-y-1 hover:border-[#6f7f5e] hover:shadow-[0_10px_36px_rgba(111,127,94,0.35)]">
      <div className={`relative overflow-hidden ${large ? "h-64" : "h-44"}`}>
        <Image src={img(live.image)} alt={live.title} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition duration-500 group-hover:scale-105" unoptimized={rawSlugs.has(live.slug)} />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
        <span className="absolute bottom-3 left-3 text-[11px] uppercase tracking-[0.18em] text-parchment">{regionLabel(live.region)}</span>
        {diff ? (
          <span className={`absolute right-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] ${badge}`}>{diff}</span>
        ) : null}
      </div>
      <div className="p-4">
        <h3 className="font-display text-xl text-ink group-hover:text-[#44543a]">{live.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-ink/75">{live.summary}</p>
        <p className="mt-3 text-xs uppercase tracking-[0.16em] text-[#6b5a44]">{formatHours(live.hours)}{live.wood ? ` \u00b7 ${live.wood}` : ""}</p>
      </div>
    </Link>
  );
}
