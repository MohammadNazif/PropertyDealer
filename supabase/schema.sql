-- Bareilly Property Platform — Supabase PostgreSQL Schema
-- Run this in your Supabase SQL Editor to provision tables and RLS policies.

-- 1. Localities Table (Bareilly Neighborhoods)
create table if not exists public.localities (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  priority integer not null default 10,
  summary text not null,
  price_2bhk text not null,
  price_3bhk text not null,
  price_house text not null,
  price_plot text not null,
  price_per_sqft text not null,
  connectivity text not null,
  amenities text not null,
  pros text[] not null default '{}',
  cons text[] not null default '{}',
  who_should_buy text not null,
  developments text not null,
  faqs jsonb not null default '[]'::jsonb,
  last_updated date not null default current_date,
  created_at timestamptz not null default now()
);

-- 2. Listings Table (Buy / Rent / Plots)
create table if not exists public.listings (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  intent text not null check (intent in ('buy', 'rent', 'plots')),
  property_type text not null check (property_type in ('flat', 'house', 'plot', 'villa', 'commercial')),
  locality_slug text not null references public.localities(slug) on update cascade,
  locality_name text not null,
  price_inr bigint not null,
  price_display text not null,
  area_sqft integer not null,
  bhk integer,
  facing text,
  ownership text not null default 'Freehold',
  rera_id text,
  bda_approved boolean not null default false,
  listed_by text not null default 'Owner' check (listed_by in ('Owner', 'Agent', 'Builder')),
  status text not null default 'active' check (status in ('active', 'under_offer', 'sold', 'expired')),
  hero_image_public_id text,
  gallery_public_ids text[] not null default '{}',
  description text not null,
  highlights text[] not null default '{}',
  latitude double precision,
  longitude double precision,
  verified_at date not null default current_date,
  created_at timestamptz not null default now()
);

create index if not exists idx_listings_locality_status on public.listings (locality_slug, status);
create index if not exists idx_listings_intent_status on public.listings (intent, status);

-- 3. Leads Table (Inquiries & Site Visits — DPDP Compliant)
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  intent text not null default 'buy',
  locality_slug text,
  listing_slug text,
  message text,
  consent_accepted boolean not null default false,
  created_at timestamptz not null default now()
);

-- Row Level Security (RLS)
alter table public.localities enable row level security;
alter table public.listings enable row level security;
alter table public.leads enable row level security;

-- Public read access for localities and active/sold listings
create policy "Public read localities"
  on public.localities for select
  using (true);

create policy "Public read non-expired listings"
  on public.listings for select
  using (status <> 'expired');

-- 4. News Table (Bareilly Real Estate News)
create table if not exists public.news (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  category text not null check (category in ('BDA & Awas Vikas', 'UP RERA', 'Infrastructure', 'Circle Rates')),
  summary text not null,
  body text[] not null default '{}',
  source_note text not null,
  related_path text not null default '/bareilly/',
  published_at date not null default current_date,
  created_at timestamptz not null default now()
);

alter table public.news enable row level security;

create policy "Public read news"
  on public.news for select
  using (true);

-- 5. Free Property Submissions Table (Owner / Agent / Builder self-serve)
create table if not exists public.property_submissions (
  id uuid primary key default gen_random_uuid(),
  listed_by text not null check (listed_by in ('Owner', 'Agent', 'Builder')),
  intent text not null check (intent in ('buy', 'rent', 'plots')),
  property_type text not null,
  locality_slug text not null,
  address_landmark text not null,
  price_inr bigint not null,
  negotiable boolean not null default true,
  area_value integer not null,
  area_unit text not null default 'sq ft',
  bhk integer,
  facing text,
  possession_status text not null default 'Ready to Move',
  ownership text not null default 'Freehold',
  bda_approved boolean not null default false,
  rera_id text,
  title text not null,
  description text not null,
  photo_urls text[] not null default '{}',
  contact_name text not null,
  contact_phone text not null,
  consent_accepted boolean not null default false,
  review_status text not null default 'pending_verification',
  created_at timestamptz not null default now()
);

alter table public.property_submissions enable row level security;

create policy "Public insert property submissions"
  on public.property_submissions for insert
  with check (consent_accepted = true);

-- Public insert-only for leads (no public reading of lead PII)
create policy "Public insert leads"
  on public.leads for insert
  with check (consent_accepted = true);
