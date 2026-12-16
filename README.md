# محل العالمية — Magasin Al Alamiya

Bilingual (العربية RTL / Français LTR) storefront + mock admin for a building
materials, plumbing, lighting, renewable-energy and household-goods shop.

Stack: **Vite + React 18 + React Router 6 + Tailwind CSS 3**. No backend — all
data lives in the browser (localStorage).

## Real business data (from the Facebook page)

- **Name:** محل العالمية / Magasin Al Alamiya
- **Phone:** +213 659 37 71 25
- **Facebook:** facebook.com/profile.php?id=100089607173294 — 6K followers
- **Maps:** maps.app.goo.gl/XeiQ8CL4DvxCqx126
- **What they sell:** materials for building & plumbing, lighting, renewable energy,
  modern household supplies.
- **Photos:** `public/cover.jpg`, `portrait.jpg`, `shop-1/3/4/5/6.jpg` are real
  photos from the page.

Prices, products, orders and messages are **demo data** — replace with the shop's
real ones (see below).

## Run

```bash
npm install
npm run dev      # http://localhost:5175
npm run build    # → dist/
npm run preview
```

## Pages

| Route | What it is |
|---|---|
| `/` | Hero with the real shop photo, 6 category tiles, 8 featured products, product carousel, "why choose us", brand marquee, showroom photos, reviews, CTA |
| `/boutique` | All 58 products — category filter, sort, search (`?q=`), load-more in batches of 12 |
| `/produit/:slug` | 3-view gallery, old price + `-%` badge, qty stepper, add-to-cart, delivery/warranty tiles, specs, related |
| `/panier` | Cart table + checkout → creates a real order in the store |
| `/a-propos` | Story, values, stats, opening hours, contact |
| `/contact` | Contact form → writes into the admin inbox |
| `/admin` | **Mock dashboard** — demo login below |
| `/admin/produits` | Products table + modal editor (create / edit / delete) |
| `/admin/messages` | Inbox with filters, detail pane, read/unread, reply, delete |
| `/admin/commandes` | Orders — status dropdown, expandable items, delete |
| `/admin/parametres` | Shop settings + reset demo data |

## Admin login (demo)

Open `/admin` and use:

- **Email:** `admin@alamiya.dz`
- **Password:** `alamiya`

The credentials are printed in a card on the login screen with a button that fills
them in. Auth is a single `localStorage` flag (`alamiya-admin`) — **demo only**,
not real security.

Every admin action fires a toast: product added / updated / deleted, message read
/ unread / replied / deleted, order status changed / deleted, settings saved,
demo reset, login success / failure / logout.

## Products & photos

58 products across 6 categories: matériaux de construction, plomberie,
électricité & éclairage, énergie renouvelable, électroménager, outillage & peinture.

Each product has `image: /products/<slug>.jpg` when a real photo was fetched
(Openverse), otherwise it falls back to a generated `.svg` illustration. The list of
slugs that have photos lives in `src/data/photos.json`.

- **Swap a product photo:** drop your file at `public/products/<slug>.jpg` and add
  the slug to `photos.json`, or change the `image` field in the admin modal.
- **Add or edit products:** use `/admin/produits` (stored in localStorage), or edit
  `src/data/catalog.js`.
- **Bump the storage key** (`alamiya-store-v1`) if you change the seed catalogue —
  otherwise the browser keeps serving the cached one.

## Design tokens

In `tailwind.config.js`:

- `brand-*` — warm amber scale (`brand-700 #c2410c`)
- `electric-400` — gold accent (`#fbbf24`)
- `slate-*` — neutrals
- Fonts: `font-heading` → Cairo, `font-body` → Inter
- Utilities in `src/styles/index.css`: `.bg-circuit`, `.glow-blue`, `.glow-yellow`,
  `.bar-electric`, `.btn-primary`, `.card`, `.field`, `.chip`, `.marquee`

## Still to do

- [ ] Replace the demo products and prices with the shop's real catalogue
- [ ] Real backend (products, orders, messages, auth)
- [ ] Real privacy/legal page
- [ ] WhatsApp order notifications