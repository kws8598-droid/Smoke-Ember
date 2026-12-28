"use client";

import Image from "next/image";
import RecipeCard from "@/components/RecipeCard";
import BackButton from "@/components/BackButton";
import { useLiveCatalog } from "@/components/LiveCatalog";
import DeerForecast from "@/components/DeerForecast";
import TrophyBucks from "@/components/TrophyBucks";
import CookPhotos from "@/components/CookPhotos";

const venisonSlugs = [
  "smoked-venison-backstrap",
  "amish-pulled-venison",
  "kentucky-burgoo",
  "bacon-wrapped-venison-bites",
  "smoked-venison-jerky",
  "deer-camp-smoked-venison-stew",
  "smoked-venison-shepherds-pie",
  "smoke-and-ember-venison-pot-roast",
  "smoked-venison-summer-sausage",
  "deer-camp-sweet-heat-chili",
  "venison-pineapple-bratwurst",
  "jalapeno-cheddar-venison-sausage",
  "venison-snack-sticks",
  "venison-pork-onion-bombs",
  "ember-canned-venison",
];
const bigGameSlugs = [
  "smoked-buffalo-chuck-roast",
  "ember-elk-burger",
];
const smallGameSlugs = [
  "smoked-rabbit",
  "smoked-squirrel",
];
const waterSlugs = [
  "smoked-duck",
  "smoked-alligator-tail",
  "blackened-gator-bites",
  "gator-sauce-piquante",
  "smoked-frog-legs",
];

export default function GamePage() {
  const { recipes } = useLiveCatalog();
  const bySlug = (s: string) => recipes.find((r) => r.slug === s);
  const venison = venisonSlugs.map(bySlug).filter(Boolean);
  const water = waterSlugs.map(bySlug).filter(Boolean);
  const small = smallGameSlugs.map(bySlug).filter(Boolean);
  const bigGame = bigGameSlugs.map(bySlug).filter(Boolean);
  const total = venison.length + water.length + small.length + bigGame.length;
  return (
    <main className="relative">
      {/* Kentucky autumn deer-season backdrop */}
      <div aria-hidden className="pointer-events-none fixed inset-0">
        <Image src="/images/wild-game-bg.jpg" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-cream/20" />
      </div>
      <div className="relative mx-auto max-w-6xl px-4 py-12">
        <BackButton fallback="/" />
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ink/70">Wild game</p>
        <h1 className="mt-2 font-display text-5xl italic text-ink">From the Woods to the Pit</h1>
        <p className="mt-3 max-w-xl font-medium text-ink/80">
          The cooks that start with a hunt — deer, duck, gator, and frog legs, smoked the
          Smoke &amp; Ember way. Kelly has eaten buffalo, elk, rabbit, deer, and squirrel.
        </p>
        <p className="mt-3 max-w-xl text-sm font-medium text-ink/80">
          Before you hunt, check{" "}
          <a
            href="https://fw.ky.gov/"
            target="_blank"
            rel="noreferrer"
            className="text-ember underline"
          >
            Kentucky Fish and Wildlife
          </a>{" "}
          for seasons, limits, and regulations.
        </p>
      <div className="relative mt-8 h-48 overflow-hidden rounded-2xl border border-white/10 sm:h-64">
        <Image src="/images/game-banner.jpg" alt="Deer, rabbit, squirrel, and a flying mallard duck in a misty forest clearing at dawn" fill sizes="100vw" className="object-cover" loading="lazy" />
      </div>
        <div className="mt-6 rounded-2xl border border-ember/30 bg-bark p-5">
          <p className="text-[11px] uppercase tracking-[0.18em] text-ember">The lean rule</p>
          <p className="mt-2 font-display text-xl italic text-cream">
            &ldquo;Most game is so lean, you are going to have to inject it — that is just
            how it is.&rdquo;
          </p>
          <p className="mt-2 text-sm text-parchment/80">
            Wild meat has near no fat to protect it on a long cook. An injection keeps it
            juicy without covering up the wild flavor. That is not cheating — that is how
            you keep wild meat wild <em>and</em> worth eating. Kelly&apos;s way: beef
            broth with melted butter whisked in, injected warm — the broth carries the
            butterfat straight into the leanest cuts.
          </p>
        </div>
        <DeerForecast />
        <p className="mt-6 text-sm font-semibold text-ink/70">{total} game cooks</p>
        <h2 className="mt-8 font-display text-3xl italic text-ink">Venison</h2>
        <p className="mt-2 max-w-xl font-medium text-ink/80">
          The backbone of this page — backstrap to snack sticks, and every deer-camp pot
          in between.
        </p>
        <div className="mt-6 grid gap-0 sm:grid-cols-2 lg:grid-cols-3">
          {venison.map((r) => r && <RecipeCard key={r.slug} recipe={r} />)}
        </div>
        <h2 className="mt-12 font-display text-3xl italic text-ink">Big Game</h2>
        <p className="mt-2 max-w-xl font-medium text-ink/80">
          The big ones — buffalo and elk. Lean meat, so the
          fat goes back in before it ever sees the fire.
        </p>
        <div className="mt-6 grid gap-0 sm:grid-cols-2 lg:grid-cols-3">
          {bigGame.map((r) => r && <RecipeCard key={r.slug} recipe={r} />)}
        </div>
        <h2 className="mt-12 font-display text-3xl italic text-ink">Water &amp; Swamp</h2>
        <p className="mt-2 max-w-xl font-medium text-ink/80">
          Duck off the water, gator out of the swamp, and frog legs for whoever gigs them.
        </p>
        <div className="mt-6 grid gap-0 sm:grid-cols-2 lg:grid-cols-3">
          {water.map((r) => r && <RecipeCard key={r.slug} recipe={r} />)}
        </div>
        <h2 className="mt-12 font-display text-3xl italic text-ink">Small Game</h2>
        <p className="mt-2 max-w-xl font-medium text-ink/80">
          Rabbit now, squirrel when its turn comes — brined, smoked, and braised
          tender, the country way.
        </p>
        <div className="mt-6 grid gap-0 sm:grid-cols-2 lg:grid-cols-3">
          {small.map((r) => r && <RecipeCard key={r.slug} recipe={r} />)}
        </div>
        <TrophyBucks />
        <CookPhotos
          embedded
          slug="wild-game-deer"
          title="Deer"
          heading="Show us your deer"
          intro="Got a deer you are proud of? Add your photo here. Legal harvests only, in season and tagged. Clean photos only: the deer intact, you with your deer if you like — no blood, no gut piles, no field-dressing close-ups. Photos show here after approval, newest first."
          emptyText="No deer photos yet — be the first to show us yours."
          addTitle="Add your deer photo"
          photoLabel="Choose a photo of your deer"
          thanksText="Thanks! Your deer will show here once it's approved."
        />
        <div className="mt-12 rounded-2xl border border-white/5 bg-bark p-5">
          <p className="text-[11px] uppercase tracking-[0.18em] text-ember">Still to come</p>
          <p className="mt-2 text-sm text-parchment/80">
            Grouse and ring-neck pheasant — added one at a time as Kelly cooks them and gives the verdict.
            Nothing goes on this page he has not put over his own fire.
          </p>
        </div>
        <div className="mt-10">
          <BackButton fallback="/" />
        </div>
      </div>
    </main>
  );
}
