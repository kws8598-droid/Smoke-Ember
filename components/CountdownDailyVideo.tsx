// Christmas Countdown — today's video (Day 19, Dec 19). Tini's Mac and Cheese.
// Tap-to-play only (no autoplay) so it costs nothing in bandwidth until a
// visitor taps it. The video file is the compressed cut at
// /images/christmas-countdown-dec19.mp4, vendored in at build time from
// scripts/photos/christmas-countdown-dec19.mp4.b64. No download
// call-to-action here — a visitor on the app already has it.
// This slot is replaced each day: the next day's run swaps this component
// to point at the new day's video, so only the current day shows.
"use client";

import { useState } from "react";
import Link from "next/link";

export default function CountdownDailyVideo() {
  const [started, setStarted] = useState(false);
  return (
    <section className="relative mx-auto max-w-6xl px-4 pt-6" aria-label="Christmas Countdown, Day 19 video">
      <p className="text-xs uppercase tracking-[0.22em] text-subtle">Christmas Countdown — Day 19</p>
      <h2 className="mt-2 font-display text-4xl italic text-cream glow-ember">Day 19: Tini's Mac and Cheese.</h2>
      <p className="mt-3 max-w-3xl text-lg leading-8 text-parchment">
        Bake 350°F, or smoke 250–275°F over apple wood till golden and bubbling. Tap to watch.
      </p>
      <p className="mt-3 max-w-3xl text-lg leading-8 text-parchment">
        <Link href="/recipes/tinis-mac-and-cheese" className="font-semibold text-cream underline decoration-ember underline-offset-4 hover:text-ember">
          Full recipe: Tini's Mac and Cheese →
        </Link>
      </p>
      <div className="relative mx-auto mt-4 aspect-[720/1280] w-full max-w-md overflow-hidden rounded-2xl border border-ember/40">
        {started ? (
          <video
            src="/images/christmas-countdown-dec19.mp4"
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
            aria-label="Play the Christmas Countdown Day 19 video"
          >
            <img
              src="/images/christmas-countdown-dec19-poster.jpg"
              alt="Santa and Mrs. Claus with Tini's mac and cheese — Christmas Countdown, Day 19"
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
