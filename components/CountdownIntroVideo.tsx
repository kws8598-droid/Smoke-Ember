// The Christmas Countdown intro — Santa, Charlie, and Peanut kick off
// 30 days of Christmas cooks. Tap-to-play only (no autoplay) so it costs
// nothing in bandwidth until a visitor taps it. The video file is the
// compressed ~1 MB cut at /images/christmas-countdown-intro.mp4, vendored
// in at build time from scripts/photos/christmas-countdown-intro.mp4.b64.
"use client";

import { useState } from "react";

export default function CountdownIntroVideo() {
  const [started, setStarted] = useState(false);
  return (
    <section className="relative mx-auto max-w-6xl px-4 pt-6" aria-label="Christmas Countdown intro video">
      <p className="text-xs uppercase tracking-[0.22em] text-subtle">The countdown is on</p>
      <h2 className="mt-2 font-display text-4xl italic text-cream glow-ember">30 days of Christmas cooks.</h2>
      <p className="mt-3 max-w-3xl text-lg leading-8 text-parchment">
        Santa, Charlie, and Peanut kick off the Christmas Countdown — a new Smoke-Ember recipe every day, starting
        December 1st. Tap to watch.
      </p>
      <div className="relative mt-4 aspect-video w-full overflow-hidden rounded-2xl border border-ember/40">
        {started ? (
          <video
            src="/images/christmas-countdown-intro.mp4"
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
            aria-label="Play the Christmas Countdown intro video"
          >
            <img
              src="/images/christmas-countdown-intro-poster.jpg"
              alt="Santa, Charlie, and Peanut in the kitchen — Christmas Countdown, starts December 1st"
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
