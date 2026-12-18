"use client";

import { useMemo, useState } from "react";

import { menu, menuGroups, type MenuGroupId } from "@/lib/diner";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const allId = "all" as const;

type FilterId = typeof allId | MenuGroupId;

export function MenuBoard() {
  const [filter, setFilter] = useState<FilterId>(allId);
  const [query, setQuery] = useState("");

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    return menuGroups
      .filter((group) => filter === allId || group.id === filter)
      .map((group) => ({
        ...group,
        sections: menu
          .filter((section) => section.group === group.id)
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
          .filter((section) => section.items.length > 0),
      }))
      .filter((group) => group.sections.length > 0);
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
          placeholder="Search pancakes, Bronco, hash…"
          className="mb-3 h-11 w-full rounded-md border border-primary/30 bg-black/80 px-3 font-mono text-sm text-cream placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none"
        />
        <div className="flex flex-wrap gap-2">
          <FilterChip
            active={filter === allId}
            onClick={() => setFilter(allId)}
          >
            Whole board
          </FilterChip>
          {menuGroups.map((group) => (
            <FilterChip
              key={group.id}
              active={filter === group.id}
              onClick={() => setFilter(group.id)}
            >
              {group.label}
            </FilterChip>
          ))}
        </div>
      </div>

      {groups.length === 0 ? (
        <div className="rounded-lg border border-dashed border-primary/40 bg-black/55 px-6 py-16 text-center">
          <p className="font-heading text-3xl tracking-[0.12em] text-primary">
            NOTHING ON THIS TRACK
          </p>
          <p className="mx-auto mt-3 max-w-md text-muted-foreground">
            No plates match that search. Try “pancake,” “Bronco,” or “hash,”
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
        <div className="space-y-16">
          {groups.map((group) => (
            <div key={group.id}>
              <header className="mb-8 border-b border-primary/35 pb-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-ember">
                  {group.kicker}
                </p>
                <h2 className="mt-1 font-heading text-5xl tracking-[0.08em] text-cream sm:text-6xl">
                  {group.label.toUpperCase()}
                </h2>
              </header>
              <div className="space-y-12">
                {group.sections.map((section) => (
                  <section
                    key={section.id}
                    id={section.id}
                    aria-labelledby={`${section.id}-title`}
                  >
                    <div className="mb-4">
                      <h3
                        id={`${section.id}-title`}
                        className="font-heading text-2xl tracking-[0.16em] text-primary sm:text-3xl"
                      >
                        {section.label.toUpperCase()}
                      </h3>
                      {section.note ? (
                        <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                          {section.note}
                        </p>
                      ) : null}
                    </div>
                    <ul className="columns-1 gap-x-12 sm:columns-2">
                      {section.items.map((item) => (
                        <li
                          key={item.name}
                          className="mb-4 break-inside-avoid"
                        >
                          <div className="flex items-baseline gap-2">
                            <span className="font-heading text-xl tracking-[0.06em] text-cream">
                              {item.name}
                            </span>
                            <span
                              aria-hidden="true"
                              className="min-w-4 flex-1 border-b border-dotted border-primary/40"
                            />
                            <span className="shrink-0 font-mono text-sm text-ember">
                              {item.price}
                            </span>
                          </div>
                          <p className="mt-1 max-w-md text-[0.95rem] leading-relaxed text-muted-foreground">
                            {item.description}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            </div>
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
  children: string;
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
      {children.toUpperCase()}
    </Button>
  );
}
