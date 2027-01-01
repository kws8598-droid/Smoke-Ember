import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import BackButton from "@/components/BackButton";

export const metadata: Metadata = {
  title: "Gear & News — Charcoal, Smokers, Tools, Deals, and Recalls",
  description:
    "Charcoal, pellet grills, smokers, tools, deals, and recalls — checked plain, no sales talk. BBQ Folks Tested and Researched Pick labels on every pick.",
  alternates: { canonical: "/gear" },
  openGraph: {
    url: "https://smoke-and-ember.com/gear",
    title: "Gear & News · Smoke and Ember",
    description:
      "Charcoal, smokers, tools, deals, and recalls — checked plain, no sales talk.",
  },
};

// Gear & News (Jan 1, 2027): charcoal, pellet grills, smokers, tools,
// deals, recalls. Labels are the trust rule — BBQ FOLKS TESTED means
// real barbecue folks cooked with it; RESEARCHED PICK means specs and
// reviews checked. No affiliate links on this page yet; if that ever
// changes, disclosure goes at the top before any store link.
const sections = [
  { id: "charcoal", label: "Charcoal & Wood", link: "Best charcoal and wood for long cooks" },
  { id: "pellet-grills", label: "Pellet Grills", link: "Pellet grills worth a look, and what pellet smoke can and can't do" },
  { id: "smokers", label: "Smokers", link: "Smokers built right — firebox, stack, and steel checklist" },
  { id: "tools", label: "Tools", link: "Thermometers and tools that tell the truth" },
  { id: "deals", label: "Deals", link: "Barbecue deals checked this week, with dates" },
  { id: "recalls", label: "Recalls & Safety", link: "Official barbecue recalls and safety notices" },
];

function Label({ kind }: { kind: "tested" | "researched" }) {
  return (
    <span className="inline-block rounded-full bg-ember px-3 py-1 text-xs font-bold uppercase tracking-wide text-cream">
      {kind === "tested" ? "BBQ Folks Tested" : "Researched Pick"}
    </span>
  );
}

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="mt-10 scroll-mt-24 rounded-2xl border border-ember/30 bg-bark p-5 sm:p-6">
      <h2 className="font-display text-3xl italic text-cream sm:text-4xl">{title}</h2>
      <div className="mt-3 space-y-3 text-parchment/90">{children}</div>
    </section>
  );
}

