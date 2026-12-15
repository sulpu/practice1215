# 이서림 개인 실습 build-log

## 2026-12-15 · D24 DB화 — 챠밍 제품 찾기

**오늘 바뀐 것**
- 화면 목록을 Supabase `products` 표(61종)에서 읽어 오게 바꿈 (`mvp/index.html`, `mvp/config.js`)
- "관심 있어요"를 누르면 `product_picks` 표에 한 줄(제품 번호 + 시간)이 쌓임
- 내 주소로 배포: https://charming-mvp.vercel.app → 61종 목록 뜨는 것 확인
- 공개용 키(publishable)만 화면에 둠, 비밀 키 없음
- 이름·연락처는 저장하지 않음 (표 설계: `db/my-schema.md`, 만드는 SQL: `db/setup.sql`)

**아직 안 된 것**
- 폰에서 3번 눌러 `product_picks`에 쌓이는지 확인 (Supabase 표 화면에서 확인 예정)
- 배포가 폴더 업로드 방식이라, 화면을 고치면 다시 올려야 함 (깃허브 연결 자동 배포는 아직)
- Vercel에 연결된 깃허브 계정(chamingcoslab)과 코드 저장 계정(sulpu)이 다름
