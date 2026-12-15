-- 안내로 · 표 만들기 (설계서: db/my-schema.md)
-- Supabase > SQL Editor 에 붙여 넣고 Run. 다시 실행해도 괜찮다.
-- 값은 넣지 않는다. 표만 만든다. 시설 목록은 data/list.csv 로 facilities 표에 올린다.
-- 열 이름이 한글이라 큰따옴표로 감싼다.

-- 1. facilities (목록 · 시설) — data/list.csv 첫 줄과 같은 열
create table if not exists public.facilities (
  id     bigint generated always as identity primary key,  -- 시설 번호 (표가 알아서 채움)
  "시설" text not null,                                      -- 시설 종류 (CCTV(통합관제) · 보안등 · 지구대 등)
  "이름" text,                                               -- 시설 이름이나 설치 장소 (없으면 빈칸)
  "주소" text not null,                                      -- 시설 주소
  "위도" double precision not null,                          -- 지도에 찍을 위치 (남북)
  "경도" double precision not null                           -- 지도에 찍을 위치 (동서)
);

-- 1-1. 위도 · 경도 없이 먼저 만든 표에도 두 열을 붙인다 (표를 비운 뒤 실행)
alter table public.facilities add column if not exists "위도" double precision not null;
alter table public.facilities add column if not exists "경도" double precision not null;

-- 2. facility_reports (방문자가 남기는 것 · 시설 제보)
create table if not exists public.facility_reports (
  id          bigint generated always as identity primary key,                -- 제보 번호 (표가 알아서 채움)
  "시설_id"   bigint not null references public.facilities (id) on delete cascade, -- 어느 시설인지 (facilities의 id)
  "제보"      text not null
              check ("제보" in ('꺼져 있어요', '고장 났어요', '없어졌어요', '위치가 달라요')), -- 정해 둔 보기 하나
  "제보_시각" timestamptz not null default now()                              -- 언제 남겼는지 (자동)
);

-- 3. 경비원(RLS) 켜기
alter table public.facilities       enable row level security;
alter table public.facility_reports enable row level security;

-- 4. 규칙: facilities 는 누구나 읽기만
drop policy if exists "누구나 읽기" on public.facilities;
create policy "누구나 읽기" on public.facilities
  for select to anon, authenticated
  using (true);

-- 5. 규칙: facility_reports 는 누구나 추가만 (읽기 · 고치기 · 지우기 규칙은 만들지 않아 막힌다)
drop policy if exists "누구나 추가" on public.facility_reports;
create policy "누구나 추가" on public.facility_reports
  for insert to anon, authenticated
  with check (true);

-- 6. 화면(API)에서 쓸 수 있게 허락 (규칙과 같은 범위만)
grant select on public.facilities       to anon, authenticated;
grant insert on public.facility_reports to anon, authenticated;
