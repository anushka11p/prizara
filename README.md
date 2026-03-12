# Prizara ( in Progress )

An AI-powered price tracker that monitors product prices from any e-commerce site and alerts you when prices drop.

## Features

- **Smart Scraping** — Extracts prices from any e-commerce site using Firecrawl
- **Price History** — Tracks price changes over time
- **Instant Alerts** — Get notified when prices drop below your target
- **Google Auth** — Sign in with Google via Supabase
- **Lightning Fast** — Built with Next.js 16 and Turbopack

## Tech Stack

- **Frontend** — Next.js 16, React, Tailwind CSS, shadcn/ui
- **Backend** — Supabase (PostgreSQL + Auth)
- **Scraping** — Firecrawl API
- **Deployment** — Vercel

## Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/prizara.git
cd prizara
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up environment variables

Create a `.env` file in the root:
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
FIRECRAWL_API_KEY=your_firecrawl_api_key
```

### 4. Run the development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anon/public key |
| `SUPABASE_SERVICE_ROLE_KEY` | Your Supabase service role key |
| `FIRECRAWL_API_KEY` | Your Firecrawl API key |

## Database Setup

Run the following SQL in your Supabase SQL editor to set up the tables and RLS policies.

### Tables
```sql
CREATE TABLE products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id),
  url TEXT NOT NULL,
  name TEXT,
  current_price DECIMAL,
  currency TEXT DEFAULT 'USD',
  image_url TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, url)
);

CREATE TABLE price_history (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  price DECIMAL NOT NULL,
  currency TEXT DEFAULT 'USD',
  checked_at TIMESTAMP DEFAULT NOW()
);
```

### Indexes
```sql
CREATE INDEX products_user_id_idx ON products(user_id);
CREATE INDEX price_history_product_id_idx ON price_history(product_id);
CREATE INDEX price_history_checked_at_idx ON price_history(checked_at DESC);
```

## Made by Anushka
