// Christmas Countdown — Christmas Eve final Santa video (Dec 24).
// Tap-to-play only (no autoplay) so it costs nothing in bandwidth until a
// visitor taps it. The video file is the compressed cut at
// /images/christmas-eve-santa-final.mp4, vendored in at build time from
// scripts/photos/christmas-eve-santa-final.mp4.b64. No download
// call-to-action here — a visitor on the app already has it.
// This slot is replaced each day: the next day's run swaps this component
// to point at the new day's video, so only the current day shows.
"use client";

import { useState } from "react";

export default function CountdownDailyVideo() {
  const [started, setStarted] = useState(false);
  return (
    <section className="relative mx-auto max-w-6xl px-4 pt-6" aria-label="Christmas Eve final Santa video">
      <p className="text-xs uppercase tracking-[0.22em] text-subtle">Christmas Eve — Final Santa</p>
      <h2 className="mt-2 font-display text-4xl italic text-cream glow-ember">Merry Christmas from Smoke and Ember.</h2>
      <p className="mt-3 max-w-3xl text-lg leading-8 text-parchment">
        Merry Christmas Abby, Brooklyn, Preston, Oliver and Finn — and Merry Christmas from Smoke and Ember. Tap to watch.
      </p>
      <div className="relative mx-auto mt-4 aspect-[540/960] w-full max-w-md overflow-hidden rounded-2xl border border-ember/40">
        {started ? (
          <video
            src="/images/christmas-eve-santa-final.mp4"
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
            aria-label="Play the Christmas Eve final Santa video"
          >
            <img
              src="/images/christmas-eve-santa-final-poster.jpg"
              alt="Santa Claus on Christmas Eve — Merry Christmas from Smoke and Ember"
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
