# Ciseán

**Irish for *basket*.** Ciseán is the storefront product I ship for clients: same core, configured per brand, retailer, or seasonal shop/mobile e-commerce experience.

**Live marketing site:** [ciseán.busylittlepixels.com](https://ciseán.busylittlepixels.com/) · Conference sibling: [Comhdháil](../comhdhail) · Knowledge sibling: [knowledgebase](../knowledgebase)

Marketing deploy (`npm run deploy`): static `docs/` on Cloudflare Workers. Canonical host is **ciseán.busylittlepixels.com**; `cisean.busylittlepixels.com` 301s to it (see `worker.js`).

## Screens

<p align="center">
  <img src="docs/screeners/01-home.png" alt="Discover home" width="200" />
  <img src="docs/screeners/02-search.png" alt="Search and filters" width="200" />
  <img src="docs/screeners/03-product.png" alt="Product detail" width="200" />
</p>
<p align="center">
  <img src="docs/screeners/04-cart.png" alt="Shopping bag" width="200" />
  <img src="docs/screeners/05-assistant.png" alt="Shopping assistant" width="200" />
  <img src="docs/screeners/06-profile.png" alt="Profile and orders" width="200" />
</p>

Full stills: [`docs/screeners/`](docs/screeners/). Static landing page: [`docs/index.html`](docs/index.html) — preview with `npm run marketing` → http://localhost:3456.

## What’s in the box

| Module | What you get |
|--------|----------------|
| Discover | Welcome, promos, category rail, carousels, product grid |
| Search | Text search plus category, sort, and refine pills |
| Product | PDP, reviews, related items, add-to-bag bar, optional assistant FAB |
| Bag | Line items, quantities, demo checkout copy |
| Assistant | Permission-aware help chat with confidence and sources |
| Account | Profile, orders, settings, support thread |

Visual identity follows [Busy Little Pixels](https://busylittlepixels.com/) — red accent, black ink, Outfit, light/dark appearance in-app.

## Run locally

```bash
npm install
npm start
```

Then press `i` / `a` / `w` for iOS, Android, or web.

**Demo auth:** any email and a password (6+ characters to sign in, 8+ to sign up). No real backend — catalog and orders are seeded.

| Script | Purpose |
|--------|---------|
| `npm run typecheck` | TypeScript |
| `npm run lint` | ESLint (Expo config) |
| `npm run marketing` | Serve `docs/` for the landing page |

## App routes

| Area | Route |
|------|--------|
| Shop | `app/(tabs)/(store)` |
| Product | `app/(tabs)/(store)/product/[id]` |
| Cart | `app/cart` |
| Profile | `app/(tabs)/profile` |
| Assistant | `app/(tabs)/knowledge` |
| Support chat | `app/chat/[id]` |

## Customize

| Concern | Where |
|---------|--------|
| Products, categories, promos | `src/data/catalog.ts` |
| Search filter logic | `src/data/searchCatalog.ts` |
| Colors, type, motion | `src/theme/tokens.ts`, `src/theme/appearance.ts` |
| Client state | `src/store/` (Zustand) |

## Stack

Expo SDK 58 · Expo Router · Zustand · Outfit · Reanimated · Lucide icons