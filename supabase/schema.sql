-- Run this in the Supabase SQL Editor (Project > SQL Editor > New query)

create table if not exists products (
  id text primary key,
  name text not null,
  tagline text not null,
  description text not null,
  image text default '',
  category text not null,
  tags text[] not null default '{}',
  origin text not null,
  featured boolean not null default false,
  price text not null,
  created_at timestamptz not null default now()
);

create table if not exists blogs (
  id text primary key,
  title text not null,
  excerpt text not null,
  content text not null,
  image text default '',
  author text not null,
  category text not null,
  tags text[] not null default '{}',
  featured boolean not null default false,
  product_ids text[] not null default '{}',
  created_at timestamptz not null default now()
);

-- Row Level Security
alter table products enable row level security;
alter table blogs enable row level security;

-- Anyone (including anonymous visitors) can read
create policy "Public read products" on products for select using (true);
create policy "Public read blogs" on blogs for select using (true);

-- Only logged-in (authenticated) users can write -- this is your admin dashboard
create policy "Authenticated insert products" on products for insert to authenticated with check (true);
create policy "Authenticated update products" on products for update to authenticated using (true) with check (true);
create policy "Authenticated delete products" on products for delete to authenticated using (true);

create policy "Authenticated insert blogs" on blogs for insert to authenticated with check (true);
create policy "Authenticated update blogs" on blogs for update to authenticated using (true) with check (true);
create policy "Authenticated delete blogs" on blogs for delete to authenticated using (true);

-- -----------------------------------------------------------------
-- Storage bucket for product/blog images
-- -----------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('images', 'images', true)
on conflict (id) do nothing;

create policy "Public view images" on storage.objects for select using (bucket_id = 'images');
create policy "Authenticated upload images" on storage.objects for insert to authenticated with check (bucket_id = 'images');
create policy "Authenticated delete images" on storage.objects for delete to authenticated using (bucket_id = 'images');

