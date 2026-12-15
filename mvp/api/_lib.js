// 공통: 광주 범위 확인 · 요청 출처 확인 · 간단한 요청 수 제한
// 키는 코드에 없다. Vercel 프로젝트 설정 → Environment Variables 에 넣은 값만 읽는다.
var BOX = { s: 35.0522, n: 35.2589, w: 126.6447, e: 127.0233 }; // 광주 전체를 감싸는 사각형

function inBox(lat, lng) {
  return isFinite(lat) && isFinite(lng) && lat >= BOX.s && lat <= BOX.n && lng >= BOX.w && lng <= BOX.e;
}

// 다른 사이트가 우리 주소로 키를 빌려 쓰지 못하게: 같은 사이트(또는 vercel.app · localhost)에서 온 요청만 받는다
function sameSite(req) {
  var host = String(req.headers.host || "");
  var from = String(req.headers.origin || req.headers.referer || "");
  if (!from) return false;
  try {
    var h = new URL(from).host;
    return h === host || /\.vercel\.app$/.test(h) || /^localhost(:\d+)?$/.test(h) || /^127\.0\.0\.1(:\d+)?$/.test(h);
  } catch (e) { return false; }
}

// 한 IP 가 1분에 너무 많이 부르면 잠깐 막는다 (서버가 살아 있는 동안만 기억)
var HITS = {};
function tooMany(req, max) {
  var ip = String(req.headers["x-forwarded-for"] || (req.socket && req.socket.remoteAddress) || "?").split(",")[0].trim();
  var now = Date.now(), list = (HITS[ip] || []).filter(function (t) { return now - t < 60000; });
  list.push(now); HITS[ip] = list;
  return list.length > max;
}

function send(res, code, obj) {
  res.statusCode = code;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(obj));
}

function guard(req, res, max) {
  if (!sameSite(req)) { send(res, 403, { error: "forbidden" }); return false; }
  if (tooMany(req, max)) { send(res, 429, { error: "too many requests" }); return false; }
  return true;
}

module.exports = { BOX: BOX, inBox: inBox, guard: guard, send: send, tooMany: tooMany };
