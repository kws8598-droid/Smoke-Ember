// Santa's testimonial — he downloaded the Smoke and Ember app and he's making
// one recipe a day till Christmas. Tap-to-play only (no autoplay) so it costs
// nothing in bandwidth until a visitor taps it. The video file is the
// compressed ~1 MB cut at /images/santa-testimonial-smoke-ember-app-v5.mp4,
// vendored in at build time from
// scripts/photos/santa-testimonial-smoke-ember-app-v5.mp4.b64.
// No download call-to-action here — a visitor on the app already has it.
"use client";

import { useState } from "react";

export default function SantaTestimonialVideo() {
  const [started, setStarted] = useState(false);
  return (
    <section className="relative mx-auto max-w-6xl px-4 pt-6" aria-label="Santa's Smoke and Ember testimonial">
      <p className="text-xs uppercase tracking-[0.22em] text-subtle">Straight from the North Pole</p>
      <h2 className="mt-2 font-display text-4xl italic text-cream glow-ember">Santa&apos;s making one a day.</h2>
      <p className="mt-3 max-w-3xl text-lg leading-8 text-parchment">
        Santa downloaded the Smoke and Ember app, and he&apos;s making one recipe a day till Christmas. Tap to watch.
      </p>
      <div className="relative mt-4 aspect-video w-full overflow-hidden rounded-2xl border border-ember/40">
        {started ? (
          <video
            src="/images/santa-testimonial-smoke-ember-app-v5.mp4"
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
            aria-label="Play Santa's Smoke and Ember testimonial video"
          >
            <img
              src="/images/santa-testimonial-poster.jpg"
              alt="Santa holding a phone with the Smoke and Ember app — one recipe a day till Christmas"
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
