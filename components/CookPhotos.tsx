"use client";

import { useEffect, useRef, useState } from "react";

type CookPhoto = {
  id: string;
  name: string;
  photo_url: string;
  created_at: string;
};

export default function CookPhotos({
  slug,
  title,
  heading = "Cooked this? Show us your plate",
  intro,
  emptyText = "No plates yet — be the first to show us how yours turned out.",
  addTitle = "Add your photo",
  photoLabel = "Choose a photo of your plate",
  thanksText = "Thanks! Your plate will show here once it's approved.",
  embedded = false,
}: {
  slug: string;
  title: string;
  heading?: string;
  intro?: string;
  emptyText?: string;
  addTitle?: string;
  photoLabel?: string;
  thanksText?: string;
  embedded?: boolean;
}) {
  const [photos, setPhotos] = useState<CookPhoto[]>([]);
  const [name, setName] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let alive = true;
    fetch(`/api/cook-photos?slug=${encodeURIComponent(slug)}`)
      .then((r) => r.json())
      .then((d) => {
        if (alive && Array.isArray(d.photos)) setPhotos(d.photos);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [slug]);

  async function submit() {
    if (status === "sending" || !name.trim() || !file) return;
    setStatus("sending");
    try {
      const form = new FormData();
      form.set("slug", slug);
      form.set("name", name.trim());
      form.set("photo", file);
      const res = await fetch("/api/cook-photos", { method: "POST", body: form });
      if (!res.ok) throw new Error("failed");
      setStatus("sent");
      setName("");
      setFile(null);
      if (fileRef.current) fileRef.current.value = "";
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className={embedded ? "mt-12 print:hidden" : "page-light mx-auto max-w-6xl px-4 pb-16 print:hidden"}>
      <h2 className={embedded ? "font-display text-3xl italic text-ink" : "font-display text-3xl italic glow-ember"}>{heading}</h2>
      {intro ? <p className={embedded ? "mt-2 max-w-xl font-medium text-ink/80" : "mt-2 text-sm text-subtle"}>{intro}</p> : null}
      {photos.length > 0 ? (
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3">
          {photos.map((p) => (
            <figure key={p.id} className="overflow-hidden rounded-2xl border border-white/10 bg-bark">
              {/* Visitor photos live in Supabase storage, shown as-is. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.photo_url}
                alt={`${title} cooked by ${p.name}`}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <figcaption className="px-3 py-2 text-xs uppercase tracking-[0.16em] text-subtle">
                — {p.name}
              </figcaption>
            </figure>
          ))}
        </div>
      ) : (
        <p className="mt-2 text-sm text-subtle">
          {emptyText}
        </p>
      )}

      <div className="mt-8 rounded-2xl border border-white/10 bg-bark p-5">
        <h3 className="text-lg text-cream">{addTitle}</h3>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={60}
          placeholder="Your name"
          className="mt-4 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-cream placeholder:text-subtle"
        />
        <input
          ref={fileRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          aria-label={photoLabel}
          className="mt-3 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-cream file:mr-3 file:rounded-full file:border-0 file:bg-ember file:px-4 file:py-2 file:font-semibold file:text-ink"
        />
        <button
          type="button"
          onClick={submit}
          disabled={status === "sending" || !name.trim() || !file}
          className="mt-4 rounded-full bg-ember px-6 py-3 font-semibold text-ink disabled:opacity-50"
        >
          {status === "sending" ? "Sending…" : "Send photo"}
        </button>
        <p className="mt-3 text-sm text-subtle">Photos show here after approval. No spam, no junk.</p>
        {status === "sent" && (
          <p className="mt-2 text-sm text-parchment/90">
            {thanksText}
          </p>
        )}
        {status === "error" && (
          <p className="mt-2 text-sm text-parchment/90">
            That didn't go through — please try again in a bit. Photos need to be JPG, PNG, or
            WebP, under 8 MB.
          </p>
        )}
      </div>
    </section>
  );
}
