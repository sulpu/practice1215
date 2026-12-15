-- 안심 귀갓길 v2 — 고른 길 · 길안내 결과 기록 표
-- Supabase 프로젝트 > SQL Editor 에 붙여 넣고 Run.
-- v1 표(route_choices)는 그대로 두고 새 표를 만든다.
-- 출발지 · 도착지 · 좌표 · 현재 위치는 저장하지 않는다 (mvp.md R-3).

create table if not exists public.route_choices_v2 (
  id             bigint generated always as identity primary key,
  created_at     timestamptz not null default now(),
  session        text not null,         -- 길 찾기 한 번마다 만드는 임의 번호 (choose 줄과 arrive · stop 줄을 잇는다)
  tester         text,                  -- 링크의 ?t= 값 (1 ~ 5), 없으면 null
  event          text not null check (event in ('choose', 'arrive', 'stop')),  -- 길 고름 · 도착 · 안내 끝냄
  practice       boolean not null default false,  -- 연습 모드였나
  chosen_tags    text not null,         -- 고른 길에 붙은 기준 (fast · main · cctv · light 를 쉼표로)
  cards_count    integer not null,      -- 보여 준 길 개수 (같은 길은 하나로 묶음)
  chosen_minutes integer not null,
  fast_minutes   integer not null,
  extra_minutes  integer not null,      -- 고른 길이 빠른 길보다 더 걸리는 분
  chosen_cctv    integer not null,
  chosen_bell    integer not null,
  chosen_light   integer not null,
  reroutes       integer not null default 0  -- 길을 벗어나 다시 찾은 횟수
);

alter table public.route_choices_v2 enable row level security;

-- 익명(anon) 사용자는 기록을 넣기만 할 수 있고 읽을 수 없다.
-- 팀은 Supabase 대시보드(Table Editor)에서 기록을 본다.
drop policy if exists "anon can insert" on public.route_choices_v2;
create policy "anon can insert"
  on public.route_choices_v2
  for insert
  to anon
  with check (true);
