import type { ReactNode } from "react";

import { diner } from "@/lib/diner";

function perimeter(across: number, down: number) {
  const spots: { left: string; top: string }[] = [];
  const lastX = across - 1;
  const lastY = down - 1;

  for (let x = 0; x <= lastX; x++) {
    spots.push({ left: `${(x / lastX) * 100}%`, top: "0%" });
  }
  for (let y = 1; y < lastY; y++) {
    spots.push({ left: "100%", top: `${(y / lastY) * 100}%` });
  }
  for (let x = lastX; x >= 0; x--) {
    spots.push({ left: `${(x / lastX) * 100}%`, top: "100%" });
  }
  for (let y = lastY - 1; y >= 1; y--) {
    spots.push({ left: "0%", top: `${(y / lastY) * 100}%` });
  }

  return spots;
}

function MarqueeFrame({
  across,
  down,
  children,
}: {
  across: number;
  down: number;
  children: ReactNode;
}) {
  const bulbs = perimeter(across, down);

  return (
    <aside
      aria-label="Daily specials"
      className="relative rounded-lg bg-[#1a0c02] p-[1.15rem] shadow-[0_0_40px_oklch(0.62_0.22_48/0.55)] ring-2 ring-primary"
    >
      <div className="pointer-events-none absolute inset-[0.55rem]" aria-hidden="true">
        {bulbs.map((spot, index) => (
          <span
            key={`${spot.left}-${spot.top}-${index}`}
            className="specials-bulb absolute"
            style={{
              left: spot.left,
              top: spot.top,
            }}
          />
        ))}
      </div>
      <div className="relative rounded-sm bg-black">{children}</div>
    </aside>
  );
}

export function SpecialsSign({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <MarqueeFrame across={18} down={5}>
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
      </MarqueeFrame>
    );
  }

  return (
    <MarqueeFrame across={21} down={11}>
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
    </MarqueeFrame>
  );
}
