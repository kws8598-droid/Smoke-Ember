// New Year hero video (Kelly, Dec 27, 2026) — replaces the Christmas Eve
// final Santa daily slot. Tap-to-play only (no autoplay) so it costs
// nothing in bandwidth until a visitor taps it. Video + poster vendored
// in at build time from scripts/photos/new-year-commercial.mp4.b64 and
// scripts/photos/new-year-commercial-poster.jpg.b64.
"use client";

import { useState } from "react";

export default function CountdownDailyVideo() {
  const [started, setStarted] = useState(false);
  return (
    <section className="relative mx-auto max-w-6xl px-4 pt-6" aria-label="New Year Smoke and Ember commercial">
      <p className="text-xs uppercase tracking-[0.22em] text-subtle">New Year — Smoke and Ember</p>
      <h2 className="mt-2 font-display text-4xl italic text-cream glow-ember">Pull up a chair.</h2>
      <p className="mt-3 max-w-3xl text-lg leading-8 text-parchment">
        Good barbecue takes time. Tap to watch.
      </p>
      <div className="relative mx-auto mt-4 aspect-[9/16] w-full max-w-md overflow-hidden rounded-2xl border border-ember/40">
        {started ? (
          <video
            src="/images/new-year-commercial.mp4"
            controls
            autoPlay
            playsInline
            preload="auto"
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <button
            type="button"
            onClick={() => setStarted(true)}
            className="absolute inset-0 flex h-full w-full items-center justify-center"
            aria-label="Play the New Year Smoke and Ember commercial"
          >
            <img
              src="/images/new-year-commercial-poster.jpg"
              alt="Glossy smoked ribs being sliced between the bones — Smoke and Ember Barbecue"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-ember text-3xl text-cream">
              ▶
            </span>
          </button>
        )}
      </div>
    </section>
  );
}
