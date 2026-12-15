// (v6.1) 서비스 별점 받기. 안내로 화면(같은 사이트)에서만 받는다.
// 저장하는 것: 날짜별 별점 개수(an:d:날짜 의 rate:1 ~ rate:5), 글이 있으면 최근 글 목록(an:rtext, 최근 500개만)
// 저장하지 않는 것: IP · 위치 · 출발지 · 도착지 · 기기 정보
const { ready, pipeline, kst } = require("./_redis.js");
const { guard, send } = require("./_lib.js");

const MAX_TEXT = 300;
const KEEP = 500; // 글은 최근 500개만 남김

// 글에 전화번호 · 이메일이 들어오면 가린다 (개인정보를 쌓지 않으려고)
function clean(t) {
  return String(t || "")
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "")
    .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, "(이메일 가림)")
    .replace(/(\+?82[-.\s]?)?0?1[016789][-.\s]?\d{3,4}[-.\s]?\d{4}/g, "(전화번호 가림)")
    .trim()
    .slice(0, MAX_TEXT);
}

module.exports = async (req, res) => {
  if (req.method !== "POST") return send(res, 405, { error: "method" });
  if (!guard(req, res, 5)) return; // 같은 사이트에서 온 것만, 1분에 5번까지
  if (!ready()) return send(res, 503, { error: "no_storage" });

  let b;
  try { b = typeof req.body === "string" ? JSON.parse(req.body) : req.body; } catch (e) { b = null; }
  const stars = b && Number(b.stars);
  if (!Number.isInteger(stars) || stars < 1 || stars > 5) return send(res, 400, { error: "bad_stars" });
  const text = clean(b.text);
  if (stars <= 2 && text.length < 5) return send(res, 400, { error: "need_text" }); // 1 · 2점은 5자 이상

  const day = kst();
  const cmds = [["HINCRBY", "an:d:" + day, "rate:" + stars, 1]];
  if (text) {
    cmds.push(["LPUSH", "an:rtext", JSON.stringify({ d: day, s: stars, a: b.arrived ? 1 : 0, t: text })]);
    cmds.push(["LTRIM", "an:rtext", 0, KEEP - 1]);
  }
  try { await pipeline(cmds); } catch (e) { console.error(e.message); return send(res, 502, { error: "storage_fail" }); }
  send(res, 200, { ok: true });
};
