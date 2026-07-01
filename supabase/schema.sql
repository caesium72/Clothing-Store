-- Voile Atelier — Supabase schema
-- Run this in the Supabase SQL editor (Project → SQL Editor → New query).
-- Safe to re-run: uses "if not exists" / "on conflict" where possible.

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------
-- products
-- ---------------------------------------------------------------------
create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  category text not null default 'Uncategorized',
  tagline text,
  description text,
  price_bdt numeric(10, 2) not null default 0,
  sizes text[] not null default '{}',
  colors jsonb not null default '[]', -- [{ "name": "Rosewater", "hex": "#e8a7c3" }]
  badge text, -- e.g. 'New', 'Bestseller'
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists products_category_idx on products (category);
create index if not exists products_search_idx on products
  using gin (to_tsvector('english', coalesce(name, '') || ' ' || coalesce(description, '') || ' ' || coalesce(category, '')));

create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists trg_products_updated_at on products;
create trigger trg_products_updated_at
  before update on products
  for each row execute function set_updated_at();

-- ---------------------------------------------------------------------
-- product_media (images / gifs / videos, many per product)
-- ---------------------------------------------------------------------
create table if not exists product_media (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products (id) on delete cascade,
  media_type text not null check (media_type in ('image', 'gif', 'video')),
  url text not null,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists product_media_product_id_idx on product_media (product_id);

-- ---------------------------------------------------------------------
-- orders (guest checkout — Cash on Delivery, no accounts required)
-- ---------------------------------------------------------------------
create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  phone text not null,
  address text not null,
  note text,
  items jsonb not null, -- [{ product_id, name, price_bdt, qty, size, color }]
  subtotal_bdt numeric(10, 2) not null,
  payment_method text not null default 'cod', -- 'cod' | 'bkash' | 'nagad' (future)
  status text not null default 'pending'
    check (status in ('pending', 'confirmed', 'shipped', 'delivered', 'cancelled')),
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------
alter table products enable row level security;
alter table product_media enable row level security;
alter table orders enable row level security;

-- Products: anyone can read active products; logged-in admin can do everything
drop policy if exists "public read active products" on products;
create policy "public read active products" on products
  for select using (is_active = true);

drop policy if exists "admin manage products" on products;
create policy "admin manage products" on products
  for all using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- Product media: publicly readable; only admin can add/edit/remove
drop policy if exists "public read product media" on product_media;
create policy "public read product media" on product_media
  for select using (true);

drop policy if exists "admin manage product media" on product_media;
create policy "admin manage product media" on product_media
  for all using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- Orders: anyone (guest) can place an order; only admin can view/manage them
drop policy if exists "guest can place order" on orders;
create policy "guest can place order" on orders
  for insert with check (true);

drop policy if exists "admin read orders" on orders;
create policy "admin read orders" on orders
  for select using (auth.role() = 'authenticated');

drop policy if exists "admin update orders" on orders;
create policy "admin update orders" on orders
  for update using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

drop policy if exists "admin delete orders" on orders;
create policy "admin delete orders" on orders
  for delete using (auth.role() = 'authenticated');

-- ---------------------------------------------------------------------
-- Storage bucket for product images / gifs / videos
-- ---------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('product-media', 'product-media', true)
on conflict (id) do nothing;

drop policy if exists "public read product media files" on storage.objects;
create policy "public read product media files" on storage.objects
  for select using (bucket_id = 'product-media');

drop policy if exists "admin upload product media files" on storage.objects;
create policy "admin upload product media files" on storage.objects
  for insert with check (bucket_id = 'product-media' and auth.role() = 'authenticated');

drop policy if exists "admin update product media files" on storage.objects;
create policy "admin update product media files" on storage.objects
  for update using (bucket_id = 'product-media' and auth.role() = 'authenticated');

drop policy if exists "admin delete product media files" on storage.objects;
create policy "admin delete product media files" on storage.objects
  for delete using (bucket_id = 'product-media' and auth.role() = 'authenticated');

-- ---------------------------------------------------------------------
-- Seed data (optional — remove or edit freely from the admin panel)
-- ---------------------------------------------------------------------
insert into products (name, slug, category, tagline, description, price_bdt, sizes, colors, badge)
values
  ('Rosewater Slip Dress', 'rosewater-slip-dress', 'Dresses', 'Bias-cut silk-satin, made to move',
   'Cut on the bias from fluid silk-satin, the Rosewater Slip Dress skims the body with a soft, liquid drape. Adjustable straps and a cowl neckline make it equally at home at golden-hour dinners and gallery openings.',
   6900, '{XS,S,M,L,XL}', '[{"name":"Rosewater","hex":"#e8a7c3"},{"name":"Ivory","hex":"#f4ede4"},{"name":"Espresso","hex":"#4a382f"}]', 'Bestseller'),
  ('Lilac Haze Trench', 'lilac-haze-trench', 'Outerwear', 'Weightless tailoring, storm-ready',
   'A modern take on the classic trench, cut from a lilac-washed cotton twill with a water-resistant finish.',
   12500, '{XS,S,M,L,XL}', '[{"name":"Lilac Haze","hex":"#b9a3e0"},{"name":"Fog Grey","hex":"#c7c2c9"}]', 'New'),
  ('Cloudspun Rib Sweater', 'cloudspun-rib-sweater', 'Knitwear', 'Cloud-soft merino rib knit',
   'Spun from a fine merino blend, this fitted rib-knit sweater has a gentle stretch and a subtle sheen.',
   4800, '{XS,S,M,L}', '[{"name":"Cream","hex":"#f4ede4"},{"name":"Blush","hex":"#eec9c9"},{"name":"Sage","hex":"#c7d0bd"}]', null)
on conflict (slug) do nothing;
