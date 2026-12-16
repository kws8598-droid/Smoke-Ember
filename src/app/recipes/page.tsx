"use client";
import { useEffect, useMemo, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import BackButton from "@/components/BackButton";
import RecipeCard from "@/components/RecipeCard";
import { filterRecipes, proteins, rankByTitleMatch, regionCopy } from "@/lib/data";
import { useLiveCatalog } from "@/components/LiveCatalog";
import DeerForecast from "@/components/DeerForecast";
import FishingForecast from "@/components/FishingForecast";
function RecipesInner() {
  const router = useRouter();
  const params = useSearchParams();
  const [protein, setProtein] = useState(params.get("protein") || "all");
  const [region, setRegion] = useState(params.get("region") || "all");
  const [q, setQ] = useState(params.get("q") || "");
  const [time, setTime] = useState("all");
  const [showFilters, setShowFilters] = useState(() => {
    const p = params.get("protein");
    const r = params.get("region");
    return (p !== null && p !== "all") || (r !== null && r !== "all");
  });
  useEffect(() => {
    if (params.get("protein") === "desserts") {
      router.push("/desserts");
      return;
    }
    setProtein(params.get("protein") || "all");
    setRegion(params.get("region") || "all");
    setQ(params.get("q") || "");
  }, [params, router]);
  useEffect(() => {
    document.body.classList.toggle("theme-venison", protein === "venison");
    document.body.classList.toggle("theme-fish", protein === "fish");
    document.body.classList.toggle("theme-pork", protein === "pork");
    document.body.classList.toggle("theme-beef", protein === "beef");
    // poultry camp
    document.body.classList.toggle("theme-poultry", protein === "poultry");
    document.body.classList.toggle("theme-mutton", protein === "mutton");
    document.body.classList.toggle("theme-sauces", protein === "sauces");
    return () => {
      document.body.classList.remove("theme-venison");
      document.body.classList.remove("theme-fish");
      document.body.classList.remove("theme-pork");
      document.body.classList.remove("theme-beef");
      document.body.classList.remove("theme-poultry");
      document.body.classList.remove("theme-mutton");
      document.body.classList.remove("theme-sauces");
    };
  }, [protein]);
  function replaceFilters(nextProtein: string, nextRegion: string) {
    const next = new URLSearchParams(params.toString());
    if (!nextProtein || nextProtein === "all") next.delete("protein");
    else next.set("protein", nextProtein);
    if (!nextRegion || nextRegion === "all") next.delete("region");
    else next.set("region", nextRegion);
    const qs = next.toString();
    router.replace(qs ? `/recipes?${qs}` : "/recipes", { scroll: false });
  }
  function selectProtein(nextProtein: string) {
    if (nextProtein === "desserts") {
      router.push("/desserts");
      return;
    }
    setProtein(nextProtein);
    replaceFilters(nextProtein, region);
  }
  function selectRegion(nextRegion: string) {
    setRegion(nextRegion);
    replaceFilters(protein, nextRegion);
  }
  const { recipes: liveRecipes } = useLiveCatalog();
  const totalRecipes = liveRecipes.length;
  const dessertCount = liveRecipes.filter((r) => r.protein === "desserts").length;
  const cookCount = totalRecipes - dessertCount;
  const filtersActive = protein !== "all" || region !== "all" || time !== "all" || q.trim() !== "";
  const activeFilters = [
    protein !== "all" ? (protein === "game" ? "Wild Game" : protein) : null,
    region !== "all" ? regionCopy[region]?.label ?? region : null,
    time !== "all" ? (time === "2h" ? "2 hours" : time === "afternoon" ? "Afternoon" : "All day") : null,
  ].filter((x): x is string => x !== null);
  const list = useMemo(() => {
    let rows = filterRecipes({ protein, q, time: time === "all" ? undefined : time, includeDesserts: q.trim() && region === "all" ? true : protein === "all" ? false : protein === "desserts" }, liveRecipes);
    if (region !== "all") rows = rows.filter((r) => r.region === region);
    // Rank exact title matches first, so "brisket" finds Central Texas
    // Brisket before recipes that only mention brisket in passing.
    rows = rankByTitleMatch(rows, q);
    return rows;
  }, [protein, q, time, region, liveRecipes]);
  return (
    <main className="relative">
      {/* Vintage red-truck roadside barbecue joint backdrop */}
      <div aria-hidden className="pointer-events-none fixed inset-0">
        <Image src="/images/recipes-page-bg.jpg" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-cream/20" />
      </div>
      <div className="relative mx-auto max-w-6xl px-4 py-12">
      <BackButton fallback="/" />
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ink/70">The book</p>
      <h1 className="mt-2 font-display text-5xl italic text-ink">Recipes</h1>
      <p className="mt-3 max-w-xl font-medium text-ink/80">Regional cooks, pantry bottles, and the sides that make a plate.</p>
      {protein === "venison" && (
        <>
          <div className="relative mt-8 h-48 overflow-hidden rounded-2xl border border-white/10 sm:h-64">
            <Image src="/images/venison-banner.jpg" alt="Whitetail buck in a smoky forest at dawn" fill sizes="100vw" className="object-cover" loading="lazy" />
          </div>
          <p className="mt-4 text-center font-display text-lg italic text-[#ff8a3d]">
            This page is dedicated to Harold Caldwell, Steve Holt, and Freddie Wash.
          </p>
        </>
      )}
      {protein === "poultry" && (
        <div className="relative mt-8 h-48 overflow-hidden rounded-2xl border border-white/10 sm:h-64">
            <Image src="/images/poultry-banner.jpg" alt="Smoked turkey on a rustic harvest table" fill sizes="100vw" className="object-cover" loading="lazy" />
          </div>
      )}
      {protein === "mutton" && (
        <div className="relative mt-8 h-48 overflow-hidden rounded-2xl border border-white/10 sm:h-64">
            <Image src="/images/mutton-banner.jpg" alt="Mutton shoulders on a vintage Kentucky barbecue joint brick pit" fill sizes="100vw" className="object-cover" loading="lazy" />
          </div>
      )}
      {protein === "sauces" && (
        <div className="relative mt-8 h-48 overflow-hidden rounded-2xl border border-white/10 sm:h-64">
            <Image src="/images/sauces-banner.jpg" alt="Wooden shelves lined with vintage barbecue sauce bottles and jars" fill sizes="100vw" className="object-cover" loading="lazy" />
          </div>
      )}
      {protein === "beef" && (
        <div className="relative mt-8 h-48 overflow-hidden rounded-2xl border border-white/10 sm:h-64">
            <Image src="/images/beef-banner.jpg" alt="Juicy brisket on an offset smoker with smoke rolling" fill sizes="100vw" className="object-cover" loading="lazy" />
          </div>
      )}
      {protein === "pork" && (
        <div className="relative mt-8 h-48 overflow-hidden rounded-2xl border border-white/10 sm:h-64">
            <Image src="/images/pork-banner-table.jpg" alt="Farmhouse table spread with pulled pork, glazed ribs, bacon, ham, and pork chops" fill sizes="100vw" className="object-cover" loading="lazy" />
          </div>
      )}
      {protein === "fish" && (
        <div className="relative mt-8 h-48 overflow-hidden rounded-2xl border border-white/10 sm:h-64">
            <Image src="/images/fish-banner.jpg" alt="Old fisherman holding a stringer of catfish by the creek" fill sizes="100vw" className="object-cover" loading="lazy" />
          </div>
      )}
      {protein === "fish" && <FishingForecast />}
      {protein === "game" && (
        <div className="relative mt-8 h-48 overflow-hidden rounded-2xl border border-white/10 sm:h-64">
            <Image src="/images/game-banner.jpg" alt="Deer, rabbit, squirrel, and a flying mallard duck in a misty forest clearing at dawn" fill sizes="100vw" className="object-cover" loading="lazy" />
          </div>
      )}
      {protein === "game" && (
        <div className="mt-6 rounded-2xl border border-ember/30 bg-bark p-5">
          <p className="font-display text-xl italic text-cream">From the woods to the pit.</p>
          <p className="mt-2 text-sm text-parchment/80">Deer, duck, gator, and frog legs, all in one place. Most game is so lean you have to inject it — that is the rule here.</p>
        </div>
      )}
      {protein === "game" && <DeerForecast />}
      {protein === "venison" && <DeerForecast />}
      <div className="mt-8">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search the book…" aria-label="Search recipes" className="h-12 w-full rounded-full border border-ink/20 bg-bark px-5 text-base text-cream outline-none placeholder:text-parchment/60 focus:border-ember" />
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => setShowFilters((s) => !s)} aria-expanded={showFilters} className="inline-flex h-11 items-center rounded-full border border-[#5a6a4c] bg-[#6f7f5e] text-[#f3ead8] px-4 text-sm font-semibold hover:bg-[#5f6f50]">
          Filters {activeFilters.length > 0 ? `(${activeFilters.length})` : ""} {showFilters ? "▲" : "▼"}
        </button>
        {!showFilters && activeFilters.length > 0 && (
          <span className="rounded-full bg-[#6f7f5e] text-[#f3ead8] px-3 py-1 text-sm font-semibold">Showing: {activeFilters.join(" · ")}</span>
        )}
        {activeFilters.length > 0 && (
          <button type="button" onClick={() => { selectProtein("all"); selectRegion("all"); setTime("all"); }} className="inline-flex h-11 items-center rounded-full bg-[#6f7f5e] text-[#f3ead8] px-3 text-sm font-semibold hover:bg-[#5f6f50]">Clear filters</button>
        )}
      </div>
      {showFilters && (
        <>
          <div className="mt-4 flex flex-wrap gap-2">{proteins.map((p) => (
            <button key={p} onClick={() => selectProtein(p)} className={`h-11 rounded-full px-3 text-sm capitalize ${protein === p ? (protein === "venison" ? "bg-[#ff5a00] text-white font-bold underline underline-offset-4" : "bg-[#44543a] text-[#f3ead8] font-bold underline underline-offset-4") : "bg-[#6f7f5e] text-[#f3ead8] font-semibold"}`}>{p === "all" ? "All" : p === "game" ? "Wild Game" : p}</button>
          ))}<button onClick={() => router.push("/breads")} className="h-11 rounded-full px-3 text-sm capitalize bg-[#6f7f5e] text-[#f3ead8] font-semibold">Breads &amp; Biscuits</button></div>
          <div className="mt-4 flex flex-wrap gap-2">
            <button onClick={() => selectRegion("all")} className={`h-11 rounded-full px-3 text-xs ${region === "all" ? "bg-[#44543a] text-[#f3ead8] font-bold underline underline-offset-4" : "bg-[#6f7f5e] text-[#f3ead8] font-semibold"}`}>Any region</button>
            {Object.entries(regionCopy).map(([id, meta]) => (
              <button key={id} onClick={() => selectRegion(id)} className={`h-11 rounded-full px-3 text-xs ${region === id ? "bg-[#44543a] text-[#f3ead8] font-bold underline underline-offset-4" : "bg-[#6f7f5e] text-[#f3ead8] font-semibold"}`}>{meta.label}</button>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            {["all", "2h", "afternoon", "all-day"].map((t) => (
              <button key={t} onClick={() => setTime(t)} className={`h-11 rounded-full px-3 text-xs ${time === t ? "bg-[#44543a] text-[#f3ead8] font-bold underline underline-offset-4" : "bg-[#6f7f5e] text-[#f3ead8] font-semibold"}`}>{t === "all" ? "Any time" : t === "2h" ? "2 hours" : t === "afternoon" ? "Afternoon" : "All day"}</button>
            ))}
          </div>
        </>
      )}
      <p className="mt-6 inline-block rounded-full bg-[#6f7f5e] text-[#f3ead8] px-3 py-1 text-sm font-semibold">
        {filtersActive ? (
          <>{list.length} {q.trim() ? "recipes" : "cooks"}</>
        ) : (
          <>{cookCount} cooks here, plus {dessertCount} sweets on the <Link href="/desserts" className="font-bold text-[#f3ead8] underline">Desserts</Link> page — {totalRecipes} recipes in all</>
        )}
      </p>
      <div className="mt-6 grid gap-0 sm:grid-cols-2 lg:grid-cols-3">{list.map((r) => <RecipeCard key={r.slug} recipe={r} />)}</div>
      <div className="mt-10">
        <BackButton fallback="/" />
      </div>
      </div>
    </main>
  );
}
export default function RecipesPage() { return <Suspense><RecipesInner /></Suspense>; }
