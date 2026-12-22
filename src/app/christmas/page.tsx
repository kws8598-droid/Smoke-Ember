"use client";

import Image from "next/image";
import RecipeCard from "@/components/RecipeCard";
import BackButton from "@/components/BackButton";
import { useLiveCatalog } from "@/components/LiveCatalog";

const slugs = ["ember-prime-rib-roast", "ember-cherry-dr-pepper-double-smoked-ham", "ember-star-studded-ham", "ember-pulled-pork", "cherry-dr-pepper-turkey", "southern-oyster-dressing", "central-texas-brisket", "jane-anns-oyster-casserole", "lebkuchen", "alabama-white-chicken", "eggnog-pie", "christmas-snack-mix", "white-christmas-punch", "youre-a-mean-one-punch", "grinchmas-floats", "smoked-baby-back-ribs", "ember-christmas-jelly-nougat", "bienenstich", "vanillekipferl", "cedar-plank-salmon", "black-forest-cheesecake", "little-debbie-christmas-tree-cheesecake", "ember-christmas-tree-sugar-cookies", "ember-christmas-cutout-cookies", "smoked-pork-loin", "ember-cranberry-brie-pull-apart-bread", "ember-honey-baked-ham", "ember-chocolate-turtles", "ember-kentucky-bourbon-balls", "juanitas-glazed-ham", "ember-cranberry-punch", "ember-santas-slush", "starlight-double-delight-cake", "ember-christmas-sugar-cookie-rolls", "ember-standing-rib-roast", "ember-crown-roast-of-pork", "ember-christmas-stollen", "ember-sugar-cookie-pull-apart-bread", "smoked-prime-rib", "ember-4-cheese-skillet-mac"];

export default function ChristmasPage() {
  const { recipes } = useLiveCatalog();
  const items = slugs.map((s) => recipes.find((r) => r.slug === s)).filter(Boolean);
  return (
    <main className="relative">
      {/* 1940s country Christmas backdrop */}
      <div aria-hidden className="pointer-events-none fixed inset-0">
        <Image src="/images/christmas-bg.jpg" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-cream/20" />
      </div>
      <div className="relative mx-auto max-w-6xl px-4 py-12">
        <BackButton fallback="/" />
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ink/70">December at the pit</p>
        <h1 className="mt-2 font-display text-5xl italic text-ink">A Smoke-Ember Christmas</h1>
        <p className="mt-3 max-w-xl font-medium text-ink/80">Holiday cooks for the table — prime rib, ham, Christmas sweets, and everything in between, all with a little smoke on it.</p>
        <p className="mt-6 text-sm font-semibold text-ink/70">{items.length} cooks</p>
        <div className="mt-6 grid gap-0 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((r) => r && <RecipeCard key={r.slug} recipe={r} />)}
        </div>
        <div className="mt-10"><BackButton fallback="/" /></div>
      </div>
    </main>
  );
}
