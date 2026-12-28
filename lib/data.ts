import recipes0 from "@/data/chunks/recipes-00.json";
import recipes1 from "@/data/chunks/recipes-01.json";
import recipes2 from "@/data/chunks/recipes-02.json";
import recipes3 from "@/data/chunks/recipes-03.json";
import recipes4 from "@/data/chunks/recipes-04.json";
import recipes5 from "@/data/chunks/recipes-05.json";
import recipes6 from "@/data/chunks/recipes-06.json";
import recipes7 from "@/data/chunks/recipes-07.json";
import recipes8 from "@/data/chunks/recipes-08.json";
import recipes9 from "@/data/chunks/recipes-09.json";
import recipes10 from "@/data/chunks/recipes-10.json";
import recipes11 from "@/data/chunks/recipes-11.json";
import recipes12 from "@/data/chunks/recipes-12.json";
import recipes13 from "@/data/chunks/recipes-13.json";
import recipes14 from "@/data/chunks/recipes-14.json";
import recipes15 from "@/data/chunks/recipes-15.json";
import recipes16 from "@/data/chunks/recipes-16.json";
import recipes17 from "@/data/chunks/recipes-17.json";
import recipes18 from "@/data/chunks/recipes-18.json";
import recipes19 from "@/data/chunks/recipes-19.json";
import recipes20 from "@/data/chunks/recipes-20.json";
import recipes21 from "@/data/chunks/recipes-21.json";
import recipes22 from "@/data/chunks/recipes-22.json";
import extrasJson from "@/data/extras.json";
import wisdomJson from "@/data/wisdom.json";
import type { Recipe, Wisdom } from "./types";

const extras = extrasJson as Recipe[];

export const recipes = [
  ...recipes0, ...recipes1, ...recipes2, ...recipes3, ...recipes4,
  ...recipes5, ...recipes6, ...recipes7, ...recipes8, ...recipes9,
  ...recipes10, ...recipes11, ...recipes12, ...recipes13, ...recipes14,
  ...recipes15, ...recipes16, ...recipes17, ...recipes18, ...recipes19,
  ...recipes20, ...recipes21, ...recipes22,
  ...extras,
].filter((r, i, arr) => arr.findIndex((x) => x.slug === r.slug) === i) as Recipe[];
export const wisdom = wisdomJson as Wisdom[];

export const proteins = [
  "all","beef","desserts","fish","game","gator","lamb","mutton","pork","poultry","rubs","sauces","sausage","sides","venison",
] as const;

export const regionCopy: Record<string, { label: string; line: string; image: string }> = {
  texas: { label: "Texas", line: "Salt, pepper, post oak. The meat is the sauce.", image: "/images/brisket.jpg" },
  "kansas-city": { label: "Kansas City", line: "Burnt ends, molasses, a bottle on the table.", image: "/images/kc-ribs.jpg" },
  kentucky: { label: "Kentucky", line: "Black sauce. Mutton if you can get it.", image: "/images/owensboro-dip.jpg" },
  mississippi: { label: "Mississippi", line: "Sweet tomato in the Delta. Gator when you can get it.", image: "/images/mississippi-sweet-ribs.jpg" },
  florida: { label: "Florida", line: "Sweet tomato, a squeeze of orange.", image: "/images/florida-sweet-ribs.jpg" },
  georgia: { label: "Georgia", line: "Championship pork. Inject, wrap, pull.", image: "/images/championship-pulled-pork.jpg" },
  backyard: { label: "Backyard", line: "Home pit classics. No passport required.", image: "/images/hero-bbq-pitrow-v2.jpg" },
  california: { label: "California", line: "Baja fish tacos, tri-tip, and coastal smoke.", image: "/images/smoked-baja-fish-tacos.jpg" },
  amish: { label: "Amish Country", line: "Simple, hearty cooking from the Amish settlements.", image: "/images/ember-shoofly-pie.jpg" },
  southern: { label: "Southern", line: "Down-home cooks from across the South.", image: "/images/ember-ham-salad.jpg" },
  carolina: { label: "Carolina", line: "Vinegar, mustard, and whole hog.", image: "/images/pork-injection.jpg" },
  louisiana: { label: "Louisiana", line: "Cajun and Creole smoke from the bayou.", image: "/images/ember-smoked-turkey-breast.jpg" },
  memphis: { label: "Memphis", line: "Dry rub, sweet sauce, and ribs done right.", image: "/images/bbq-spaghetti.jpg" },
  alabama: { label: "Alabama", line: "White sauce, smoked chicken, and Gulf flavor.", image: "/images/white-sauce.jpg" },
  appalachia: { label: "Appalachia", line: "Mountain cooking, smoke, and cast iron.", image: "/images/ember-soup-beans-cornbread.jpg" },
  pacific: { label: "Pacific", line: "Island smoke and coastal flavor.", image: "/images/pnw-salmon-rub.jpg" },
  southwest: { label: "Southwest", line: "Chile, smoke, and desert heat.", image: "/images/hatch-rub.jpg" },
  maryland: { label: "Maryland", line: "Chesapeake smoke and old-school flavor.", image: "/images/pulled-venison.jpg" },
  chicago: { label: "Chicago", line: "City smoke with a Southern heart.", image: "/images/chicago-sauce.jpg" },
  hawaii: { label: "Hawaii", line: "Island smoke, sweet and slow.", image: "/images/hawaiian-shish-kebabs.jpg" },
  pittsburgh: { label: "Pittsburgh", line: "Steel-town smoke and hearty plates.", image: "/images/pitt-style-amber-ham.jpg" },
};

