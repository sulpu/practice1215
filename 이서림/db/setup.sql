-- 챠밍 제품 찾기 · 표 두 개 만들기 (이서림 · 2026-12-14)
-- 설계서: 이서림/db/my-schema.md
-- Supabase > SQL Editor에 붙여 넣고 Run
-- 값은 넣지 않는다. 목록은 이서림/data/list.csv로 products 표에 올린다

-- 1. products : 제품 목록 (운영자가 넣는 표)
create table if not exists public.products (
  id      bigint generated always as identity primary key, -- 제품 번호 (자동)
  code    text not null unique,                            -- 제품 코드
  name    text not null,                                   -- 제품 이름
  line    text not null default '프리미엄 코즈랩',           -- 제품군
  sort    integer not null default 0,                      -- 화면에 보이는 순서
  step    integer check (step between 1 and 4),            -- 바르는 단계 (프리미엄 코즈랩만)
  care    text not null,                                   -- 케어 종류
  volume  text not null,                                   -- 용량
  price   integer check (price >= 0),                      -- 가격(원). 모르면 비워 둔다
  price_note text                                          -- 가격 설명. 비어 있으면 공식몰 가격
);

-- 1-1. 먼저 만들어 둔 표에도 제품군 · 순서 열을 더하고, 단계 · 가격은 비워 둘 수 있게
alter table public.products add column if not exists line text not null default '프리미엄 코즈랩';
alter table public.products add column if not exists sort integer not null default 0;
alter table public.products add column if not exists price_note text;
alter table public.products alter column step drop not null;
alter table public.products alter column price drop not null;

-- 2. product_picks : "관심 있어요"를 누를 때마다 한 줄 (방문자가 남기는 표)
create table if not exists public.product_picks (
  id          bigint generated always as identity primary key,
  product_id  bigint not null references public.products (id), -- 누른 제품 번호
  created_at  timestamptz not null default now()               -- 누른 시각 (자동)
);

-- 3. 경비원(RLS) 켜기
alter table public.products      enable row level security;
alter table public.product_picks enable row level security;

-- 4. 정책: products는 누구나 읽기만
drop policy if exists "누구나 읽기" on public.products;
create policy "누구나 읽기" on public.products
  for select to anon, authenticated using (true);

-- 5. 정책: product_picks는 누구나 추가만
drop policy if exists "누구나 추가" on public.product_picks;
create policy "누구나 추가" on public.product_picks
  for insert to anon, authenticated with check (true);

-- 6. 화면(공개용 키)에서 할 수 있는 일만 열어 두기 (시각은 표가 정한다)
grant select on public.products to anon, authenticated;
grant insert (product_id) on public.product_picks to anon, authenticated;
