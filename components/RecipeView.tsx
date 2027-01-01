"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import CookTimer from "@/components/CookTimer";
import VoiceCookMode from "@/components/VoiceCookMode";
import SaveButton from "@/components/SaveButton";
import ShareButton from "@/components/ShareButton";
import PrintButton from "@/components/PrintButton";
import WakeLockButton from "@/components/WakeLockButton";
import GroceryButton from "@/components/GroceryButton";
import RecipeCard from "@/components/RecipeCard";
import RecipeReviews from "@/components/RecipeReviews";
import CookPhotos from "@/components/CookPhotos";
import { difficultyLabel, formatHours, img, nextRecipe, regionLabel, related, serveWith } from "@/lib/data";
import { useLiveCatalog } from "@/components/LiveCatalog";
import type { Recipe } from "@/lib/types";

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

function BackButton({ fallback }: { fallback: string }) {
  const router = useRouter();
  return (
    <button
      type="button"
      onClick={() => {
        if (typeof window !== "undefined") {
          try {
            if (window.sessionStorage.getItem("ember:inApp") === "1") {
              router.back();
              return;
            }
          } catch {
            // Storage unavailable — fall through to the fallback.
          }
        }
        router.push(fallback);
      }}
      className="inline-flex items-center rounded-full bg-black/50 px-4 py-2 text-sm font-semibold text-cream hover:bg-black/70 print:hidden"
    >
      ← Back
    </button>
  );
}

