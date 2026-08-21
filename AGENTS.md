# AGENTS.md

Notes for AI coding agents (and future you) working in this repo.

## Project

ChiProductsBlog — a React + TypeScript + Vite site showcasing funny/inventive
products (mostly made in China) with a blog, product catalog with search, and
an admin dashboard. Data is stored in Supabase (Postgres). See `README.md`
for the full setup walkthrough.

## Commands

- Install: `npm install`
- Dev server: `npm run dev`
- Build (includes typecheck): `npm run build`
- Lint: `npm run lint`
- Preview production build: `npm run preview`

Always run `npm run build` after making changes — it runs `tsc -b` first, so
it catches type errors as well as build failures.

## Environment

Requires a `.env.local` (gitignored, copy from `.env.example`) with:

```
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
```

The anon key is safe to expose client-side (it's the public key, not the
service role key). Never commit the Supabase **service_role** key anywhere in
this repo.

## Architecture conventions

- **Data access**: all reads/writes to products and blogs go through
  `src/api/productsApi.ts` and `src/api/blogsApi.ts`, which wrap Supabase
  queries in `try/catch` and convert between DB snake_case rows and the
  camelCase `Product`/`Blog` types in `src/types.ts`. Don't call
  `supabase.from(...)` directly from components/pages — add a function to the
  relevant `*Api.ts` file instead.
- **State**: `src/context/DataContext.tsx` loads products/blogs on mount and
  exposes `loading`/`error` plus CRUD functions (`addProduct`,
  `updateProduct`, `deleteProduct`, etc., all async). Pages consume this via
  `useData()`.
- **Auth**: `src/context/AuthContext.tsx` wraps Supabase Auth
  (email/password). `useAuth()` exposes `isAuthenticated`, `loading`,
  `login`, `logout`. The `/admin` route is the only protected route
  (`AdminDashboard.tsx` renders `AdminLogin` when not authenticated).
- **Styling**: design tokens (colors, spacing, typography, shadows) are CSS
  custom properties in `src/styles/design-system.css`. Prefer using existing
  `var(--...)` tokens over hardcoded values. The Admin "Style" tab
  (`StyleEditor.tsx` + `src/utils/theme.ts`) lets tokens be edited live and
  saved as named presets in `localStorage`.
- **Images**: components render images via `FallbackImage` which falls back
  to a generated placeholder (`src/utils/image.ts`) when a product/blog has
  no `image` URL set.

## Database

- Schema + RLS policies: `supabase/schema.sql` (run once on a fresh Supabase
  project).
- Incremental changes: `supabase/migrations/NNN_description.sql`, applied in
  order via the Supabase SQL Editor. When adding a new column/table, add a
  new migration file here rather than editing `schema.sql` in place, and keep
  `schema.sql` as the source of truth for a from-scratch setup.
- RLS: public (anonymous) `select` is allowed on `products` and `blogs`;
  `insert`/`update`/`delete` require an authenticated Supabase Auth session
  (i.e. a logged-in admin).

## Verification checklist after changes

1. `npm run build` — must pass with no TypeScript errors.
2. Manually check the affected page(s) in the dev server/browser preview.
3. If you touched the DB schema, make sure there's a corresponding SQL
   migration file and that it's been noted to the user to run in Supabase.
