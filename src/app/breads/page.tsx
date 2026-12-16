"use client";

import Image from "next/image";
import RecipeCard from "@/components/RecipeCard";
import BackButton from "@/components/BackButton";
import { useLiveCatalog } from "@/components/LiveCatalog";

const yeastRollsSlugs = [
  "ember-parker-house-rolls",
  "ember-sweet-potato-rolls",
  "ember-classic-yeast-dinner-rolls",
  "ember-potato-rolls",
  "ember-honey-butter-rolls",
];

const biscuitsSlugs = [
  "ember-buttermilk-biscuits",
  "ember-cathead-biscuits",
];

const cornbreadSlugs = [
  "skillet-cornbread",
  "hush-puppies",
];

export default function BreadsPage() {
  const { recipes } = useLiveCatalog();
  const bySlug = (s: string) => recipes.find((r) => r.slug === s);
  const yeastRolls = yeastRollsSlugs.map(bySlug).filter(Boolean);
  const biscuits = biscuitsSlugs.map(bySlug).filter(Boolean);
  const cornbread = cornbreadSlugs.map(bySlug).filter(Boolean);
  const total = yeastRolls.length + biscuits.length + cornbread.length;
  return (
    <main className="relative">
      {/* 1940s country kitchen backdrop */}
      <div aria-hidden className="pointer-events-none fixed inset-0">
        <Image src="/images/breads-bg.jpg" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-cream/20" />
      </div>
      <div className="relative mx-auto max-w-6xl px-4 py-12">
        <BackButton fallback="/" />
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ink/70">Breads &amp; biscuits</p>
        <h1 className="mt-2 font-display text-5xl italic text-ink">Bread for the Table</h1>
        <p className="mt-3 max-w-xl font-medium text-ink/80">
          Yeast rolls, biscuits, and cornbread for the barbecue table — the bread
          that belongs next to the meat, made the Smoke &amp; Ember way.
        </p>
        <div className="relative mt-8 h-48 overflow-hidden rounded-2xl border border-white/10 sm:h-64">
          <Image src="/images/breads-banner.jpg" alt="Basket of golden dinner rolls, cast-iron cornbread, and biscuits on a wooden table" fill sizes="100vw" className="object-cover" loading="lazy" />
        </div>
        <p className="mt-6 text-sm font-semibold text-ink/70">{total} breads</p>
        <h2 className="mt-8 font-display text-3xl italic text-ink">Yeast Rolls</h2>
        <p className="mt-2 max-w-xl font-medium text-ink/80">
          Soft rolls for the table — folded Parker House and deep-gold sweet potato.
        </p>
        <div className="mt-6 grid gap-0 sm:grid-cols-2 lg:grid-cols-3">
          {yeastRolls.map((r) => r && <RecipeCard key={r.slug} recipe={r} />)}
        </div>
        <h2 className="mt-12 font-display text-3xl italic text-ink">Biscuits</h2>
        <p className="mt-2 max-w-xl font-medium text-ink/80">
          Buttermilk biscuits and big hand-shaped catheads — baked snug in a
          cast-iron skillet, split hot for gravy, ham, or butter and honey.
        </p>
        <div className="mt-6 grid gap-0 sm:grid-cols-2 lg:grid-cols-3">
          {biscuits.map((r) => r && <RecipeCard key={r.slug} recipe={r} />)}
        </div>
        <h2 className="mt-12 font-display text-3xl italic text-ink">Cornbread &amp; Quick Breads</h2>
        <p className="mt-2 max-w-xl font-medium text-ink/80">
          Cast-iron cornbread and hush puppies — the wedges and bites that chase
          beans and greens.
        </p>
        <div className="mt-6 grid gap-0 sm:grid-cols-2 lg:grid-cols-3">
          {cornbread.map((r) => r && <RecipeCard key={r.slug} recipe={r} />)}
        </div>
        <div className="mt-10">
          <BackButton fallback="/" />
        </div>
      </div>
    </main>
  );
}
