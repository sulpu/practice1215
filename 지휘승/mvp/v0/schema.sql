-- 안심 귀갓길 v0 — 고른 길 기록 표 (mvp/mvp.md R-1 ~ R-6)
-- Supabase 프로젝트 > SQL Editor 에 붙여 넣고 Run.
-- 출발지 · 도착지 · 좌표는 저장하지 않는다 (R-3).

create table if not exists public.route_choices (
  id            bigint generated always as identity primary key,
  created_at    timestamptz not null default now(),
  tester        text,                 -- 링크의 ?t= 값 (1 ~ 5), 없으면 null
  chosen        text not null check (chosen in ('fast', 'safe')),
  same_route    boolean not null default false,  -- 빠른 길이 시설도 가장 많은 길이었나
  fast_minutes  integer not null,
  safe_minutes  integer not null,
  extra_minutes integer not null,     -- 시설이 많은 길이 빠른 길보다 더 걸리는 분
  fast_cctv     integer not null,
  fast_bell     integer not null,
  fast_light    integer not null,
  safe_cctv     integer not null,
  safe_bell     integer not null,
  safe_light    integer not null
);

alter table public.route_choices enable row level security;

-- 익명(anon) 사용자는 기록을 넣기만 할 수 있고 읽을 수 없다.
-- 팀은 Supabase 대시보드(Table Editor)에서 기록을 본다.
drop policy if exists "anon can insert" on public.route_choices;
create policy "anon can insert"
  on public.route_choices
  for insert
  to anon
  with check (true);
