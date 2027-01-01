"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import BackButton from "@/components/BackButton";
import Image from "next/image";
import { useLiveCatalog } from "@/components/LiveCatalog";
import type { Milestone } from "@/lib/types";

/* ---------- types & storage ---------- */

type Note = { t: number; text: string };
type TempEntry = { t: number; label: string; value: string };
type Cooker = { id: string; name: string; hotZones: string; coldZones: string; quirks: string; kind?: string; fuel?: string; wood?: string; size?: string };
type ShelfItem = { id: string; name: string; kind: string; notes: string; low: boolean };
type Cook = {
  id: string;
  name: string;
  recipeSlug?: string;
  cookerId?: string;
  wood: string;
  rub: string;
  targetTemp: string;
  startedAt: number;
  endedAt?: number;
  notes: Note[];
  temps: TempEntry[];
  wraps: Note[];
  done: string[];
  rating?: number;
  changed?: string;
  nextTime?: string;
  whoAte?: string;
  photo?: string;
  cookDate?: string;
};

const COOKERS_KEY = "ember-cookers";
const LOG_KEY = "ember-cook-log";
const SHELF_KEY = "ember-shelf";

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function save(key: string, v: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(v));
  } catch {}
}
const uid = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
const fmtTime = (t: number) =>
  new Date(t).toLocaleString(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
const fmtClock = (t: number) =>
  new Date(t).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });

function useElapsed(startedAt: number | null) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    if (!startedAt) return;
    const i = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(i);
  }, [startedAt]);
  return useMemo(() => {
    if (!startedAt) return "00:00:00";
    const s = Math.floor((now - startedAt) / 1000);
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  }, [now, startedAt]);
}

const inputCls =
  "w-full rounded-xl border border-white/15 bg-ink px-4 py-2.5 text-cream placeholder:text-subtle";
const labelCls = "mb-1 block text-xs uppercase tracking-[0.18em] text-subtle";
const btnPrimary = "rounded-full bg-ember px-5 py-2.5 text-sm font-semibold text-ink hover:bg-ember-hot";
const btnGhost = "rounded-full border border-white/15 px-4 py-2 text-sm text-parchment hover:border-ember";

/* ---------- cookers ---------- */

