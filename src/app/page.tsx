import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import TonightPicker from "@/components/TonightPicker";
import CookCalculator from "@/components/CookCalculator";
import InstallBanner from "@/components/InstallBanner";
import RecipeCard from "@/components/RecipeCard";
import TonightPick from "@/components/TonightPick";
import { HomeSearch, TrackedLink } from "@/components/Tracked";
import CountdownDailyVideo from "@/components/CountdownDailyVideo";
import { desserts, getRecipe, pantry, regionCopy, recipes, sides, wisdom } from "@/lib/data";

const featured = ["memphis-dry-ribs", "santa-maria-tri-tip", "alabama-white-chicken", "central-texas-brisket"];
const quotes = [
  { text: "Thin blue smoke or go home.", slug: "clean-fire" },
  { text: "The stall is not a problem.", slug: "the-stall" },
  { text: "Bark is a crust you earn.", slug: "building-bark" },
];
const house = ["ember-house-rub", "ember-molasses-sauce", "ember-finishing-glaze", "honey-mustard-onion-sauce", "memphis-wet-sauce", "raspberry-chipotle-sauce"];
const drinksSlugs = ["southern-sweet-tea", "peach-sweet-tea", "blackberry-sweet-tea", "raspberry-sweet-tea", "cranberry-orange-sweet-tea", "real-lemonade", "watermelon-lemonade", "strawberry-lemonade", "blueberry-lemonade", "mexican-hot-chocolate", "hot-maple-toddy", "hot-apple-toddy", "ember-spiced-apple-punch", "thanksgiving-punch", "sherbet-punch", "ember-santas-slush", "white-christmas-punch", "youre-a-mean-one-punch", "grinchmas-floats", "ember-cranberry-punch", "christmas-eve-crockpot-hot-chocolate", "ember-halloween-punch", "halloween-smoked-cider"];
// Christmas tucked away Jan 1, 2027 (Kelly): section + tile hidden, recipes and /christmas stay live. Flip SHOW_CHRISTMAS to true next season.
const SHOW_CHRISTMAS = false;
const christmasSlugs = ["ember-prime-rib-roast", "ember-cherry-dr-pepper-double-smoked-ham", "ember-star-studded-ham", "ember-pulled-pork", "cherry-dr-pepper-turkey", "southern-oyster-dressing", "central-texas-brisket", "jane-anns-oyster-casserole", "lebkuchen", "alabama-white-chicken", "eggnog-pie", "christmas-snack-mix", "white-christmas-punch", "youre-a-mean-one-punch", "grinchmas-floats", "smoked-baby-back-ribs", "ember-christmas-jelly-nougat", "bienenstich", "vanillekipferl", "cedar-plank-salmon", "black-forest-cheesecake", "little-debbie-christmas-tree-cheesecake", "ember-christmas-tree-sugar-cookies", "ember-christmas-cutout-cookies", "smoked-pork-loin", "ember-cranberry-brie-pull-apart-bread", "ember-honey-baked-ham", "ember-chocolate-turtles", "ember-kentucky-bourbon-balls", "juanitas-glazed-ham", "ember-cranberry-punch", "ember-santas-slush", "starlight-double-delight-cake", "ember-christmas-sugar-cookie-rolls", "ember-standing-rib-roast", "ember-crown-roast-of-pork", "ember-christmas-stollen", "ember-sugar-cookie-pull-apart-bread", "smoked-prime-rib", "ember-4-cheese-skillet-mac"];
const gameSlugs = ["smoked-venison-backstrap", "bacon-wrapped-venison-bites", "smoked-alligator-tail", "smoked-duck", "smoked-venison-jerky", "deer-camp-sweet-heat-chili"];
const breadSlugs = ["ember-parker-house-rolls", "ember-sweet-potato-rolls", "ember-classic-yeast-dinner-rolls", "ember-potato-rolls", "ember-honey-butter-rolls", "ember-buttermilk-biscuits", "ember-cathead-biscuits", "skillet-cornbread", "hush-puppies"];


