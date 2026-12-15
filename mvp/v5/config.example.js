// 이 파일을 같은 폴더에 config.js 라는 이름으로 복사한 뒤 키를 넣는다.
// config.js 는 .gitignore 에 있어서 GitHub 에 올라가지 않는다. (readme: API Key 는 올리지 않는다)
// config.js 없이 화면의 ? (도움말) 에서 키를 넣어도 된다 → 그 기기(브라우저)에만 저장된다.
window.APP_CONFIG = {
  KAKAO_JS_KEY: "",       // 카카오 개발자 사이트 > 내 애플리케이션 > 앱 키 > JavaScript 키 (플랫폼 > Web 에 사이트 주소 등록)
  TMAP_APP_KEY: "",       // SK open API (TMAP) > 내 앱 > App Key (보행자 경로 API 사용 신청)
  SUPABASE_URL: "",       // (넣지 않아도 됨) 고른 길 기록용 · Supabase 프로젝트 > Settings > API > Project URL
  SUPABASE_ANON_KEY: ""   // (넣지 않아도 됨) anon public key · 표는 지휘승/mvp/v2/schema.sql 의 route_choices_v2
};
