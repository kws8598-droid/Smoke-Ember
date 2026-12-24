// Christmas Countdown — catch-up archive (Kelly, Dec 1, 2026).
// Past days stack up here so folks who miss a day can go back and watch.
// The daily slot (CountdownDailyVideo.tsx) always shows TODAY's video; this
// list holds every day that's already passed, newest first. The cron appends
// yesterday's video here each morning when it swaps in the new day.
// The archive stays up through Dec 26 (day after Christmas), then comes
// down to make room for New Year's Eve. Tap-to-play only (no autoplay),
// no download CTA — same as the daily slot. Video + poster files live at
// /images/christmas-countdown-decNN.mp4 and
// /images/christmas-countdown-decNN-poster.jpg — do NOT delete them while
// their day is in this list.
"use client";

import { useState } from "react";
import Link from "next/link";

type ArchiveDay = {
  day: number;
  title: string;
  recipe: string;
  video: string;
  poster: string;
};

// Past days, newest first. The cron appends each finished day here when it
// swaps in the next day's video.
const ARCHIVE: ArchiveDay[] = [
  {
    day: 24,
    title: "Smoked Turducken",
    recipe: "/recipes/smoked-turducken",
    video: "/images/christmas-countdown-dec24.mp4",
    poster: "/images/christmas-countdown-dec24-poster.jpg",
  },
  {
    day: 23,
    title: "Ember Star-Studded Ham",
    recipe: "/recipes/ember-star-studded-ham",
    video: "/images/christmas-countdown-dec23.mp4",
    poster: "/images/christmas-countdown-dec23-poster.jpg",
  },
  {
    day: 22,
    title: "Central Texas Brisket",
    recipe: "/recipes/central-texas-brisket",
    video: "/images/christmas-countdown-dec22.mp4",
    poster: "/images/christmas-countdown-dec22-poster.jpg",
  },
  {
    day: 21,
    title: "Smoked Leg of Lamb with Garlic, Rosemary, and Pesto",
    recipe: "/recipes/smoked-leg-of-lamb",
    video: "/images/christmas-countdown-dec21.mp4",
    poster: "/images/christmas-countdown-dec21-poster.jpg",
  },
  {
    day: 20,
    title: "Ember Cherry Dr Pepper Double-Smoked Ham",
    recipe: "/recipes/ember-cherry-dr-pepper-double-smoked-ham",
    video: "/images/christmas-countdown-dec20.mp4",
    poster: "/images/christmas-countdown-dec20-poster.jpg",
  },
  {
    day: 19,
    title: "Tini's Mac and Cheese",
    recipe: "/recipes/tinis-mac-and-cheese",
    video: "/images/christmas-countdown-dec19.mp4",
    poster: "/images/christmas-countdown-dec19-poster.jpg",
  },
  {
    day: 18,
    title: "Ember Fireball Whiskey Spare Ribs",
    recipe: "/recipes/ember-fireball-whiskey-spare-ribs",
    video: "/images/christmas-countdown-dec18.mp4",
    poster: "/images/christmas-countdown-dec18-poster.jpg",
  },
  {
    day: 17,
    title: "Black Forest Cheesecake",
    recipe: "/desserts/black-forest-cheesecake",
    video: "/images/christmas-countdown-dec17.mp4",
    poster: "/images/christmas-countdown-dec17-poster.jpg",
  },
  {
    day: 16,
    title: "Ember Philly Cheesesteak Sliders",
    recipe: "/recipes/ember-philly-cheesesteak-sliders",
    video: "/images/christmas-countdown-dec16.mp4",
    poster: "/images/christmas-countdown-dec16-poster.jpg",
  },
  {
    day: 15,
    title: "Smoked Gingerbread Ham",
    recipe: "/recipes/smoked-gingerbread-ham",
    video: "/images/christmas-countdown-dec15.mp4",
    poster: "/images/christmas-countdown-dec15-poster.jpg",
  },
  {
    day: 14,
    title: "Ember Smoked Pastrami",
    recipe: "/recipes/ember-smoked-pastrami",
    video: "/images/christmas-countdown-dec14.mp4",
    poster: "/images/christmas-countdown-dec14-poster.jpg",
  },
  {
    day: 13,
    title: "Smoked Prime Rib",
    recipe: "/recipes/smoked-prime-rib",
    video: "/images/christmas-countdown-dec13.mp4",
    poster: "/images/christmas-countdown-dec13-poster.jpg",
  },
  {
    day: 12,
    title: "Ember Crown Roast of Pork",
    recipe: "/recipes/ember-crown-roast-of-pork",
    video: "/images/christmas-countdown-dec12.mp4",
    poster: "/images/christmas-countdown-dec12-poster.jpg",
  },
  {
    day: 11,
    title: "Ember Standing Rib Roast",
    recipe: "/recipes/ember-standing-rib-roast",
    video: "/images/christmas-countdown-dec11.mp4",
    poster: "/images/christmas-countdown-dec11-poster.jpg",
  },
  {
    day: 10,
    title: "Ember Christmas Jelly Nougat",
    recipe: "/desserts/ember-christmas-jelly-nougat",
    video: "/images/christmas-countdown-dec10.mp4",
    poster: "/images/christmas-countdown-dec10-poster.jpg",
  },
  {
    day: 9,
    title: "Christmas Snack Mix",
    recipe: "/desserts/christmas-snack-mix",
    video: "/images/christmas-countdown-dec09.mp4",
    poster: "/images/christmas-countdown-dec09-poster.jpg",
  },
  {
    day: 8,
    title: "You're a Mean One Punch",
    recipe: "/recipes/youre-a-mean-one-punch",
    video: "/images/christmas-countdown-dec08.mp4",
    poster: "/images/christmas-countdown-dec08-poster.jpg",
  },
  {
    day: 7,
    title: "Eggnog Pie",
    recipe: "/desserts/eggnog-pie",
    video: "/images/christmas-countdown-dec07.mp4",
    poster: "/images/christmas-countdown-dec07-poster.jpg",
  },
  {
    day: 6,
    title: "Lebkuchen",
    recipe: "/desserts/lebkuchen",
    video: "/images/christmas-countdown-dec06.mp4",
    poster: "/images/christmas-countdown-dec06-poster.jpg",
  },
  {
    day: 5,
    title: "Cherry Dr Pepper Turkey",
    recipe: "/recipes/cherry-dr-pepper-turkey",
    video: "/images/christmas-countdown-dec05.mp4",
    poster: "/images/christmas-countdown-dec05-poster.jpg",
  },
  {
    day: 4,
    title: "Ember Honey Baked Ham",
    recipe: "/recipes/ember-honey-baked-ham",
    video: "/images/christmas-countdown-dec04.mp4",
    poster: "/images/christmas-countdown-dec04-poster.jpg",
  },
  {
    day: 3,
    title: "Ember Christmas Cranberries",
    recipe: "/desserts/ember-christmas-cranberries",
    video: "/images/christmas-countdown-dec03.mp4",
    poster: "/images/christmas-countdown-dec03-poster.jpg",
  },
  {
    day: 2,
    title: "Blueberry Coffee Cake",
    recipe: "/desserts/blueberry-coffee-cake",
    video: "/images/christmas-countdown-dec02.mp4",
    poster: "/images/christmas-countdown-dec02-poster.jpg",
  },
  {
    day: 1,
    title: "Ember Butter Rum Setting Glaze",
    recipe: "/recipes/ember-butter-rum-setting-glaze",
    video: "/images/christmas-countdown-dec01.mp4",
    poster: "/images/christmas-countdown-dec01-poster.jpg",
  },
];

