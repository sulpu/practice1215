// 방문 · 경로 안내 시작 횟수 세기. 저장하는 것: 날짜 · 채널 · UTM 꼬리표별 횟수, 방문자 수 추정값.
// (v6.1) 방문 · 안내 시작은 한국 시각 몇 시인지(0~23시)도 횟수로만 셈. 누가 언제 왔는지는 남기지 않음
// 저장하지 않는 것: IP · 출발지 · 도착지 · GPS (mvp.md R-3)
const { ready, pipeline, kst, CHANNELS } = require("./_redis.js");
const ORIGINS = ["https://annaero-team.vercel.app", "https://ads-team2-mvp.vercel.app"];

const EVENTS = ["visit", "route", "nav", "navre", "arrive", "pick"]; // pick = 안내 시작 때 고른 길 (fast · safe, 몇 분 더) // navre = 한 방문에서 안내 시작을 또 누른 것
const MAX_TAGS = 600; // 하루에 나눠 세는 꼬리표 수. 넘으면 채널까지만 나눔
const tag = (v) => (/^[a-z0-9_.-]{1,40}$/.test(v || "") ? v : "");

module.exports = async (req, res) => {
  const origin = req.headers.origin;
  res.setHeader("Cache-Control", "no-store");
  if (!ORIGINS.includes(origin)) return res.status(403).end();
  res.setHeader("Access-Control-Allow-Origin", origin);
  res.setHeader("Vary", "Origin");
  if (req.method !== "POST") return res.status(405).end();

  let b;
  try { b = typeof req.body === "string" ? JSON.parse(req.body) : req.body; } catch (e) { b = null; }
  if (!b || !EVENTS.includes(b.event) || !/^[a-z0-9]{8,32}$/.test(b.id || "")) return res.status(400).end();
  if (!ready()) return res.status(503).end();

  const ch = CHANNELS.includes(b.channel) ? b.channel : "etc";
  const now = Date.now(), day = kst(now);
  const hour = new Date(now + 9 * 3600e3).getUTCHours(); // 한국 시각
  const d = "an:d:" + day, f = "an:f:" + day;
  const cmds = [];
  if (["visit", "nav", "navre"].includes(b.event)) {
    const e = b.event === "navre" ? "nav" : b.event; // 버튼 누른 횟수는 모두 셈
    cmds.push(["HINCRBY", d, e, 1], ["HINCRBY", d, e + ":" + ch, 1]);
    cmds.push(["HINCRBY", d, "h:" + e + ":" + hour, 1]);
    if (b.event === "navre") cmds.push(["HINCRBY", d, "navre:" + ch, 1]);
  }
  if (b.event === "visit") cmds.push(["PFADD", "an:u:" + day, b.id]);
  if (b.event === "pick") { // 고른 길만 셈. 출발지 · 도착지 · 위치는 받지 않음
    if (!["fast", "safe"].includes(b.pick)) return res.status(400).end();
    const x = Math.max(0, Math.min(60, Math.round(Number(b.extra) || 0)));
    cmds.push(["HINCRBY", d, "pick:" + b.pick, 1]);
    if (b.pick === "safe") cmds.push(["HINCRBY", d, "pickmin", x]);
    try { await pipeline(cmds); } catch (e) { console.error(e.message); return res.status(502).end(); }
    return res.status(204).end();
  }
  try {
    // 퍼널: 방문 한 번에 단계마다 한 번만. utm이 없는 옛 track.js는 여기서 세지 않음
    const u = b.utm;
    if (u && typeof u === "object" && b.event !== "navre") {
      const full = (await pipeline([["HLEN", f]]))[0] >= MAX_TAGS;
      const key = full ? [ch, "over", "", ""] : [tag(u.source) || "none", tag(u.medium), tag(u.campaign), tag(u.content)];
      cmds.push(["HINCRBY", f, [b.event, ch, ...key].join("|"), 1]);
    }
    if (cmds.length) await pipeline(cmds);
  } catch (e) { console.error(e.message); return res.status(502).end(); }
  res.status(204).end();
};