export function getRecipe(slug: string) { return recipes.find((r) => r.slug === slug); }
export function getWisdom(slug: string) { return wisdom.find((w) => w.slug === slug); }
export function desserts() { return recipes.filter((r) => r.protein === "desserts"); }
export function sides() { return recipes.filter((r) => r.protein === "sides"); }
export function pantry() { return recipes.filter((r) => r.protein === "rubs" || r.protein === "sauces"); }

export function formatHours(h: { min: number; max: number }) {
  const fmt = (n: number) => (n < 1 ? `${Math.round(n * 60)} min` : String(n).replace(/\.0$/, ""));
  if (h.min === h.max) return h.min < 1 ? fmt(h.min) : `${fmt(h.min)} hrs`;
  if (h.max < 1) return `${Math.round(h.min * 60)}–${Math.round(h.max * 60)} min`;
  return `${fmt(h.min)}–${fmt(h.max)} hrs`;
}

export function difficultyLabel(d: string) {
  if (d === "weeknight") return "Weeknight";
  if (d === "weekend") return "Weekend cook";
  if (d === "all-day") return "All-day pit";
  return d;
}

export function regionLabel(r: string) { return regionCopy[r]?.label || (r.charAt(0).toUpperCase() + r.slice(1)); }

export function related(recipe: Recipe, n = 3) {
  return recipes.filter((r) => r.slug !== recipe.slug && (r.region === recipe.region || r.protein === recipe.protein)).slice(0, n);
}


// ---- Forgiving search -------------------------------------------------
// People type "rib", "chicken wing", "pea", "brisk", "deer", "bbq" or
// misspell a word, and still expect to find the cook. So search matches
// word by word (any order), allows partial words, plurals, synonyms
// (chicken/poultry, deer/venison, gator/alligator...), ingredients and
// protein, and small typos. Results come back ranked: title hits first,
// then protein/ingredients, then summary/story mentions.
const SEARCH_SYNONYMS: Record<string, string[]> = {
  poultry: ["chicken", "turkey", "duck"],
  deer: ["venison"], venison: ["deer"],
  gator: ["alligator"], alligator: ["gator"],
  hog: ["pork"], pig: ["pork"], swine: ["pork"], pork: ["hog"],
  cow: ["beef"], beef: ["steak"],
  butt: ["shoulder"], shoulder: ["butt", "picnic"],
  bbq: ["barbecue", "barbeque"], barbecue: ["bbq"], barbeque: ["bbq", "barbecue"],
  tater: ["potato"], taters: ["potato", "potatoes"], spud: ["potato"],
  slaw: ["coleslaw"], coleslaw: ["slaw"],
  mac: ["macaroni"], macaroni: ["mac"],
  seafood: ["fish", "shrimp", "crab", "oyster", "catfish"],
  seasoning: ["rub"], rub: ["seasoning"],
  sauce: ["glaze"], glaze: ["sauce"],
  brat: ["bratwurst", "sausage"],
  jalapeno: ["jalapenos"], peppers: ["pepper"],
  greens: ["collard", "turnip", "mustard"],
  collard: ["greens"], collards: ["greens"],
  beans: ["bean"], peas: ["pea"],
  shrimp: ["prawn"], crab: ["crabmeat"],
  lamb: ["mutton"], mutton: ["lamb"],
  steak: ["beef"], burger: ["hamburger"], hamburger: ["burger"],
  fries: ["french", "fries", "potato"],
  spicy: ["hot", "cajun", "pepper"],
  cajun: ["creole", "louisiana"], creole: ["cajun", "louisiana"],
  texas: ["texan"], kansas: ["kc"], kc: ["kansas"],
  breakfast: ["bacon", "sausage", "egg", "eggs", "biscuit", "biscuits"],
  kid: ["kids", "children"], kids: ["kid"],
};
// One typed word that is really two: both parts must match (or the
// compound itself, as in a title that says "Cornbread").
const SEARCH_COMPOUNDS: Record<string, string[]> = {
  blackeyed: ["black", "eyed"], blackeye: ["black", "eyed"],
  cornbread: ["corn", "bread"],
  hushpuppy: ["hush", "puppy"], hushpuppies: ["hush", "puppies"],
  babyback: ["baby", "back"], hotdog: ["hot", "dog"],
};
const SEARCH_STOP = new Set(["the", "a", "an", "and", "with", "for", "of", "in", "on", "to", "recipe", "recipes", "ember", "smoke", "smoked", "style", "homemade"]);

