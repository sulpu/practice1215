-- 안심 귀갓길 v3 · 표 두 개 만들기 (김도현 · 2026-12-14)
-- 설계서: 김도현/db/my-schema.md
-- 표만 만든다. 값은 넣지 않는다 (items 2,394줄은 김도현/data/list.csv로 올린다)
-- 비밀 키는 이 파일 어디에도 없다
-- Supabase → SQL Editor에 붙여 넣고 Run

-- 1. items : 지도에 보이는 안전 시설 목록 (운영자가 넣는 표)
create table if not exists public.items (
  id          bigint generated always as identity primary key,
  name        text not null,              -- 화면에 뜨는 시설 이름
  kind        text not null,              -- light · cctv · bell · police
  detail      text,                       -- 화면 설명 (예: CCTV(교통단속))
  address     text,                       -- 시설 주소 (공공데이터)
  area        text,                       -- 구 (지금은 모두 서구)
  lat         double precision,           -- 위도
  lng         double precision,           -- 경도
  is_sample   boolean not null default false, -- 샘플 시설인지
  status      text,                       -- 지구대 확인 상태 (다른 시설은 빈칸)
  created_at  timestamptz not null default now()
);

-- 2. route_choices : "이 길로 갈게요"를 누를 때마다 한 줄 (방문자가 남기는 표)
--    이름 · 연락처 · 출발지 · 도착지 · 위치는 저장하지 않는다
create table if not exists public.route_choices (
  id          bigint generated always as identity primary key,
  picked      text not null check (picked in ('fast', 'safe')), -- 고른 길
  extra_min   integer,                    -- 시설이 많은 길이 몇 분 더 걸렸나
  created_at  timestamptz not null default now()
);

-- 3. 경비원(RLS) 켜기
alter table public.items         enable row level security;
alter table public.route_choices enable row level security;

-- 4. 정책: items는 누구나 읽기만 (읽기 정책이 없으면 화면이 비어요)
drop policy if exists "누구나 읽기" on public.items;
create policy "누구나 읽기" on public.items
  for select to anon, authenticated using (true);

-- 5. 정책: route_choices는 누구나 추가만 (읽기 · 고치기 · 지우기 없음)
drop policy if exists "누구나 추가" on public.route_choices;
create policy "누구나 추가" on public.route_choices
  for insert to anon, authenticated with check (true);

-- 6. 화면(공개용 키)에서 쓸 수 있는 일만 열어 두기
grant select on public.items to anon, authenticated;
grant insert on public.route_choices to anon, authenticated;
