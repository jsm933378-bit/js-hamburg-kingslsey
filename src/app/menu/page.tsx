import type { Metadata } from "next";

import { MenuBoard } from "@/components/menu-board";
import { diner } from "@/lib/diner";

export const metadata: Metadata = {
  title: "Menu",
  description: `The board at ${diner.name} Kingsley: breakfast, burgers, pie, and coffee.`,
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
        Breakfast, burgers, and pie. Sample plates are on the board until we
        load the real Kingsley menu. Hours are Wednesday through Friday 7 to 3,
        Saturday and Sunday 8 to 3.
      </p>
      <div className="mt-10">
        <MenuBoard />
      </div>
    </div>
  );
}