function searchNorm(s: string) {
  return (s ?? "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
}
function searchStem(w: string) {
  if (w.length > 4 && w.endsWith("ies")) return w.slice(0, -3) + "y";
  if (w.length > 3 && w.endsWith("es") && !w.endsWith("ss")) return w.slice(0, -2);
  if (w.length > 3 && w.endsWith("s") && !w.endsWith("ss")) return w.slice(0, -1);
  return w;
}
function searchTokens(s: string) {
  return searchNorm(s).split(" ").filter(Boolean);
}
function editDistance(a: string, b: string, cap: number) {
  if (Math.abs(a.length - b.length) > cap) return cap + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    let best = i;
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      best = Math.min(best, cur[j]);
    }
    if (best > cap) return cap + 1;
    prev = cur;
  }
  return prev[b.length];
}
// How well one query word matches one field word: 0 = no match.
function wordMatch(q: string, w: string) {
  if (q === "butt" && w.startsWith("butter")) return 0;
  if (q === w) return 1;
  if (searchStem(q) === searchStem(w)) return 0.95;
  if (q.length >= 3 && w.startsWith(q)) return 0.8;
  if (q.length >= 4 && w.includes(q)) return 0.55;
  if (q.length >= 4 && q[0] === w[0]) {
    const cap = q.length >= 7 ? 2 : 1;
    const d = editDistance(q, w, cap);
    if (d <= cap) return d === 1 ? 0.6 : 0.45;
  }
  return 0;
}
// Index: word -> best field weight it appears at. Title 10, slug 8,
// protein/region 7, ingredients 5, summary 4, wood 3, story 1.5.
const searchIndexCache = new WeakMap<Recipe, Map<string, number>>();
function searchIndex(r: Recipe): Map<string, number> {
  const hit = searchIndexCache.get(r);
  if (hit) return hit;
  const ingredientText = (r.ingredients ?? [])
    .map((g) => (typeof g === "string" ? g : `${g.group ?? ""} ${(g.items ?? []).join(" ")}`))
    .join(" ");
  const fields: Array<[number, string]> = [
    [10, r.title ?? ""],
    [8, (r.slug ?? "").replace(/-/g, " ")],
    [7, `${r.protein ?? ""} ${r.region ?? ""}`],
    [5, ingredientText],
    [4, r.summary ?? ""],
    [3, r.wood ?? ""],
    [1.5, r.story ?? ""],
  ];
  const index = new Map<string, number>();
  for (const [weight, text] of fields) {
    for (const w of searchTokens(text)) {
      if ((index.get(w) ?? 0) < weight) index.set(w, weight);
    }
  }
  searchIndexCache.set(r, index);
  return index;
}
// Best score for one query word against a recipe. Synonym, substring and
// typo matches only count in strong fields (title/slug/protein, plus
// ingredients for typos) so "tater" does not drag in every recipe that
// mentions potato in passing; exact and partial words count anywhere.
function tokenScore(index: Map<string, number>, q: string) {
  const variants = [q, ...(SEARCH_SYNONYMS[q] ?? []), ...(SEARCH_SYNONYMS[searchStem(q)] ?? [])];
  let best = 0;
  // forEach, not for-of: the project compiles to ES5, where iterating a
  // Map with for-of is a build error (TS2802).
  index.forEach((weight, w) => {
    for (let v = 0; v < variants.length; v++) {
      const m = wordMatch(variants[v], w);
      if (m === 0) continue;
      const isSynonym = v > 0;
      const isFuzzyOrSubstring = m <= 0.6;
      if (isSynonym && weight < 7) continue;
      if (isFuzzyOrSubstring && weight < 5) continue;
      const score = weight * m * (isSynonym ? 0.85 : 1);
      if (score > best) best = score;
    }
  });
  return best;
}
// Score a recipe against a query. Every query word (after dropping filler
// like "smoked"/"recipe") must match somewhere — exactly, as a partial
// word, as a synonym, or with a small typo — or the recipe is out.
// Returns 0 for no match; higher is a better match.
export function searchScore(r: Recipe, rawQ: string) {
  let qtokens = searchTokens(rawQ).filter((t) => !SEARCH_STOP.has(t));
  if (qtokens.length === 0) qtokens = searchTokens(rawQ);
  if (qtokens.length === 0) return 0;
  const index = searchIndex(r);
  let total = 0;
  for (const q of qtokens) {
    let best = tokenScore(index, q);
    const parts = SEARCH_COMPOUNDS[q];
    if (parts) {
      let partTotal = 0;
      let allParts = true;
      for (const part of parts) {
        const ps = tokenScore(index, part);
        if (ps === 0) { allParts = false; break; }
        partTotal += ps;
      }
      if (allParts) best = Math.max(best, partTotal * 0.9);
    }
    if (best === 0) return 0;
    total += best;
  }
  // Whole-phrase bonus, whole words only ("pea" must not bonus "Peach").
  const phrase = ` ${searchNorm(rawQ)} `;
  const title = ` ${searchNorm(r.title ?? "")} `;
  if (phrase.trim() && title.includes(phrase)) total += 25;
  if (phrase.trim() && title.startsWith(phrase)) total += 10;
  return total;
}

