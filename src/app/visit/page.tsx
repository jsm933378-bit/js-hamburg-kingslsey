import type { Metadata } from "next";
import Link from "next/link";

import { DepartureBoard } from "@/components/departure-board";
import { buttonVariants } from "@/components/ui/button";
import { diner } from "@/lib/diner";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Visit",
  description: `Hours, map, and phone for ${diner.fullName} at ${diner.address.street}.`,
};

export default function VisitPage() {
  return (
    <div>
      <section className="border-b border-primary/20 bg-black/45">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-ember">
            Find the diner
          </p>
          <h1 className="mt-3 font-heading text-5xl leading-[0.95] tracking-[0.06em] text-cream sm:text-7xl">
            413 W MAIN
            <span className="block text-primary">KINGSLEY</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Breakfast and burgers Wednesday through Sunday. Closed Monday and
            Tuesday. Drive-through when you are rolling through town, or pull
            in and sit down.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div className="space-y-6 rounded-md border border-primary/20 bg-black/60 p-6 backdrop-blur-[2px] sm:p-8">
          <div>
            <h2 className="font-heading text-3xl tracking-[0.12em] text-cream">
              THE STOP
            </h2>
            <p className="mt-3 font-mono text-sm leading-relaxed text-cream">
              <a
                className="hover:text-primary"
                href={diner.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {diner.address.street}
                <br />
                {diner.address.city}, {diner.address.state} {diner.address.zip}
              </a>
            </p>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-ember">
              Call
            </p>
            <a
              className="mt-1 block font-heading text-3xl tracking-[0.08em] text-primary hover:underline"
              href={`tel:${diner.phoneTel}`}
            >
              {diner.phone}
            </a>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-ember">
              Email
            </p>
            <a
              className="mt-1 block break-all font-mono text-sm text-cream hover:text-primary"
              href={`mailto:${diner.email}`}
            >
              {diner.email}
            </a>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={`tel:${diner.phoneTel}`}
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-11 rounded-sm px-5 font-heading tracking-[0.16em]"
              )}
            >
              CALL THE GRILL
            </a>
            <a
              href={diner.orderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-11 rounded-sm border-primary/50 px-5 font-heading tracking-[0.16em] text-cream"
              )}
            >
              ORDER ONLINE
            </a>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Online orders go through our Kingsley window. For a crowd, call
            ahead. Sister diner:{" "}
            <a
              className="text-primary hover:underline"
              href={diner.southAirportUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              J&S Hamburg South Airport
            </a>{" "}
            in Traverse City.
          </p>
        </div>
        <DepartureBoard />
      </section>

      <section className="border-t border-primary/20 bg-black/40">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="font-heading text-4xl tracking-[0.12em] text-cream">
            ON THE MAP
          </h2>
          <p className="mt-3 max-w-xl text-muted-foreground">
            Right on Main Street. Look for the locomotive and the orange lights.
          </p>
          <div className="mt-6 overflow-hidden rounded-md border border-primary/30 bg-black">
            <iframe
              title={`Map of ${diner.fullName}`}
              src={diner.mapEmbedUrl}
              className="h-[min(28rem,70vh)] w-full grayscale-[0.15] contrast-125"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <p className="mt-3">
            <Link
              href="/menu"
              className="font-heading text-lg tracking-[0.14em] text-primary hover:underline"
            >
              SEE THE BOARD →
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
