# Portfolio (React + MUI + Supabase)

Single-page developer portfolio with a Nothing/coffee-orange theme, light/dark toggle, and a Supabase-backed contact form.

## Run locally

```bash
npm install
npm run dev
```

## Supabase setup (Contact form)

### 1) Create table

Run this in Supabase SQL editor:

```sql
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamp with time zone not null default now(),
  name text not null,
  email text not null,
  company text null,
  message text not null,
  source text null
);
```

### 2) Enable RLS + policy

```sql
alter table public.contact_messages enable row level security;

-- Allow public INSERT only
create policy "public_insert_contact_messages"
on public.contact_messages
for insert
to anon
with check (true);
```

Do **not** create a `select` policy for `anon`. That keeps messages private.

### 3) Add environment variables

Copy `.env.example` to `.env` and fill in:

```bash
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
```

## Deploy (Vercel / Netlify)

- Build command: `npm run build`
- Output directory: `dist`
- Add the same env vars (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`) in your hosting provider.

