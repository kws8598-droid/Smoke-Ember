// Video catalog (Kelly, Dec 27, 2026): Christmas Countdown intro and Santa
// testimonial moved off the homepage after Christmas, saved here in the back
// of the app for next year. Homepage stays clean; footer links here.
import type { Metadata } from "next";
import Link from "next/link";
import CountdownIntroVideo from "@/components/CountdownIntroVideo";
import SantaTestimonialVideo from "@/components/SantaTestimonialVideo";

export const metadata: Metadata = {
  title: "Videos",
  description: "Smoke and Ember videos, saved in one place — including the Christmas Countdown intro and Santa's testimonial.",
};

export default function VideosPage() {
  return (
    <main className="relative bg-ink pb-16">
      <section className="relative mx-auto max-w-6xl px-4 pt-10">
        <p className="text-xs uppercase tracking-[0.22em] text-ember">Smoke and Ember</p>
        <h1 className="mt-2 font-display text-5xl italic text-cream glow-ember">Videos</h1>
        <p className="mt-3 max-w-3xl text-lg leading-8 text-parchment">
          Saved videos, kept in the back of the app. The Christmas Countdown intro and Santa&apos;s
          testimonial live here now — saved for next Christmas. Tap a video to watch.
        </p>
        <p className="mt-4">
          <Link href="/" className="text-sm font-semibold text-ember underline decoration-ember decoration-2 underline-offset-4 hover:text-ember-hot">
            ← Back home
          </Link>
        </p>
      </section>
      <CountdownIntroVideo />
      <SantaTestimonialVideo />
    </main>
  );
}
