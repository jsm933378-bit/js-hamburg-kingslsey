import type { Metadata } from "next";

import { MenuBoard } from "@/components/menu-board";
import { diner } from "@/lib/diner";

export const metadata: Metadata = {
  title: "Menu",
  description: `The full board at ${diner.name}: breakfast all day, skillets, burgers, pie, and bottomless coffee.`,
};

export default function MenuPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
      <p className="font-mono text-xs uppercase tracking-[0.28em] text-ember">
        Kitchen window · printed daily
      </p>
      <h1 className="mt-2 font-heading text-6xl tracking-[0.08em] text-cream sm:text-7xl">
        THE BOARD
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
        Breakfast never clocks out. Burgers hit the press at 10:30. Pie is cut
        to order. Prices are sample diner fare — we will swap in your real
        menu the minute you send it.
      </p>
      <div className="mt-10">
        <MenuBoard />
      </div>
    </div>
  );
}
