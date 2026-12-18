import { diner } from "@/lib/diner";

function BulbRow({ count }: { count: number }) {
  return (
    <div className="flex justify-between gap-[3px] px-1.5 py-1.5" aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <span key={index} className="specials-bulb" />
      ))}
    </div>
  );
}

function BulbCol({ count }: { count: number }) {
  return (
    <div
      className="flex flex-col justify-between gap-[3px] px-1.5 py-1"
      aria-hidden="true"
    >
      {Array.from({ length: count }, (_, index) => (
        <span key={index} className="specials-bulb" />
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
        <div className="marquee-rail">
          <BulbRow count={16} />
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
      className="overflow-hidden rounded-lg border-[3px] border-primary bg-black shadow-[0_0_40px_oklch(0.62_0.22_48/0.55)]"
    >
      <div className="grid grid-cols-[auto_1fr_auto] grid-rows-[auto_1fr_auto]">
        <div className="marquee-rail col-span-3">
          <BulbRow count={20} />
        </div>
        <div className="marquee-rail">
          <BulbCol count={8} />
        </div>
        <div className="px-4 py-5 text-center sm:px-6 sm:py-6">
          <p className="specials-open font-mono text-[10px] uppercase tracking-[0.4em] text-ember">
            Now showing
          </p>
          <p className="mt-2 font-heading text-4xl leading-[0.86] tracking-[0.08em] text-primary sm:text-5xl">
            DAILY
            <span className="block text-cream">SPECIALS</span>
          </p>
          <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-cream/85 sm:text-base">
            The grill writes the board. Come inside or call ahead to see
            what&apos;s on today.
          </p>
          <a
            href={`tel:${diner.phoneTel}`}
            className="mt-4 inline-block font-heading text-xl tracking-[0.14em] text-ember hover:text-primary hover:underline"
          >
            {diner.phone}
          </a>
        </div>
        <div className="marquee-rail">
          <BulbCol count={8} />
        </div>
        <div className="marquee-rail col-span-3">
          <BulbRow count={20} />
        </div>
      </div>
    </aside>
  );
}
