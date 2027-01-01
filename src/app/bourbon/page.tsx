"use client";

import Image from "next/image";
import RecipeCard from "@/components/RecipeCard";
import BackButton from "@/components/BackButton";
import { useLiveCatalog } from "@/components/LiveCatalog";

// Bourbon Country (Kelly, Dec 31, 2026): we live in bourbon country.
// Curated list — new bourbon recipes get added here by slug.
const sections: { title: string; note: string; slugs: string[] }[] = [
  { title: "The Classics", note: "Old Fashioned, Mint Julep, and friends. Adults only, amounts are starting picks — taste and adjust.", slugs: ["ember-old-fashioned", "ember-mint-julep", "ember-manhattan", "ember-seelbach", "ember-gold-rush", "ember-bourbon-smash", "ember-boulevardier", "ember-paper-plane", "ember-brown-derby", "ember-new-york-sour", "ember-bourbon-sour", "ember-kentucky-mule", "hot-maple-toddy"] },
  { title: "Porch Mixes", note: "Easy pours for the porch.", slugs: ["ember-bourbon-ale-8", "thanksgiving-punch"] },
  { title: "On the Pit", note: "Bourbon in the glaze, the sauce, and the cook.", slugs: ["ember-peach-bourbon-ham-glaze", "ember-spicy-bourbon-brown-sugar-smokies", "holiday-smoked-ham", "smoked-venison-backstrap", "halloween-pumpkin-spice-sauce"] },
  { title: "Sweet Shop", note: "Bourbon sweets, Derby and all year.", slugs: ["ember-kentucky-bourbon-balls", "bourbon-bread-pudding", "kentucky-chocolate-pecan-pie", "kerns-derby-pie"] },
];

export default function BourbonPage() {
  const { recipes } = useLiveCatalog();
  const total = sections.reduce((n, s) => n + s.slugs.filter((slug) => recipes.some((r) => r.slug === slug)).length, 0);
  return (
    <main className="page-light relative">
      <div aria-hidden className="pointer-events-none fixed inset-0">
        <Image src="/images/homepage-wood-bg.jpg" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-black/45" />
      </div>
      <div className="relative mx-auto max-w-6xl px-4 py-12">
        <BackButton fallback="/" />
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white" style={{ color: "#ffffff", textShadow: "0 2px 4px rgba(0,0,0,0.95)" }}>Lawrenceburg, Kentucky</p>
        <h1 className="mt-2 font-display text-5xl italic text-white" style={{ color: "#ffffff", textShadow: "0 2px 4px rgba(0,0,0,0.95)" }}>Bourbon Country</h1>
        <p className="mt-3 max-w-xl text-white" style={{ color: "#ffffff", textShadow: "0 2px 4px rgba(0,0,0,0.95)" }}>We live in bourbon country, so bourbon gets its own page — the classic drinks, porch mixes, bourbon on the pit, and the sweets. Pull up a chair.</p>
        <div className="relative mt-6 aspect-[3/2] overflow-hidden rounded-3xl border border-ember/30 shadow-md">
          <Image src="/images/bourbon-country-header.jpg" alt="Bourbon bottles and glasses on a rustic Kentucky table" fill priority sizes="(max-width: 1152px) 100vw, 1152px" className="object-cover" />
        </div>
        <p className="mt-4 text-sm font-semibold text-white" style={{ color: "#ffffff", textShadow: "0 2px 4px rgba(0,0,0,0.95)" }}>{total} bourbon recipes</p>
        <div className="mt-6 rounded-2xl border border-ember/30 bg-bark p-5 sm:p-6">
          <h2 className="font-display text-2xl italic text-cream">Which bottle for what</h2>
          <ul className="mt-2 max-w-2xl list-disc space-y-1 pl-5 text-parchment/85">
            <li><strong>Wild Turkey</strong> — bold, stands up in glazes, balls, and ginger.</li>
            <li><strong>Four Roses</strong> — smoother, Old Fashioned and Mint Julep.</li>
            <li><strong>Maker&apos;s Mark</strong> — wheated and sweet, sours, mixes, and desserts.</li>
          </ul>
          <p className="mt-2 text-parchment/70">Starting picks from our shelf — your taste wins.</p>
        </div>
        {sections.map((section) => {
          const items = section.slugs.map((s) => recipes.find((r) => r.slug === s)).filter(Boolean);
          if (items.length === 0) return null;
          return (
            <section key={section.title} className="mt-10">
              <h2 className="font-display text-4xl italic text-white" style={{ color: "#ffffff", textShadow: "0 2px 4px rgba(0,0,0,0.95)" }}>{section.title}</h2>
              <p className="mt-1 text-white" style={{ color: "#ffffff", textShadow: "0 2px 4px rgba(0,0,0,0.95)" }}>{section.note}</p>
              <div className="mt-4 grid gap-0 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((r) => r && <RecipeCard key={r.slug} recipe={r} />)}
              </div>
            </section>
          );
        })}
        <div className="mt-10"><BackButton fallback="/" /></div>
      </div>
    </main>
  );
}
