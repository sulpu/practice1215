// v2를 AI 기능까지 돌려 보는 로컬 서버 (Node). 실행: 이 폴더에서  node serve.js  →  http://localhost:8766/
// - 화면 · 시설 자료: 이 폴더의 한 단계 위(지휘승/mvp)를 열어서 ../v1/data.js 도 읽힌다
// - "가까운 지구대 알려줘": /v2/api/ask → api/ask.js
// - 키: 이 폴더의 .env.local 이 있으면 환경 변수로 넣는다 (이미 있는 환경 변수가 먼저). .env.local 은 GitHub에 올리지 않는다
// - 지도 · 길 찾기만 볼 때는 serve.ps1 (포트 8765)을 써도 된다. AI 버튼은 이 서버에서만 된다
const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 8766;
const HERE = __dirname;
const ROOT = path.resolve(HERE, "..");
const APP = "/" + path.basename(HERE) + "/";

try {
  for (const line of fs.readFileSync(path.join(HERE, ".env.local"), "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (m && m[2] && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
} catch (e) { /* .env.local 이 없으면 환경 변수만 쓴다 */ }

const ask = require("./api/ask.js");
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".csv": "text/csv; charset=utf-8", ".json": "application/json; charset=utf-8", ".png": "image/png", ".svg": "image/svg+xml", ".ico": "image/x-icon" };

http.createServer((req, res) => {
  let url;
  try { url = decodeURIComponent(req.url.split("?")[0]); } catch (e) { res.statusCode = 400; return res.end(); }
  if (url.endsWith("/api/ask")) return ask(req, res);
  if (url === "/") { res.statusCode = 302; res.setHeader("Location", APP); return res.end(); }
  // 점(.)으로 시작하는 파일 · 폴더(.env.local 등)와 서버 코드(api/)는 내보내지 않는다
  if (url.split("/").some((s) => s.startsWith(".")) || /\/api\//.test(url)) { res.statusCode = 404; return res.end("Not found"); }
  let file = path.join(ROOT, url);
  if (!file.startsWith(ROOT)) { res.statusCode = 404; return res.end(); }
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
  if (!fs.existsSync(file)) { res.statusCode = 404; return res.end("Not found"); }
  res.setHeader("Content-Type", TYPES[path.extname(file).toLowerCase()] || "application/octet-stream");
  res.setHeader("Cache-Control", "no-store");
  fs.createReadStream(file).pipe(res);
}).listen(PORT, "127.0.0.1", () => console.log(`http://localhost:${PORT}${APP} 에서 열려 있어요 (끄려면 Ctrl+C)`));
