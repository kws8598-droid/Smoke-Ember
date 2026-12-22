"use client";

import { useState } from "react";
import BackButton from "@/components/BackButton";

// Cook-Time Calculator (Kelly, Dec 22): eat time in, start/wrap/pull out.
// Recipes tell you how. This tells you when. Times are a plan —
// temp and probe decide, and resting is the biggest tip.
type Plan = {
  id: string;
  label: string;
  perLb: number; // hours per lb (0 = fixed cook)
  fixedHrs?: number;
  restHrs: number;
  wrapAt?: number; // fraction of cook time when wrap/sauce point lands
  wrapLabel?: string;
  note: string;
};

const PLANS: Plan[] = [
  {
    id: "brisket",
    label: "Brisket",
    perLb: 1.15,
    restHrs: 2,
    wrapAt: 0.55,
    wrapLabel: "Wrap about",
    note: "250°F, wrap at the stall ~165°F, pull probe-tender ~203°F.",
  },
  {
    id: "pork-butt",
    label: "Pork butt",
    perLb: 1.25,
    restHrs: 1,
    wrapAt: 0.6,
    wrapLabel: "Wrap about",
    note: "250°F, wrap ~165°F if you wrap, pull ~203°F.",
  },
  {
    id: "ribs",
    label: "Ribs",
    perLb: 0,
    fixedHrs: 5.5,
    restHrs: 0.25,
    wrapAt: 0.55,
    wrapLabel: "Wrap about",
    note: "250°F, sauce last 30 minutes, pull on the bend test.",
  },
  {
    id: "chicken",
    label: "Chicken",
    perLb: 0.35,
    restHrs: 0.25,
    note: "300–325°F, pull breast at 160°F.",
  },
  {
    id: "turkey",
    label: "Turkey",
    perLb: 0.4,
    restHrs: 0.5,
    note: "225°F first 45 minutes, then 300–325°F. Breast 155–160°F, thighs 175°F+.",
  },
];

type Result = {
  fire: Date;
  on: Date;
  wrap?: Date;
  pull: Date;
  eat: Date;
  note: string;
  wrapLabel?: string;
};

function figure(plan: Plan, weightLb: number, eatTime: string): Result {
  const [h, m] = eatTime.split(":").map(Number);
  const eat = new Date();
  eat.setHours(h || 18, m || 0, 0, 0);
  const cookHrs = plan.fixedHrs ?? Math.max(1, weightLb * plan.perLb);
  const pull = new Date(eat.getTime() - plan.restHrs * 3600_000);
  const on = new Date(pull.getTime() - cookHrs * 3600_000);
  const fire = new Date(on.getTime() - 45 * 60_000);
  const wrap = plan.wrapAt
    ? new Date(on.getTime() + cookHrs * plan.wrapAt * 3600_000)
    : undefined;
  return { fire, on, wrap, pull, eat, note: plan.note, wrapLabel: plan.wrapLabel };
}

function fmt(d: Date, eat: Date) {
  const time = d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  const dayDiff = Math.round(
    (new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() -
      new Date(eat.getFullYear(), eat.getMonth(), eat.getDate()).getTime()) /
      86400_000
  );
  if (dayDiff === -1) return `${time} (day before)`;
  if (dayDiff < -1) return `${time} (${-dayDiff} days before)`;
  return time;
}

export default function CalculatorPage() {
  const [meatId, setMeatId] = useState("brisket");
  const [weight, setWeight] = useState("12");
  const [eatTime, setEatTime] = useState("18:00");
  const plan = PLANS.find((p) => p.id === meatId) ?? PLANS[0];
  const [result, setResult] = useState<Result>(() => figure(PLANS[0], 12, "18:00"));

  const inputCls =
    "mt-1 h-14 w-full rounded-2xl border-2 border-[#d8c9a8] bg-white px-4 text-lg text-ink outline-none focus:border-[#6f7f5e]";

  const rows: { label: string; when: Date }[] = [
    { label: "Light the fire", when: result.fire },
    { label: "Meat on", when: result.on },
    ...(result.wrap && result.wrapLabel
      ? [{ label: result.wrapLabel, when: result.wrap }]
      : []),
    { label: "Pull about", when: result.pull },
    { label: "Rest till you eat", when: result.eat },
  ];

  return (
    <main className="relative bg-[#f3ead8]">
      <div className="relative mx-auto max-w-2xl px-4 py-10">
        <BackButton fallback="/" />
        <p className="mt-4 text-xs uppercase tracking-[0.22em] text-[#55663f]">
          Recipes tell you how. This tells you when.
        </p>
        <h1 className="mt-2 font-display text-5xl font-bold text-ink">
          Cook-Time Calculator
        </h1>
        <p className="mt-3 text-lg text-ink/80">
          Pick the meat, pick when you want to eat. It figures backwards —
          when to light the fire, when to wrap, when to pull.
        </p>

        <div className="mt-8 rounded-3xl border border-[#d8c9a8] bg-white p-5 shadow-sm">
          <label className="block">
            <span className="text-base font-semibold text-ink">Meat</span>
            <select
              value={meatId}
              onChange={(e) => setMeatId(e.target.value)}
              className={inputCls}
            >
              {PLANS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
          </label>

          <label className="mt-4 block">
            <span className="text-base font-semibold text-ink">Weight (lb)</span>
            <input
              type="number"
              min="1"
              max="30"
              step="0.5"
              inputMode="decimal"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className={inputCls}
            />
          </label>

          <label className="mt-4 block">
            <span className="text-base font-semibold text-ink">Eat at</span>
            <input
              type="time"
              value={eatTime}
              onChange={(e) => setEatTime(e.target.value)}
              className={inputCls}
            />
          </label>

          <button
            type="button"
            onClick={() =>
              setResult(figure(plan, Math.max(0, Number(weight) || 0), eatTime || "18:00"))
            }
            className="mt-5 h-14 w-full rounded-2xl border border-[#44543a] bg-[#5f6f50] text-lg font-semibold text-[#f3ead8] shadow-sm hover:bg-[#44543a]"
          >
            Figure it
          </button>

          <div className="mt-6 space-y-3">
            {rows.map((r) => (
              <div
                key={r.label}
                className="flex items-baseline justify-between gap-4 border-b border-[#e9d8b4] pb-2 last:border-0"
              >
                <span className="text-base font-semibold text-ink">{r.label}</span>
                <span className="text-right font-display text-2xl font-bold text-[#55663f]">
                  {fmt(r.when, result.eat)}
                </span>
              </div>
            ))}
          </div>

          <p className="mt-4 text-base text-ink/80">{result.note}</p>
          <p className="mt-2 text-sm italic text-[#55663f]">
            Times are a plan, not a promise — temp and probe decide. And rest
            it: resting is the biggest tip there is.
          </p>
        </div>

        <div className="mt-8">
          <BackButton fallback="/" />
        </div>
      </div>
    </main>
  );
}
