// 어드민 화면에 숫자 보내기(GET) · 손으로 본 노출 수 저장(POST). 팀 비밀번호(환경 변수 ADMIN_PASSWORD)가 맞아야 함
const crypto = require("crypto");
const { ready, pipeline, kst, CHANNELS } = require("./_redis.js");
const START = "2026-12-07"; // 세기 시작한 날
const MAX_DAYS = 120;
const MAX_FAIL = 10; // 10분 동안 틀릴 수 있는 횟수
// Redis가 [이름, 값, 이름, 값…]으로 주는 것을 { 이름: 숫자 }로
const hash = (a) => { const h = {}; for (let k = 0; k < (a || []).length; k += 2) h[a[k]] = Number(a[k + 1]); return h; };
const hours = (h, e) => Array.from({ length: 24 }, (_, k) => h["h:" + e + ":" + k] || 0); // (v6.1) 0~23시 횟수
const sha = (s) => crypto.createHash("sha256").update(s).digest();
// 내로 게임의 공개 숫자: 날짜별로 게임 안 "안내로 열기" 버튼을 누른 수(clicks)와 게임에 들어온 수(entries). 3초 안에 못 받으면 null(어드민에 "못 봄")
const GAME_STATS = "https://naero-pixelcore.pages.dev/api/stats";
async function gameClicks() {
  try {
    const r = await fetch(GAME_STATS, { signal: AbortSignal.timeout(3000), headers: { accept: "application/json" } });
    if (!r.ok) return null;
    const j = await r.json();
    return (j.rows || [])
      .filter((x) => /^\d{4}-\d{2}-\d{2}$/.test(x.day) && Number.isFinite(x.clicks))
      .map((x) => ({ date: x.day, clicks: Math.max(0, Math.floor(x.clicks)), entries: Number.isFinite(x.entries) ? Math.max(0, Math.floor(x.entries)) : 0 }));
  } catch (e) { return null; }
}

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (!["GET", "POST"].includes(req.method)) return res.status(405).end();
  if (!process.env.ADMIN_PASSWORD) return res.status(503).json({ error: "no_password" });
  if (!ready()) return res.status(503).json({ error: "no_storage" });

  let given = "";
  try { given = decodeURIComponent((req.headers.authorization || "").replace(/^Bearer /, "")); } catch (e) {}
  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim();
  // 로그인 시도 제한용. IP는 그대로 두지 않고 해시로, 10분 뒤 지워짐
  const failKey = "an:fail:" + sha(ip + process.env.ADMIN_PASSWORD).toString("hex").slice(0, 16);
  try {
    const fails = Number((await pipeline([["GET", failKey]]))[0] || 0);
    if (fails >= MAX_FAIL) return res.status(429).json({ error: "too_many" });
    if (!crypto.timingSafeEqual(sha(given), sha(process.env.ADMIN_PASSWORD))) {
      await pipeline([["INCR", failKey], ["EXPIRE", failKey, 600]]);
      return res.status(401).json({ error: "wrong_password" });
    }

    if (req.method === "POST") {
      let b;
      try { b = typeof req.body === "string" ? JSON.parse(req.body) : req.body; } catch (e) { b = null; }
      if (!b || !CHANNELS.includes(b.channel)) return res.status(400).json({ error: "bad" });
      if (b.views === null) await pipeline([["HDEL", "an:views", b.channel]]); // 빈칸 = 못 봄
      else if (Number.isInteger(b.views) && b.views >= 0 && b.views <= 1e7) await pipeline([["HSET", "an:views", b.channel, b.views]]);
      else return res.status(400).json({ error: "bad" });
      return res.status(200).json({ ok: true });
    }

    const game = gameClicks(); // Redis와 같이 받음
    const today = kst();
    const days = [];
    for (let t = Date.now(); days.length < MAX_DAYS; t -= 864e5) {
      const d = kst(t);
      if (d < START && days.length) break;
      days.unshift(d);
    }
    const r = await pipeline([
      ...days.map((d) => ["HGETALL", "an:d:" + d]),
      ...days.map((d) => ["PFCOUNT", "an:u:" + d]),
      ["PFCOUNT", ...days.map((d) => "an:u:" + d)],
      ["HGETALL", "an:views"],
      ...days.map((d) => ["HGETALL", "an:f:" + d]),
      ["LRANGE", "an:rtext", 0, 199], // (v6.1) 별점과 함께 남긴 글, 최근 200개
    ]);
    const n = days.length;
    const rows = days.map((date, i) => {
      const h = hash(r[i]);
      const by = {};
      CHANNELS.forEach((c) => { by[c] = { visit: h["visit:" + c] || 0, nav: h["nav:" + c] || 0, navre: h["navre:" + c] || 0 }; });
      return { date, visit: h.visit || 0, nav: h.nav || 0, people: r[n + i] || 0, by, pick: { fast: h["pick:fast"] || 0, safe: h["pick:safe"] || 0, min: h.pickmin || 0 }, rate: [1, 2, 3, 4, 5].map((s) => h["rate:" + s] || 0), hour: { visit: hours(h, "visit"), nav: hours(h, "nav") } };
    });
    const funnel = [];
    days.forEach((date, i) => {
      const m = {};
      Object.entries(hash(r[2 * n + 2 + i])).forEach(([k, v]) => {
        const [e, ch, source, medium, campaign, content] = k.split("|");
        const id = k.slice(e.length);
        m[id] = m[id] || { date, ch, source, medium, campaign, content, visit: 0, route: 0, nav: 0, arrive: 0 };
        m[id][e] = v;
      });
      funnel.push(...Object.values(m));
    });
    const rtext = (r[3 * n + 2] || []).map((x) => { try { return JSON.parse(x); } catch (e) { return null; } }).filter(Boolean);
    res.status(200).json({ today, people: r[2 * n] || 0, rows, views: hash(r[2 * n + 1]), funnel, rtext, game: await game });
  } catch (e) {
    console.error(e.message);
    res.status(502).json({ error: "storage_fail" });
  }
};
