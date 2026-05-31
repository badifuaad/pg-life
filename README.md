# PG Life 🏠

A modern PG accommodation finder built with Next.js 14, Supabase, and Tailwind CSS.

## Tech Stack

- **Next.js 14** (App Router)
- **Supabase** (Auth + PostgreSQL)
- **Tailwind CSS**
- **TypeScript**
- **Lucide React** (icons)

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up Supabase

Create a free project at [supabase.com](https://supabase.com), then run this SQL:

```sql
-- Properties table
create table properties (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  city text not null,
  address text not null,
  price_per_month integer not null,
  rating numeric(2,1) default 4.0,
  total_ratings integer default 0,
  gender text check (gender in ('male','female','any')) default 'any',
  image_url text,
  amenities text[] default '{}',
  description text,
  created_at timestamptz default now()
);

-- Liked properties table
create table liked_properties (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  property_id uuid references properties(id) on delete cascade,
  created_at timestamptz default now(),
  unique(user_id, property_id)
);

-- Seed data
insert into properties (name, city, address, price_per_month, rating, total_ratings, gender, image_url, amenities, description) values
('Sunrise PG for Boys', 'Delhi', 'Lajpat Nagar, New Delhi', 8500, 4.3, 124, 'male', 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=600&q=80', ARRAY['WiFi', 'Meals', 'Laundry', 'Security'], 'A well-maintained PG for working professionals and students near South Delhi. Clean rooms with all basic amenities.'),
('Green Valley PG', 'Delhi', 'Hauz Khas, New Delhi', 12000, 4.6, 89, 'any', 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80', ARRAY['WiFi', 'AC', 'Meals', 'Parking', 'Security'], 'Premium co-ed PG in the heart of Hauz Khas. Modern amenities with a vibrant community of young professionals.'),
('Comfort Stay PG', 'Delhi', 'Karol Bagh, New Delhi', 7000, 4.1, 67, 'female', 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&q=80', ARRAY['WiFi', 'Meals', 'Security', 'TV'], 'Safe and affordable PG exclusively for women. Located in a prime area with easy metro access.'),
('Elite PG for Boys', 'Mumbai', 'Andheri West, Mumbai', 14000, 4.5, 201, 'male', 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&q=80', ARRAY['WiFi', 'AC', 'Meals', 'Laundry', 'Parking'], 'Premium PG accommodation near Andheri metro station. Ideal for IT professionals working in MIDC or Powai.'),
('Pearl Residency', 'Mumbai', 'Bandra West, Mumbai', 18000, 4.7, 156, 'any', 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=600&q=80', ARRAY['WiFi', 'AC', 'Security', 'TV', 'Parking'], 'Luxury co-ed PG in Bandra. Premium rooms with stunning views. Close to entertainment hubs and offices.'),
('HomeStar PG', 'Mumbai', 'Thane West, Mumbai', 9000, 4.2, 88, 'female', 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=600&q=80', ARRAY['WiFi', 'Meals', 'Laundry', 'Security'], 'Cozy women-only PG in Thane with a homely atmosphere. Nutritious home-cooked meals provided.'),
('TechHub PG', 'Bengaluru', 'Koramangala, Bengaluru', 11000, 4.4, 312, 'any', 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=600&q=80', ARRAY['WiFi', 'AC', 'Laundry', 'Security', 'Parking'], 'Popular co-ed PG in Koramangala, the startup hub of Bengaluru. High-speed WiFi and a great community.'),
('Silicon Valley PG', 'Bengaluru', 'Electronic City, Bengaluru', 9500, 4.3, 178, 'male', 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80', ARRAY['WiFi', 'AC', 'Meals', 'Laundry'], 'Affordable PG close to Electronic City IT park. Perfect for software engineers with shuttle facility nearby.'),
('Bliss Ladies PG', 'Bengaluru', 'Indiranagar, Bengaluru', 13000, 4.6, 95, 'female', 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=600&q=80', ARRAY['WiFi', 'AC', 'Meals', 'Security', 'TV'], 'Premium women-only PG in upscale Indiranagar. Walking distance from 100 Feet Road with great dining options.'),
('City Central PG', 'Hyderabad', 'Hitech City, Hyderabad', 10000, 4.2, 143, 'any', 'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=600&q=80', ARRAY['WiFi', 'AC', 'Meals', 'Parking', 'Security'], 'Well-located co-ed PG in Hitech City, right in the middle of Hyderabad tech corridor. Modern amenities.'),
('Lakeside PG', 'Hyderabad', 'Madhapur, Hyderabad', 8500, 4.0, 76, 'male', 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&q=80', ARRAY['WiFi', 'Meals', 'Laundry'], 'Budget-friendly PG for boys in Madhapur. Simple and clean rooms with all essential amenities covered.'),
('Royal Residency', 'Hyderabad', 'Gachibowli, Hyderabad', 12500, 4.5, 112, 'female', 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600&q=80', ARRAY['WiFi', 'AC', 'Meals', 'Security', 'TV', 'Laundry'], 'Upscale women-only PG near Gachibowli IT hub. Spacious rooms, great food, and a safe environment.');
```

### 3. Enable Auth in Supabase

Go to **Authentication → Providers** in your Supabase project and make sure **Email** is enabled.

### 4. Configure environment variables

```bash
cp .env.example .env.local
```

Fill in your Supabase URL and anon key.

### 5. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Deployment (Vercel)

1. Push to GitHub
2. Import on Vercel
3. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` as environment variables
4. Deploy