function CookersTab() {
  const [cookers, setCookers] = useState<Cooker[]>([]);
  const [editing, setEditing] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [hot, setHot] = useState("");
  const [cold, setCold] = useState("");
  const [quirks, setQuirks] = useState("");
  const [kind, setKind] = useState("");
  const [fuel, setFuel] = useState("");
  const [cwood, setCwood] = useState("");
  const [size, setSize] = useState("");
  useEffect(() => setCookers(load<Cooker[]>(COOKERS_KEY, [])), []);
  const persist = (next: Cooker[]) => {
    setCookers(next);
    save(COOKERS_KEY, next);
  };
  function reset() {
    setEditing(null);
    setName("");
    setHot("");
    setCold("");
    setQuirks(""); setKind(""); setFuel(""); setCwood(""); setSize("");
  }
  function submit() {
    const n = name.trim();
    if (!n) return;
    if (editing) {
      persist(cookers.map((c) => (c.id === editing ? { ...c, name: n, hotZones: hot.trim(), coldZones: cold.trim(), quirks: quirks.trim(), kind: kind.trim(), fuel: fuel.trim(), wood: cwood.trim(), size: size.trim() } : c)));
    } else {
      persist([...cookers, { id: uid(), name: n, hotZones: hot.trim(), coldZones: cold.trim(), quirks: quirks.trim(), kind: kind.trim(), fuel: fuel.trim(), wood: cwood.trim(), size: size.trim() }]);
    }
    reset();
  }
  function startEdit(c: Cooker) {
    setEditing(c.id);
    setName(c.name);
    setHot(c.hotZones);
    setCold(c.coldZones);
    setQuirks(c.quirks); setKind(c.kind ?? ""); setFuel(c.fuel ?? ""); setCwood(c.wood ?? ""); setSize(c.size ?? "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  return (
    <div>
      <div className="rounded-2xl border border-white/10 bg-bark p-5">
        <h2 className="font-display text-2xl text-cream">{editing ? "Edit cooker" : "Add your cooker"}</h2>
        <p className="mt-1 text-sm text-parchment/80">
          Every grill cooks different. Learn your hot zones, your cold zones, your quirks — write them down here.
        </p>
        <div className="mt-4 space-y-3">
          <div>
            <label className={labelCls}>Cooker name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. My Weber kettle" className={inputCls} />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div><label className={labelCls}>Type</label><input value={kind} onChange={(e) => setKind(e.target.value)} placeholder="e.g. Offset, kettle, pellet" className={inputCls} /></div>
            <div><label className={labelCls}>Size</label><input value={size} onChange={(e) => setSize(e.target.value)} placeholder="e.g. 22 inch" className={inputCls} /></div>
            <div><label className={labelCls}>Fuel</label><input value={fuel} onChange={(e) => setFuel(e.target.value)} placeholder="e.g. B&B Char Logs" className={inputCls} /></div>
            <div><label className={labelCls}>Wood it likes</label><input value={cwood} onChange={(e) => setCwood(e.target.value)} placeholder="e.g. Hickory, post oak" className={inputCls} /></div>
          </div>
          <div>
            <label className={labelCls}>Hot zones</label>
            <input value={hot} onChange={(e) => setHot(e.target.value)} placeholder="e.g. Right side runs 25° hot" className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>Cold zones</label>
            <input value={cold} onChange={(e) => setCold(e.target.value)} placeholder="e.g. Back left lags behind" className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>Quirks & behavior</label>
            <textarea value={quirks} onChange={(e) => setQuirks(e.target.value)} placeholder="e.g. Burns through charcoal fast in wind — add a half chimney at hour 3" rows={3} className={inputCls} />
          </div>
          <div className="flex gap-2">
            <button onClick={submit} className={btnPrimary}>{editing ? "Save changes" : "Add cooker"}</button>
            {editing && <button onClick={reset} className={btnGhost}>Cancel</button>}
          </div>
        </div>
      </div>
      <div className="mt-6 space-y-3">
        {cookers.length === 0 && <p className="text-subtle">No cookers yet. Add the one you cook on most.</p>}
        {cookers.map((c) => (
          <div key={c.id} className="rounded-2xl border border-white/10 bg-bark p-5">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-xl text-cream">{c.name}</h3>
              <div className="flex shrink-0 gap-2">
                <button onClick={() => startEdit(c)} className="text-sm text-subtle hover:text-cream">Edit</button>
                <button
                  onClick={() => { if (confirm(`Delete ${c.name}?`)) persist(cookers.filter((x) => x.id !== c.id)); }}
                  className="text-sm text-subtle hover:text-cream"
                >
                  Delete
                </button>
              </div>
            </div>
            {[c.kind, c.size, c.fuel, c.wood].filter(Boolean).length > 0 && <p className="mt-2 text-sm text-parchment/80">{[c.kind, c.size, c.fuel, c.wood].filter(Boolean).join(" · ")}</p>}
            {c.hotZones && <p className="mt-2 text-sm"><span className="text-ember-hot">Hot zones:</span> <span className="text-parchment/90">{c.hotZones}</span></p>}
            {c.coldZones && <p className="mt-1 text-sm"><span className="text-ember-hot">Cold zones:</span> <span className="text-parchment/90">{c.coldZones}</span></p>}
            {c.quirks && <p className="mt-1 text-sm text-parchment/80">{c.quirks}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- active cook ---------- */

function ActiveCook({ cook, onUpdate, onFinish, milestones }: {
  cook: Cook;
  onUpdate: (c: Cook) => void;
  onFinish: () => void;
  milestones: Milestone[];
}) {
  const elapsed = useElapsed(cook.startedAt);
  const [note, setNote] = useState("");
  const [tempLabel, setTempLabel] = useState("");
  const [tempValue, setTempValue] = useState("");
  const [wrap, setWrap] = useState("");
  function addNote() {
    const t = note.trim();
    if (!t) return;
    onUpdate({ ...cook, notes: [...cook.notes, { t: Date.now(), text: t }] });
    setNote("");
  }
  function addTemp() {
    const v = tempValue.trim();
    if (!v) return;
    onUpdate({ ...cook, temps: [...cook.temps, { t: Date.now(), label: tempLabel.trim() || "Pit", value: v }] });
    setTempLabel("");
    setTempValue("");
  }
  function addWrap() {
    const t = wrap.trim();
    if (!t) return;
    onUpdate({ ...cook, wraps: [...cook.wraps, { t: Date.now(), text: t }] });
    setWrap("");
  }
  function toggleMilestone(id: string) {
    const done = cook.done.includes(id) ? cook.done.filter((d) => d !== id) : [...cook.done, id];
    onUpdate({ ...cook, done });
  }
  return (
    <div className="rounded-2xl border border-ember/40 bg-bark p-5">
      <p className="text-[11px] uppercase tracking-[0.22em] text-ember-hot">On the pit now</p>
      <h2 className="mt-1 font-display text-3xl text-cream">{cook.name}</h2>
      <p className="mt-1 text-sm text-subtle">Started {fmtTime(cook.startedAt)}</p>
      <p className="mt-3 font-display text-4xl tabular-nums text-ember-hot">{elapsed}</p>
      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-parchment/80">
        {cook.wood && <span>Wood: {cook.wood}</span>}
        {cook.rub && <span>Rub: {cook.rub}</span>}
        {cook.targetTemp && <span>Target: {cook.targetTemp}</span>}
      </div>

      {milestones.length > 0 && (
        <div className="mt-5">
          <p className={labelCls}>Checkpoints</p>
          <ul className="space-y-2">
            {milestones.map((m) => (
              <li key={m.id}>
                <label className="flex cursor-pointer items-start gap-2 text-sm">
                  <input type="checkbox" checked={cook.done.includes(m.id)} onChange={() => toggleMilestone(m.id)} className="mt-1 accent-ember" />
                  <span><span className="text-cream">{m.label}</span><span className="block text-subtle">{m.hint}</span></span>
                </label>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-5">
        <p className={labelCls}>Log a note</p>
        <div className="flex gap-2">
          <input value={note} onChange={(e) => setNote(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addNote()}
            placeholder="e.g. Spritzed with apple juice" className={`${inputCls} min-w-0 flex-1`} />
          <button onClick={addNote} className="shrink-0 rounded-xl bg-ember px-4 font-semibold text-ink">Log</button>
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <p className={labelCls}>Log a temp</p>
          <div className="flex gap-2">
            <input value={tempLabel} onChange={(e) => setTempLabel(e.target.value)} placeholder="Pit / flat / thigh" className={`${inputCls} min-w-0 flex-1`} />
            <input value={tempValue} onChange={(e) => setTempValue(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addTemp()}
              placeholder="°F" inputMode="numeric" className={`${inputCls} w-20 shrink-0`} />
            <button onClick={addTemp} className="shrink-0 rounded-xl border border-white/15 px-3 text-sm">Add</button>
          </div>
        </div>
        <div>
          <p className={labelCls}>Log a wrap</p>
          <div className="flex gap-2">
            <input value={wrap} onChange={(e) => setWrap(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addWrap()}
              placeholder="e.g. Wrapped in butcher paper" className={`${inputCls} min-w-0 flex-1`} />
            <button onClick={addWrap} className="shrink-0 rounded-xl border border-white/15 px-3 text-sm">Add</button>
          </div>
        </div>
      </div>

      {(cook.notes.length > 0 || cook.temps.length > 0 || cook.wraps.length > 0) && (
        <div className="mt-5 space-y-1.5 text-sm">
          {[...cook.temps].reverse().map((t, i) => (
            <p key={`t${i}`} className="text-parchment/90"><span className="text-subtle">{fmtClock(t.t)}</span> · 🌡 {t.label}: {t.value}°F</p>
          ))}
          {[...cook.wraps].reverse().map((w, i) => (
            <p key={`w${i}`} className="text-parchment/90"><span className="text-subtle">{fmtClock(w.t)}</span> · 🎁 {w.text}</p>
          ))}
          {[...cook.notes].reverse().map((n, i) => (
            <p key={`n${i}`} className="text-parchment/90"><span className="text-subtle">{fmtClock(n.t)}</span> · {n.text}</p>
          ))}
        </div>
      )}

      <button onClick={() => { if (confirm("Finish this cook?")) onFinish(); }} className={`${btnPrimary} mt-6`}>
        Finish cook
      </button>
    </div>
  );
}

/* ---------- cooks tab ---------- */

function CooksTab() {
  const { recipes } = useLiveCatalog();
  const [cookers, setCookers] = useState<Cooker[]>([]);
  const [cooks, setCooks] = useState<Cook[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [recipeSlug, setRecipeSlug] = useState("");
  const [cookerId, setCookerId] = useState("");
  const [wood, setWood] = useState("");
  const [rub, setRub] = useState("");
  const [targetTemp, setTargetTemp] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    setCookers(load<Cooker[]>(COOKERS_KEY, []));
    setCooks(load<Cook[]>(LOG_KEY, []));
  }, []);
  const persist = (next: Cook[]) => {
    setCooks(next);
    save(LOG_KEY, next);
  };

  const active = cooks.find((c) => !c.endedAt);
  const past = cooks.filter((c) => c.endedAt).sort((a, b) => (b.endedAt ?? 0) - (a.endedAt ?? 0));
  const sortedRecipes = useMemo(() => [...recipes].sort((a, b) => a.title.localeCompare(b.title)), [recipes]);
  const activeMilestones: Milestone[] = useMemo(() => {
    if (!active?.recipeSlug) return [];
    return recipes.find((r) => r.slug === active.recipeSlug)?.milestones ?? [];
  }, [active, recipes]);

  function startCook() {
    const n = name.trim();
    if (!n) return;
    const c: Cook = {
      id: uid(),
      name: n,
      recipeSlug: recipeSlug || undefined,
      cookerId: cookerId || undefined,
      wood: wood.trim(),
      rub: rub.trim(),
      targetTemp: targetTemp.trim(),
      startedAt: Date.now(),
      notes: [],
      temps: [],
      wraps: [],
      done: [],
    };
    persist([c, ...cooks]);
    setName("");
    setRecipeSlug("");
    setCookerId("");
    setWood("");
    setRub("");
    setTargetTemp("");
    setShowForm(false);
  }

  function updateCook(next: Cook) {
    persist(cooks.map((c) => (c.id === next.id ? next : c)));
  }

  function finishCook() {
    if (!active) return;
    persist(cooks.map((c) => (c.id === active.id ? { ...c, endedAt: Date.now() } : c)));
  }

  function deleteCook(id: string) {
    if (!confirm("Delete this cook log?")) return;
    persist(cooks.filter((c) => c.id !== id));
  }

  const cookerName = (id?: string) => cookers.find((c) => c.id === id)?.name;
  const recipeTitle = (slug?: string) => recipes.find((r) => r.slug === slug)?.title;

  return (
    <div>
      {active ? (
        <ActiveCook
          cook={active}
          onUpdate={updateCook}
          onFinish={finishCook}
          milestones={activeMilestones}
        />
      ) : (
        <div className="rounded-2xl border border-white/10 bg-bark p-5">
          {!showForm ? (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-2xl text-cream">No cook on the pit</h2>
                <p className="mt-1 text-sm text-parchment/80">Start one and the timer, notes, and checkpoints run together.</p>
              </div>
              <button onClick={() => setShowForm(true)} className={btnPrimary}>Start a cook</button>
            </div>
          ) : (
            <div>
              <h2 className="font-display text-2xl text-cream">Start a cook</h2>
              <div className="mt-4 space-y-3">
                <div>
                  <label className={labelCls}>What&apos;s on the pit?</label>
                  <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Brisket, spare ribs" className={inputCls} />
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className={labelCls}>Recipe (optional)</label>
                    <select value={recipeSlug} onChange={(e) => setRecipeSlug(e.target.value)} className={inputCls}>
                      <option value="">No recipe linked</option>
                      {sortedRecipes.map((r) => (
                        <option key={r.slug} value={r.slug}>{r.title}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={labelCls}>Cooker (optional)</label>
                    <select value={cookerId} onChange={(e) => setCookerId(e.target.value)} className={inputCls}>
                      <option value="">No cooker picked</option>
                      {cookers.map((c) => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  <div>
                    <label className={labelCls}>Wood</label>
                    <input value={wood} onChange={(e) => setWood(e.target.value)} placeholder="e.g. Hickory" className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>Rub</label>
                    <input value={rub} onChange={(e) => setRub(e.target.value)} placeholder="e.g. Ember rub" className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>Target pit temp</label>
                    <input value={targetTemp} onChange={(e) => setTargetTemp(e.target.value)} placeholder="e.g. 275°F" className={inputCls} />
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={startCook} className={btnPrimary}>Start the timer</button>
                  <button onClick={() => setShowForm(false)} className={btnGhost}>Cancel</button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {past.length > 0 && (
        <div className="mt-8">
          <h2 className="font-display text-2xl text-ink">Cook history</h2>
          <div className="mt-4 space-y-3">
            {past.map((c) => {
              const open = openId === c.id;
              const dur = c.endedAt ? Math.round((c.endedAt - c.startedAt) / 60000) : 0;
              const hrs = Math.floor(dur / 60);
              const mins = dur % 60;
              return (
                <div key={c.id} className="rounded-2xl border border-white/10 bg-bark p-5">
                  <button onClick={() => setOpenId(open ? null : c.id)} className="flex w-full items-start justify-between gap-3 text-left">
                    <div>
                      <h3 className="font-display text-xl text-cream">{c.name}</h3>
                      <p className="mt-1 text-sm text-subtle">
                        {fmtTime(c.startedAt)} · {hrs > 0 ? `${hrs}h ` : ""}{mins}m
                        {c.wood && ` · ${c.wood}`}
                        {c.rub && ` · ${c.rub}`}
                      </p>
                    </div>
                    <span className="shrink-0 text-subtle">{open ? "▾" : "▸"}</span>
                  </button>
                  {open && (
                    <div className="mt-4 border-t border-white/10 pt-4 text-sm">
                      {c.recipeSlug && recipeTitle(c.recipeSlug) && (
                        <p className="text-parchment/80">Recipe: <Link href={`/recipes/${c.recipeSlug}`} className="text-ember-hot hover:underline">{recipeTitle(c.recipeSlug)}</Link></p>
                      )}
                      {c.cookerId && cookerName(c.cookerId) && <p className="mt-1 text-parchment/80">Cooker: {cookerName(c.cookerId)}</p>}
                      {c.targetTemp && <p className="mt-1 text-parchment/80">Target pit temp: {c.targetTemp}</p>}
                      {(c.notes.length > 0 || c.temps.length > 0 || c.wraps.length > 0) && (
                        <div className="mt-3 space-y-1.5">
                          {c.temps.map((t, i) => (
                            <p key={`t${i}`} className="text-parchment/90"><span className="text-subtle">{fmtClock(t.t)}</span> · 🌡 {t.label}: {t.value}°F</p>
                          ))}
                          {c.wraps.map((w, i) => (
                            <p key={`w${i}`} className="text-parchment/90"><span className="text-subtle">{fmtClock(w.t)}</span> · 🎁 {w.text}</p>
                          ))}
                          {c.notes.map((n, i) => (
                            <p key={`n${i}`} className="text-parchment/90"><span className="text-subtle">{fmtClock(n.t)}</span> · {n.text}</p>
                          ))}
                        </div>
                      )}
                      <CookExtras cook={c} onUpdate={updateCook} />
                      <button onClick={() => deleteCook(c.id)} className="mt-4 text-sm text-subtle hover:text-cream">Delete this log</button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}


/* ---------- notebook extras: photo/rating/notes, shelf, backup, share card ---------- */

function CookExtras({ cook, onUpdate }: { cook: Cook; onUpdate: (c: Cook) => void }) {
  const set = (patch: Partial<Cook>) => onUpdate({ ...cook, ...patch });
  function onPhoto(file: File | undefined) {
    if (!file) return;
    const img = new window.Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const scale = Math.min(1, 900 / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale); canvas.height = Math.round(img.height * scale);
      canvas.getContext("2d")?.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      set({ photo: canvas.toDataURL("image/jpeg", 0.72) });
    };
    img.src = url;
  }
  async function shareCard() {
    const canvas = document.createElement("canvas"); canvas.width = 1080; canvas.height = 1350;
    const x = canvas.getContext("2d"); if (!x) return;
    x.fillStyle = "#f3ead8"; x.fillRect(0, 0, 1080, 1350);
    x.fillStyle = "#2b2118"; x.textAlign = "center";
    x.font = "600 44px Georgia, serif"; x.fillText("Smoke and Ember Barbecue", 540, 90);
    let y = 170;
    if (cook.photo) {
      await new Promise<void>((resolve) => { const i = new window.Image(); i.onload = () => { x.drawImage(i, 90, y, 900, 620); resolve(); }; i.onerror = () => resolve(); i.src = cook.photo as string; });
      y += 680;
    }
    x.font = "italic 700 72px Georgia, serif"; x.fillText(cook.name.slice(0, 28), 540, y); y += 70;
    x.font = "40px Georgia, serif";
    const date = cook.cookDate || new Date(cook.startedAt).toLocaleDateString();
    x.fillText(date + (cook.rating ? "  ·  " + "★".repeat(cook.rating) : ""), 540, y); y += 64;
    if (cook.nextTime) { x.font = "italic 38px Georgia, serif"; x.fillText(("Next time: " + cook.nextTime).slice(0, 52), 540, y); y += 60; }
    x.font = "600 40px Georgia, serif"; x.fillText("smoke-and-ember.com · Pull up a chair", 540, 1280);
    canvas.toBlob(async (blob) => {
      if (!blob) return;
      const file = new File([blob], "smoke-and-ember-cook-card.png", { type: "image/png" });
      const nav = navigator as Navigator & { canShare?: (d: { files: File[] }) => boolean };
      if (nav.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file], title: cook.name }); return; } catch {} }
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = file.name; a.click();
    }, "image/png");
  }
  return (
    <div className="mt-4 space-y-3 border-t border-white/10 pt-4">
      {cook.photo && <img src={cook.photo} alt={cook.name} className="max-h-72 w-full rounded-xl object-cover" />}
      <div className="flex flex-wrap items-center gap-3">
        <label className={btnGhost + " cursor-pointer"}>📷 {cook.photo ? "Change photo" : "Add photo"}
          <input type="file" accept="image/*" className="hidden" onChange={(e) => onPhoto(e.target.files?.[0])} />
        </label>
        <span aria-label="Rating">{[1,2,3,4,5].map((n) => (
          <button key={n} onClick={() => set({ rating: n })} className="text-2xl" aria-label={`${n} stars`}>{(cook.rating ?? 0) >= n ? "★" : "☆"}</button>
        ))}</span>
        <input type="date" value={cook.cookDate ?? ""} onChange={(e) => set({ cookDate: e.target.value })} className="rounded-xl border border-white/15 bg-ink px-3 py-2 text-cream" aria-label="Cook date" />
      </div>
      <div><label className={labelCls}>What I changed</label>
        <textarea value={cook.changed ?? ""} onChange={(e) => set({ changed: e.target.value })} rows={2} className={inputCls} placeholder="e.g. Less salt, Heinz 57 binder" /></div>
      <div><label className={labelCls}>Next time</label>
        <textarea value={cook.nextTime ?? ""} onChange={(e) => set({ nextTime: e.target.value })} rows={2} className={inputCls} placeholder="e.g. Start an hour earlier, wrap in paper" /></div>
      <div><label className={labelCls}>Who ate it</label>
        <input value={cook.whoAte ?? ""} onChange={(e) => set({ whoAte: e.target.value })} className={inputCls} placeholder="e.g. Family Sunday" /></div>
      <button onClick={shareCard} className={btnPrimary}>Share cook card</button>
      <p className="text-xs text-subtle">Photo and notes stay private on this device unless you share the card.</p>
    </div>
  );
}

function ShelfTab() {
  const [items, setItems] = useState<ShelfItem[]>([]);
  const [name, setName] = useState(""); const [kind, setKind] = useState("Rub"); const [notes, setNotes] = useState("");
  useEffect(() => setItems(load<ShelfItem[]>(SHELF_KEY, [])), []);
  const persist = (next: ShelfItem[]) => { setItems(next); save(SHELF_KEY, next); };
  return (
    <div>
      <div className="rounded-2xl border border-white/10 bg-bark p-5">
        <h2 className="font-display text-2xl text-cream">My shelf</h2>
        <p className="mt-1 text-sm text-parchment/80">Rubs, sauces, charcoal and wood you have on hand — so you don&apos;t buy doubles.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Heath Riles Competition Rub" className={inputCls} aria-label="Shelf item name" />
          <select value={kind} onChange={(e) => setKind(e.target.value)} className={inputCls} aria-label="Shelf item type">
            {["Rub","Sauce","Charcoal","Wood","Injection","Other"].map((k) => <option key={k}>{k}</option>)}
          </select>
          <input value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Notes (optional)" className={inputCls} aria-label="Shelf item notes" />
        </div>
        <button className={btnPrimary + " mt-3"} onClick={() => { if (!name.trim()) return; persist([{ id: uid(), name: name.trim(), kind, notes: notes.trim(), low: false }, ...items]); setName(""); setNotes(""); }}>Add to shelf</button>
      </div>
      <div className="mt-6 space-y-3">
        {items.length === 0 && <p className="text-subtle">Shelf is empty. Add what you cook with.</p>}
        {items.map((i) => (
          <div key={i.id} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-bark p-4">
            <div className="min-w-0 flex-1">
              <p className="font-display text-lg text-cream">{i.name} {i.low && <span className="text-sm text-ember-hot">· running low</span>}</p>
              <p className="text-sm text-parchment/80">{i.kind}{i.notes ? ` · ${i.notes}` : ""}</p>
            </div>
            <button className={btnGhost} onClick={() => persist(items.map((x) => x.id === i.id ? { ...x, low: !x.low } : x))}>{i.low ? "Got more" : "Running low"}</button>
            <button className="text-sm text-subtle hover:text-cream" onClick={() => persist(items.filter((x) => x.id !== i.id))}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

function BackupBar() {
  const [msg, setMsg] = useState("");
  function exportBackup() {
    const data: Record<string, string> = {};
    for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith("ember-")) data[k] = localStorage.getItem(k) ?? ""; }
    const blob = new Blob([JSON.stringify({ app: "smoke-and-ember", exportedAt: new Date().toISOString(), data }, null, 2)], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
    a.download = `smoke-and-ember-my-cooks-backup-${new Date().toISOString().slice(0,10)}.json`; a.click();
    setMsg("Backup downloaded. Keep it somewhere safe.");
  }
  function importBackup(file: File | undefined) {
    if (!file) return;
    file.text().then((text) => {
      try {
        const parsed = JSON.parse(text) as { data?: Record<string, string> };
        if (!parsed.data) throw new Error("bad file");
        if (!confirm("Restore this backup? It replaces My Cooks on this device.")) return;
        Object.entries(parsed.data).forEach(([k, v]) => { if (k.startsWith("ember-")) localStorage.setItem(k, v); });
        setMsg("Backup restored. Reloading…"); setTimeout(() => window.location.reload(), 600);
      } catch { setMsg("That file did not read as a Smoke and Ember backup."); }
    });
  }
  return (
    <div className="mt-6 flex flex-wrap items-center gap-3 rounded-2xl border border-ink/20 bg-cream p-4">
      <p className="text-sm font-medium text-ink">Back up My Cooks — clearing browser data can wipe this device copy.</p>
      <button onClick={exportBackup} className={btnPrimary}>Download backup</button>
      <label className={btnGhost + " cursor-pointer !text-ink"}>Restore backup
        <input type="file" accept="application/json" className="hidden" onChange={(e) => importBackup(e.target.files?.[0])} />
      </label>
      {msg && <p className="w-full text-sm text-ink/80">{msg}</p>}
    </div>
  );
}

/* ---------- page ---------- */

export default function CooksPage() {
  const [tab, setTab] = useState<"cooks" | "cookers" | "shelf">("cooks");
  return (
    <main className="relative">
      {/* 1940s pitmaster backdrop */}
      <div aria-hidden className="pointer-events-none fixed inset-0">
        <Image src="/images/my-cooks-bg.jpg" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-cream/20" />
      </div>
      <div className="relative mx-auto max-w-6xl px-4 py-12">
      <BackButton fallback="/" />
      <div className="relative mb-8 h-48 overflow-hidden rounded-2xl border border-white/5 sm:h-64">
        <Image src="/images/my-cooks-header.jpg" alt="Smoker with barbecue and a cook journal" fill sizes="100vw" className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
      </div>
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ink/70">This device</p>
      <h1 className="mt-2 font-display text-5xl italic text-ink">My cooks</h1>
      <p className="mt-3 max-w-2xl font-medium text-ink/80">
        Your cook notebook — photos, ratings, notes, temps, your shelf, and your cooker profiles. Private on this device.
        Lives in the browser on this device, not the cloud.
      </p>
      <div className="mt-4 flex flex-wrap gap-2 text-sm">
        <Link href="/temp-chart" className="rounded-full border border-ink/20 bg-cream px-4 py-1.5 font-medium text-ink hover:border-ember">
          ⏱ Time estimates
        </Link>
        <Link href="/wisdom" className="rounded-full border border-ink/20 bg-cream px-4 py-1.5 font-medium text-ink hover:border-ember">
          🔥 Pit tips
        </Link>
        <Link href="/recipes" className="rounded-full border border-ink/20 bg-cream px-4 py-1.5 font-medium text-ink hover:border-ember">
          📖 Recipes
        </Link>
      </div>
      <div className="mt-6 flex gap-2">
        {(["cooks", "cookers", "shelf"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`rounded-full px-4 py-2 text-sm ${tab === t ? "bg-ember font-semibold text-ink" : "border border-ink/20 bg-cream font-medium text-ink hover:border-ember"}`}
          >
            {t === "cooks" ? "Cook log" : t === "cookers" ? "My cookers" : "My shelf"}
          </button>
        ))}
      </div>
      <BackupBar />
      <div className="mt-6">{tab === "cooks" ? <CooksTab /> : tab === "cookers" ? <CookersTab /> : <ShelfTab />}</div>
      <div className="mt-10">
        <BackButton fallback="/" />
      </div>
      </div>
    </main>
  );
}
