import type { Metadata } from "next";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { diner, family } from "@/lib/diner";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About us",
  description: `Family-owned diner at ${diner.name} Kingsley. The South Airport recipes, now on Main Street.`,
};

export default function AboutPage() {
  return (
    <div>
      <section className="border-b border-primary/20 bg-black/45">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-ember">
            About the crew
          </p>
          <h1 className="mt-3 max-w-4xl font-heading text-5xl leading-[0.95] tracking-[0.06em] text-cream sm:text-7xl">
            {family.headline.toUpperCase()}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {family.intro}
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-5 rounded-md border border-primary/20 bg-black/55 p-6 text-base leading-relaxed text-cream/90 backdrop-blur-[2px] sm:p-8">
          {family.story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/menu"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-11 rounded-sm px-5 font-heading tracking-[0.16em]"
              )}
            >
              EAT WITH US
            </Link>
            <Link
              href="/visit"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-11 rounded-sm border-primary/50 px-5 font-heading tracking-[0.16em] text-cream"
              )}
            >
              FIND US
            </Link>
          </div>
        </div>

        <ol className="relative space-y-0 rounded-md border border-primary/20 bg-black/55 py-6 pr-6 pl-8 backdrop-blur-[2px] sm:py-8 sm:pr-8 sm:pl-10">
          {family.timeline.map((stop) => (
            <li key={stop.year} className="relative border-l-2 border-primary/50 pb-10 pl-6 last:pb-0">
              <span
                aria-hidden="true"
                className="absolute -left-[9px] top-1 size-4 rounded-full border-2 border-primary bg-black"
              />
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-ember">
                {stop.year}
              </p>
              <h2 className="mt-1 font-heading text-3xl tracking-[0.1em] text-cream">
                {stop.title.toUpperCase()}
              </h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                {stop.detail}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-t border-primary/20 bg-black/40">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="font-heading text-4xl tracking-[0.12em] text-cream sm:text-5xl">
            WHAT WE STAND ON
          </h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {family.crew.map((person) => (
              <li
                key={person.name}
                className="border border-primary/30 bg-card p-5"
              >
                <p className="font-heading text-2xl tracking-[0.08em] text-primary">
                  {person.name.toUpperCase()}
                </p>
                <p className="mt-1 font-mono text-xs uppercase tracking-[0.18em] text-ember">
                  {person.role}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {person.note}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
