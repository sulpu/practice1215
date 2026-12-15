# build-log — 안내로 (팀 MVP)

## 2026-12-14 (월) DB화

- 시설 목록(광주 5개 구 41,145곳)을 Supabase items 표에서 불러오게 해 봄 → 방문마다 약 4MB를 받아야 해서 **다시 v6/data.js 안에 두기로 함** (items 표와 김도현/db/items-v6.csv는 실습 기록으로 남김)
- "이 길로 안내 시작"을 누르면 고른 길(fast · safe)과 빠른 길보다 몇 분 더를 **Redis 집계**(/api/hit)에 셈 → 어드민 "고른 길" 칸에 비율 · 평균 몇 분 더. 이름 · 위치 · 출발지 · 도착지는 저장 안 함 (처음엔 Supabase route_choices에 넣었다가 기존 집계와 한곳에서 보려고 Redis로 통일)
- 지금 앱 코드에는 Supabase 주소 · 키가 없음 (비밀 키는 처음부터 없음)
- 정책(RLS): items는 누구나 읽기만 (route_choices 표는 만들어 두었지만 지금은 안 씀)
- 기존 Redis 방문 집계와 어드민은 그대로 둠
- 다시 배포함 — 주소는 그대로 (annaero-team.vercel.app)
- 표 설계 · SQL: 김도현/db/my-schema.md · setup.sql · items-v6.csv

## 아직 안 된 것

- 같은 검색 결과에서는 한 번만 저장. 길을 다시 검색하면 또 한 줄 쌓임
- 팀 위치의 db/schema.md · db/setup.sql은 아직 김도현/db에만 있음