-- Seed data (matches current public/data/*.json)
insert into products (id, name, tagline, description, image, category, tags, origin, featured, price, created_at) values
('p-001', 'Pocket Language Translator', 'Speak like a local in 74 languages', 'A palm-sized AI translator that fits in your wallet and converts speech in real time. Perfect for travel, business, or discovering cool street signs you can''t pronounce.', '', 'Gadgets', array['AI','travel','voice'], 'Made in China', true, '$89', '2026-08-18T10:00:00Z'),
('p-002', 'Foldable Mini Desk Lamp', 'Magnetic, wireless, and barely there', 'A sleek aluminium lamp that folds flat, charges wirelessly and clamps onto any monitor. It remembers your preferred brightness and even follows your video calls.', '', 'Office', array['lighting','workspace','USB-C'], 'Made in China', false, '$45', '2026-08-17T09:00:00Z'),
('p-003', 'Wearable Air Purifier', 'Clean air around your neck', 'This necklace-sized purifier shoots a silent curtain of negative ions, keeping pollen and dust away from your personal space. It also looks like a tiny spaceship.', '', 'Wearables', array['health','air','necklace'], 'Made in China', true, '$59', '2026-08-15T14:30:00Z'),
('p-004', 'Selfie Drone Capsule', 'Pocket-sized flying camera', 'A drone the size of a soda can that launches from your hand, follows your face and captures 4K video. When done, it folds itself back into a capsule.', '', 'Toys', array['camera','drone','4K'], 'Made in China', false, '$129', '2026-08-14T11:00:00Z'),
('p-005', 'Smart Herb Planter', 'Indoor garden with a brain', 'This compact planter waters itself, adjusts grow lights and tells you when basil is ready. No green thumb, no problem.', '', 'Smart Living', array['home','plants','IoT'], 'Made in China', true, '$79', '2026-08-13T08:00:00Z'),
('p-006', 'Portable Espresso Maker', 'Cafine-level shots anywhere', 'A hand-powered espresso machine that fits in a backpack. Add hot water and ground beans, press the lever and pull a surprisingly crema-rich shot.', '', 'Kitchen', array['coffee','outdoor','manual'], 'Made in China', false, '$68', '2026-08-12T16:00:00Z'),
('p-007', 'Bluetooth Sleep Mask', 'Music, darkness and comfort combined', 'A soft contoured sleep mask with built-in flat speakers and a 20-hour battery. It pairs with your phone and blocks out the world until morning.', '', 'Lifestyle', array['sleep','audio','comfort'], 'Made in China', false, '$39', '2026-08-11T10:00:00Z'),
('p-008', 'Mini Reusable Sticker Printer', 'Print labels from your phone in seconds', 'A thermal printer that makes colorful sticky labels, name tags and mini stickers. It needs no ink and charges through USB-C.', '', 'Office', array['printer','labels','portable'], 'Made in China', false, '$52', '2026-08-10T13:00:00Z'),
('p-009', 'Solar Charging Backpack', 'Charge your devices on the move', 'A water-resistant daypack with a flexible solar panel and USB ports. It looks like a regular backpack but quietly harvests sunlight for your phone.', '', 'Eco', array['solar','outdoor','backpack'], 'Made in China', false, '$95', '2026-08-09T09:00:00Z'),
('p-010', 'Smart Toothbrush UV Case', 'Sanitize, dry, and go', 'A travel case that dries and UV-C sanitizes your toothbrush in two minutes. It clips onto any bag so you never stuff a wet brush into luggage again.', '', 'Smart Living', array['health','travel','UV'], 'Made in China', false, '$34', '2026-08-08T15:00:00Z'),
('p-011', 'Gesture-Controlled LED Cube', 'Your room''s new mood engine', 'A 6-inch glass cube that changes color and pattern with hand waves. It syncs to music and doubles as an ambient lamp for late-night coding.', '', 'Lifestyle', array['LED','ambient','music'], 'Made in China', true, '$76', '2026-08-07T11:00:00Z'),
('p-012', 'Bamboo Keyboard with Solar Panel', 'Typing powered by sunlight and bamboo', 'A full-size wireless keyboard made from compressed bamboo with a tiny top solar strip. It charges in normal room light and feels warm under your fingers.', '', 'Eco', array['keyboard','sustainable','wireless'], 'Made in China', false, '$82', '2026-08-06T10:00:00Z')
on conflict (id) do nothing;

insert into blogs (id, title, excerpt, content, image, author, category, tags, created_at) values
('b-001', 'Why China''s tiny gadgets keep winning', 'From foldable lamps to pocket translators, Chinese creators are reshaping what ''small'' can do.', 'China''s maker ecosystem has spent the last decade racing from mass production to rapid invention. Today the most interesting products are not the big flagship phones, but the tiny gadgets that fit in a pocket and solve a daily problem.

A translator that lives in your wallet. A planter that waters itself. A desk lamp that folds flat and follows your video calls. These items are affordable, beautifully packaged and often launched in weeks, not years.

In this post we look at three forces behind the trend: dense hardware supply chains, design studios in Shenzhen and Guangzhou, and a global audience hungry for clever, low-friction products.', '', 'ProductsBlog Team', 'Trends', array['gadgets','China','innovation'], '2026-08-18T08:00:00Z'),
('b-002', 'Cozy tech: making your desk feel like home', 'How small devices can turn a sterile workspace into somewhere you actually want to be.', 'Remote work gave us freedom, but it also gave us messy desks and bad lighting. The new wave of cozy tech is about softening that experience.

Think warm LEDs that dim at sunset, portable espresso makers for mid-afternoon breaks, and air-purifier necklaces that feel like personal force fields.

The best cozy tech is invisible: it works quietly in the background, looks good on camera and does not fight your existing habits. We rounded up the most comfort-boosting picks from this month''s submissions.', '', 'ProductsBlog Team', 'Lifestyle', array['home','workspace','comfort'], '2026-08-15T12:00:00Z'),
('b-003', 'The rise of the personal-bubble device', 'Necklace purifiers, UV cases and mini sterilizers are changing how we think about clean air.', 'Personal health devices used to be medical and intimidating. The new generation is wearable, decorative and sometimes a little sci-fi.

A necklace that ionizes the air around your face. A toothbrush case that UV-sanitizes while you pack. A backpack that charges your phone with sunlight.

These products are not about treating illness; they are about creating a cleaner, calmer personal bubble. In this post we test three of the most popular devices and report what actually works.', '', 'ProductsBlog Team', 'Health', array['health','wearables','clean-tech'], '2026-08-12T09:00:00Z')
on conflict (id) do nothing;

-- -----------------------------------------------------------------
-- Site-wide settings (global theme, etc.)
-- -----------------------------------------------------------------

create table if not exists site_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz default now()
);

alter table site_settings enable row level security;

create policy "Public read site_settings" on site_settings for select using (true);
create policy "Authenticated write site_settings" on site_settings for all to authenticated using (true) with check (true);
