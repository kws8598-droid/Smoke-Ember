"use client";

import Image from "next/image";
import RecipeCard from "@/components/RecipeCard";
import BackButton from "@/components/BackButton";
import { useLiveCatalog } from "@/components/LiveCatalog";

const slugs = ["ember-santas-slush", "white-christmas-punch", "youre-a-mean-one-punch", "grinchmas-floats", "ember-cranberry-punch", "christmas-eve-crockpot-hot-chocolate", "mexican-hot-chocolate", "hot-maple-toddy", "hot-apple-toddy", "ember-spiced-apple-punch", "thanksgiving-punch", "sherbet-punch", "ember-halloween-punch", "halloween-smoked-cider", "southern-sweet-tea", "peach-sweet-tea", "blackberry-sweet-tea", "raspberry-sweet-tea", "cranberry-orange-sweet-tea", "real-lemonade", "watermelon-lemonade", "strawberry-lemonade", "blueberry-lemonade"];

export default function DrinksPage() {
  const { recipes } = useLiveCatalog();
  const items = slugs.map((s) => recipes.find((r) => r.slug === s)).filter(Boolean);
  return (
    <main className="relative">
      {/* Vintage porch drink-stand backdrop */}
      <div aria-hidden className="pointer-events-none fixed inset-0">
        <Image src="/images/drinks-bg.jpg" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-cream/20" />
      </div>
      <div className="relative mx-auto max-w-6xl px-4 py-12">
        <BackButton fallback="/" />
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ink/70">Something to drink</p>
        <h1 className="mt-2 font-display text-5xl italic text-ink">Drinks</h1>
        <p className="mt-3 max-w-xl font-medium text-ink/80">Punches, toddies, sweet teas, and lemonades for the table.</p>
        <p className="mt-6 text-sm font-semibold text-ink/70">{items.length} cooks</p>
        <div className="mt-6 grid gap-0 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((r) => r && <RecipeCard key={r.slug} recipe={r} />)}
        </div>
        <div className="mt-10"><BackButton fallback="/" /></div>
      </div>
    </main>
  );
}
