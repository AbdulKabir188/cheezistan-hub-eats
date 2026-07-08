# Cheezistaan — Eats Hub

A premium, animated restaurant website for Cheezistaan (Hyderabad, Pakistan), rebuilt as a clean **Vite + React + React Router** app — no TanStack.

## Tech stack

- **Vite** — build tool & dev server
- **React 18** + **React Router v6** — routing
- **Tailwind CSS** + shadcn/ui primitives — styling & components
- **Framer Motion** — hero stagger animation, scroll-reveal, hover micro-interactions, and route transitions
- **Sonner** — toast notifications (add-to-cart feedback)

## Folder structure

```
src/
  pages/        # route-level page components (Home, Menu, About, Contact, NotFound)
  components/
    site/       # Nav, Footer, CartSheet, StickyOrderBar, menu cards
    ui/         # shadcn/ui primitives (button, sheet, dialog, etc.)
  routes/       # AppRoutes.tsx — React Router config + page-transition wrapper
  assets/       # images
  data/         # menu.ts — full menu data (exact items/prices)
  hooks/        # useCart, use-mobile
  lib/          # utils (cn helper)
```

## Getting started

```bash
npm install
npm run dev       # start dev server on http://localhost:8080
npm run build     # production build to /dist
npm run preview   # preview the production build locally
```

## Deployment notes

This is a client-side-routed single page app. When deploying to a static host, make sure
unknown paths (e.g. `/menu`, `/about`) fall back to `index.html`:

- **Netlify** — `public/_redirects` is already included.
- **Vercel** — `vercel.json` rewrite is already included.
- **Nginx / other static hosts** — add a fallback rule pointing all routes to `index.html`.

## Menu data

All menu content (names, categories, prices, and pizza size charts) lives in `src/data/menu.ts`
and matches the printed menu card exactly — update prices/items there and the Menu page,
filters, and cart will update automatically.
