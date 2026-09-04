import { diner, getTodayHours, hours } from "@/lib/diner";

export function DepartureBoard() {
  const today = getTodayHours();

  return (
    <section
      aria-labelledby="hours-heading"
      className="overflow-hidden rounded-lg border border-primary/35 bg-black shadow-[0_0_40px_oklch(0.5_0.18_48/0.18)]"
    >
      <div className="flex items-center justify-between gap-3 border-b border-primary/30 bg-primary px-4 py-2 text-primary-foreground">
        <h2
          id="hours-heading"
          className="font-heading text-xl tracking-[0.18em] sm:text-2xl"
        >
          DEPARTURE BOARD
        </h2>
        <p className="font-mono text-[11px] uppercase tracking-widest">
          Today · {today.time}
        </p>
      </div>
      <div className="divide-y divide-primary/15">
        {hours.map((row) => (
          <div
            key={row.days}
            className="grid grid-cols-[1fr_auto] items-center gap-4 px-4 py-3 font-mono text-sm sm:text-base"
          >
            <span className="text-cream">{row.days}</span>
            <span
              className={
                row.time === "Closed" ? "text-muted-foreground" : "text-ember"
              }
            >
              {row.time}
            </span>
          </div>
        ))}
      </div>
      <p className="border-t border-primary/20 px-4 py-3 font-mono text-xs text-muted-foreground">
        Closed Monday and Tuesday. Call {diner.phone} before you make the trip
        on a holiday.
      </p>
    </section>
  );
}