export default function GearPage() {
  return (
    <main className="page-light relative">
      <div className="relative mx-auto max-w-4xl px-4 py-12">
        <BackButton fallback="/" />
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ember">
          Smoke and Ember Barbecue
        </p>
        <h1 className="mt-2 font-display text-5xl italic text-cream">Gear &amp; News</h1>
        <p className="mt-3 max-w-xl text-lg text-parchment/90">
          Charcoal, smokers, tools, deals, and recalls — checked plain, no sales talk.
          Nobody pays to rank higher here, and there are no affiliate links on this page.
          If that ever changes, it will say so right at the top.
        </p>

        <nav aria-label="Gear sections" className="mt-6 flex flex-wrap gap-2">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              aria-label={s.link}
              className="rounded-full border border-ember/50 px-4 py-2 font-semibold text-cream underline decoration-ember decoration-2 underline-offset-4 hover:text-ember-hot"
            >
              {s.label}
            </a>
          ))}
        </nav>

        <div className="mt-6 rounded-2xl border border-ember/30 bg-bark p-5 sm:p-6">
          <h2 className="font-display text-2xl italic text-cream">How to read the labels</h2>
          <ul className="mt-2 list-disc space-y-2 pl-5 text-parchment/90">
            <li>
              <Label kind="tested" /> — real barbecue folks cooked with it and stand behind it.
            </li>
            <li>
              <Label kind="researched" /> — specs, manuals, warranty terms, and owner reviews
              checked. Not cooked on yet, and it says so.
            </li>
          </ul>
          <p className="mt-2 text-parchment/70">
            Prices and models change. Anything priced here shows the date it was checked.
          </p>
        </div>

        <Section id="charcoal" title="Charcoal & Wood">
          <p>
            <Label kind="tested" /> <strong>B&amp;B Char Logs</strong> — the favorite around
            here for long cooks. Dense logs burn steady and long, which is what a brisket or
            a pork butt asks for. Other folks swear by other bags, and that is fine — taste
            and your cooker get the final say.
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li>Briquettes and char logs for most long cooks; lump charcoal shines in the Weber kettle.</li>
            <li>Judge a bag by burn time, ash, smoke flavor, bag size, and price per pound — not the picture on the bag.</li>
            <li>Wood chips go on dry, one small handful. No soaking, no reloading all cook long.</li>
            <li>Poultry takes a palm-sized piece of wood. A little smoke goes a long way on chicken.</li>
          </ul>
          <p>
            Wood picks in plain words: post oak for brisket, hickory for pork, apple and
            pecan when you want it gentler, cherry for color on ribs and chicken. Put it to
            work in the{" "}
            <Link href="/recipes/central-texas-brisket" className="font-semibold text-cream underline decoration-ember decoration-2 underline-offset-4 hover:text-ember-hot">
              Central Texas Brisket recipe, post oak and all
            </Link>
            .
          </p>
        </Section>

        <Section id="pellet-grills" title="Pellet Grills">
          <p>
            <Label kind="researched" /> Pellet grills are easy and steady, and there is no
            shame in that. Said plain, though: pellet smoke alone runs lighter than
            stick-burner smoke. If deep smoke flavor is the goal, plan on a smoke tube or a
            second cooker down the road.
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li>Judge on temperature range and how steady it holds, hopper size, and grease cleanup.</li>
            <li>Warranty years and parts you can actually get matter more than an app screen.</li>
            <li>Count pellet cost per cook before you buy — it adds up on long cooks.</li>
            <li>Beginner or weeknight cook: a pellet grill earns its keep. Smoke-first cook: look at offsets below.</li>
          </ul>
          <p>
            Model-by-model picks land here after specs and owner reviews are checked and
            dated — no guessing from memory.
          </p>
        </Section>

        <Section id="smokers" title="Smokers">
          <p>
            <Label kind="researched" /> First smoker or next smoker, anatomy comes first:
            firebox on the side, no coals under the meat, and the stack on the cook-chamber
            end — never on the firebox. A picture that gets that wrong is selling you
            something.
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li>Steel thickness, door seal, and grate space in plain terms — fits two pork butts beats a square-inch number.</li>
            <li>Wheels, a cover, and parts you can order later.</li>
            <li>New to it? A kettle or a drum teaches fire control cheap. An offset is the deep end, in a good way.</li>
          </ul>
          <p>
            Not sure what to cook first on it?{" "}
            <Link href="/ask" className="font-semibold text-cream underline decoration-ember decoration-2 underline-offset-4 hover:text-ember-hot">
              Ask Smoke-Ember for pit temperatures, times, and wood
            </Link>
            .
          </p>
        </Section>

        <Section id="tools" title="Tools">
          <p>
            <Label kind="researched" /> Thermometers lead this section. Resting the meat and
            knowing the real temperature are the two biggest tips on this whole site, and a
            thermometer that tells the truth proves both.
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li>Instant-read for checking doneness, leave-in probes for watching a long cook.</li>
            <li>Judge on accuracy, battery, waterproofing, and grip with greasy hands.</li>
            <li>Then the workhorses: tongs, heat gloves, a chimney starter, butcher paper, a spray bottle, and a board big enough for a brisket.</li>
          </ul>
          <p>
            Exact thermometer picks land here once checked and dated. Meanwhile, the{" "}
            <Link href="/temp-chart" className="font-semibold text-cream underline decoration-ember decoration-2 underline-offset-4 hover:text-ember-hot">
              Smoke and Ember temperature chart for every cut
            </Link>{" "}
            tells you what number you are shooting for.
          </p>
        </Section>

        <Section id="deals" title="Deals">
          <p>
            Real sales only, checked by hand, every deal dated. No fake countdowns and no
            &ldquo;was&rdquo; prices that cannot be verified. Expired deals come down.
          </p>
          <p>
            <strong>Checked January 1, 2027:</strong> no deals posted yet. This section
            starts once the weekly checking rhythm is running, so it never goes stale in
            public. Prices change — check the store before you drive.
          </p>
        </Section>

        <Section id="recalls" title="Recalls & Safety">
          <p>
            Official notices only — the U.S. Consumer Product Safety Commission and the
            manufacturer&apos;s own word, with model numbers, the hazard in plain words, and
            what to do about it. No shopping links on recall items, ever. Safety is not a
            sales channel.
          </p>
          <p>
            <strong>Checked January 1, 2027:</strong> no barbecue recalls posted here yet.
            Check the{" "}
            <a
              href="https://www.cpsc.gov/Recalls"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-cream underline decoration-ember decoration-2 underline-offset-4 hover:text-ember-hot"
            >
              official CPSC recall list for grills, smokers, and outdoor cooking gear
            </a>{" "}
            any time.
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li>Never cook in a garage — carbon monoxide does not care how cold it is.</li>
            <li>Hot ash goes in a metal can with a lid, away from the house and the deck.</li>
            <li>Grease fires: lid down, vents closed, no water. Keep kids and dogs back from the pit.</li>
          </ul>
        </Section>

        <p className="mt-10 text-parchment/80">
          Pull up a chair.{" "}
          <Link href="/recipes" className="font-semibold text-cream underline decoration-ember decoration-2 underline-offset-4 hover:text-ember-hot">
            Browse all Smoke and Ember barbecue recipes
          </Link>
          .
        </p>
        <div className="mt-6">
          <BackButton fallback="/" />
        </div>
      </div>
    </main>
  );
}
