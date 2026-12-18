import type { Metadata } from "next";
import Link from "next/link";

import { MenuBoard } from "@/components/menu-board";
import { buttonVariants } from "@/components/ui/button";
import { diner } from "@/lib/diner";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Menu",
  description: `The board at ${diner.name} Kingsley: breakfast, burgers, homemade pancakes, and coffee.`,
};

export default function MenuPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
      <p className="font-mono text-xs uppercase tracking-[0.28em] text-ember">
        {diner.address.street} · Kingsley
      </p>
      <h1 className="mt-2 font-heading text-6xl tracking-[0.08em] text-cream sm:text-7xl">
        THE BOARD
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-cream/80">
        Same South Airport favorites, cooked in Kingsley. Breakfast anytime we
        are open, hand-pattied burgers, and homemade pancakes. Window prices
        marked Ask can change — call {diner.phone} or order online. Wednesday
        through Friday 7 to 3, Saturday and Sunday 8 to 3.
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <a
          href={diner.orderUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            buttonVariants({ size: "lg" }),
            "h-11 rounded-sm px-5 font-heading tracking-[0.16em]"
          )}
        >
          ORDER ONLINE
        </a>
        <Link
          href="/visit"
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "h-11 rounded-sm border-primary/50 px-5 font-heading tracking-[0.16em] text-cream"
          )}
        >
          HOURS &amp; MAP
        </Link>
      </div>
      <div className="mt-10">
        <MenuBoard />
      </div>
    </div>
  );
}
