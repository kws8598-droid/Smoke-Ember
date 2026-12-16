// Christmas Countdown — dedicated videos page (Kelly, Dec 8, 2026).
// The catch-up archive moved off the homepage so visitors reach the recipes
// sooner — the homepage keeps only today's video plus a link here. This page
// renders the same CountdownArchive component (components/CountdownArchive.tsx),
// which the daily cron keeps appending to each morning. The archive stays up
// through Dec 26, then comes down Dec 27 with the rest of the countdown.
import Image from "next/image";
import Link from "next/link";
import CountdownArchive from "@/components/CountdownArchive";
import BackButton from "@/components/BackButton";

export const metadata = {
  title: "Christmas Countdown Videos",
  description:
    "Every Smoke and Ember Christmas Countdown video so far, newest first — tap to watch, with the full recipe one tap away.",
};

export default function ChristmasCountdownPage() {
  return (
    <main className="page-light relative">
      <div className="relative overflow-hidden">
        <Image src="/images/christmas-banner.jpg" alt="" fill sizes="100vw" className="object-cover object-top" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-cream/40 via-cream/25 to-cream/70" />
        <div className="relative mx-auto max-w-6xl px-4 pt-8">
          <BackButton fallback="/" />
          <p className="mt-4 text-xs uppercase tracking-[0.22em] text-subtle">Christmas Countdown — Catch up</p>
          <h1 className="mt-2 font-display text-5xl italic text-cream glow-ember">All the countdown videos.</h1>
          <p className="mt-3 max-w-xl text-lg leading-8 text-parchment">
            Missed a day? Every Christmas Countdown video so far, newest first. Tap to watch, with the full recipe one tap away.
          </p>
        </div>
        <CountdownArchive />
        <div className="relative mx-auto max-w-6xl px-4 pb-10 pt-6">
          <Link href="/" className="text-sm font-semibold text-cream underline decoration-ember underline-offset-4 hover:text-ember">
            ← Back to the homepage
          </Link>
        </div>
      </div>
    </main>
  );
}
