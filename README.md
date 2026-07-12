# Shubham — Portfolio

A cinematic, scroll-driven portfolio built with Next.js. Black-and-white,
typography-led, one idea per screen.

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4
- GSAP (SplitText, ScrollTrigger) for text reveals and pinned scenes
- Lenis for smooth scrolling
- Framer Motion for in-view reveals and magnetic hover interactions

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Editing content

Almost everything you'll want to change lives in **`src/lib/data.ts`**:

- `profile` — name, tagline, email, GitHub, LinkedIn
- `introLines` — the standalone statements in the Introduction scene
- `projects` — Featured Work entries (title, description, tags, image, links)
- `skills` — the category cards in the Skills section

Replace the placeholder artwork in `public/images/work/` with real project
screenshots (16:10 works best) and update the `image` path in `data.ts`.

The logo lives at `public/images/logo.png` — swap the file to update it
everywhere (loader, nav, favicon) without touching code.

## Structure

```
src/
  app/            routes, layout, metadata, sitemap/robots
  components/     Loader, Nav, Hero, Intro, Work, Skills, GithubSection, Contact,
                  SmoothScroll (Lenis + ScrollTrigger wiring), CustomCursor, Magnetic
  lib/            data.ts (content), utils.ts
public/
  images/         logo + project artwork
```

## Notes

- Fonts use the system UI stack (SF Pro / Inter / Helvetica Neue) rather than
  a hosted webfont, so there's nothing to fetch and no layout shift.
- Reduced-motion is respected throughout: the loader, hero reveal, cursor,
  and pinned scenes all fall back to a static, instant state.
- The GitHub section renders a stylized, deterministic contribution grid
  (not a live API call). Point the "View GitHub" button at your profile via
  `profile.github` in `data.ts`.

## Deploying

Push to a GitHub repo and import it in Vercel — no configuration needed.
