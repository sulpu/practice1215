// 게시글 성과: 글 주소마다 조회 · 좋아요 · 댓글 · 공유 수를 모아 두고, 채널 노출 수를 글 조회 수 합계로 맞춘다.
// 스레드는 THREADS_TOKEN(이 글을 올린 계정의 Threads API 토큰, Vercel 환경 변수)이 있으면 15분마다 숫자를 스스로 가져온다.
// 매일 오전 9시 30분(한국 시간)에는 Vercel 예약 실행(vercel.json crons)이 /api/posts?cron=1 을 불러, 어드민을 아무도 열지 않아도 숫자를 채운다.
// 토큰은 60일이면 끝나므로, 20일이 지나면 새 토큰으로 바꿔 저장소(an:threads:tok)에 두고 그것을 쓴다.
// 팀 비밀번호(ADMIN_PASSWORD)가 맞아야 함
const crypto = require("crypto");
const { ready, pipeline, CHANNELS } = require("./_redis.js");
const MAX_FAIL = 10, SYNC_MS = 15 * 60e3, KEYS = ["views", "likes", "replies", "reposts"];
const sha = (s) => crypto.createHash("sha256").update(s).digest();
// 이미 올린 글: 목록에 없으면 처음부터 넣어 둔다 (지워도 다시 생기지 않게 an:posts:seeded에 표시)
const SEED = [
  { id: "threads:DgrPwEYklzD", ch: "threads", url: "https://www.threads.com/@seol_rkive/post/DgrPwEYklzD", title: "1차 글 · 안내로 소개", campaign: "post1", date: "2026-12-08", src: "hand", views: 864, likes: 16, replies: 2, reposts: 1 },
  // 12/10 추가: 스레드에 올린 나머지 글 (조회는 12/10 오후 인사이트에서 본 숫자, 토큰이 있으면 자동으로 바뀜)
  { id: "threads:DgrPwEiklZn", ch: "threads", url: "https://www.threads.com/@seol_rkive/post/DgrPwEiklZn", title: "1차 글 2/4 · 밤에 혼자 걸을 때", campaign: "post1", date: "2026-12-08", src: "hand", views: 270 },
  { id: "threads:DgrPwEQEmHf", ch: "threads", url: "https://www.threads.com/@seol_rkive/post/DgrPwEQEmHf", title: "1차 글 3/4 · 주소", campaign: "post1", date: "2026-12-08", src: "hand", views: 155 },
  { id: "threads:Dgt7OP5kieS", ch: "threads", url: "https://www.threads.com/@seol_rkive/post/Dgt7OP5kieS", title: "1차 글 4/4 · 업데이트했어요", campaign: "post1", date: "2026-12-09", src: "hand", views: 5 },
  { id: "threads:Dgt7GAekq5X", ch: "threads", url: "https://www.threads.com/@seol_rkive/post/Dgt7GAekq5X", title: "답글 · 업데이트 버전", campaign: "post1", date: "2026-12-09", src: "hand", views: 5 },
  { id: "threads:DguGs8Gkkqy", ch: "threads", url: "https://www.threads.com/@seol_rkive/post/DguGs8Gkkqy", title: "마스코트 내로 (이어진 글)", campaign: "post1", date: "2026-12-09", src: "hand", views: 26 },
  { id: "threads:DguGs9dkg8h", ch: "threads", url: "https://www.threads.com/@seol_rkive/post/DguGs9dkg8h", title: "마스코트 내로 (이어진 글)", campaign: "post1", date: "2026-12-09", src: "hand", views: 49 },
  { id: "threads:DgwaEyDEobM", ch: "threads", url: "https://www.threads.com/@seol_rkive/post/DgwaEyDEobM", title: "2차 글 A안 · 세 단계면 돼요", campaign: "post2", date: "2026-12-10", src: "hand", views: 10 },
  { id: "threads:DgwZiheklaA", ch: "threads", url: "https://www.threads.com/@seol_rkive/post/DgwZiheklaA", title: "2차 글 B안 · AI Threads 커뮤니티", campaign: "post2", date: "2026-12-10", src: "hand", views: 2 },
];
const parse = (a) => { const o = []; for (let k = 0; k < (a || []).length; k += 2) { try { o.push(JSON.parse(a[k + 1])); } catch (e) {} } return o; };

// 글 주소 → { id, ch }. 주소 끝의 추적 꼬리표는 버린다
function idOf(u) {
  let x; try { x = new URL(u); } catch (e) { return null; }
  if (!/^https?:$/.test(x.protocol)) return null;
  const h = x.hostname.replace(/^www\./, ""), p = x.pathname;
  let m;
  if (/^threads\.(com|net)$/.test(h) && (m = p.match(/\/post\/([\w-]+)/))) return { id: "threads:" + m[1], ch: "threads", url: "https://www.threads.com" + p.replace(/\/$/, "") };
  if (/instagram\.com$/.test(h) && (m = p.match(/\/(p|reel)\/([\w-]+)/))) return { id: "insta:" + m[2], ch: "insta", url: "https://www.instagram.com/" + m[1] + "/" + m[2] + "/" };
  const ch = /daangn|karrot/.test(h) ? "karrot" : /blog\.naver|tistory|brunch/.test(h) ? "blog" : /everytime/.test(h) ? "every" : /^(www\.|mobile\.)?(x|twitter)\.com$/.test(h) ? "x" : /(^|\.)slack\.com$/.test(h) ? "slack" : "etc";
  const clean = x.origin + p.replace(/\/$/, "");
  return { id: ch + ":" + sha(clean).toString("hex").slice(0, 12), ch, url: clean };
}

