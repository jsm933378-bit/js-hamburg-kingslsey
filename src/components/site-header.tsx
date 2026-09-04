"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";

import { diner } from "@/lib/diner";
import { cn } from "@/lib/utils";
import { LocomotiveMark } from "@/components/locomotive-mark";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const links = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About us" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-primary/30 bg-black/70 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex min-w-0 items-center gap-2.5 text-primary">
          <LocomotiveMark className="size-9 shrink-0" />
          <span className="flex min-w-0 flex-col leading-none">
            <span className="font-heading text-xl tracking-[0.12em] text-cream sm:text-2xl">
              {diner.name.toUpperCase()}
            </span>
            <span className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.28em] text-ember">
              {diner.address.city}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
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
                  "px-3 py-2 font-heading text-lg tracking-[0.16em] transition-colors",
                  active
                    ? "text-primary"
                    : "text-cream/80 hover:text-primary"
                )}
              >
                {link.label.toUpperCase()}
              </Link>
            );
          })}
        </nav>

        <div className="md:hidden">
          <Sheet>
            <SheetTrigger
              render={
                <Button variant="outline" size="icon" aria-label="Open menu" />
              }
            >
              <Menu />
            </SheetTrigger>
            <SheetContent side="right" className="bg-card border-primary/40">
              <SheetHeader>
                <SheetTitle className="font-heading tracking-[0.16em] text-primary">
                  ALL ABOARD
                </SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1 px-4" aria-label="Mobile">
                {links.map((link) => (
                  <SheetClose
                    key={link.href}
                    render={<Link href={link.href} />}
                    className="border-b border-primary/20 py-3 font-heading text-2xl tracking-[0.14em] text-cream"
                  >
                    {link.label.toUpperCase()}
                  </SheetClose>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
