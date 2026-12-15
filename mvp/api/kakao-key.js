// 카카오 지도 JavaScript 키를 코드 저장소에 두지 않으려고, 서버 설정(KAKAO_JS_KEY)에서 꺼내 준다.
// 이 키는 원래 브라우저가 지도를 그릴 때 쓰는 공개용 키라 화면을 여는 사람에게는 보일 수밖에 없다.
// 그래서 카카오 개발자 콘솔 → 플랫폼 → Web 사이트 도메인에 우리 주소만 등록해, 다른 사이트에서는 못 쓰게 막는다.
var lib = require("./_lib.js");

module.exports = async function (req, res) {
  if (!lib.guard(req, res, 60)) return;
  var key = process.env.KAKAO_JS_KEY;
  if (!key) return lib.send(res, 500, { error: "KAKAO_JS_KEY 가 설정되지 않았어요" });
  lib.send(res, 200, { key: key });
};
