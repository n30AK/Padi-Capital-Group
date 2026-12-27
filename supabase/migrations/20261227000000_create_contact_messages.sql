-- Formulir kontak website: tabel penerima pesan.
-- Kebijakan akses: pengunjung hanya boleh INSERT, tidak boleh membaca data.

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 2 and 120),
  organization text check (organization is null or char_length(organization) <= 160),
  email text not null check (char_length(email) <= 200 and email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  topic text not null check (topic in ('umum','kemitraan','media','karier')),
  subject text not null check (char_length(subject) between 3 and 200),
  message text not null check (char_length(message) between 10 and 5000),
  source text not null default 'website' check (source = 'website'),
  user_agent text,
  status text not null default 'baru' check (status in ('baru','dibaca','dibalas','diarsipkan'))
);

create index if not exists contact_messages_created_at_idx
  on public.contact_messages (created_at desc);

alter table public.contact_messages enable row level security;
alter table public.contact_messages force row level security;

create policy "contact_messages_insert_anon"
  on public.contact_messages
  for insert
  to anon, authenticated
  with check (source = 'website');

grant insert on public.contact_messages to anon, authenticated;

comment on table public.contact_messages is
  'Pesan yang masuk melalui formulir kontak website Padi Capital Group.';
