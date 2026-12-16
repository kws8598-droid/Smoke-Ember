"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import BackButton from "@/components/BackButton";
import RecipeCard from "@/components/RecipeCard";
import { getSaved } from "@/components/SaveButton";
import {
  getGrocery, toggleGrocery, removeGrocery, clearCheckedGrocery, clearGrocery,
  addGroceries, type GroceryItem,
} from "@/components/GroceryList";
import { useLiveCatalog } from "@/components/LiveCatalog";

function GroceryTab() {
  const [items, setItems] = useState<GroceryItem[]>([]);
  const [draft, setDraft] = useState("");
  const refresh = () => setItems(getGrocery());
  useEffect(refresh, []);
  function addManual() {
    const t = draft.trim();
    if (!t) return;
    addGroceries([{ text: t }]);
    setDraft("");
    refresh();
  }
  const remaining = items.filter((i) => !i.checked).length;
  return (
    <div className="mt-10">
      <div className="flex gap-2">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addManual()}
          placeholder="Add an item…"
          className="min-w-0 flex-1 rounded-xl border border-ink/20 bg-cream px-4 py-2.5 text-ink placeholder:text-ink/50"
        />
        <button onClick={addManual} className="shrink-0 rounded-xl bg-ember px-4 py-2.5 font-semibold text-ink">Add</button>
      </div>
      {items.length === 0 ? (
        <p className="mt-10 text-ink/70">Your list is empty. Open any recipe and hit “Add ingredients to grocery list.”</p>
      ) : (
        <>
          <p className="mt-6 text-sm text-ink/70">{remaining} to get · {items.length - remaining} in the cart</p>
          <ul className="mt-3 space-y-2">
            {items.map((i) => (
              <li key={i.id} className="flex items-center gap-3 rounded-xl border border-[#b89a6a] bg-[#d9c29a] px-4 py-3">
                <input type="checkbox" checked={i.checked} onChange={() => { toggleGrocery(i.id); refresh(); }} className="h-5 w-5 shrink-0 accent-ember" />
                <div className="min-w-0 flex-1">
                  <p className={i.checked ? "text-ink/50 line-through" : "text-ink"}>{i.text}</p>
                  {i.from && <p className="text-xs text-ink/60">from {i.from}</p>}
                </div>
                <button onClick={() => { removeGrocery(i.id); refresh(); }} aria-label="Remove" className="shrink-0 text-ink/60 hover:text-ink">✕</button>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex gap-4 text-sm">
            <button onClick={() => { clearCheckedGrocery(); refresh(); }} className="text-ink/70 hover:text-ink">Clear checked</button>
            <button onClick={() => { if (confirm("Clear the whole list?")) { clearGrocery(); refresh(); } }} className="text-ink/70 hover:text-ink">Clear all</button>
          </div>
        </>
      )}
    </div>
  );
}

export default function SavedPage() {
  const [tab, setTab] = useState<"saved" | "grocery" | "cooks">("saved");
  const [cookCount, setCookCount] = useState(0);
  const [slugs, setSlugs] = useState<string[]>([]);
  const { recipes } = useLiveCatalog();
  useEffect(() => setSlugs(getSaved()), []);
  useEffect(() => {
    try {
      const raw = localStorage.getItem("ember-cook-log");
      if (raw) setCookCount((JSON.parse(raw) as unknown[]).length);
    } catch {}
  }, [tab]);
  const list = recipes.filter((r) => slugs.includes(r.slug));
  return (
    <main className="page-light relative">
      {/* Cream backdrop — tan panels/cards sit on it, matching the brightened pages */}
      <div aria-hidden className="pointer-events-none fixed inset-0 bg-[#f3ead8]" />
      <div className="relative mx-auto max-w-6xl px-4 py-12">
      <BackButton fallback="/" />
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ink/70">This device</p>
      <h1 className="mt-2 font-display text-5xl italic text-ink">Saved</h1>
      <p className="mt-3 text-ink/80">Cooks you marked and your grocery list. Lives in the browser, not the cloud.</p>
      <div className="mt-6 flex gap-2">
        {(["saved", "grocery", "cooks"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`rounded-full px-4 py-2 text-sm ${tab === t ? "bg-ember font-semibold text-ink" : "border border-ink/20 bg-cream text-ink hover:border-ember"}`}
          >
            {t === "saved" ? "Saved cooks" : t === "grocery" ? "Grocery list" : "My cooks"}
          </button>
        ))}
      </div>
      {tab === "saved" ? (
        list.length === 0 ? <p className="mt-10 text-ink/70">Nothing saved yet. Open a cook and hit Save.</p> : (
          <div className="mt-10 grid gap-0 sm:grid-cols-2 lg:grid-cols-3">{list.map((r) => <RecipeCard key={r.slug} recipe={r} />)}</div>
        )
      ) : tab === "grocery" ? <GroceryTab /> : (
        <div className="mt-10 rounded-2xl border border-[#b89a6a] bg-[#d9c29a] p-6">
          <h2 className="font-display text-2xl text-ink">My cooks</h2>
          <p className="mt-2 text-sm text-ink/80">
            Your cook notebook — timers, timestamped notes, temps, wraps, and your cooker profiles.
            {cookCount > 0 ? ` ${cookCount} ${cookCount === 1 ? "cook" : "cooks"} logged so far.` : " Nothing logged yet."}
          </p>
          <Link href="/cooks" className="mt-4 inline-block rounded-full bg-ember px-5 py-2.5 text-sm font-semibold text-ink hover:bg-ember-hot">
            Open my cook notebook
          </Link>
        </div>
      )}
      <div className="mt-10">
        <BackButton fallback="/" />
      </div>
      </div>
    </main>
  );
}
