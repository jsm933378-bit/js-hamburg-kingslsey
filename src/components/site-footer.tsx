import Link from "next/link";

import { diner, hours } from "@/lib/diner";
import { HazardStripe } from "@/components/hazard-stripe";
import { LocomotiveMark } from "@/components/locomotive-mark";

export function SiteFooter() {
  return (
    <footer className="mt-auto">
      <HazardStripe />
      <div className="bg-black">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
          <div>
            <div className="mb-3 flex items-center gap-2 text-primary">
              <LocomotiveMark className="size-8" />
              <p className="font-heading text-2xl tracking-[0.14em] text-cream">
                {diner.name.toUpperCase()}
              </p>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              A family diner in the old Riverton depot. Black coffee, orange
              lights, and a skillet that has not retired since {diner.established}.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl tracking-[0.16em] text-primary">
              FIND US
            </h2>
            <p className="mt-3 font-mono text-sm text-cream">
              {diner.address.street}
              <br />
              {diner.address.city}, {diner.address.state} {diner.address.zip}
            </p>
            <p className="mt-3 font-mono text-sm">
              <a className="text-ember hover:underline" href={`tel:${diner.phone}`}>
                {diner.phone}
              </a>
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl tracking-[0.16em] text-primary">
              HOURS
            </h2>
            <ul className="mt-3 space-y-2 font-mono text-sm text-cream">
              {hours.map((row) => (
                <li key={row.days} className="flex justify-between gap-4">
                  <span className="text-muted-foreground">{row.days}</span>
                  <span>{row.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-primary/20 px-4 py-4 text-center font-mono text-xs text-muted-foreground sm:px-6">
          <p>
            © {new Date().getFullYear()} {diner.name}. Sample diner copy — swap in
            your real name, hours, and recipes.{" "}
            <Link href="/menu" className="text-primary hover:underline">
              See the menu
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
