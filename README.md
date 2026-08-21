# ChiProductsBlog

A blog + product showcase site for interesting, funny, and inventive products
(with a focus on things made in China). Built with React, TypeScript, and
Vite, backed by Supabase (Postgres + Auth) for data storage and the admin
dashboard login.

## Tech stack

- React + TypeScript + Vite
- React Router
- Supabase (Postgres database, Auth) via `@supabase/supabase-js`
- Plain CSS with a centralized design system (`src/styles/design-system.css`)

## Project structure

- `src/pages` — route-level pages (Home, Products, Product Detail, Blog, Blog Post, Admin Dashboard, About)
- `src/components` — shared UI components (Header, Footer, ProductCard, BlogCard, BlogCarousel, StyleEditor, etc.)
- `src/context` — `DataContext` (products/blogs state) and `AuthContext` (Supabase Auth session)
- `src/api` — `productsApi.ts` / `blogsApi.ts`, thin wrappers around Supabase queries
- `src/lib/supabaseClient.ts` — Supabase client initialization
- `supabase/schema.sql` — full database schema (tables + RLS policies) for a fresh Supabase project
- `supabase/migrations/` — incremental SQL migrations applied after the initial schema

## Getting started (continuing work on another machine)

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Set up environment variables**

   Copy `.env.example` to `.env.local` and fill in your Supabase project's
   credentials (found in Supabase dashboard → Project Settings → API):

   ```bash
   cp .env.example .env.local
   ```

   ```
   VITE_SUPABASE_URL=https://your-project-ref.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-public-key
   ```

   `.env.local` is gitignored and never committed — each machine/developer
   needs their own copy pointing at the same (or their own) Supabase project.

3. **Database**: if you're using the same Supabase project as before, no
   further setup is needed — the tables already exist there. If you're
   pointing at a brand-new Supabase project, run `supabase/schema.sql`
   followed by everything in `supabase/migrations/` (in order) in the
   Supabase SQL Editor.

4. **Admin login**: the `/admin` dashboard is protected by Supabase Auth.
   Create a user under Supabase dashboard → Authentication → Users (with
   "Auto Confirm User" checked) and sign in with that email/password.

5. **Run the dev server**

   ```bash
   npm run dev
   ```

6. **Build for production**

   ```bash
   npm run build
   ```

## Design system

All colors, spacing, typography, and shape tokens live in
`src/styles/design-system.css` as CSS custom properties — edit them there to
restyle the whole site. The Admin dashboard also has a **Style** tab
(`src/components/StyleEditor.tsx`) for live-editing and saving named style
presets to `localStorage`.
