import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { MenuBoard } from "@/components/menu-board";
import { buttonVariants } from "@/components/ui/button";
import { diner, menuFeeNote, menuRevision } from "@/lib/diner";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Menu",
  description: `The board at ${diner.name} Kingsley: omelets, platters, homemade pancakes, burgers, sandwiches, and coffee.`,
};

export default function MenuPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
      <p className="font-mono text-xs uppercase tracking-[0.28em] text-ember">
        {diner.address.street} · Kingsley · {menuRevision}
      </p>
      <h1 className="mt-2 font-heading text-6xl tracking-[0.08em] text-cream sm:text-7xl">
        THE BOARD
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-cream/80">
        Both sides of Tiffany’s Kingsley menu — breakfast anytime, then
        burgers, sandwiches, and shakes. Prices match the printed board.
        Wednesday through Friday 7 to 3, Saturday and Sunday 8 to 3.
      </p>
      <p className="mt-3 max-w-2xl font-mono text-xs text-muted-foreground">
        {menuFeeNote}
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
      <div className="mt-16 grid gap-8 lg:grid-cols-2">
        {diner.printedMenus.map((sheet) => (
          <figure
            key={sheet.src}
            className="overflow-hidden rounded-md border border-primary/30 bg-black/70"
          >
            <figcaption className="border-b border-primary/20 px-4 py-3 font-mono text-xs uppercase tracking-[0.18em] text-ember">
              Printed board · {sheet.label} · {menuRevision}
            </figcaption>
            <a href={sheet.src} target="_blank" rel="noopener noreferrer">
              <Image
                src={sheet.src}
                alt={`Printed ${diner.fullName} ${sheet.label} menu, ${menuRevision}`}
                width={sheet.width}
                height={sheet.height}
                className="mx-auto h-auto w-full bg-cream object-contain"
                sizes="(max-width: 1024px) 100vw, 32rem"
                quality={85}
              />
            </a>
          </figure>
        ))}
      </div>
    </div>
  );
}
