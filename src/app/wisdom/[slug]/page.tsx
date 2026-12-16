import Image from "next/image";
import BackButton from "@/components/BackButton";
import { notFound } from "next/navigation";
import { getWisdom, wisdom } from "@/lib/data";
export function generateStaticParams() { return wisdom.map((w) => ({ slug: w.slug })); }
export function generateMetadata({ params }: { params: { slug: string } }) { return { title: getWisdom(params.slug)?.title ?? "Tip" }; }
export default function WisdomArticle({ params }: { params: { slug: string } }) {
  const w = getWisdom(params.slug);
  if (!w) notFound();
  return (
    <main className="keep-dark">
      <section className="relative min-h-[40vh] overflow-hidden">
        <Image src={w.image} alt="" fill priority sizes="100vw" className="object-cover" unoptimized />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/25" />
        <div className="relative mx-auto max-w-3xl px-4 pb-10 pt-28">
          <BackButton fallback="/wisdom" />
          <p className="mt-4 text-xs uppercase tracking-[0.18em] text-ember">{w.kicker}</p>
          <h1 className="mt-2 font-display text-5xl italic text-cream">{w.title}</h1>
          <p className="mt-4 text-lg text-parchment/90">{w.summary}</p>
        </div>
      </section>
      <article className="mx-auto max-w-3xl px-4 py-12">
        {w.video && (
          <div className="mb-8">
            <p className="text-xs uppercase tracking-[0.18em] text-ember">Watch the tip</p>
            <video controls playsInline preload="metadata" className="mt-3 w-full max-w-md mx-auto rounded-2xl border border-white/10">
              <source src={w.video} type="video/mp4" />
            </video>
          </div>
        )}
        {w.body.map((b, i) => (
          <section key={i} className="mb-8">
            {b.heading && <h2 className="font-display text-2xl italic text-cream">{b.heading}</h2>}
            <div className={b.images ? "mt-2 flex flex-col gap-4 md:flex-row md:items-start" : "mt-2"}>
              {b.images && (
                <div className="flex shrink-0 flex-col gap-4 md:w-64">
                  {b.images.map((src) => (
                    <Image key={src} src={src} alt="" width={512} height={384} sizes="(max-width: 768px) 100vw, 256px" className="rounded-xl object-cover" />
                  ))}
                </div>
              )}
              <p className="leading-relaxed text-parchment/90">{b.text}</p>
            </div>
          </section>
        ))}
        {w.takeaways && w.takeaways.length > 0 && (
          <div className="rounded-2xl border border-white/10 bg-bark p-5">
            <p className="text-xs uppercase tracking-[0.18em] text-ember">Takeaways</p>
            <ul className="mt-3 space-y-2 text-parchment/90">{w.takeaways.map((t) => <li key={t}>• {t}</li>)}</ul>
          </div>
        )}
        <div className="mt-10">
          <BackButton fallback="/wisdom" />
        </div>
      </article>
    </main>
  );
}
