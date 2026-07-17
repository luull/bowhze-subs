# Bowhze Subs

Website pemesanan akun premium untuk Netflix, YouTube Premium, Spotify, Disney+, Canva, dan layanan digital lain.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Copy env:

```bash
cp .env.example .env.local
```

3. Isi `NEXT_PUBLIC_WHATSAPP_NUMBER` dengan nomor WhatsApp tujuan memakai format internasional tanpa `+`.

4. Untuk WAHA, isi `WAHA_BASE_URL`, `WAHA_API_KEY`, dan `WAHA_SESSION`. Server akan memanggil `POST /api/sendText` untuk mengirim detail order ke WhatsApp admin.

5. Untuk Supabase, buat table `orders`:

```sql
create table public.orders (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  customer_name text not null,
  customer_phone text not null,
  product_id text not null,
  product_name text not null,
  plan_id text not null,
  plan_name text not null,
  duration_months int not null,
  price int not null,
  notes text,
  status text not null default 'new'
);
```

6. Jalankan:

```bash
npm run dev
```
