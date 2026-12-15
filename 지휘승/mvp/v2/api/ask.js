// POST /api/ask  { places: [{ type, name, address }, ...] } → { answer }
// "가까운 지구대 알려줘" 버튼 (지휘승/ai/my-feature.md)
// - 화면은 지금 위치에서 가까운 지구대 몇 곳의 type · name · address만 보낸다 (좌표 · 위치는 보내지 않음)
// - Gemini 키는 환경 변수 GEMINI_API_KEY에서만 읽는다. 화면(index.html)과 저장소에는 키가 없다
//   · 내 PC: serve.js가 이 폴더의 .env.local을 환경 변수로 넣어 준다
//   · 배포(Vercel 등): 프로젝트 설정의 Environment Variables에 GEMINI_API_KEY를 넣는다

// 지시문 (my-feature.md 그대로)
const SYSTEM = `역할: 모든 문장을 "~습니다."로 끝내는 말투로 말한다.
넘겨 줄 자료: [자료]에 있는 지구대 목록(type · name · address)만 쓴다. 목록은 지금 위치에서 가까운 순서다.
답의 형식: 가장 가까운 지구대의 이름과 주소를 알려 준다.
하지 말 것: [자료]에서 찾을 수 없는 내용(전화번호 · 거리 · 걸리는 시간 · 운영 시간 등)은 말하지 않는다. 자료가 없거나 모르면 "자료에 없어서 알 수 없습니다."처럼 모른다고 한다.`;

const MAX_PLACES = 5;

async function readBody(req) {
  if (req.body && typeof req.body === "object") return req.body; // Vercel이 이미 파싱한 경우
  if (typeof req.body === "string") return JSON.parse(req.body || "{}");
  let raw = "";
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > 20000) throw new Error("too large");
  }
  return JSON.parse(raw || "{}");
}

function send(res, status, obj) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(obj));
}

// 자료를 짧은 글자로만 받는다 (다른 칸 · 긴 글은 버림)
function cleanPlaces(list) {
  if (!Array.isArray(list)) return null;
  const cut = (v) => String(v == null ? "" : v).replace(/\s+/g, " ").trim().slice(0, 100);
  return list.slice(0, MAX_PLACES).map((p) => ({ type: cut(p && p.type), name: cut(p && p.name), address: cut(p && p.address) }));
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") return send(res, 405, { error: "POST로만 물어볼 수 있어요." });

  let places;
  try {
    places = cleanPlaces((await readBody(req)).places);
  } catch (e) {
    return send(res, 400, { error: "요청 형식이 잘못됐어요." });
  }
  if (!places) return send(res, 400, { error: "지구대 자료(places)가 없어요." });

  const key = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_MODEL || "gemini-3.8-flash";
  if (!key) return send(res, 500, { error: "서버에 GEMINI_API_KEY 환경 변수가 없어요." });

  const material = places.length
    ? places.map((p, i) => `${i + 1}. type: ${p.type || "(없음)"} · name: ${p.name || "(없음)"} · address: ${p.address || "(없음)"}`).join("\n")
    : "(자료 없음)";
  const userText = `[자료]\n${material}\n\n[질문]\n가까운 지구대 알려줘`;

  try {
    const r = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": key }, // 키는 주소가 아니라 헤더로
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM }] },
          contents: [{ role: "user", parts: [{ text: userText }] }],
        }),
      },
    );
    const data = await r.json().catch(() => ({}));
    if (!r.ok) {
      console.error("Gemini 오류", r.status, data.error && data.error.message); // 자세한 내용은 서버 로그에만
      const msg =
        r.status === 429 ? "요청이 너무 많아요. 잠시 후 다시 눌러 주세요."
        : r.status === 503 ? "지금 Gemini에 사람이 몰려요. 잠시 후 다시 눌러 주세요."
        : "AI가 답하지 못했어요.";
      return send(res, 502, { error: msg });
    }
    const parts = (data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts) || [];
    const answer = parts.map((p) => p.text || "").join("").trim();
    if (!answer) return send(res, 502, { error: "답이 비어 있어요. 다시 눌러 주세요." });
    return send(res, 200, { answer });
  } catch (e) {
    console.error("Gemini 호출 실패", e && e.message);
    return send(res, 502, { error: "AI 서버에 연결하지 못했어요." });
  }
};
