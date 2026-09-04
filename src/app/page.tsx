import Link from "next/link";

import { DepartureBoard } from "@/components/departure-board";
import { LocomotiveHero } from "@/components/locomotive-mark";
import { buttonVariants } from "@/components/ui/button";
import { diner, featuredPlates } from "@/lib/diner";
import { cn } from "@/lib/utils";

export default function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:py-16">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-ember">
              Est. {diner.established} · Riverton depot
            </p>
            <h1 className="mt-3 font-heading text-6xl leading-[0.9] tracking-[0.06em] text-cream sm:text-7xl lg:text-8xl">
              ALL ABOARD
              <span className="block text-primary">FOR BREAKFAST</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
              {diner.name} is a family diner with locomotive blood. Black
              background, orange lights, bottomless coffee, and a skillet that
              still hits like the 8:15.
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
                href="/about"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-12 rounded-sm border-primary/50 px-6 font-heading text-lg tracking-[0.16em] text-cream"
                )}
              >
                MEET THE FAMILY
              </Link>
            </div>
          </div>
          <LocomotiveHero className="drop-shadow-[0_0_40px_oklch(0.65_0.2_48/0.35)]" />
        </div>
      </section>

      <section className="border-y border-primary/20 bg-black/40">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-ember">
                Tonight’s lineup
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
                className="flex flex-col border border-primary/30 bg-card p-5"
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
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-ember">
            Still a family shop
          </p>
          <h2 className="mt-2 font-heading text-4xl tracking-[0.1em] text-cream sm:text-5xl">
            THREE GENERATIONS
            <span className="block text-primary">ONE DEPOT</span>
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">
            Hank ran the flat-top. Rosa ran the room. Their people still do.
            The ticket window is now the pie case. The whistle on the wall
            still works.
          </p>
          <Link
            href="/about"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "mt-6 h-11 rounded-sm border-primary/50 px-5 font-heading tracking-[0.16em] text-cream"
            )}
          >
            READ THE STORY
          </Link>
        </div>
        <DepartureBoard />
      </section>
    </div>
  );
}
