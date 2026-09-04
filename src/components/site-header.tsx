"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { diner } from "@/lib/diner";
import { cn } from "@/lib/utils";
import { LocomotiveMark } from "@/components/locomotive-mark";

const links = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-primary/30 bg-black/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link href="/" className="flex min-w-0 items-center gap-2.5 text-primary">
          <LocomotiveMark className="size-8 shrink-0 sm:size-9" />
          <span className="flex min-w-0 flex-col leading-none">
            <span className="font-heading text-lg tracking-[0.1em] text-cream sm:text-2xl">
              {diner.name.toUpperCase()}
            </span>
            <span className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.28em] text-ember">
              {diner.address.city}
            </span>
          </span>
        </Link>

        <nav
          className="flex shrink-0 items-center gap-0.5 sm:gap-1"
          aria-label="Primary"
        >
          {links.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-sm px-2 py-2 font-heading text-base tracking-[0.12em] transition-colors sm:px-3 sm:text-lg sm:tracking-[0.16em]",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-cream hover:bg-primary/15 hover:text-primary"
                )}
              >
                {link.label.toUpperCase()}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