async function auth(req, res) {
  if (!process.env.ADMIN_PASSWORD) { res.status(503).json({ error: "no_password" }); return false; }
  if (!ready()) { res.status(503).json({ error: "no_storage" }); return false; }
  let given = "";
  try { given = decodeURIComponent((req.headers.authorization || "").replace(/^Bearer /, "")); } catch (e) {}
  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim();
  const failKey = "an:fail:" + sha(ip + process.env.ADMIN_PASSWORD).toString("hex").slice(0, 16);
  const fails = Number((await pipeline([["GET", failKey]]))[0] || 0);
  if (fails >= MAX_FAIL) { res.status(429).json({ error: "too_many" }); return false; }
  if (!crypto.timingSafeEqual(sha(given), sha(process.env.ADMIN_PASSWORD))) {
    await pipeline([["INCR", failKey], ["EXPIRE", failKey, 600]]);
    res.status(401).json({ error: "wrong_password" }); return false;
  }
  return true;
}

// 채널 노출 = 그 채널 글 조회 수 합계 (조회 수를 적은 글이 하나라도 있을 때만)
async function sumViews(posts, chs) {
  const cmds = [];
  chs.forEach((c) => {
    const v = posts.filter((p) => p.ch === c && Number.isInteger(p.views));
    if (v.length) cmds.push(["HSET", "an:views", c, v.reduce((a, p) => a + p.views, 0)]);
  });
  if (cmds.length) await pipeline(cmds);
}

// 스레드 API로 숫자 가져오기
async function threadsToken() {
  const env = process.env.THREADS_TOKEN;
  if (!env) return null;
  // Vercel의 THREADS_TOKEN을 새로 바꾸면 저장해 둔 토큰 대신 새 값을 쓴다
  const envId = sha(env).toString("hex").slice(0, 16);
  let [tok, at, was] = await pipeline([["GET", "an:threads:tok"], ["GET", "an:threads:tokat"], ["GET", "an:threads:env"]]);
  if (!tok || was !== envId) { tok = env; at = 0; await pipeline([["SET", "an:threads:env", envId], ["DEL", "an:threads:tok"]]); }
  if (Date.now() - Number(at || 0) > 20 * 864e5) {
    try {
      const r = await fetch("https://graph.threads.net/refresh_access_token?grant_type=th_refresh_token&access_token=" + encodeURIComponent(tok));
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.access_token) { tok = j.access_token; await pipeline([["SET", "an:threads:tok", tok], ["SET", "an:threads:tokat", Date.now()]]); }
    } catch (e) { console.error("threads refresh"); }
  }
  return tok;
}

