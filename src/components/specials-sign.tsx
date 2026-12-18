import { diner } from "@/lib/diner";

function Bulbs({ count, start }: { count: number; start: number }) {
  return (
    <div className="flex justify-between gap-1 px-1" aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <span
          key={index}
          className="specials-bulb size-2 shrink-0 rounded-full bg-ember sm:size-2.5"
          style={{ animationDelay: `${((index + start) % 10) * 0.1}s` }}
        />
      ))}
    </div>
  );
}

export function SpecialsSign({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <aside
        aria-label="Daily specials"
        className="overflow-hidden rounded-md border-2 border-primary bg-black"
      >
        <div className="bg-primary/90 px-2 py-1">
          <Bulbs count={16} start={0} />
        </div>
        <div className="flex flex-col items-center gap-1 px-4 py-3 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="font-heading text-2xl tracking-[0.12em] text-primary">
            DAILY SPECIALS
          </p>
          <p className="text-sm text-cream/85">
            Come inside or{" "}
            <a
              href={`tel:${diner.phoneTel}`}
              className="font-mono text-ember hover:underline"
            >
              call {diner.phone}
            </a>{" "}
            to see what&apos;s on.
          </p>
        </div>
      </aside>
    );
  }

  return (
    <aside
      aria-label="Daily specials"
      className="overflow-hidden rounded-lg border-4 border-primary bg-black shadow-[0_0_50px_oklch(0.55_0.2_48/0.35)]"
    >
      <div className="bg-primary/90 px-2 py-1.5">
        <Bulbs count={18} start={0} />
      </div>
      <div className="relative px-5 py-8 text-center sm:px-8 sm:py-10">
        <p className="specials-open font-mono text-[11px] uppercase tracking-[0.42em] text-ember">
          Now showing
        </p>
        <p className="mt-3 font-heading text-5xl leading-[0.85] tracking-[0.08em] text-primary sm:text-7xl">
          DAILY
          <span className="block text-cream">SPECIALS</span>
        </p>
        <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-cream/85 sm:text-lg">
          The grill writes the board. Come inside or call ahead to see
          what&apos;s on today.
        </p>
        <a
          href={`tel:${diner.phoneTel}`}
          className="mt-6 inline-block font-heading text-2xl tracking-[0.14em] text-ember hover:text-primary hover:underline"
        >
          {diner.phone}
        </a>
      </div>
      <div className="bg-primary/90 px-2 py-1.5">
        <Bulbs count={18} start={5} />
      </div>
    </aside>
  );
}
