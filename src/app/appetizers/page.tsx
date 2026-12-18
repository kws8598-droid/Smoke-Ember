"use client";

import Image from "next/image";
import RecipeCard from "@/components/RecipeCard";
import BackButton from "@/components/BackButton";
import { useLiveCatalog } from "@/components/LiveCatalog";

// Appetizers (Kelly, Dec 17): gathered from the catalog, nothing re-filed —
// these recipes still live in their own sections too.
const wingsSlugs = [
  "smoked-chicken-wings",
  "ember-buffalo-wings",
  "ember-garlic-parmesan-wings",
  "ember-honey-bbq-wings",
  "ember-asian-sticky-wings",
  "ember-hot-honey-wings",
  "hatch-lime-wings",
  "halloween-bat-wings",
  "ember-sticky-honey-garlic-cauliflower-wings",
];

const dipsSlugs = [
  "smoked-queso",
  "fish-dip",
  "ember-smoked-mullet-dip",
];

const bitesSlugs = [
  "bacon-wrapped-venison-bites",
  "blackened-gator-bites",
  "halloween-mummy-poppers",
  "smoked-deviled-eggs",
  "smoked-barbecue-meatballs",
  "ember-redneck-egg-rolls",
  "ember-smoked-oysters-rockefeller",
];

const shareSlugs = [
  "ember-pulled-pork-nachos",
  "filipino-pork-bbq-skewers",
  "yakitori",
  "ember-leftover-holiday-ham-sliders",
  "ember-cranberry-orange-turkey-sliders",
];

export default function AppetizersPage() {
  const { recipes } = useLiveCatalog();
  const bySlug = (s: string) => recipes.find((r) => r.slug === s);
  const wings = wingsSlugs.map(bySlug).filter(Boolean);
  const dips = dipsSlugs.map(bySlug).filter(Boolean);
  const bites = bitesSlugs.map(bySlug).filter(Boolean);
  const share = shareSlugs.map(bySlug).filter(Boolean);
  const total = wings.length + dips.length + bites.length + share.length;
  const sections = [
    { title: "Wings", line: "Smoked wings every way — buffalo, garlic parmesan, honey BBQ, sticky, and hot honey.", items: wings },
    { title: "Dips & Queso", line: "Smoked queso and fish dips for crackers, chips, and a crowd standing around the pit.", items: dips },
    { title: "Bites, Poppers & Eggs", line: "Bacon-wrapped bites, jalapeño poppers, deviled eggs, meatballs, and egg rolls.", items: bites },
    { title: "Nachos, Skewers & Sliders", line: "Pulled pork nachos, skewers, and little sliders — made to share.", items: share },
  ];
  return (
    <main className="relative">
      <div aria-hidden className="pointer-events-none fixed inset-0">
        <Image src="/images/plate-around-meat-bg.jpg" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-cream/20" />
      </div>
      <div className="relative mx-auto max-w-6xl px-4 py-12">
        <BackButton fallback="/" />
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ink/70">Starters &amp; snacks</p>
        <h1 className="mt-2 font-display text-5xl italic text-ink">Appetizers</h1>
        <p className="mt-3 max-w-xl font-medium text-ink/80">
          Wings, dips, poppers, and bites — the food that comes off the pit
          first while everybody&apos;s standing around hungry.
        </p>
        <div className="relative mt-8 h-48 overflow-hidden rounded-2xl border border-white/10 sm:h-64">
          <Image src="/images/ember-redneck-egg-rolls.jpg" alt="Ember Redneck Egg Rolls, golden and crisp" fill sizes="100vw" className="object-cover" loading="lazy" />
        </div>
        <p className="mt-6 text-sm font-semibold text-ink/70">{total} appetizers</p>
        {sections.map((sec) => (
          <div key={sec.title}>
            <h2 className="mt-12 font-display text-3xl italic text-ink">{sec.title}</h2>
            <p className="mt-2 max-w-xl font-medium text-ink/80">{sec.line}</p>
            <div className="mt-6 grid gap-0 sm:grid-cols-2 lg:grid-cols-3">
              {sec.items.map((r) => r && <RecipeCard key={r.slug} recipe={r} />)}
            </div>
          </div>
        ))}
        <div className="mt-10">
          <BackButton fallback="/" />
        </div>
      </div>
    </main>
  );
}
