import { cn } from "@/lib/utils";

export function HazardStripe({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("hazard-stripe h-2.5 w-full", className)}
    />
  );
}
