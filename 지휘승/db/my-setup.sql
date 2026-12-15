-- 안내로 MVP · 표 만들기 (설계서: 지휘승/db/my-schema.md)
-- Supabase > SQL Editor에 붙여 넣고 Run. 다시 실행해도 괜찮아요.
-- 표와 정책만 만들고, 값은 넣지 않아요. 목록(41,145줄)은 CSV로 따로 넣어요.
-- 비밀 키는 누구에게도 나누지 않는다. 이 파일에도 적지 않아요.
-- 저장하지 않는 것: 방문자의 이름 · 전화번호 · 메일 주소

-- 1. 표 만들기

-- items — 안내로 지도에 나오는 시설
create table if not exists public.items (
  id      bigint generated always as identity primary key,  -- 시설 번호 (자동)
  type    text not null,                                    -- 시설 종류 (list.csv의 "시설")
  name    text,                                             -- 시설 이름이나 관리 번호, 비어도 됨 (list.csv의 "이름")
  address text not null                                     -- 시설이 있는 곳의 주소 (list.csv의 "주소")
);

-- visits — 방문자가 안내로를 쓴 기록 (강의 예시의 likes에 해당)
create table if not exists public.visits (
  id         bigint generated always as identity primary key,  -- 기록 번호 (자동)
  event      text not null
             check (event in ('visit', 'route', 'nav', 'arrive')),  -- 방문 · 길 검색 · 안내 시작 · 도착
  channel    text check (char_length(channel)  <= 40),      -- 어디서 들어왔는지 (utm_source), 비어도 됨
  medium     text check (char_length(medium)   <= 40),      -- 들어온 방식 (utm_medium), 비어도 됨
  campaign   text check (char_length(campaign) <= 40),      -- 어느 홍보인지 (utm_campaign), 비어도 됨
  content    text check (char_length(content)  <= 40),      -- 어느 홍보 글인지 (utm_content), 비어도 됨
  created_at timestamptz not null default now()             -- 언제 (자동)
);

-- 2. 잠그기: 아래에서 허락한 것 말고는 모두 막아요
alter table public.items  enable row level security;
alter table public.visits enable row level security;

revoke all on public.items, public.visits from anon, authenticated;

-- 3. items: 누구나 읽기만
grant select on public.items to anon, authenticated;

drop policy if exists "items: anyone can read" on public.items;
create policy "items: anyone can read"
  on public.items for select
  to anon, authenticated
  using (true);

-- 4. visits: 누구나 추가만 (읽기 · 고치기 · 지우기는 안 됨)
--    번호(id)와 시각(created_at)은 표가 채우므로 방문자가 정할 수 없어요.
grant insert (event, channel, medium, campaign, content) on public.visits to anon, authenticated;

drop policy if exists "visits: anyone can add" on public.visits;
create policy "visits: anyone can add"
  on public.visits for insert
  to anon, authenticated
  with check (true);
