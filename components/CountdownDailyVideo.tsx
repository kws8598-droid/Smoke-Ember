// New Year hero video (Kelly, Dec 27, 2026) — Kristy's New Year's Eve
// video in the slot under the manger, replacing the commercial there
// (commercial stays live on Instagram/Page/YouTube). Tap-to-play only
// (no autoplay) so it costs nothing in bandwidth until a visitor taps
// it. Video + poster vendored in at build time from
// scripts/photos/new-years-eve.mp4.b64 and
// scripts/photos/new-years-eve-poster.jpg.b64.
"use client";

import { useState } from "react";

export default function CountdownDailyVideo() {
  const [started, setStarted] = useState(false);
  return (
    <section className="relative mx-auto max-w-6xl px-4 pt-6" aria-label="New Year's Eve Smoke and Ember video">
      <p className="text-xs uppercase tracking-[0.22em] text-subtle">New Year&apos;s Eve — Smoke and Ember</p>
      <h2 className="mt-2 font-display text-4xl italic text-cream glow-ember">Pull up a chair.</h2>
      <p className="mt-3 max-w-3xl text-lg leading-8 text-parchment">
        Out with the old. In with the smoke! Tap to watch.
      </p>
      <div className="relative mx-auto mt-4 aspect-[9/16] w-full max-w-md overflow-hidden rounded-2xl border border-ember/40">
        {started ? (
          <video
            src="/images/new-years-eve.mp4"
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
            aria-label="Play the New Year's Eve Smoke and Ember video"
          >
            <img
              src="/images/new-years-eve-poster.jpg"
              alt="Sliced smoked brisket with a deep smoke ring — Smoke and Ember Barbecue"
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
