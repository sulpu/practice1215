// Upstash Redis REST를 부르는 공통 함수 (밑줄로 시작하는 파일은 주소로 열리지 않음)
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

exports.ready = () => Boolean(URL_ && TOKEN);

exports.pipeline = async (cmds) => {
  const r = await fetch(URL_.replace(/\/$/, "") + "/pipeline", {
    method: "POST",
    headers: { Authorization: "Bearer " + TOKEN, "Content-Type": "application/json" },
    body: JSON.stringify(cmds),
  });
  if (!r.ok) throw new Error("redis " + r.status);
  const out = await r.json();
  const bad = out.find((x) => x.error);
  if (bad) throw new Error("redis " + bad.error);
  return out.map((x) => x.result);
};

// 한국 시각 날짜 (YYYY-MM-DD)
exports.kst = (t) => new Date((t || Date.now()) + 9 * 3600e3).toISOString().slice(0, 10);
exports.CHANNELS = ["karrot", "every", "insta", "blog", "threads", "x", "slack", "game", "etc"];
