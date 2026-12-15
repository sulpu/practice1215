# 안내로 v5.4 — 채널 꼬리표(utm) 기록

v5.3과 같고, **방문과 "경로 안내 시작" 누름을 채널 꼬리표와 함께 기록**한다. 지도 · 길 고르기 · `data.js`는 v5.3과 글자 하나까지 같다. 자세한 것은 [`../v5.3/README.md`](../v5.3/README.md).

## 바뀐 것 (2026-12-09)

| 무엇 | 내용 |
|---|---|
| `annaero.html` 머리 | 주소의 `utm_source` · `utm_medium` · `utm_campaign`을 읽는다. 예전 `?ch=` · `?from=`은 `utm_source`로. 꼬리표는 탭 안(`sessionStorage`)에 기억해 나중의 안내 시작에도 붙인다 |
| 방문 기록 | 탭 하나에서 처음 열 때 한 번 `/api/track`에 `visit` |
| 행동 기록 | "경로 안내 시작" 누를 때마다 `guide` ([`../../marketing/kpi.md`](../../marketing/kpi.md) "경로 안내 버튼을 누를 횟수") |
| 서버 함수 | `mvp/api/track.js` (기록 넣기, 같은 사이트에서만 · 1분 30번), `mvp/api/funnel.js` (채널별 합계만 돌려줌, 어드민용) |
| 표 | Supabase `funnel_events` ([`schema.sql`](schema.sql)). 익명은 넣기만 되고, 합계 함수 `funnel_counts()`만 읽을 수 있다 |

저장하는 것: 행동 종류 · 꼬리표 3개 · 화면 경로 · 시각. **출발지 · 도착지 · 위치 · IP는 저장하지 않는다.**

## 처음 한 번 할 일

1. Supabase → SQL Editor에 [`schema.sql`](schema.sql)을 붙여 넣고 Run
2. Vercel 프로젝트 `ads-team2-mvp` → Settings → Environment Variables에 `SUPABASE_URL` · `SUPABASE_ANON_KEY` (Supabase → Settings → API) 넣기. 키는 저장소에 올리지 않는다
3. 다시 배포 (`../readme.md` 15장). 첫 화면 `index.html`은 주소 뒤 `?utm_…`를 그대로 붙여 `/v5.4/annaero.html`로 보낸다

## 2026-12-09 고침: 남구 가로등

`data.js`에 남구 가로등 247개를 더했다 (v5.3 `data.js`도 똑같이 고쳐 둘은 여전히 같다). 도움말 둘째 줄도 "남구는 보안등 자료가 없어 가로등 위치로 세어요"로. 만든 방법은 [`../v5.3/README.md`](../v5.3/README.md) 맨 아래.

채널별 링크: [`../../marketing/links-v5.4.md`](../../marketing/links-v5.4.md) · 숫자 보기: `이서림/admin/admin.html` → 채널 퍼널 탭
