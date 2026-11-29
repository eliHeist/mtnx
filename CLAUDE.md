# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Marketing site for **motionX**, an interior design & build studio (residential and commercial). SvelteKit + GSAP + Lenis, deployed on Vercel. No test runner, linter or formatter is configured.

## Commands

Package manager is **pnpm** (`engineStrict: true`).

```sh
pnpm dev            # Vite dev server
pnpm build          # production build (+ prerender) via @sveltejs/adapter-vercel → .vercel/output
pnpm preview        # serve the production build
pnpm check          # svelte-kit sync + svelte-check (the only verification step; keep it at 0 errors/warnings)
```

## Stack conventions (non-obvious)

- **SvelteKit 3 / Svelte 5 / Vite 8 / TS 6.** APIs differ from SvelteKit 2: environment flags come from `$app/env` (not `$app/environment`); page state from `$app/state`.
- **Runes mode is forced** (`vite.config.ts`). Use `$props/$state/$derived/$effect`, `{@render}`, `onclick=` attributes.
- **`src/lib` is imported via the `#lib/*` Node subpath import** (`package.json` `imports`), *with the file extension*: `#lib/data/site.ts`, `#lib/motion.ts`, `#lib/components/Nav.svelte`. Omitting the extension fails to resolve.
- Tailwind v4 is installed (`src/routes/layout.css`), but components are styled with scoped `<style>` blocks using the CSS custom properties defined in `layout.css` (`--wool`, `--slate`, `--walnut`, `--pad-x`, `--ease-out`, …) and shared classes (`.container-x`, `.display`, `.lead`, `.eyebrow`, `.meta-label`, `.link-line`).

## Architecture

- **Content lives in `src/lib/data/`**: `site.ts` (contact details, nav links: the contact values are placeholders), `projects.ts` (all projects; drives home carousel, work grid, search, `/work/[slug]` and its prerender `entries`), `elements.ts` (materials index, references project slugs).
- **Images** are Unsplash CDN photo IDs; always build URLs with `img(id, w, h?)` / `srcset(id)` from `#lib/img.ts`.
- **Rendering**: `+layout.ts` sets `prerender = true` for everything; `/contact` opts out (`+page.server.ts` has a form action that validates input; it is *not yet wired to an email provider*, see the TODO).
- **Motion system (`#lib/motion.ts`)** is the only place GSAP is imported/registered:
  - `ScrollTrigger` is registered only when `browser` is true, and `vite.config.ts` has `ssr.noExternal: ['gsap', 'lenis']`. gsap ships ESM `.js` files without `"type": "module"`, so leaving it external crashes SSR on Vercel ("Cannot use import statement outside a module"). Keep both guards.
  - Svelte actions `reveal`, `splitReveal` (animates `[data-line]` children), `parallax`. Reveals hide their targets immediately but only start after `markReady()`, which the layout calls when the preloader finishes.
  - Lenis smooth scroll is created in `+layout.svelte`, driven by `gsap.ticker`, and exposed via `getLenis()`; overlays call `lenis.stop()/start()` and use `data-lenis-prevent` for inner scrolling.
- **Layout chrome** (`src/lib/components/`): `Preloader` (first load: image cycle + counter, then frame expands full-screen and ends on the home hero), `PageTransition` (shutter via `onNavigate`/`afterNavigate`, also resets Lenis scroll and refreshes ScrollTrigger), `Nav` (menu drawer + ⌘K project search; light text on `/` and `/work/*` heroes), `Footer`.
- `src/lib/app.svelte.ts` holds shared rune state (`app.ready`), used by the home carousel to start autoplay after the preloader.