export function filterRecipes(
  opts: { protein?: string; time?: string; q?: string; includeDesserts?: boolean },
  source: Recipe[] = recipes
) {
  let list = source.slice();
  if (!opts.includeDesserts) list = list.filter((r) => r.protein !== "desserts");
  if (opts.protein && opts.protein !== "all") {
    if (opts.protein === "game") {
      const extraGame = ["smoked-duck", "smoked-frog-legs"];
      list = list.filter((r) => r.protein === "venison" || r.protein === "gator" || r.protein === "game" || extraGame.includes(r.slug));
    } else if (opts.protein === "poultry") {
      const mentionsBird = (r: Recipe) => /\b(turkey|chicken|duck)\b/i.test(r.title ?? "");
      list = list.filter((r) => r.protein === "poultry" || mentionsBird(r));
    } else {
      list = list.filter((r) => r.protein === opts.protein);
    }
  }
  if (opts.time === "2h") list = list.filter((r) => r.hours.max <= 2.5);
  if (opts.time === "afternoon") list = list.filter((r) => r.hours.max > 2.5 && r.hours.max <= 8);
  if (opts.time === "all-day") list = list.filter((r) => r.hours.min >= 8 || r.hours.max > 8);
  if (opts.q && opts.q.trim()) {
    const q = opts.q;
    list = list
      .map((r) => ({ r, s: searchScore(r, q) }))
      .filter((x) => x.s > 0)
      .sort((a, b) => b.s - a.s || a.r.title.localeCompare(b.r.title))
      .map((x) => x.r);
  }
  return list;
}

export function img(path: string) {
  if (!path) return "/images/brisket.jpg";
  if (path.startsWith("http")) return path;
  return path.startsWith("/") ? path : `/${path}`;
}

// Rank search results best-first using the forgiving search score:
// title hits first, then protein/ingredients, then summary/story.
export function rankByTitleMatch(list: Recipe[], q: string) {
  const query = q.trim();
  if (!query) return list.slice().sort((a, b) => a.title.localeCompare(b.title));
  return list
    .map((r) => ({ r, s: searchScore(r, query) }))
    .sort((a, b) => b.s - a.s || a.r.title.localeCompare(b.r.title))
    .map((x) => x.r);
}

// Next recipe in the book after this one (wraps back to the start).
export function nextRecipe(recipe: Recipe) {
  const i = recipes.findIndex((r) => r.slug === recipe.slug);
  if (i < 0) return recipes[0];
  return recipes[(i + 1) % recipes.length];
}

// Drinks file under protein "sides" — tell them apart from food sides by
// the title, so a plate can offer one of each.
const DRINK_WORDS = /\b(punch|tea|lemonade|toddy|cider|floats?|cocoa|hot chocolate|eggnog|cooler|mojito|sangria|spritzer|milkshake|coffee|latte|mocha)\b/i;
export function isDrink(r: Recipe) {
  return DRINK_WORDS.test(r.title ?? "");
}

// A plate for this recipe: one side, one drink, one dessert. The picks are
// picked from the recipe's own slug, so the same recipe always suggests the
// same plate — and never the recipe itself.
function hashPick(list: Recipe[], salt: string, excludeSlug: string) {
  const pool = list.filter((r) => r.slug !== excludeSlug);
  if (pool.length === 0) return null;
  let h = 0;
  const s = `${salt}:${excludeSlug}`;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return pool[h % pool.length];
}

export function serveWith(recipe: Recipe) {
  const allSides = sides();
  const drinkPool = allSides.filter(isDrink);
  const sidePool = allSides.filter((r) => !isDrink(r));
  return {
    side: hashPick(sidePool, "side", recipe.slug),
    drink: hashPick(drinkPool, "drink", recipe.slug),
    dessert: hashPick(desserts(), "dessert", recipe.slug),
  };
}