async function syncThreads(posts) {
  const tok = await threadsToken();
  if (!tok) return { state: "no_token" };
  const G = "https://graph.threads.net/v1.0/";
  const get = async (u) => { const r = await fetch(G + u + (u.includes("?") ? "&" : "?") + "access_token=" + encodeURIComponent(tok)); const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error((j.error && j.error.message) || "threads " + r.status); return j; };
  const list = (await get("me/threads?fields=id,permalink,text,timestamp&limit=50")).data || [];
  const now = Date.now(), byId = {}, cmds = [];
  posts.forEach((p) => { byId[p.id] = p; });
  for (const m of list) {
    const k = idOf(m.permalink || ""); if (!k) continue;
    // 우리 글만: 이미 적어 둔 글, 또는 안내로 · 배포 주소가 들어간 글
    if (!byId[k.id] && !/안내로|annaero/i.test(m.text || "")) continue;
    let ins = {};
    try { (await get(m.id + "/insights?metric=views,likes,replies,reposts")).data.forEach((d) => { ins[d.name] = d.values ? d.values[0].value : d.total_value && d.total_value.value; }); } catch (e) { continue; }
    const p = Object.assign(byId[k.id] || { id: k.id, ch: "threads", url: k.url, title: String(m.text || "").split("\n")[0].slice(0, 40) }, { src: "api", at: now, date: (m.timestamp || "").slice(0, 10) });
    KEYS.forEach((x) => { if (Number.isInteger(ins[x])) p[x] = ins[x]; });
    byId[k.id] = p; cmds.push(["HSET", "an:posts", p.id, JSON.stringify(p)]);
  }
  cmds.push(["SET", "an:posts:sync", now]);
  await pipeline(cmds);
  return { state: "ok", at: now, posts: Object.values(byId) };
}

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (!["GET", "POST"].includes(req.method)) return res.status(405).end();
  try {
    // 예약 실행: 숫자만 새로 채우고 결과 상태만 돌려준다 (글 내용은 내보내지 않음)
    if (req.method === "GET" && req.query.cron === "1") {
      if (process.env.CRON_SECRET && req.headers.authorization !== "Bearer " + process.env.CRON_SECRET) return res.status(401).json({ error: "bad" });
      if (!ready()) return res.status(503).json({ error: "no_storage" });
      if (!process.env.THREADS_TOKEN) return res.status(200).json({ state: "no_token" });
      const [raw0, last0] = await pipeline([["HGETALL", "an:posts"], ["GET", "an:posts:sync"]]);
      if (Date.now() - Number(last0 || 0) < SYNC_MS) return res.status(200).json({ state: "recent", at: Number(last0) });
      try {
        const s = await syncThreads(parse(raw0));
        if (s.posts) await sumViews(s.posts, ["threads"]);
        return res.status(200).json({ state: s.state, at: s.at || null, n: s.posts ? s.posts.filter((p) => p.src === "api").length : 0 });
      } catch (e) { console.error(e.message); return res.status(200).json({ state: "fail", msg: e.message.slice(0, 120) }); }
    }
    if (!(await auth(req, res))) return;
    let [raw, last, seeded] = await pipeline([["HGETALL", "an:posts"], ["GET", "an:posts:sync"], ["SMEMBERS", "an:posts:seeded"]]);
    const add = SEED.filter((p) => !(seeded || []).includes(p.id));
    if (add.length) {
      const have = parse(raw).map((p) => p.id), now = Date.now();
      const cmds = add.filter((p) => !have.includes(p.id)).map((p) => ["HSET", "an:posts", p.id, JSON.stringify(Object.assign({ at: now }, p))]);
      cmds.push(["SADD", "an:posts:seeded", ...add.map((p) => p.id)]);
      await pipeline(cmds);
      raw = (await pipeline([["HGETALL", "an:posts"]]))[0];
      await sumViews(parse(raw), [...new Set(add.map((p) => p.ch))]);
    }
    let posts = parse(raw), sync = { state: process.env.THREADS_TOKEN ? "ok" : "no_token", at: Number(last) || null };

    if (req.method === "POST") {
      let b; try { b = typeof req.body === "string" ? JSON.parse(req.body) : req.body; } catch (e) { b = null; }
      if (!b) return res.status(400).json({ error: "bad" });
      if (b.action === "del") {
        const p = posts.find((x) => x.id === b.id); if (!p) return res.status(404).json({ error: "bad" });
        posts = posts.filter((x) => x !== p);
        await pipeline([["HDEL", "an:posts", p.id]]);
        if (!posts.some((x) => x.ch === p.ch && Number.isInteger(x.views))) await pipeline([["HDEL", "an:views", p.ch]]);
        else await sumViews(posts, [p.ch]);
        return res.status(200).json({ ok: true, posts });
      }
      const k = b.id ? posts.find((x) => x.id === b.id) : idOf(String(b.url || ""));
      if (!k) return res.status(400).json({ error: "bad_url" });
      const p = Object.assign(posts.find((x) => x.id === k.id) || { id: k.id, ch: k.ch, url: k.url, src: "hand" }, { at: Date.now() });
      if (b.ch !== undefined) { if (!CHANNELS.includes(b.ch)) return res.status(400).json({ error: "bad" }); p.ch = b.ch; }
      if (b.campaign !== undefined) p.campaign = String(b.campaign).replace(/[^\w-]/g, "").slice(0, 20);
      if (b.title !== undefined) p.title = String(b.title).slice(0, 40);
      for (const x of KEYS) if (b[x] !== undefined) {
        if (b[x] === null) delete p[x];
        else if (Number.isInteger(b[x]) && b[x] >= 0 && b[x] <= 1e8) p[x] = b[x];
        else return res.status(400).json({ error: "bad" });
      }
      if (KEYS.some((x) => b[x] !== undefined)) p.src = "hand";
      posts = posts.filter((x) => x.id !== p.id).concat(p);
      await pipeline([["HSET", "an:posts", p.id, JSON.stringify(p)]]);
      await sumViews(posts, [p.ch]);
      return res.status(200).json({ ok: true, posts });
    }

    if (process.env.THREADS_TOKEN && (req.query.sync === "1" || !sync.at || Date.now() - sync.at > SYNC_MS)) {
      try { const s = await syncThreads(posts); if (s.posts) { posts = s.posts; await sumViews(posts, ["threads"]); } sync = { state: "ok", at: s.at }; }
      catch (e) { console.error(e.message); sync = { state: "fail", at: sync.at, msg: e.message.slice(0, 120) }; }
    }
    posts.sort((a, b) => (b.views || 0) - (a.views || 0));
    res.status(200).json({ posts, sync });
  } catch (e) {
    console.error(e.message);
    res.status(502).json({ error: "storage_fail" });
  }
};
