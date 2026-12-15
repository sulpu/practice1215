// 서버 함수: 화면에서 질문(또는 두 길 숫자)을 받아 Gemini에게 묻고 답만 돌려준다.
// 키는 코드에 없다. 내 PC는 .env.local, 배포 주소는 Vercel 환경 변수의 GEMINI_API_KEY 에서 읽는다.
const MODELS = ["gemini-3.8-flash", "gemini-3.6-flash"]; // 무료 등급. 앞 모델의 하루 한도가 차면 그다음 모델로 넘어간다
const P = require("./prompt.js");
const num = (v) => (Number.isFinite(+v) && +v >= 0 ? Math.round(+v * 10) / 10 : null);
const route = (r) => r && typeof r === "object" ? { min: num(r.min), km: num(r.km), cctv: num(r.cctv), light: num(r.light), bell: num(r.bell) } : null;

// 이전 대화: 최근 5턴(질문+답 5쌍)만 Gemini에게 같이 보낸다. 화면에서 더 많이 보내도 여기서 자른다.
const TURNS = 5;
const recent = (h) => (Array.isArray(h) ? h : [])
  .filter((t) => t && typeof t.q === "string" && typeof t.a === "string" && t.q.trim() && t.a.trim())
  .slice(-TURNS)
  .flatMap((t) => [
    { role: "user", parts: [{ text: t.q.slice(0, 500) }] },
    { role: "model", parts: [{ text: t.a.slice(0, 4000) }] }
  ]);

module.exports = async function (req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ error: "POST만 받아요" });
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(500).json({ error: "GEMINI_API_KEY가 없어요 (.env.local 또는 Vercel 환경 변수)" });
  let b = req.body;
  if (typeof b === "string") { try { b = JSON.parse(b); } catch (e) { b = {}; } }
  b = b || {};
  const q = String(b.q || "").trim().slice(0, 500);
  const body = {};
  if (b.mode === "compare") {
    // 두 길 비교: 고정 지시문 + 숫자만. 출발지 · 도착지 · 위치는 받지도 보내지도 않는다.
    const data = { "빠른 길": route(b.fast), "시설이 많은 길": route(b.safe) };
    body.systemInstruction = { parts: [{ text: P.pick(b.v) }] };
    body.contents = [{ role: "user", parts: [{ text: "자료: " + JSON.stringify(data) + (q ? "\n방문자 말: " + q : "\n두 길을 비교해 줘.") }] }];
  } else {
    if (!q) return res.status(400).json({ error: "질문이 비어 있어요" });
    body.contents = [...recent(b.history), { role: "user", parts: [{ text: q }] }];
  }
  // 붐비면(503) 또는 늦으면 같은 모델에게 한 번 더 묻는다 (하루 20번 한도를 아끼려고 한 번만). 모두 합쳐 55초까지.
  body.generationConfig = { maxOutputTokens: 4096, thinkingConfig: { thinkingLevel: "low" } };
  let last = { status: 504, error: "답이 너무 늦어요" };
  const end = Date.now() + 55000;
  let m = 0, again = 0;
  while (end - Date.now() > 3000) {
    const model = MODELS[m];
    if (again) await new Promise((ok) => setTimeout(ok, 1500));
    try {
      const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" + model + ":generateContent", {
        method: "POST",
        signal: AbortSignal.timeout(Math.min(35000, Math.max(1000, end - Date.now()))),
        headers: { "Content-Type": "application/json", "x-goog-api-key": key },
        body: JSON.stringify(body)
      });
      const j = await r.json();
      if (r.ok) {
        const c = (j.candidates || [])[0] || {};
        const text = ((c.content && c.content.parts) || []).filter((p) => !p.thought).map((p) => p.text || "").join("").trim();
        if (text && c.finishReason !== "MAX_TOKENS") return res.status(200).json({ answer: text, model: j.modelVersion || model });
        last = { status: 502, error: "답이 비었거나 잘렸어요" };
      } else {
        if (r.status === 429 && m + 1 < MODELS.length) { m++; again = 0; continue; } // 한도 참 → 바로 아래 모델
        last = { status: r.status, error: r.status === 429 ? "무료 한도를 다 썼어요. 하루 한도는 오후 5시쯤 다시 채워져요" : (j.error && j.error.message) || "Gemini 오류 " + r.status };
        if (r.status === 400 || r.status === 401 || r.status === 403 || r.status === 404 || r.status === 429) break; // 키·요청·한도 문제는 다시 물어도 같다
      }
    } catch (e) {
      last = { status: 504, error: "답이 너무 늦어요" };
    }
    if (again++) break;
  }
  res.status(last.status).json({ error: last.error });
};
