# ciseán

Storefront companion app (catalog, bag, product detail, shopping assistant, account). *Ciseán* is Irish for basket. Conference sibling: [`../comhdhail`](../comhdhail). Knowledge sibling: [`../knowledgebase`](../knowledgebase).

## Preview

<p align="center">
  <img src="docs/screeners/01-home.png" alt="Ciseán home screen" width="280" />
</p>

More screens and a marketing layout: [`docs/screeners/`](docs/screeners/), [`docs/index.html`](docs/index.html) (`npm run marketing` → http://localhost:3456).

## Run

```bash
npm install
npm start
```

Demo sign-in: any email + password (6+ chars for login, 8+ for sign-up).

## Routes

| Area | Route |
|------|--------|
| Shop | `app/(tabs)/(store)` |
| Product | `app/(tabs)/(store)/product/[id]` |
| Cart | `app/cart` |
| Profile | `app/(tabs)/profile` |
| Assistant | `app/(tabs)/knowledge` |
| Support | `app/chat/[id]` |

Catalog seed data: `src/data/catalog.ts`. Theme: `src/theme/tokens.ts`.

## Stack

Expo SDK 58, Expo Router, Zustand, Outfit, Reanimated.
# cisean