export default function RecipeView({ recipe }: { recipe: Recipe }) {
  const { bySlug } = useLiveCatalog();
  const r = bySlug.get(recipe.slug) ?? recipe;
  const more = related(r).map((item) => bySlug.get(item.slug) ?? item);
  const dessert = r.protein === "desserts";
  // Keep them cooking: the next recipe in the book, and a plate to serve
  // with this one (one side, one drink, one dessert).
  const next = nextRecipe(r);
  const nextLive = bySlug.get(next.slug) ?? next;
  const nextHref = nextLive.protein === "desserts" ? `/desserts/${nextLive.slug}` : `/recipes/${nextLive.slug}`;
  const plate = serveWith(r);
  const plateItems = [plate.side, plate.drink, plate.dessert]
    .filter((item): item is Recipe => item !== null)
    .map((item) => bySlug.get(item.slug) ?? item);

  return (
    <main>
      <section className="relative min-h-[52vh] overflow-hidden print:min-h-0">
        <Image src={img(r.image)} alt={r.title} fill priority sizes="100vw" className="object-cover print:hidden" unoptimized={rawSlugs.has(r.slug)} />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/20 print:hidden" />
        <div className="relative mx-auto max-w-6xl px-4 pb-10 pt-28 print:pb-2 print:pt-2">
          <div className="flex flex-wrap items-center gap-4 print:hidden">
            <BackButton fallback={dessert ? "/desserts" : "/recipes"} />
            <Link href={dessert ? "/desserts" : "/recipes"} className="text-sm text-parchment/80 hover:text-cream">
              ← {dessert ? "All desserts" : "All recipes"}
            </Link>
          </div>
          <div className="mt-4 flex flex-wrap gap-2 text-[11px] uppercase tracking-[0.16em] text-parchment">
            <span className="rounded-full bg-black/40 px-2 py-1">{regionLabel(r.region)}</span>
            <span className="rounded-full bg-black/40 px-2 py-1 capitalize">{r.protein}</span>
            <span className="rounded-full bg-black/40 px-2 py-1">{difficultyLabel(r.difficulty)}</span>
          </div>
          <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
            <h1 className="font-display text-4xl italic text-cream glow-ember sm:text-6xl">{r.title}</h1>
            <div className="flex flex-wrap gap-2 print:hidden">
              <ShareButton title={r.title} text={`Smoke and Ember: ${r.title}`} />
              <SaveButton slug={r.slug} />
              <PrintButton />
              <WakeLockButton />
            </div>
          </div>
          <p className="mt-2 text-sm text-subtle">{r.school}</p>
          <p className="mt-4 max-w-2xl text-lg text-parchment/90">{r.story}</p>
        </div>
      </section>
      <section className="page-light mx-auto grid max-w-6xl gap-10 px-4 py-10 lg:grid-cols-[1fr_320px]">
        <div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {[["Time", formatHours(r.hours)], ["Pit", r.pitTemp], ["Done", r.finish], ["Wood", r.wood]].map(([k, v]) => (
              <div key={k} className="rounded-2xl border border-white/10 bg-bark p-4 transition hover:border-ember/30">
                <p className="text-[11px] uppercase tracking-[0.18em] text-subtle">{k}</p>
                <p className="mt-1 text-sm text-cream">{v}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-sm text-subtle">Serves {r.servings}.</p>
          <div className="mt-5"><VoiceCookMode recipe={r} /></div>
          <h2 className="mt-12 font-display text-3xl italic glow-ember">Ingredients</h2>
          <p className="mt-1 text-sm text-subtle">Check them off as you go.</p>
          <div className="mt-3 print:hidden">
            <GroceryButton recipeTitle={r.title} items={(r.ingredients ?? []).flatMap((g) => g.items)} />
          </div>
          {r.ingredients?.map((g, gi) => (
            <div key={`${g.group}-${gi}`} className="mt-6">
              <h3 className="text-xs uppercase tracking-[0.18em] text-ember">{g.group}</h3>
              <ul className="mt-2 space-y-2">
                {g.items.map((item, ii) => (
                  <li key={`${item}-${ii}`} className="flex gap-2 text-parchment/90">
                    <input type="checkbox" className="mt-1 accent-ember" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <h2 className="mt-12 font-display text-3xl italic glow-ember">Steps</h2>
          <ol className="mt-6 space-y-8">
            {r.steps?.map((s, i) => (
              <li key={`${s.title}-${i}`} className="grid grid-cols-[auto_1fr] gap-4">
                <span className="font-display text-2xl text-ember">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-xl text-cream">{s.title}</h3>
                  <p className="mt-2 whitespace-pre-wrap text-parchment/85">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
          {r.proTips && r.proTips.length > 0 && (
            <>
              <h2 className="mt-12 font-display text-3xl italic glow-ember">Pitmaster tips</h2>
              <div className="mt-6 space-y-4">
                {r.proTips.map((t, i) => (
                  <blockquote key={`${t.voice}-${i}`} className="border-l-2 border-ember pl-4">
                    <p className="text-xs uppercase tracking-[0.16em] text-ember">{t.voice}</p>
                    <p className="mt-1 text-parchment/90">{t.text}</p>
                  </blockquote>
                ))}
              </div>
            </>
          )}
        </div>
        <aside className="lg:sticky lg:top-24 lg:self-start print:hidden">
          <CookTimer slug={r.slug} milestones={r.milestones} />
        </aside>
      </section>
      {r.video && (
        <section className="page-light mx-auto max-w-6xl px-4 pb-16 print:hidden">
          <h2 className="font-display text-3xl italic glow-ember">Watch the cook</h2>
          {r.video.endsWith(".mp4") ? (
            <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 mx-auto max-w-md">
              <video
                src={r.video}
                controls
                playsInline
                preload="metadata"
                className="w-full"
                title={`${r.title} video`}
              />
            </div>
          ) : (
            <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
              <div className="relative aspect-video w-full">
                <iframe
                  src={r.video}
                  title={`${r.title} video`}
                  className="absolute inset-0 h-full w-full"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            </div>
          )}
          {r.videoCredit && <p className="mt-2 text-sm text-subtle">{r.videoCredit}</p>}
        </section>
      )}
      <CookPhotos slug={r.slug} title={r.title} />
      <RecipeReviews slug={r.slug} title={r.title} />
      {more.length > 0 && (
        <section className="page-light mx-auto max-w-6xl px-4 pb-16 print:hidden">
          <h2 className="font-display text-3xl italic glow-ember">You might also like</h2>
          <div className="mt-6 grid gap-0 md:grid-cols-3">
            {more.map((m) => (
              <RecipeCard key={m.slug} recipe={m} />
            ))}
          </div>
        </section>
      )}
      <section className="page-light mx-auto max-w-6xl px-4 pb-16 print:hidden">
        <h2 className="font-display text-3xl italic glow-ember">Keep cooking</h2>
        <div className="mt-6">
          <Link href={nextHref} className="group flex items-center justify-between gap-4 overflow-hidden rounded-2xl border border-ember/30 bg-bark p-5 hover:border-ember/60">
            <span>
              <span className="text-[11px] uppercase tracking-[0.18em] text-ember">Next recipe</span>
              <span className="mt-1 block font-display text-2xl italic text-cream group-hover:text-ember-hot">{nextLive.title}</span>
            </span>
            <span aria-hidden className="text-2xl text-ember">→</span>
          </Link>
        </div>
        {plateItems.length > 0 && (
          <>
            <h3 className="mt-10 text-xs uppercase tracking-[0.18em] text-ember">Serve it with…</h3>
            <div className="mt-4 grid gap-0 md:grid-cols-3">
              {plateItems.map((m) => (
                <RecipeCard key={m.slug} recipe={m} />
              ))}
            </div>
          </>
        )}
        <p className="mt-8 text-sm">
          <Link href={dessert ? "/desserts" : "/recipes"} className="font-semibold text-ember hover:text-ember-hot">
            Browse all {dessert ? "desserts" : "recipes"} →
          </Link>
        </p>
      </section>
      <div className="mx-auto max-w-6xl px-4 pb-16 print:hidden">
        <BackButton fallback={dessert ? "/desserts" : "/recipes"} />
      </div>
    </main>
  );
}
