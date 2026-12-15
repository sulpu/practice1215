// 방문 수 세기. 앱(annaero.html)이 불러 씀. 실패해도 앱에는 영향 없음
(function () {
  "use strict";
  var API = "https://annaero-team.vercel.app/api/hit";
  var HOSTS = ["annaero-team.vercel.app", "ads-team2-mvp.vercel.app"];
  if (HOSTS.indexOf(location.hostname) < 0) return; // 내 컴퓨터 · 미리보기에서는 세지 않음
  var mem = {};
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return mem[k] || null; } }
  function set(k, v) { mem[k] = v; try { localStorage.setItem(k, v); } catch (e) {} }

  // 앱이 주소에서 from을 지우기 전의 처음 주소로 읽음
  var first = location.search;
  try { first = new URL(performance.getEntriesByType("navigation")[0].name).search || first; } catch (e) {}
  var q = new URLSearchParams(first);
  // ?team=1 로 열면 이 기기는 세지 않음, ?team=0 이면 다시 셈
  if (q.get("team") === "1" || q.get("team") === "0") {
    set("an_team", q.get("team"));
    alert(q.get("team") === "1" ? "이 기기의 방문은 이제 세지 않아요." : "이 기기의 방문을 다시 세요.");
  }
  if (get("an_team") === "1" || navigator.webdriver) return;

  var id = get("an_id");
  if (!id) {
    id = Array.prototype.map.call(crypto.getRandomValues(new Uint8Array(8)), function (x) { return ("0" + x.toString(16)).slice(-2); }).join("");
    set("an_id", id);
  }

  var NAMES = {
    karrot: "karrot", daangn: "karrot", insta: "insta", instagram: "insta",
    blog: "blog", naver: "blog", threads: "threads", x: "x", twitter: "x", slack: "slack", everytime: "every", game: "game", "naero-game": "game"
  };
  var SOURCE = { karrot: "daangn", insta: "instagram", blog: "blog", threads: "threads", x: "x", slack: "slack", every: "everytime", game: "naero-game" };
  function fromReferrer() {
    var h = "";
    try { h = new URL(document.referrer).hostname; } catch (e) {}
    if (/(^|\.)(daangn|karrotmarket)\.com$/.test(h)) return "karrot";
    if (/(^|\.)instagram\.com$/.test(h)) return "insta";
    if (/(^|\.)blog\.naver\.com$/.test(h)) return "blog";
    if (/(^|\.)threads\.(net|com)$/.test(h)) return "threads";
    if (/(^|\.)everytime\.kr$/.test(h)) return "every";
    if (/^(t\.co|(.+\.)?(x|twitter)\.com)$/.test(h)) return "x";
    if (/(^|\.)slack(-redir)?\.(com|net)$/.test(h)) return "slack";
    if (/(^|\.)naero-pixelcore\.pages\.dev$/.test(h)) return "game";
    return "";
  }
  function tag(k) { return (q.get(k) || "").trim().toLowerCase().replace(/[^a-z0-9_.-]/g, "").slice(0, 40); }

  // utm_source가 먼저, 없으면 ?from= · ?ch=, 그것도 없으면 누른 사이트로 어림
  var utm = null, src = tag("utm_source") || tag("from") || tag("ch");
  if (src) {
    if (NAMES[src]) src = SOURCE[NAMES[src]];
    utm = { source: src, medium: tag("utm_medium"), campaign: tag("utm_campaign"), content: tag("utm_content") };
  } else {
    var r = fromReferrer();
    if (r) utm = { source: SOURCE[r], medium: "referrer", campaign: "", content: "" };
  }

  var old = null, done = [];
  try { old = JSON.parse(get("an_utm")); done = JSON.parse(get("an_done")) || []; } catch (e) {}
  // 30분 안에 다시 열거나 새로고침한 것은 같은 방문. 단, 다른 꼬리표 링크로 오면 새 방문
  var fresh = !old || Date.now() - Number(get("an_last") || 0) > 30 * 60 * 1000 ||
    Boolean(src && JSON.stringify(utm) !== JSON.stringify(old));
  if (!fresh) utm = old;
  if (!utm) utm = { source: "none", medium: "", campaign: "", content: "" };
  var ch = NAMES[utm.source] || "etc";

  function send(event) {
    set("an_last", String(Date.now()));
    try {
      // text/plain이라 사전 요청 없이 한 번에 감
      fetch(API, { method: "POST", mode: "no-cors", credentials: "omit", keepalive: true, headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ event: event, channel: ch, id: id, utm: utm }) }).catch(function () {});
    } catch (e) {}
  }
  // 고른 길 (안내 시작 때 앱이 부름): fast · safe 와 몇 분 더만 보냄
  window.__pick = function (pick, extra) {
    try { fetch(API, { method: "POST", mode: "no-cors", credentials: "omit", keepalive: true, headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ event: "pick", channel: ch, id: id, pick: pick, extra: extra }) }).catch(function () {}); } catch (e) {}
  };
  // 퍼널 단계는 한 방문에 한 번만
  function step(event) {
    if (done.indexOf(event) >= 0) return false;
    done.push(event); set("an_done", JSON.stringify(done)); send(event); return true;
  }
  if (fresh) { done = []; set("an_utm", JSON.stringify(utm)); step("visit"); }

  // 길 검색: 앱이 길찾기 서버를 부른 것
  try {
    new PerformanceObserver(function (l) {
      l.getEntries().forEach(function (e) {
        if (/\/api\/route\?/.test(e.name) && !(e.responseStatus >= 400)) step("route");
      });
    }).observe({ type: "resource", buffered: true });
  } catch (e) {}
  // 안내 시작 버튼
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("#start");
    if (b && !b.disabled) { step("route"); if (!step("nav")) send("navre"); }
  }, true);
  // 도착: 안내를 시작한 뒤 위치를 켜고 100 m 이상 움직인 것 (앱이 annaero:moved100 을 알림, 2026-12-11부터)
  window.addEventListener("annaero:moved100", function () {
    if (done.indexOf("nav") >= 0) step("arrive");
  });
})();
