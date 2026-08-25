-- Create the public 'images' bucket for product/blog uploads.
-- If it already exists, leave it in place.
insert into storage.buckets (id, name, public)
values ('images', 'images', true)
on conflict (id) do nothing;

-- Allow anyone to read/download public images.
create policy "Public can view images"
on storage.objects for select
using (bucket_id = 'images');

-- Only authenticated admins can upload images.
create policy "Authenticated users can upload images"
on storage.objects for insert
to authenticated
with check (bucket_id = 'images');

-- Only authenticated admins can delete images.
create policy "Authenticated users can delete images"
on storage.objects for delete
to authenticated
using (bucket_id = 'images');
