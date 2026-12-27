-- Log pengiriman notifikasi + trigger pemanggil edge function.
-- Dijalankan setelah 20261227000000_create_contact_messages.sql.

-- ---------------------------------------------------------------------------
-- 1. Tabel log
-- ---------------------------------------------------------------------------
create table if not exists public.notification_log (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  contact_message_id uuid references public.contact_messages (id) on delete set null,
  channel text not null default 'email' check (channel in ('email','webhook')),
  status text not null check (status in ('terkirim','dilewati','gagal')),
  detail text
);

create index if not exists notification_log_created_at_idx
  on public.notification_log (created_at desc);

alter table public.notification_log enable row level security;
alter table public.notification_log force row level security;

-- Sengaja tanpa policy untuk anon/authenticated: hanya service_role (edge
-- function) dan pemilik project yang dapat membaca atau menulis.

comment on table public.notification_log is
  'Riwayat percobaan kirim notifikasi untuk pesan kontak. Hanya service_role yang dapat membaca.';

-- ---------------------------------------------------------------------------
-- 2. Konfigurasi edge function di Vault
-- ---------------------------------------------------------------------------
-- URL dan shared secret disimpan terenkripsi di Vault, bukan di dalam definisi
-- fungsi yang dapat dibaca melalui katalog sistem.
select vault.create_secret(
  'https://crxivtimuptgcrjgwhfz.supabase.co/functions/v1/notify-contact',
  'edge_notify_url',
  'URL edge function notifikasi kontak'
) where not exists (select 1 from vault.secrets where name = 'edge_notify_url');

select vault.create_secret(
  'GANTI_DENGAN_SHARED_SECRET_ANDA',
  'edge_notify_secret',
  'Shared secret header x-webhook-secret untuk edge function notifikasi'
) where not exists (select 1 from vault.secrets where name = 'edge_notify_secret');

-- ---------------------------------------------------------------------------
-- 3. Trigger
-- ---------------------------------------------------------------------------
create or replace function public.notify_new_contact_message()
returns trigger
language plpgsql
security definer
set search_path = public, net, vault
as $$
declare
  fn_url text;
  fn_secret text;
begin
  select decrypted_secret into fn_url
    from vault.decrypted_secrets where name = 'edge_notify_url';
  select decrypted_secret into fn_secret
    from vault.decrypted_secrets where name = 'edge_notify_secret';

  if fn_url is null then
    return new;
  end if;

  perform net.http_post(
    url := fn_url,
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'x-webhook-secret', coalesce(fn_secret, '')
    ),
    body := jsonb_build_object('record', to_jsonb(new)),
    timeout_milliseconds := 5000
  );

  return new;
end;
$$;

revoke all on function public.notify_new_contact_message() from public;

drop trigger if exists trg_notify_contact on public.contact_messages;
create trigger trg_notify_contact
  after insert on public.contact_messages
  for each row
  execute function public.notify_new_contact_message();

comment on function public.notify_new_contact_message() is
  'Memanggil edge function notify-contact via pg_net saat pesan kontak baru masuk.';
