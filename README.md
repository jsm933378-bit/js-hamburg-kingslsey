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
- `/menu` — searchable Kingsley board (Rev. 8/2025 breakfast and lunch) with printed-menu photos
- `/visit` — hours, map, phone, and online ordering
- `/about` — Kingsley story, timeline, family

Hours, address, phone, and the menu live in `src/lib/diner.ts`.

## Stack

Next.js, TypeScript, Tailwind CSS, and shadcn/ui.
