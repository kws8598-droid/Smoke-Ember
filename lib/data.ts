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
  if (opts.q) {
    const q = opts.q.toLowerCase();
    list = list.filter((r) =>
      (r.title ?? "").toLowerCase().includes(q) || (r.summary ?? "").toLowerCase().includes(q) || (r.story ?? "").toLowerCase().includes(q) ||
      (r.region ?? "").includes(q) || (r.protein ?? "").includes(q) || (r.wood ?? "").toLowerCase().includes(q)
    );
  }
  return list;
}

export function img(path: string) {
  if (!path) return "/images/brisket.jpg";
  if (path.startsWith("http")) return path;
  return path.startsWith("/") ? path : `/${path}`;
}

// Rank search results so an exact title match comes first: title starts
// with the query, then title contains it, then everything else that
// matched (summary, story, wood...), alphabetical inside each group.
export function rankByTitleMatch(list: Recipe[], q: string) {
  const query = q.trim().toLowerCase();
  if (!query) return list.slice().sort((a, b) => a.title.localeCompare(b.title));
  const score = (r: Recipe) => {
    const t = (r.title ?? "").toLowerCase();
    if (t === query) return 4;
    if (t.startsWith(query)) return 3;
    if (t.includes(query)) return 2;
    return 1;
  };
  return list.slice().sort((a, b) => score(b) - score(a) || a.title.localeCompare(b.title));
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