function ArchiveCard({ entry }: { entry: ArchiveDay }) {
  const [started, setStarted] = useState(false);
  return (
    <div>
      <div className="relative mx-auto aspect-[640/1392] w-full max-w-[220px] overflow-hidden rounded-2xl border border-ember/40">
        {started ? (
          <video
            src={entry.video}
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
            aria-label={`Play the Christmas Countdown Day ${entry.day} video`}
          >
            <img
              src={entry.poster}
              alt={`Christmas Countdown, Day ${entry.day}: ${entry.title}`}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-ember text-2xl text-cream">
              ▶
            </span>
          </button>
        )}
      </div>
      <p className="mt-2 text-center text-base font-semibold text-cream">
        Day {entry.day}: {entry.title}
      </p>
      <p className="text-center text-sm">
        <Link
          href={entry.recipe}
          className="font-semibold text-cream underline decoration-ember underline-offset-4 hover:text-ember"
        >
          Full recipe →
        </Link>
      </p>
    </div>
  );
}

export default function CountdownArchive() {
  if (ARCHIVE.length === 0) {
    return null;
  }
  return (
    <section className="relative mx-auto max-w-6xl px-4 pt-6" aria-label="Christmas Countdown catch-up archive">
      <p className="text-xs uppercase tracking-[0.22em] text-subtle">Christmas Countdown — Catch up</p>
      <h2 className="mt-2 font-display text-3xl italic text-cream glow-ember">Missed a day? Catch up here.</h2>
      <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {ARCHIVE.map((entry) => (
          <ArchiveCard key={entry.day} entry={entry} />
        ))}
      </div>
    </section>
  );
}

