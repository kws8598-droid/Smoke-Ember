"use client";
import Link from "next/link";
import { track } from "@vercel/analytics";
import type { ReactNode } from "react";

// Homepage click tracking (Kelly, Dec 22): where do folks go when they land?
export function trackClick(target: string, extra?: Record<string, string>) {
  try {
    track("homepage_click", { target, ...(extra || {}) });
  } catch {}
}

export function TrackedLink({
  href,
  target,
  className,
  children,
}: {
  href: string;
  target: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link href={href} className={className} onClick={() => trackClick(target, { href })}>
      {children}
    </Link>
  );
}

export function HomeSearch() {
  return (
    <form
      action="/recipes"
      method="get"
      role="search"
      className="mt-5 flex gap-2"
      onSubmit={(e) => {
        const q = new FormData(e.currentTarget).get("q");
        trackClick("search", { query: String(q || "").slice(0, 60) });
      }}
    >
      <label htmlFor="home-search" className="sr-only">Search recipes</label>
      <input id="home-search" name="q" type="search" placeholder="Search ribs, ham, beans…" className="h-14 min-w-0 flex-1 rounded-2xl border-2 border-[#d8c9a8] bg-white px-5 text-lg text-ink outline-none placeholder:text-ink/50 focus:border-[#6f7f5e]" />
      <button type="submit" className="inline-flex h-14 shrink-0 items-center rounded-2xl border border-[#44543a] bg-[#5f6f50] px-5 text-lg font-semibold text-[#f3ead8] shadow-sm hover:bg-[#44543a]">Search</button>
    </form>
  );
}
