// Christmas Countdown — today's video (Day 20, Dec 20). Ember Cherry Dr Pepper Double-Smoked Ham.
// Tap-to-play only (no autoplay) so it costs nothing in bandwidth until a
// visitor taps it. The video file is the compressed cut at
// /images/christmas-countdown-dec20.mp4, vendored in at build time from
// scripts/photos/christmas-countdown-dec20.mp4.b64. No download
// call-to-action here — a visitor on the app already has it.
// This slot is replaced each day: the next day's run swaps this component
// to point at the new day's video, so only the current day shows.
"use client";

import { useState } from "react";
import Link from "next/link";

export default function CountdownDailyVideo() {
  const [started, setStarted] = useState(false);
  return (
    <section className="relative mx-auto max-w-6xl px-4 pt-6" aria-label="Christmas Countdown, Day 20 video">
      <p className="text-xs uppercase tracking-[0.22em] text-subtle">Christmas Countdown — Day 20</p>
      <h2 className="mt-2 font-display text-4xl italic text-cream glow-ember">Day 20: Ember Cherry Dr Pepper Double-Smoked Ham.</h2>
      <p className="mt-3 max-w-3xl text-lg leading-8 text-parchment">
        275°F over pecan and cherry, spritzed while it cooks, brown sugar honey glaze at the end. Tap to watch.
      </p>
      <p className="mt-3 max-w-3xl text-lg leading-8 text-parchment">
        <Link href="/recipes/ember-cherry-dr-pepper-double-smoked-ham" className="font-semibold text-cream underline decoration-ember underline-offset-4 hover:text-ember">
          Full recipe: Ember Cherry Dr Pepper Double-Smoked Ham →
        </Link>
      </p>
      <div className="relative mx-auto mt-4 aspect-[720/1280] w-full max-w-md overflow-hidden rounded-2xl border border-ember/40">
        {started ? (
          <video
            src="/images/christmas-countdown-dec20.mp4"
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
            aria-label="Play the Christmas Countdown Day 20 video"
          >
            <img
              src="/images/christmas-countdown-dec20-poster.jpg"
              alt="Santa and Mrs. Claus with the Cherry Dr Pepper double-smoked ham — Christmas Countdown, Day 20"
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
