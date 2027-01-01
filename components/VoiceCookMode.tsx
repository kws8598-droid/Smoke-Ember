"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Recipe } from "@/lib/types";

type Segment = { title: string; body: string; speak: string };
type RecEvent = { results?: ArrayLike<ArrayLike<{ transcript?: string }>> };
type Rec = { start: () => void; stop: () => void; continuous: boolean; interimResults: boolean; lang: string; onresult: ((e: RecEvent) => void) | null; onend: (() => void) | null; onerror: (() => void) | null };
type RecCtor = new () => Rec;

function clean(s?: string | null) {
  return (s ?? "").replace(/°F/g, " degrees").replace(/\bBBQ\b/g, "barbecue").replace(/\s+/g, " ").trim();
}
function durationMinutes(text: string): number | null {
  const m = text.match(/(\d+(?:\.\d+)?)\s*(?:-|–|to)?\s*(\d+(?:\.\d+)?)?\s*(hours?|hrs?|minutes?|mins?|seconds?|secs?)\b/i);
  if (!m) return null;
  const n = parseFloat(m[2] ?? m[1]);
  const unit = m[3].toLowerCase();
  if (unit.startsWith("h")) return n * 60;
  if (unit.startsWith("s")) return n / 60;
  return n;
}

export default function VoiceCookMode({ recipe }: { recipe: Recipe }) {
  const [open, setOpen] = useState(false);
  const [idx, setIdx] = useState(0);
  const [speaking, setSpeaking] = useState(false);
  const [listening, setListening] = useState(false);
  const [timerLeft, setTimerLeft] = useState<number | null>(null);
  const recRef = useRef<Rec | null>(null);
  const idxRef = useRef(0);
  const openRef = useRef(false);
  const lockRef = useRef<{ release: () => Promise<void> } | null>(null);
  const startRecRef = useRef<(() => void) | null>(null);
  const closeRef = useRef<(() => void) | null>(null);

  const segments = useMemo<Segment[]>(() => {
    const segs: Segment[] = [{
      title: recipe.title,
      body: `Pit: ${recipe.pitTemp ?? "see steps"}. Wood: ${recipe.wood ?? "your choice"}. Done: ${recipe.finish ?? "see steps"}. Serves ${recipe.servings}.`,
      speak: `${recipe.title}. ${recipe.pitTemp ? `Pit ${clean(recipe.pitTemp)}.` : ""} ${recipe.wood ? `Wood ${clean(recipe.wood)}.` : ""} ${recipe.finish ? `Done when ${clean(recipe.finish)}.` : ""} Say next, or tap Next.`,
    }];
    (recipe.ingredients ?? []).forEach((g) => {
      segs.push({ title: `Ingredients — ${g.group}`, body: g.items.join("\n"), speak: `Ingredients, ${g.group}. ${g.items.map(clean).join(". ")}.` });
    });
    (recipe.steps ?? []).forEach((s, i) => {
      segs.push({ title: `Step ${i + 1}: ${s.title}`, body: s.body, speak: `Step ${i + 1}. ${clean(s.title)}. ${clean(s.body)}` });
    });
    segs.push({ title: "That's the cook", body: `Done: ${recipe.finish ?? "see steps"}. Resting is still cooking — don't rush the rest.`, speak: `That's the cook. ${recipe.finish ? `Done when ${clean(recipe.finish)}.` : ""} Resting is still cooking. Don't rush the rest.` });
    return segs;
  }, [recipe]);

  const stopRec = useCallback(() => { try { recRef.current?.stop(); } catch { /* ignore */ } setListening(false); }, []);

  const speak = useCallback((text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    stopRec();
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(clean(text));
    u.rate = 0.95;
    u.onstart = () => setSpeaking(true);
    u.onend = () => { setSpeaking(false); startRecRef.current?.(); };
    u.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(u);
  }, [stopRec]);

  const go = useCallback((n: number) => {
    const next = Math.max(0, Math.min(segments.length - 1, n));
    idxRef.current = next; setIdx(next); setTimerLeft(null);
    speak(segments[next].speak);
  }, [segments, speak]);

  const startRec = useCallback(() => {
    if (!openRef.current || recRef.current) return;
    const w = window as unknown as { SpeechRecognition?: RecCtor; webkitSpeechRecognition?: RecCtor };
    const Ctor = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!Ctor) return;
    const rec: Rec = new Ctor();
    rec.continuous = false; rec.interimResults = false; rec.lang = "en-US";
    rec.onresult = (e: RecEvent) => {
      const said = String(e.results?.[0]?.[0]?.transcript ?? "").toLowerCase();
      if (/\b(next|continue|go on)\b/.test(said)) go(idxRef.current + 1);
      else if (/\b(back|previous)\b/.test(said)) go(idxRef.current - 1);
      else if (/\b(repeat|again)\b/.test(said)) go(idxRef.current);
      else if (/temp/.test(said)) speak(`Pit ${recipe.pitTemp ?? "see the steps"}. Done when ${recipe.finish ?? "the steps say so"}.`);
      else if (/how long|time/.test(said)) speak(`This cook runs about ${recipe.hours.min} to ${recipe.hours.max} hours.`);
      else if (/stop|close|done listening/.test(said)) closeRef.current?.();
    };
    rec.onend = () => { recRef.current = null; setListening(false); };
    rec.onerror = () => { recRef.current = null; setListening(false); };
    recRef.current = rec;
    try { rec.start(); setListening(true); } catch { recRef.current = null; }
  }, [go, recipe, speak]);
  startRecRef.current = startRec;

  const close = useCallback(() => {
    openRef.current = false; setOpen(false); setTimerLeft(null);
    stopRec();
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    setSpeaking(false);
    lockRef.current?.release().catch(() => {}); lockRef.current = null;
  }, [stopRec]);
  closeRef.current = close;

  async function start() {
    openRef.current = true; setOpen(true); idxRef.current = 0; setIdx(0);
    try {
      const nav = navigator as Navigator & { wakeLock?: { request: (t: "screen") => Promise<{ release: () => Promise<void> }> } };
      lockRef.current = (await nav.wakeLock?.request("screen")) ?? null;
    } catch { /* ignore */ }
    speak(segments[0].speak);
  }

  useEffect(() => () => { openRef.current = false; stopRec(); if ("speechSynthesis" in window) window.speechSynthesis.cancel(); }, [stopRec]);

  useEffect(() => {
    if (timerLeft === null) return;
    if (timerLeft <= 0) { speak("Time's up. Check the cook."); setTimerLeft(null); return; }
    const t = setTimeout(() => setTimerLeft((v) => (v === null ? null : v - 1)), 1000);
    return () => clearTimeout(t);
  }, [timerLeft, speak]);

  const seg = segments[idx];
  const mins = durationMinutes(`${seg.title} ${seg.body}`);
  const mm = timerLeft !== null ? `${Math.floor(timerLeft / 60)}:${String(timerLeft % 60).padStart(2, "0")}` : null;

  if (!open) {
    return (
      <button type="button" onClick={start} className="w-full rounded-2xl bg-ember px-5 py-4 text-left text-lg font-bold text-ink shadow hover:bg-ember-hot print:hidden">
        🔊 Cook with me — hear it step by step
        <span className="block text-sm font-semibold opacity-80">Hands dirty? Say “next”, “back”, “repeat”, or “what temp”. Big buttons work too.</span>
      </button>
    );
  }

  return (
    <div className="rounded-2xl border-2 border-ember bg-bark p-5 print:hidden" role="region" aria-label="Voice cook mode">
      <div className="flex items-start justify-between gap-3">
        <p className="text-xs uppercase tracking-[0.18em] text-ember">Cook with me · {idx + 1} of {segments.length}{listening ? " · listening…" : speaking ? " · reading…" : ""}</p>
        <button type="button" onClick={close} className="rounded-full border border-white/20 px-3 py-1 text-sm text-parchment">✕ Close</button>
      </div>
      <h3 className="mt-2 font-display text-3xl italic text-cream">{seg.title}</h3>
      <p className="mt-3 whitespace-pre-wrap text-xl leading-relaxed text-parchment">{seg.body}</p>
      {mm && <p className="mt-3 text-3xl font-bold text-ember-hot">⏱ {mm}</p>}
      <div className="mt-5 grid grid-cols-3 gap-2">
        <button type="button" onClick={() => go(idx - 1)} disabled={idx === 0} className="rounded-xl border border-white/20 px-3 py-4 text-lg font-bold text-cream disabled:opacity-40">← Back</button>
        <button type="button" onClick={() => go(idx)} className="rounded-xl border border-white/20 px-3 py-4 text-lg font-bold text-cream">↻ Repeat</button>
        <button type="button" onClick={() => go(idx + 1)} disabled={idx === segments.length - 1} className="rounded-xl bg-ember px-3 py-4 text-lg font-bold text-ink disabled:opacity-40">Next →</button>
      </div>
      <div className="mt-2 grid grid-cols-3 gap-2">
        <button type="button" onClick={() => speak(`Pit ${recipe.pitTemp ?? "see the steps"}. Done when ${recipe.finish ?? "the steps say so"}.`)} className="rounded-xl border border-white/15 px-3 py-3 text-parchment">What temp?</button>
        <button type="button" onClick={() => speak(`About ${recipe.hours.min} to ${recipe.hours.max} hours.`)} className="rounded-xl border border-white/15 px-3 py-3 text-parchment">How long?</button>
        {mins ? (
          <button type="button" onClick={() => { setTimerLeft(Math.round(mins * 60)); speak(`Timer set for ${mins} minutes.`); }} className="rounded-xl border border-ember px-3 py-3 font-semibold text-ember-hot">⏱ Timer {mins} min</button>
        ) : (
          <button type="button" onClick={() => { if ("speechSynthesis" in window) window.speechSynthesis.cancel(); setSpeaking(false); startRec(); }} className="rounded-xl border border-white/15 px-3 py-3 text-parchment">🎙 Listen</button>
        )}
      </div>
      <p className="mt-3 text-sm text-subtle">Reads only what is written in this recipe. Voice listening works best in Chrome on Android; buttons always work.</p>
    </div>
  );
}
