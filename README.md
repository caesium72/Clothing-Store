# Voile Atelier — Women's Clothing Store

A full-stack e-commerce site for a women's clothing store, built with React, Vite, Tailwind CSS, and Supabase, in a minimal **liquid glassmorphism** style: frosted `backdrop-filter` panels, soft gradient blobs, and rounded, translucent surfaces. Supports light and dark mode.

- **Storefront** — public, no account required. Search and browse the catalog, view product detail (sizes/colors/media gallery), add to a client-side cart, and check out with Cash on Delivery or via WhatsApp/Facebook/Instagram. bKash and Nagad are shown as "coming soon" placeholders.
- **Admin panel** (`/admin/login`) — protected by Supabase Auth. Add/edit/delete products, upload images/GIFs/videos per product, and view/manage incoming Cash on Delivery orders.

## 1. Set up Supabase

1. Create a project at [supabase.com](https://supabase.com) (or use an existing one).
2. Open **SQL Editor** → New query, paste the contents of [`supabase/schema.sql`](./supabase/schema.sql), and run it. This creates the `products`, `product_media`, and `orders` tables, row-level security policies, and a public `product-media` storage bucket, plus a few seed products.
3. Create your admin login: **Authentication → Users → Add user** (email + password). There's no public sign-up page — only accounts you create here can log into `/admin`.
4. Copy your project URL and anon/public key from **Project Settings → API**.

## 2. Configure the app

```bash
cp .env.example .env.local
```

Fill in `.env.local`:

```
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
```

Then edit [`src/config/store.js`](./src/config/store.js) with your real WhatsApp number (with country code, digits only) and Facebook/Instagram URLs — these power the checkout redirect buttons and footer links.

## 3. Run it

```bash
npm install
npm run dev
```

Visit `http://localhost:5173` for the storefront and `http://localhost:5173/admin/login` for the admin panel.

Build for production:

```bash
npm run build
```

## Features

- Sticky glass navbar with live search (no account needed) and cart count
- Hero section with glassmorphic overlay CTA
- Filterable, searchable product catalog backed by Supabase
- Product detail modal with a media gallery (images/GIFs/videos), size/color selectors, quantity stepper
- "Add to Cart" with toast feedback and a slide-over cart (localStorage-backed, no account needed)
- Checkout: Cash on Delivery (writes an order to Supabase) or one-tap redirect to WhatsApp/Facebook/Instagram; bKash and Nagad shown as "coming soon"
- Admin panel: email/password login (Supabase Auth), full product CRUD with media upload to Supabase Storage, and an orders dashboard with status updates
- Dark / light mode toggle (persisted, respects system preference by default)
- Prices in BDT (৳)
- Fully responsive (mobile + desktop)

## Notes

- Only an authenticated Supabase user can manage products/media/orders — there's no public sign-up flow, so creating a user in the Supabase dashboard is effectively how you grant admin access.
- Storage uploads default to Supabase's free-tier file size limit; raise it in **Storage → Policies/Settings** if you need larger videos.
