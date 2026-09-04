import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-4 py-20 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.28em] text-ember">
        Signal 404
      </p>
      <h1 className="mt-3 font-heading text-6xl tracking-[0.08em] text-cream sm:text-7xl">
        WRONG TRACK
      </h1>
      <p className="mt-4 max-w-md text-muted-foreground">
        That page is not on the timetable. Head back to the depot or grab a
        menu.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/"
          className={cn(
            buttonVariants(),
            "h-11 rounded-sm px-5 font-heading tracking-[0.16em]"
          )}
        >
          BACK TO THE DEPOT
        </Link>
        <Link
          href="/menu"
          className={cn(
            buttonVariants({ variant: "outline" }),
            "h-11 rounded-sm border-primary/50 px-5 font-heading tracking-[0.16em] text-cream"
          )}
        >
          SEE THE MENU
        </Link>
      </div>
    </div>
  );
}
