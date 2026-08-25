-- Add a gallery of up to 3 additional product images (cover image remains `image`).
alter table products add column if not exists gallery text[] not null default '{}';
