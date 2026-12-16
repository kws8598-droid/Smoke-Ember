"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import InstallAppButton from "@/components/InstallAppButton";
import ShareButton from "@/components/ShareButton";

const links = [
  { href: "/recipes", label: "Recipes" },
  { href: "/desserts", label: "Desserts" },
  { href: "/wild-game", label: "Wild Game" },
  { href: "/breads", label: "Breads" },
  { href: "/wisdom", label: "Tips" },
  { href: "/cooks", label: "My Cooks" },
];

export default function Header() {
  const path = usePathname();
  return (
    <header className="sticky top-0 z-40 border-b border-cream/20 bg-[#5f6f50]/95 backdrop-blur-md">
      <InstallAppButton />
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-3 px-7 sm:h-20 sm:px-4">
        <Link href="/" className="font-display text-[28px] font-medium italic tracking-tight text-cream sm:text-3xl">
          Smoke <img src="/ember.svg" alt="" className="mx-2 inline h-8 w-6 object-contain" /> Ember
        </Link>
        <div className="flex items-center gap-2">
          <ShareButton />
        </div>
      </div>
      <nav aria-label="Site" className="border-t border-cream/20">
        <div className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4 py-2 sm:px-4">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`whitespace-nowrap rounded-full border px-4 py-2 text-base font-semibold ${path === l.href || path.startsWith(`${l.href}/`) ? "border-ink bg-cream text-ink shadow-sm underline decoration-[#5f6f50] decoration-2 underline-offset-4" : "border-cream/70 bg-cream text-ink hover:bg-[#e9d8b4]"}`}
            >
              {l.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
