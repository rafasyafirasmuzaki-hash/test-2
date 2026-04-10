# SMANTI STORE

An e-commerce web application (online shopping platform) built with React, Vite, TypeScript, Tailwind CSS, and Supabase Auth.

## Architecture

- **Frontend only** — pure React SPA (Single Page Application), no custom backend server
- **Auth** — Supabase handles authentication (email/password and Google OAuth)
- **Data** — all product/review/category data is static, defined in `src/data/`
- **State** — cart and wishlist state managed via React Context (`src/contexts/CartContext.tsx`)
- **Routing** — React Router v6 with protected routes requiring authentication

## Tech Stack

- React 18 + TypeScript
- Vite 5 (dev server on port 5000)
- Tailwind CSS + shadcn/ui components
- Framer Motion for animations
- @tanstack/react-query
- Supabase JS client (auth only)
- Sonner + Radix UI toasts

## Key Files

- `src/App.tsx` — root component, providers and routing
- `src/contexts/AuthContext.tsx` — Supabase auth context
- `src/contexts/CartContext.tsx` — cart and wishlist context
- `src/integrations/supabase/client.ts` — Supabase client setup
- `src/data/` — static product, category, and review data
- `src/pages/` — page components (Index, Products, ProductDetail, Cart, Checkout, etc.)
- `src/components/` — shared UI components (Navbar, ChatWidget, SearchAutocomplete, etc.)
- `vite.config.ts` — Vite configuration (port 5000, host 0.0.0.0)

## Environment Variables

- `VITE_SUPABASE_URL` — Supabase project URL
- `VITE_SUPABASE_PUBLISHABLE_KEY` — Supabase anon/public key
- `VITE_SUPABASE_PROJECT_ID` — Supabase project ID

## Running the App

```bash
npm run dev
```

Starts the Vite dev server on port 5000.

## Deployment

Static site deployment — build output goes to `dist/`:

```bash
npm run build
```
