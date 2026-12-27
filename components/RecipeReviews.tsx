"use client";

import { useEffect, useState } from "react";

type Review = {
  id: string;
  name: string;
  stars: number;
  comment: string;
  created_at: string;
};

function Stars({ value }: { value: number }) {
  return (
    <span aria-label={`${value} out of 5 stars`} className="text-ember">
      {"★".repeat(value)}
      <span className="text-parchment/30">{"★".repeat(5 - value)}</span>
    </span>
  );
}

export default function RecipeReviews({ slug, title }: { slug: string; title: string }) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [stars, setStars] = useState(5);
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  useEffect(() => {
    let alive = true;
    fetch(`/api/reviews?slug=${encodeURIComponent(slug)}`)
      .then((r) => r.json())
      .then((d) => {
        if (alive && Array.isArray(d.reviews)) setReviews(d.reviews);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [slug]);

  const average =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.stars, 0) / reviews.length).toFixed(1)
      : null;

  async function submit() {
    if (status === "sending" || !name.trim() || !comment.trim()) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, name: name.trim(), stars, comment: comment.trim() }),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("sent");
      setName("");
      setComment("");
      setStars(5);
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="page-light mx-auto max-w-6xl px-4 pb-16 print:hidden">
      <h2 className="font-display text-3xl italic glow-ember">Reviews</h2>
      {average ? (
        <p className="mt-2 text-sm text-subtle">
          {average} out of 5 from {reviews.length} {reviews.length === 1 ? "cook" : "cooks"}
        </p>
      ) : (
        <p className="mt-2 text-sm text-subtle">No reviews yet — be the first to tell us how it turned out.</p>
      )}

      {reviews.length > 0 && (
        <div className="mt-6 space-y-4">
          {reviews.map((r) => (
            <div key={r.id} className="rounded-2xl border border-white/10 bg-bark p-4">
              <Stars value={r.stars} />
              <p className="mt-1 text-parchment/90">{r.comment}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.16em] text-subtle">— {r.name}</p>
            </div>
          ))}
        </div>
      )}

      <div className="mt-8 rounded-2xl border border-white/10 bg-bark p-5">
        <h3 className="text-lg text-cream">Cooked {title}? Leave a review</h3>
        <div className="mt-3 flex gap-1" role="radiogroup" aria-label="Star rating">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={stars === n}
              aria-label={`${n} star${n > 1 ? "s" : ""}`}
              onClick={() => setStars(n)}
              className={`text-3xl leading-none ${n <= stars ? "text-ember" : "text-parchment/30"}`}
            >
              ★
            </button>
          ))}
        </div>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={60}
          placeholder="Your name"
          className="mt-4 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-cream placeholder:text-subtle"
        />
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          maxLength={1000}
          rows={3}
          placeholder="How did it turn out?"
          className="mt-3 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-cream placeholder:text-subtle"
        />
        <button
          type="button"
          onClick={submit}
          disabled={status === "sending" || !name.trim() || !comment.trim()}
          className="mt-4 rounded-full bg-ember px-6 py-3 font-semibold text-ink disabled:opacity-50"
        >
          {status === "sending" ? "Sending…" : "Send review"}
        </button>
        {status === "sent" && (
          <p className="mt-3 text-sm text-parchment/90">
            Thanks! Your review will show here once it's approved.
          </p>
        )}
        {status === "error" && (
          <p className="mt-3 text-sm text-parchment/90">
            That didn't go through — please try again in a bit.
          </p>
        )}
      </div>
    </section>
  );
}
