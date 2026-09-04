# J&S Hamburg Kingsley

Locomotive-themed website for the family diner at 413 W Main Street in Kingsley, Michigan. Black background, safety orange, and a smoking steam engine on the tracks behind the pages.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:43147](http://localhost:43147).

## Pages

- `/` — hero over the locomotive, featured plates, hours
- `/menu` — searchable diner menu
- `/about` — Kingsley story, timeline, family

Hours, address, and phone live in `src/lib/diner.ts`. Menu items there are still sample plates until the real board is provided.

## Stack

Next.js, TypeScript, Tailwind CSS, and shadcn/ui.
