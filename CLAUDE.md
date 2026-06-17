# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # start dev server at localhost:3000
npm run build    # production build
npm run lint     # ESLint
```

No test suite is configured yet.

## Architecture

Scrap Chef is a Next.js 16 App Router application that generates recipes from pantry items using the Anthropic API.

**Data flow:**
1. User adds ingredients and selects filters via `Sidebar` (pantry state in `usePantry`, filter state local to `FilterSection`)
2. On submit, `useRecipe` calls `POST /api/generate-recipe` with `{ items, filters }`
3. The route handler (`app/api/generate-recipe/route.ts`) calls the Anthropic API and returns a recipe
4. `RecipePanel` reads from `RecipeContext` and renders the result

**Key files:**
- `app/context/RecipeContext.tsx` — shared state (`recipe`, `isLoading`, `error`, `generateRecipe`); must be mounted as a provider above `RecipePanel` and `Sidebar`
- `app/hooks/useRecipe.ts` / `app/hooks/usePantry.ts` — context consumers
- `app/api/generate-recipe/route.ts` — route handler; currently returns a stub, Anthropic integration is not yet implemented
- `app/types/recipe.ts` — `Recipe` is currently `string`; a structured object type is commented out for future use

**Styling:** CSS Modules per component (e.g. `sidebar.module.css` alongside `Sidebar.tsx`). No Tailwind utility classes in component files — Tailwind is configured but used only for globals.

## Environment

Required env var: `ANTHROPIC_APIKEY` (note: non-standard name — the Anthropic SDK default is `ANTHROPIC_API_KEY`).

## Next.js 16 notes

This project uses Next.js 16, which has breaking changes from earlier versions. Per `AGENTS.md`: read `node_modules/next/dist/docs/` before writing Next.js-specific code. In Next.js 16, use `proxy.ts` instead of `middleware.ts`.