const simpleTiles = [
  { label: "Recipes", href: "/recipes", image: "/images/brisket.jpg" },
  { label: "Desserts", href: "/desserts", image: "/images/black-forest-cheesecake.jpg" },
  { label: "Wild Game", href: "/wild-game", image: "/images/jacobs-deer-roast.jpg" },
  { label: "Breads", href: "/breads", image: "/images/ember-buttermilk-biscuits.jpg" },
  { label: "Sides", href: "/recipes?protein=sides", image: "/images/mac-cheese.jpg" },
  { label: "Appetizers", href: "/appetizers", image: "/images/ember-redneck-egg-rolls.jpg" },
  { label: "Rubs", href: "/recipes?protein=rubs", image: "/images/ember-house-rub.jpg" },
  { label: "Sauces", href: "/recipes?protein=sauces", image: "/images/kc-sauce.jpg" },
  { label: "Tips", href: "/wisdom", image: "/images/ember-pulled-pork.jpg" },
  { label: "Bourbon", href: "/bourbon", image: "/images/ember-old-fashioned.jpg" },
  { label: "My Cooks", href: "/cooks", image: "/images/cherry-dr-pepper-turkey.jpg" },
];
const startHere = [
  { title: "Ember Pulled Pork", note: "The classic", href: "/recipes/ember-pulled-pork", image: "/images/ember-pulled-pork.jpg" },
  { title: "Central Texas Brisket", note: "Salt, pepper, post oak", href: "/recipes/central-texas-brisket", image: "/images/brisket.jpg" },
  { title: "Cherry Dr Pepper Turkey", note: "Kelly's signature", href: "/recipes/cherry-dr-pepper-turkey", image: "/images/cherry-dr-pepper-turkey.jpg" },
  { title: "Cherry Dr Pepper Ham", note: "Christmas ready", href: "/recipes/ember-cherry-dr-pepper-double-smoked-ham", image: "/images/ember-cherry-dr-pepper-double-smoked-ham.jpg" },
];

