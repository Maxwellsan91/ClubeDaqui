-- Novidades publicadas pela administração e mostradas na app a todos os
-- utilizadores. A escrita é feita só pela API com a service role.
create table public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 80),
  body text not null check (char_length(body) between 1 and 600),
  -- Parceiro que a novidade abre, quando existe.
  business_id uuid references public.businesses(id) on delete set null,
  is_active boolean not null default true,
  published_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index announcements_published_idx
  on public.announcements (published_at desc) where is_active;
create index announcements_business_idx on public.announcements (business_id);

create trigger announcements_set_updated_at before update on public.announcements
  for each row execute function private.set_updated_at();

alter table public.announcements enable row level security;
revoke all on public.announcements from anon, authenticated;
grant select on public.announcements to anon, authenticated;
grant select, insert, update on public.announcements to service_role;

create policy "public reads active announcements"
on public.announcements for select to anon, authenticated
using (is_active);
