begin;
alter table public.applications add column if not exists sheet_status text
  check (sheet_status in ('pending','confirmed','unconfirmed'));
insert into storage.buckets (id, name, public, file_size_limit)
values ('application-files', 'application-files', false, 50000000)
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit;
-- Keep public job descriptions separate from confidential submissions.
drop policy if exists "Private application files" on storage.objects;
create policy "Private application files" on storage.objects as restrictive
  for all to anon, authenticated
  using (bucket_id <> 'application-files')
  with check (bucket_id <> 'application-files');
commit;
