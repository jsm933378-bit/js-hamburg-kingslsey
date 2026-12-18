"use client";

import { useMemo, useState, type ReactNode } from "react";

import { menu, type MenuCategoryId } from "@/lib/diner";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const allId = "all" as const;

type FilterId = typeof allId | MenuCategoryId;

export function MenuBoard() {
  const [filter, setFilter] = useState<FilterId>(allId);
  const [query, setQuery] = useState("");

  const sections = useMemo(() => {
    const q = query.trim().toLowerCase();
    return menu
      .filter((section) => filter === allId || section.id === filter)
      .map((section) => ({
        ...section,
        items: q
          ? section.items.filter(
              (item) =>
                item.name.toLowerCase().includes(q) ||
                item.description.toLowerCase().includes(q)
            )
          : section.items,
      }))
      .filter((section) => section.items.length > 0);
  }, [filter, query]);

  return (
    <div>
      <div className="sticky top-16 z-30 -mx-4 mb-10 border-y border-primary/25 bg-black/85 px-4 py-4 backdrop-blur-md sm:mx-0 sm:rounded-lg sm:border sm:px-5">
        <label className="sr-only" htmlFor="menu-search">
          Search the menu
        </label>
        <input
          id="menu-search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search pancakes, Kingsley, hash…"
          className="mb-3 h-11 w-full rounded-md border border-primary/30 bg-black/80 px-3 font-mono text-sm text-cream placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none"
        />
        <div className="flex flex-wrap gap-2">
          <FilterChip
            active={filter === allId}
            onClick={() => setFilter(allId)}
          >
            All aboard
          </FilterChip>
          {menu.map((section) => (
            <FilterChip
              key={section.id}
              active={filter === section.id}
              onClick={() => setFilter(section.id)}
            >
              {section.label}
            </FilterChip>
          ))}
        </div>
      </div>

      {sections.length === 0 ? (
        <div className="rounded-lg border border-dashed border-primary/40 bg-card/60 px-6 py-16 text-center">
          <p className="font-heading text-3xl tracking-[0.12em] text-primary">
            NOTHING ON THIS TRACK
          </p>
          <p className="mx-auto mt-3 max-w-md text-muted-foreground">
            No plates match that search. Try “pancake,” “Kingsley,” or “hash,”
            or clear the filter and browse the whole board.
          </p>
          <Button
            className="mt-6"
            onClick={() => {
              setQuery("");
              setFilter(allId);
            }}
          >
            Reset the board
          </Button>
        </div>
      ) : (
        <div className="space-y-14">
          {sections.map((section) => (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`}>
              <div className="mb-5 flex flex-col gap-1 border-l-4 border-primary pl-4">
                <h2
                  id={`${section.id}-title`}
                  className="font-heading text-3xl tracking-[0.14em] text-cream sm:text-4xl"
                >
                  {section.label.toUpperCase()}
                </h2>
                {section.note ? (
                  <p className="text-sm text-muted-foreground">{section.note}</p>
                ) : null}
              </div>
              <ul className="grid gap-3 md:grid-cols-2">
                {section.items.map((item) => (
                  <li
                    key={item.name}
                    className="rounded-md border border-primary/25 bg-black/70 px-4 py-4 shadow-[inset_0_0_0_1px_oklch(0.7_0.2_48/0.06)]"
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-heading text-xl tracking-[0.08em] text-cream">
                        {item.name}
                      </h3>
                      <span className="shrink-0 font-mono text-ember">
                        {item.price}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                    {item.tags?.length ? (
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <li
                            key={tag}
                            className="border border-primary/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-primary"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <Button
      type="button"
      variant={active ? "default" : "outline"}
      size="sm"
      onClick={onClick}
      className={cn(
        "h-8 rounded-sm px-3 font-heading text-sm tracking-[0.12em]",
        !active && "border-primary/40 text-cream"
      )}
    >
      {children}
    </Button>
  );
}
