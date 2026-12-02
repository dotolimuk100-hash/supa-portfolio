-- Published portfolio covers. Uploads are performed through the dashboard.
insert into storage.buckets (id, name, public, allowed_mime_types)
values ('portfolio-media', 'portfolio-media', true,
        array['image/jpeg', 'image/png', 'image/webp', 'image/avif']);
