-- Run in a dedicated SignalWeave Earth Supabase project. No service-role key needed.
create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  city text not null check(char_length(city) between 1 and 100),
  title text not null check(char_length(title) between 1 and 160),
  description text not null check(char_length(description) between 1 and 1200),
  source text not null check(char_length(source) between 1 and 180),
  timestamp timestamptz not null,
  created_at timestamptz not null default now()
);
create index if not exists reports_user_city_time on public.reports(user_id, city, timestamp desc);
alter table public.reports enable row level security;
revoke all on public.reports from anon;
grant select,insert,delete on public.reports to authenticated;
create policy "users read own reports" on public.reports for select to authenticated using ((select auth.uid())=user_id);
create policy "users create own reports" on public.reports for insert to authenticated with check ((select auth.uid())=user_id);
create policy "users remove own reports" on public.reports for delete to authenticated using ((select auth.uid())=user_id);