// Weekend Challenge (Kelly, Dec 27, 2026): one cook a week, cook it and share
// your results. To change next week's challenge, edit only this block.
const weekendChallenge = {
  week: "New Year's Week",
  title: "Ember Smoked Ham Hock Black-Eyed Peas",
  note: "Peas for luck on New Year's Day — simmered low with a smoked ham hock till creamy. Cornbread and greens alongside and that's the whole meal.",
  href: "/recipes/ember-smoked-ham-hock-black-eyed-peas",
  image: "/images/ember-smoked-ham-hock-black-eyed-peas.jpg",
};

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  // No doubled cards (Kelly, Dec 17): a recipe shows once on the homepage,
  // first section wins — Start Here copies stay, later repeats drop out.
  const seenSlugs = new Set(["ember-pulled-pork", "central-texas-brisket", "cherry-dr-pepper-turkey", "ember-cherry-dr-pepper-double-smoked-ham"]);
  const dedupe = <T extends { slug: string }>(list: (T | undefined | null)[]): T[] =>
    list.filter((r): r is T => {
      if (!r || seenSlugs.has(r.slug)) return false;
      seenSlugs.add(r.slug);
      return true;
    });
  const cards = dedupe(featured.map((s) => getRecipe(s)));
  const christmas = SHOW_CHRISTMAS ? dedupe(christmasSlugs.map((s) => getRecipe(s))).slice(0, 10) : [];
  const gameCards = dedupe(gameSlugs.map((s) => getRecipe(s))).slice(0, 4);
  const extraSides = dedupe(["cast-iron-green-beans", "mustard-potato-salad", "potlikker-collards", "memphis-bbq-spaghetti", "hush-puppies", "alabama-cheese-grits"].map((s) => getRecipe(s))).slice(0, 4);
  const breadCards = dedupe(breadSlugs.map((s) => getRecipe(s))).slice(0, 4);
  const extraSweet = dedupe(["banana-pudding", "texas-sheet-cake", "red-velvet-cake", "southern-pound-cake", "fried-peach-pies", "pecan-pralines"].map((s) => getRecipe(s))).slice(0, 4);
  const drinks = dedupe(drinksSlugs.map((s) => getRecipe(s))).slice(0, 6);
  const extraBottles = dedupe(house.map((s) => getRecipe(s))).slice(0, 4);
  return (
    <main id="top" className="relative">
      {/* Weathered store-wood backdrop, like the country store wall in the header picture */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <Image src="/images/homepage-wood-bg.jpg" alt="" fill sizes="100vw" className="object-cover contrast-[1.12]" />
        <div className="absolute inset-0 bg-ink/45" />
      </div>
      <section className="relative">
        {/* Country New Year hero (Kelly, Dec 29, 2026): manger saved for Christmas, not back on now. Country New Year table picture for a couple of days / a little while. */}
        <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-auto sm:h-[82vh] sm:min-h-[560px]">
          <Image src="/images/hero-new-year-country.jpg" alt="Country New Year table with smoked ham, black-eyed peas, greens and cornbread, offset smoker and string lights behind" fill priority sizes="100vw" className="object-cover object-center" />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink/75 via-ink/25 to-transparent" />
          <h1 className="sr-only">Smoke and Ember — free barbecue recipes</h1>
          <p className="absolute inset-x-0 bottom-0 px-4 pb-4 text-center font-display text-[15px] italic leading-snug text-cream [text-shadow:0_1px_8px_rgba(0,0,0,0.9)] sm:px-8 sm:pb-6 sm:text-2xl">Pull up a chair. Happy New Year.</p>
        </div>
        {/* Ask Smoke-Ember front and center (Kelly, Dec 29, 2026) */}
        <div className="relative bg-[#f3ead8] px-4 pt-5">
          <Link href="/ask" className="mx-auto block max-w-6xl rounded-3xl border-2 border-[#55663f] bg-[#fffaf0] p-5 text-center shadow-md sm:p-7">
            <span className="block font-display text-4xl font-extrabold text-ink sm:text-5xl">Ask Smoke-Ember</span>
            <span className="mt-2 block text-xl text-[#55663f]">How long? What temp? What wood? Tap here and ask.</span>
            <span className="mx-auto mt-4 block max-w-xl rounded-2xl border border-[#d8c9a8] bg-white px-4 py-4 text-left text-xl text-ink/60">How long for ribs?</span>
            <span className="mt-4 inline-block rounded-2xl bg-[#55663f] px-8 py-4 text-2xl font-extrabold text-white">Ask now →</span>
          </Link>
        </div>
        {/* New Year video under the hero (Kelly, Dec 27, 2026): Kristy's New Year video in the slot. */}
        <div className="relative bg-ink">
          <div className="relative mx-auto max-w-6xl px-4 py-6">
            <p className="text-xs uppercase tracking-[0.22em] text-ember">New Year at the pit</p>
            <h2 className="mt-2 font-display text-4xl italic text-cream glow-ember">Out with the old. In with the smoke!</h2>
            <div className="mt-4 rounded-3xl border border-ember/40 bg-ink px-2 py-4">
              <CountdownDailyVideo />
            </div>
          </div>
        </div>
        {/* Simple top (Kelly, Dec 17): search first, ten big picture tiles, Start here — so simple a child could use it. Everything else stays below. */}
        <div className="relative bg-[#f3ead8]">
          <div className="relative mx-auto max-w-6xl px-4 py-6">
            <h2 className="text-center font-display text-4xl font-bold text-ink sm:text-5xl">Smoke and Ember</h2>
            <p className="mt-2 text-center text-lg text-[#55663f]">Pull up a chair. {recipes.length} recipes, free.</p>
            <p className="mt-1 text-center text-base italic text-[#55663f]">Not everything here starts on the smoker — but you can smoke anything.</p>
            <HomeSearch />
            <nav aria-label="Main sections" className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {simpleTiles.map((t) => (
                <TrackedLink key={t.label} target={`tile_${t.label.toLowerCase().replace(/\s+/g, "_")}`} href={t.href} className="relative flex h-24 items-center justify-center overflow-hidden rounded-2xl shadow-sm sm:h-28">
                  <Image src={t.image} alt="" fill sizes="(max-width: 640px) 50vw, 320px" className="object-cover" />
                  <span aria-hidden className="absolute inset-0 bg-ink/45" />
                  <span className="relative px-2 text-center text-2xl font-extrabold text-white [text-shadow:0_2px_8px_rgba(0,0,0,0.9)]">{t.label}</span>
                </TrackedLink>
              ))}
            </nav>
            <TonightPick />
            {/* Weekend Challenge: one clean section, one cook a week. */}
            <section aria-label="Weekend Challenge" className="mt-6 overflow-hidden rounded-3xl border border-[#d8c9a8] bg-[#fffaf0] shadow-sm">
              <div className="grid sm:grid-cols-2">
                <TrackedLink target="weekend_challenge_photo" href={weekendChallenge.href} className="relative block aspect-[3/2] sm:aspect-auto sm:min-h-[280px]">
                  <Image src={weekendChallenge.image} alt={weekendChallenge.title} fill sizes="(max-width: 640px) 100vw, 560px" className="object-cover" />
                </TrackedLink>
                <div className="p-5 sm:p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#55663f]">Weekend Challenge · {weekendChallenge.week}</p>
                  <h3 className="mt-2 font-display text-3xl font-bold leading-tight text-ink">Cook this one with us</h3>
                  <p className="mt-2 text-lg font-bold text-ink">{weekendChallenge.title}</p>
                  <p className="mt-1 text-base leading-relaxed text-ink/75">{weekendChallenge.note}</p>
                  <ol className="mt-4 space-y-1 text-base font-semibold text-ink">
                    <li>1. Cook it this weekend.</li>
                    <li>2. Snap a picture of your plate.</li>
                    <li>3. Share it with us on Instagram or Facebook.</li>
                  </ol>
                  <p className="mt-4">
                    <TrackedLink target="weekend_challenge_recipe" href={weekendChallenge.href} className="inline-flex h-12 items-center rounded-full border border-[#5a6a4c] bg-[#6f7f5e] px-6 text-base font-bold text-cream shadow-sm hover:bg-[#5f6f50]">Cook the challenge →</TrackedLink>
                  </p>
                  <p className="mt-3 text-sm italic text-[#55663f]">A new challenge every week — pull up a chair and come back for the next one.</p>
                </div>
              </div>
            </section>
          </div>
        </div>
      {christmas.length > 0 && (
        <section id="christmas" className="relative scroll-mt-40 bg-ink">
          <div className="relative mx-auto max-w-6xl px-4 py-8">
            <h3 className="font-display text-3xl italic text-cream">Christmas recipes</h3>
            <p className="mt-2 max-w-xl text-parchment/85">Holiday cooks for the table — prime rib, Christmas sweets, and everything in between, all with a little smoke on it.</p>
            <div className="mt-4 grid gap-0 md:grid-cols-2">{christmas.map((r) => r && <RecipeCard key={r.slug} recipe={r} section="christmas" />)}</div>
            <p className="mt-4"><TrackedLink target="christmas_see_all" href="/christmas" className="text-sm font-semibold text-ember hover:text-ember-hot">See all Christmas recipes →</TrackedLink></p>
          </div>
        </section>
      )}
        <div className="relative bg-[#f3ead8]">
          <div className="relative mx-auto max-w-6xl px-4 py-6">
            <h3 className="font-display text-3xl font-bold text-ink">Start here</h3>
            <p className="mt-2"><TrackedLink target="calculator" href="/calculator" className="inline-flex h-11 items-center rounded-full border border-[#5a6a4c] bg-[#6f7f5e] px-5 text-sm font-semibold text-cream shadow-sm hover:bg-[#5f6f50]">Cook-Time Calculator — when to light the fire →</TrackedLink></p>
            <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {startHere.map((r) => (
                <TrackedLink key={r.href} target="start_here" href={r.href} className="overflow-hidden rounded-2xl border border-[#d8c9a8] bg-white shadow-sm">
                  <span className="relative block aspect-[3/2]">
                    <Image src={r.image} alt={r.title} fill sizes="(max-width: 640px) 50vw, 320px" className="object-cover" />
                  </span>
                  <span className="block p-3">
                    <span className="block text-base font-bold leading-snug text-ink sm:text-lg">{r.title}</span>
                    <span className="mt-1 block text-sm text-[#55663f]">{r.note}</span>
                  </span>
                </TrackedLink>
              ))}
            </div>
          </div>
        </div>
        <div className="relative bg-cream">
          <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-4 py-8 md:grid-cols-2">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-ember">The pit is lit</p>
              <p className="mt-3 font-display text-4xl italic leading-[1.05] text-ink sm:text-5xl">Pick how long you have.</p>
              <p className="mt-4 max-w-md text-lg text-ink/80">Smoke and Ember hands you a cook that actually fits tonight. {recipes.length} free barbecue recipes — pick one and cook it.</p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <TrackedLink target="see_all_recipes" href="/recipes" className="inline-flex h-11 items-center rounded-full border border-[#5a6a4c] bg-[#6f7f5e] font-semibold text-cream shadow-sm hover:bg-[#5f6f50] px-5 text-sm">See all recipes →</TrackedLink>
                <TrackedLink target="cooking_tips" href="/wisdom" className="text-sm font-semibold text-ink underline decoration-ember decoration-2 underline-offset-4">Cooking tips</TrackedLink>
                <TrackedLink target="cook_calculator" href="#calculator" className="inline-flex h-11 items-center rounded-full border border-[#5a6a4c] bg-[#6f7f5e] font-semibold text-cream shadow-sm hover:bg-[#5f6f50] px-5 text-sm">Cook calculator</TrackedLink>
              </div>
            </div>
            <div className="rounded-[30px] bg-ink shadow-2xl">
              <TonightPicker />
            </div>
          </div>
        </div>
      </section>
      <section className="relative overflow-hidden py-4">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <Image src="/images/featured-pits-bg.jpg" alt="" fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-cream/20" />
        </div>
        <div className="relative mx-auto max-w-6xl px-4">
          <p className="text-xs uppercase tracking-[0.22em] text-ink/70">The cook that sorts you out</p>
          <h2 className="mt-2 font-display text-4xl italic text-ink">Featured pits</h2>
          <div className="mt-3 grid gap-0 md:grid-cols-2">{cards.map((r) => r && <RecipeCard key={r.slug} recipe={r} section="featured" />)}</div>
        </div>
      </section>
      {/* Country barbecue backdrop (Kelly Jan 1, 2027): existing offset-smoker-at-dusk picture behind Pull up a chair, replacing the snowy Christmas banner. Sticky full-screen frame so the wide picture stays focused the whole way down instead of stretching/zooming over this tall section. No overflow-hidden on the wrapper — that breaks sticky. Christmas banner file kept in repo for next season. */}
      <div className="relative">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="sticky top-0 h-[100svh] overflow-hidden">
            <Image src="/images/pull-up-chair-country.jpg" alt="" fill sizes="100vw" className="object-cover object-center" />
            <div className="absolute inset-0 bg-gradient-to-b from-ink/45 via-ink/25 to-ink/55" />
            <div className="absolute inset-0 bg-gradient-to-r from-ink/40 via-transparent to-transparent" />
          </div>
        </div>
        <div className="relative">
      <section className="relative mx-auto max-w-6xl px-4 pt-8">
        <p className="text-xs uppercase tracking-[0.22em] text-subtle">What this is</p>
        <h2 className="mt-2 font-display text-4xl italic text-cream glow-ember">Pull up a chair.</h2>
        <p className="mt-3 max-w-3xl text-lg leading-8 text-parchment">I&apos;ve been smoking meat for 20 years, and as I get older I can&apos;t remember things like I used to — times, and how to do certain things. Even I need a gentle reminder from time to time. That&apos;s what this app is for. It&apos;s my notes, written down so I don&apos;t have to hold it all in my head. {recipes.length} free barbecue recipes — {recipes.length - desserts().length} pit cooks and {desserts().length} sweets — a cook calculator, cooking tips, and a little bluegrass while you cook — all in one place, for anybody who needs a reminder like I do.</p>
        <blockquote className="mt-6 max-w-3xl border-l-4 border-ember pl-5">
          <p className="font-display text-2xl italic leading-snug text-cream">“Ask 100 people how to barbecue and you&apos;ll get 100 different answers. And you know what? They&apos;re all right.”</p>
          <p className="mt-3 text-lg leading-8 text-parchment">Every cook&apos;s got their own way, their own rub, their own wood, their own temp. That&apos;s what makes barbecue what it is. It ain&apos;t set in stone, it&apos;s a beginning. Take what works for you, leave what don&apos;t, and cook it your way. That&apos;s how it&apos;s supposed to be.</p>
        </blockquote>
      </section>
      <section className="relative mx-auto max-w-6xl px-4 pt-6" aria-label="More in here">
        <nav aria-label="More" className="flex flex-wrap gap-x-5 gap-y-2 text-base font-semibold">
          <TrackedLink target="more_friends_family" href="/friends-and-family" className="text-cream underline decoration-ember decoration-2 underline-offset-4 hover:text-ember-hot">Friends &amp; Family</TrackedLink>
          <TrackedLink target="more_drinks" href="/drinks" className="text-cream underline decoration-ember decoration-2 underline-offset-4 hover:text-ember-hot">Drinks</TrackedLink>
          <TrackedLink target="more_bourbon" href="/bourbon" className="text-cream underline decoration-ember decoration-2 underline-offset-4 hover:text-ember-hot">Bourbon Country</TrackedLink>
          <TrackedLink target="more_gear_news" href="/gear" className="text-cream underline decoration-ember decoration-2 underline-offset-4 hover:text-ember-hot">Gear &amp; News — charcoal, smokers, tools</TrackedLink>
          <TrackedLink target="more_cook_calculator" href="#calculator" className="text-cream underline decoration-ember decoration-2 underline-offset-4 hover:text-ember-hot">Cook calculator</TrackedLink>
          <TrackedLink target="more_tonight_picker" href="#top" className="text-cream underline decoration-ember decoration-2 underline-offset-4 hover:text-ember-hot">Tonight picker</TrackedLink>
          <TrackedLink target="more_competitions" href="/competitions" className="text-cream underline decoration-ember decoration-2 underline-offset-4 hover:text-ember-hot">Competitions</TrackedLink>
          <TrackedLink target="more_temp_chart" href="/temp-chart" className="text-cream underline decoration-ember decoration-2 underline-offset-4 hover:text-ember-hot">Temperature chart</TrackedLink>
        </nav>
      </section>
      <CookCalculator />
      <InstallBanner />
        {/* Countdown intro + Santa testimonial moved to /videos Dec 27, 2026 (Kelly), saved for next year. */}
        </div>
      </div>

      <section className="relative overflow-hidden py-4">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <Image src="/images/regional-bg-route66.jpg" alt="" fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-cream/20" />
        </div>
        <div className="relative mx-auto max-w-6xl px-4">
          <p className="text-xs uppercase tracking-[0.22em] text-ink/70">The map</p>
          <h2 className="mt-2 font-display text-4xl italic text-ink">Regional flavors</h2>
          <div className="mt-3 grid gap-0 sm:grid-cols-2 lg:grid-cols-3">{Object.entries(regionCopy).map(([id, meta]) => (
            <Link key={id} href={`/recipes?region=${id}`} className="overflow-hidden rounded-2xl border border-white/5">
              <div className="relative h-36"><Image src={meta.image} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-ink to-transparent" /><div className="absolute bottom-3 left-3 right-3"><h3 className="font-display text-2xl italic text-cream">{meta.label}</h3><p className="text-sm text-parchment/85">{meta.line}</p></div></div>
            </Link>
          ))}</div>
        </div>
      </section>
      <section className="relative border-y border-white/5 bg-bark/85 py-4">
        <div className="mx-auto grid max-w-6xl gap-4 px-4 lg:grid-cols-3">
          {quotes.map((q) => (
            <Link key={q.slug} href={`/wisdom/${q.slug}`} className="group">
              <blockquote className="font-display text-2xl italic text-[#44543a] group-hover:text-[#33452c]">“{q.text}”</blockquote>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#44543a]">Fire school</p>
            </Link>
          ))}
        </div>
      </section>
      <section id="wild-game" className="relative scroll-mt-40 overflow-hidden pb-2 pt-4">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <Image src="/images/woods-to-pit-bg.jpg" alt="" fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-cream/20" />
        </div>
        <div className="relative mx-auto max-w-6xl px-4">
        <div className="flex items-end justify-between gap-4"><div><p className="text-xs uppercase tracking-[0.22em] text-ink/70">Wild game</p><h2 className="mt-2 font-display text-4xl italic text-ink">From the woods to the pit</h2></div><TrackedLink target="all_game" href="/wild-game" className="rounded-full bg-cream px-3 py-1 text-sm font-semibold text-ink hover:text-ember">All game →</TrackedLink></div>
        <div className="mt-3 grid gap-0 sm:grid-cols-2 lg:grid-cols-3">{gameCards.map((r) => r && <RecipeCard key={r.slug} recipe={r} section="wild_game" />)}</div>
        </div>
      </section>
      <section id="sides" className="relative scroll-mt-40 overflow-hidden py-6 text-ink">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <Image src="/images/plate-around-meat-bg.jpg" alt="" fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-cream/20" />
        </div>
        <div className="relative mx-auto max-w-6xl px-4">
        <div className="flex items-end justify-between gap-4"><div className="rounded-2xl bg-cream/85 px-4 py-3"><p className="text-xs uppercase tracking-[0.22em] text-ink/70">Pitmaster sides</p><h2 className="mt-2 font-display text-4xl italic text-ink">The plate around the meat</h2></div><TrackedLink target="all_sides" href="/recipes?protein=sides" className="rounded-full bg-cream px-3 py-1 text-sm font-semibold text-ink hover:text-ember">All sides →</TrackedLink></div>
        <div className="mt-3 grid gap-0 sm:grid-cols-2 lg:grid-cols-3">{(extraSides.length ? extraSides : sides().slice(0,6)).map((r) => r && <RecipeCard key={r.slug} recipe={r} section="sides" />)}</div>
        </div>
      </section>
      <section id="breads" className="scroll-mt-40 bg-[#e9d8b4] py-6 text-ink">
        <div className="mx-auto max-w-6xl px-4">
        <div className="flex items-end justify-between gap-4"><div><p className="text-xs uppercase tracking-[0.22em] text-ink/70">Breads &amp; biscuits</p><h2 className="mt-2 font-display text-4xl italic text-ink">Bread for the table</h2></div><TrackedLink target="all_breads" href="/breads" className="text-sm font-semibold text-[#55663f] hover:text-ember">All breads →</TrackedLink></div>
        <div className="mt-3 grid gap-0 sm:grid-cols-2 lg:grid-cols-3">{breadCards.map((r) => r && <RecipeCard key={r.slug} recipe={r} section="breads" />)}</div>
        </div>
      </section>
      <section id="desserts" className="scroll-mt-40 bg-[#f3ead8] py-6 text-ink">
        <div className="mx-auto max-w-6xl px-4">
        <div className="flex items-end justify-between gap-4"><div><p className="text-xs uppercase tracking-[0.22em] text-ink/70">Southern desserts</p><h2 className="mt-2 font-display text-4xl italic text-ink">Close the plate</h2></div><TrackedLink target="all_desserts" href="/desserts" className="text-sm font-semibold text-[#55663f] hover:text-ember">All desserts →</TrackedLink></div>
        <div className="mt-3 grid gap-0 sm:grid-cols-2 lg:grid-cols-3">{(extraSweet.length ? extraSweet : desserts().slice(0,6)).map((r) => r && <RecipeCard key={r.slug} recipe={r} section="desserts" />)}</div>
        </div>
      </section>
      <section id="drinks" className="scroll-mt-40 bg-[#e9d8b4] py-6 text-ink">
        <div className="mx-auto max-w-6xl px-4">
        <div className="flex items-end justify-between gap-4"><div><p className="text-xs uppercase tracking-[0.22em] text-ink/70">Something to drink</p><h2 className="mt-2 font-display text-4xl italic text-ink">Drinks</h2></div><TrackedLink target="all_drinks" href="/drinks" className="text-sm font-semibold text-[#55663f] hover:text-ember">All drinks →</TrackedLink></div>
        <div className="mt-3 grid gap-0 sm:grid-cols-2 lg:grid-cols-3">{drinks.map((r) => r && <RecipeCard key={r.slug} recipe={r} section="drinks" />)}</div>
        </div>
      </section>
      <section id="rubs" className="scroll-mt-40 bg-[#f3ead8] py-6 text-ink">
        <div className="mx-auto max-w-6xl px-4">
        <div className="flex items-end justify-between gap-4"><div><p className="text-xs uppercase tracking-[0.22em] text-ink/70">House bottles</p><h2 className="mt-2 font-display text-4xl italic text-ink">Rubs and sauces</h2></div><div className="flex gap-4"><TrackedLink target="all_rubs" href="/recipes?protein=rubs" className="text-sm font-semibold text-[#55663f] hover:text-ember">All rubs →</TrackedLink><TrackedLink target="all_sauces" href="/recipes?protein=sauces" className="text-sm font-semibold text-[#55663f] hover:text-ember">All sauces →</TrackedLink></div></div>
        <div className="mt-3 grid gap-0 sm:grid-cols-2 lg:grid-cols-3">{(extraBottles.length ? extraBottles : pantry().slice(0,6)).map((r) => r && <RecipeCard key={r.slug} recipe={r} section="rubs_sauces" />)}</div>
        </div>
      </section>
      <section className="scroll-mt-40 bg-[#e9d8b4] py-6 text-ink">
        <div className="mx-auto max-w-6xl px-4">
        <p className="text-xs uppercase tracking-[0.22em] text-ink/70">Fire school</p>
        <h2 className="mt-2 font-display text-4xl italic text-ink">Notes from the pit</h2>
        <div className="mt-3 grid gap-0 md:grid-cols-2">{wisdom.slice(0, 6).map((w) => (
          <Link key={w.slug} href={`/wisdom/${w.slug}`} className="group overflow-hidden rounded-2xl border border-[#b89a6a] bg-bark hover:border-ember/40">
            <div className="relative h-36">
              <Image src={w.image} alt="" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
            </div>
            <div className="p-5">
              <p className="text-[11px] uppercase tracking-[0.18em] text-ember">{w.kicker}</p>
              <h3 className="mt-1 font-display text-2xl group-hover:text-ember-hot">{w.title}</h3>
              <p className="mt-2 text-sm text-parchment/80">{w.summary}</p>
            </div>
          </Link>
        ))}</div>
        <p className="mt-6 text-sm text-ink/70">{recipes.length} original cooks. No invented plates.</p>
        </div>
      </section>
      <section className="scroll-mt-40 bg-[#f3ead8] py-6 text-ink">
        <div className="mx-auto max-w-6xl px-4">
        <Link href="/competitions" className="group relative block overflow-hidden rounded-2xl border border-[#b89a6a] hover:border-ember/40">
          <div className="relative h-44 sm:h-56">
            <Image src="/images/competitions-header.jpg" alt="BBQ competition with smokers and trophies" fill sizes="100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />
          </div>
          <div className="absolute inset-x-0 bottom-0 p-5">
            <p className="text-[11px] uppercase tracking-[0.18em] text-ember">Hit the road</p>
            <h2 className="mt-1 font-display text-3xl italic text-cream group-hover:text-ember-hot">Competition Calendar</h2>
            <p className="mt-1 text-sm text-parchment/80">KCBS and MBN cook-offs across the South, Texas to Virginia — updated monthly.</p>
          </div>
        </Link>
        </div>
      </section>
      <section className="scroll-mt-40 bg-[#e9d8b4] py-6 text-ink">
        <div className="mx-auto max-w-6xl px-4">
        <Link href="/cooks" className="group block overflow-hidden rounded-2xl border border-ember/30 bg-bark hover:border-ember/60">
          <div className="p-5 sm:p-6">
            <p className="text-[11px] uppercase tracking-[0.18em] text-ember">New</p>
            <h2 className="mt-1 font-display text-3xl italic text-cream group-hover:text-ember-hot">My Cooks Notebook</h2>
            <p className="mt-1 text-sm text-parchment/80">Track your cooks — running timer, timestamped notes, temps, wraps — and keep profiles of your cookers with their hot zones and quirks. Lives on your device.</p>
          </div>
        </Link>
        </div>
      </section>
      <section className="scroll-mt-40 bg-[#f3ead8] py-6 text-ink">
        <div className="mx-auto max-w-6xl px-4">
        <div className="overflow-hidden rounded-2xl border border-ember/30 bg-bark p-6 text-center sm:p-8">
          <p className="text-xs uppercase tracking-[0.22em] text-ember">Keep cooking</p>
          <h2 className="mt-2 font-display text-3xl italic text-cream text-ink">Hungry for the next one?</h2>
          <p className="mx-auto mt-2 max-w-xl text-parchment/85">{recipes.length} free barbecue recipes in the book — pick another cook, or save one for later and come back to it.</p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <TrackedLink target="browse_all_recipes" href="/recipes" className="inline-flex h-11 items-center rounded-full border border-[#5f6f50] bg-[#f3ead8] font-semibold text-ink shadow-sm hover:bg-[#e9d8b4] px-5 text-sm">Browse all recipes →</TrackedLink>
            <TrackedLink target="saved_recipes" href="/saved" className="inline-flex h-11 items-center rounded-full border border-[#5f6f50] bg-[#f3ead8] font-semibold text-ink shadow-sm hover:bg-[#e9d8b4] px-5 text-sm">My saved recipes</TrackedLink>
          </div>
        </div>
        </div>
      </section>
    </main>
  );
}
