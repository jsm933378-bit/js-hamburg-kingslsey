"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { diner } from "@/lib/diner";
import { cn } from "@/lib/utils";
import { LocomotiveMark } from "@/components/locomotive-mark";

const links = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/visit", label: "Visit" },
  { href: "/about", label: "About" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-primary/40 bg-black/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-6">
        <Link
          href="/"
          aria-label={`${diner.fullName} home`}
          className="flex items-center text-primary"
        >
          <LocomotiveMark className="size-8 sm:size-9" />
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
                  "rounded-sm px-1.5 py-2 font-heading text-sm tracking-[0.1em] transition-colors sm:px-3 sm:text-lg sm:tracking-[0.16em]",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-cream hover:bg-primary/15 hover:text-primary"
                )}
              >
                {link.label.toUpperCase()}
              </Link>
            );
          })}
          <a
            href={diner.orderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-sm bg-ember px-2 py-2 font-heading text-sm tracking-[0.12em] text-black hover:bg-primary sm:inline-block sm:px-3 sm:text-lg sm:tracking-[0.16em]"
          >
            ORDER
          </a>
        </nav>
      </div>
    </header>
  );
}
