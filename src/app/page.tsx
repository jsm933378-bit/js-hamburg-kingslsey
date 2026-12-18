import Link from "next/link";

import { DepartureBoard } from "@/components/departure-board";
import { SpecialsSign } from "@/components/specials-sign";
import { buttonVariants } from "@/components/ui/button";
import { diner, featuredPlates } from "@/lib/diner";
import { cn } from "@/lib/utils";

export default function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-10">
          <h1 className="font-heading text-[clamp(3.25rem,11vw,9.5rem)] leading-[0.82] tracking-[0.04em] text-cream">
            {diner.name.toUpperCase()}
            <span className="block text-primary">KINGSLEY</span>
          </h1>
        </div>
        <div className="mx-auto flex max-w-6xl items-end px-4 pt-8 pb-16 sm:px-6 sm:pt-10 sm:pb-20">
          <div className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-ember">
              {diner.address.city} · Est. {diner.established}
            </p>
            <p className="mt-3 font-heading text-4xl leading-[0.9] tracking-[0.06em] text-cream sm:text-5xl lg:text-6xl">
              ALL ABOARD
              <span className="block text-primary">BREAKFAST &amp; BURGERS</span>
            </p>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-cream/85">
              {diner.name} Kingsley is a family diner on Main Street. Omelets
              and homemade pancakes in the morning, a Bronco when you want the
              namesake, and a locomotive on the tracks behind every plate.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/menu"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-12 rounded-sm px-6 font-heading text-lg tracking-[0.16em]"
                )}
              >
                SEE THE MENU
              </Link>
              <Link
                href="/visit"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-12 rounded-sm border-primary/50 bg-black/35 px-6 font-heading text-lg tracking-[0.16em] text-cream"
                )}
              >
                HOURS &amp; MAP
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-2xl px-4 pb-4 sm:px-6 sm:pb-6">
        <SpecialsSign />
      </section>

      <section className="border-y border-primary/20 bg-black/72 backdrop-blur-[2px]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-ember">
                On the grill
              </p>
              <h2 className="mt-1 font-heading text-4xl tracking-[0.12em] text-cream sm:text-5xl">
                WHAT PEOPLE ORDER TWICE
              </h2>
            </div>
            <Link
              href="/menu"
              className="font-heading text-lg tracking-[0.14em] text-primary hover:underline"
            >
              FULL BOARD →
            </Link>
          </div>
          <ul className="grid gap-4 md:grid-cols-3">
            {featuredPlates.map((plate) => (
              <li
                key={plate.name}
                className="flex flex-col border border-primary/30 bg-card/90 p-5"
              >
                <span className="w-fit border border-primary/50 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-primary">
                  {plate.badge}
                </span>
                <h3 className="mt-4 font-heading text-3xl tracking-[0.08em] text-cream">
                  {plate.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {plate.blurb}
                </p>
                <p className="mt-5 font-mono text-ember">{plate.price}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:items-center">
        <div className="rounded-md border border-primary/20 bg-black/60 p-6 backdrop-blur-[2px] sm:p-8">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-ember">
            Still a family shop
          </p>
          <h2 className="mt-2 font-heading text-4xl tracking-[0.1em] text-cream sm:text-5xl">
            MAIN STREET
            <span className="block text-primary">KINGSLEY</span>
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">
            Same recipes as the South Airport diner. Same owners. A hometown
            stop at {diner.address.street} for omelets, pancakes, a Bronco, and a
            second cup.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/about"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "h-11 rounded-sm border-primary/50 px-5 font-heading tracking-[0.16em] text-cream"
              )}
            >
              READ THE STORY
            </Link>
            <Link
              href="/visit"
              className={cn(
                buttonVariants(),
                "h-11 rounded-sm px-5 font-heading tracking-[0.16em]"
              )}
            >
              PLAN A STOP
            </Link>
          </div>
        </div>
        <DepartureBoard />
      </section>
    </div>
  );
}
