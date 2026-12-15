// 내 PC 미리 보기: node serve.js → http://localhost:3010
// .env.local 을 읽어 api/ask.js 를 Vercel처럼 돌린다.
const http = require("http"), fs = require("fs"), path = require("path");
try { fs.readFileSync(path.join(__dirname, ".env.local"), "utf8").split(/\r?\n/).forEach((l) => { const m = l.match(/^\s*([A-Z_]+)\s*=\s*(.*)\s*$/); if (m) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "").trim(); }); } catch (e) {}
const ask = require("./api/ask.js");
http.createServer((req, res) => {
  res.status = (c) => { res.statusCode = c; return res; };
  res.json = (o) => { res.setHeader("Content-Type", "application/json; charset=utf-8"); res.end(JSON.stringify(o)); };
  if (req.url.startsWith("/api/ask")) { let d = ""; req.on("data", (c) => (d += c)); req.on("end", () => { req.body = d; ask(req, res); }); return; }
  res.setHeader("Content-Type", "text/html; charset=utf-8"); res.end(fs.readFileSync(path.join(__dirname, "index.html")));
}).listen(3010, () => console.log("http://localhost:3010"));
