// 이 파일을 같은 폴더에 config.js 라는 이름으로 복사한 뒤 키를 넣는다.
// config.js 는 .gitignore 에 있어서 GitHub 에 올라가지 않는다. (readme: API Key 는 올리지 않는다)
// v2 폴더에 config.js 가 없으면 v1 폴더의 config.js 를 쓴다.
window.APP_CONFIG = {
  KAKAO_JS_KEY: "",       // 카카오 개발자 사이트 > 내 애플리케이션 > 앱 키 > JavaScript 키
  TMAP_APP_KEY: "",       // TMAP API (SK open API) > 앱 > App Key
  SUPABASE_URL: "",       // Supabase 프로젝트 > Settings > API > Project URL
  SUPABASE_ANON_KEY: ""   // Supabase 프로젝트 > Settings > API > anon public key
};
