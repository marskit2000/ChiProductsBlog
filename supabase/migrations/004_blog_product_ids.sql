-- Allow a blog post to reference one or more products.
alter table blogs add column if not exists product_ids text[] not null default '{}';
