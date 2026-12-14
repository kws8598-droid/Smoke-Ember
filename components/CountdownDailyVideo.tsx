// Christmas Countdown — today's video (Day 14, Dec 14). Mrs. Claus finishes the pepper-coriander rub, Santa carries the
// pastrami out with Charlie and Peanut, forest critters meet him,
// he puts it on the smoker and explains the wrap.
// Tap-to-play only (no autoplay) so it costs nothing in bandwidth until a
// visitor taps it. The video file is the compressed cut at
// /images/christmas-countdown-dec14.mp4, vendored in at build time from
// scripts/photos/christmas-countdown-dec14.mp4.b64. No download
// call-to-action here — a visitor on the app already has it.
// This slot is replaced each day: the next day's run swaps this component
// to point at the new day's video, so only the current day shows.
"use client";

import { useState } from "react";
import Link from "next/link";

export default function CountdownDailyVideo() {
  const [started, setStarted] = useState(false);
  return (
    <section className="relative mx-auto max-w-6xl px-4 pt-6" aria-label="Christmas Countdown, Day 14 video">
      <p className="text-xs uppercase tracking-[0.22em] text-subtle">Christmas Countdown — Day 14</p>
      <h2 className="mt-2 font-display text-4xl italic text-cream glow-ember">Day 14: Ember Smoked Pastrami.</h2>
      <p className="mt-3 max-w-3xl text-lg leading-8 text-parchment">
        Mrs. Claus finishes the pepper and coriander rub, then Santa carries the pastrami out — Charlie, Peanut, and the forest critters meet him at the smoker. Tap to watch.
      </p>
      <p className="mt-3 max-w-3xl text-lg leading-8 text-parchment">
        <Link href="/recipes/ember-smoked-pastrami" className="font-semibold text-cream underline decoration-ember underline-offset-4 hover:text-ember">
          Full recipe: Ember Smoked Pastrami →
        </Link>
      </p>
      <div className="relative mx-auto mt-4 aspect-[640/1184] w-full max-w-md overflow-hidden rounded-2xl border border-ember/40">
        {started ? (
          <video
            src="/images/christmas-countdown-dec14.mp4"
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
            aria-label="Play the Christmas Countdown Day 14 video"
          >
            <img
              src="/images/christmas-countdown-dec14-poster.jpg"
              alt="Santa and Mrs. Claus with the pastrami — Christmas Countdown, Day 14"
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
