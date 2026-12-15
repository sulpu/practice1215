// TMAP 보행자 길찾기 중계: 브라우저는 이 주소만 부르고, TMAP 키(TMAP_APP_KEY)는 서버에만 있다
var lib = require("./_lib.js");
var OPTS = { 0: 1, 4: 1, 10: 1, 30: 1 };

module.exports = async function (req, res) {
  if (!lib.guard(req, res, 60)) return;
  var key = process.env.TMAP_APP_KEY;
  if (!key) return lib.send(res, 500, { error: "TMAP_APP_KEY 가 설정되지 않았어요" });
  var q = req.query || {};
  var sLat = +q.sy, sLng = +q.sx, eLat = +q.ey, eLng = +q.ex, opt = +(q.opt || 0);
  if (!lib.inBox(sLat, sLng) || !lib.inBox(eLat, eLng)) return lib.send(res, 400, { error: "광주 안에서만 길을 찾을 수 있어요" });
  if (!OPTS[opt]) opt = 0;
  var body = {
    startX: String(sLng), startY: String(sLat), endX: String(eLng), endY: String(eLat),
    reqCoordType: "WGS84GEO", resCoordType: "WGS84GEO",
    startName: encodeURIComponent("출발"), endName: encodeURIComponent("도착"), searchOption: String(opt)
  };
  // 경유지 (돌아가는 후보 길을 만들 때만): "lng,lat"
  if (q.via) {
    var v = String(q.via).split(",").map(Number);
    if (v.length === 2 && lib.inBox(v[1], v[0])) body.passList = v[0] + "," + v[1];
  }
  try {
    var r = await fetch("https://apis.openapi.sk.com/tmap/routes/pedestrian?version=1&format=json", {
      method: "POST",
      headers: { appKey: key, "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body)
    });
    if (!r.ok) return lib.send(res, 502, { error: "TMAP " + r.status });
    var json = await r.json();
    // 브라우저에 필요한 것만 추려서 보낸다: 좌표 · 시간 · 거리 · 큰길(차도와 보도가 나뉜 길) 길이
    var path = [], sec = null, m = null, bigM = 0, allM = 0;
    (json.features || []).forEach(function (f) {
      var p = f.properties || {};
      if (sec === null && p.totalTime != null) { sec = +p.totalTime; m = +p.totalDistance; }
      if (!f.geometry || f.geometry.type !== "LineString") return;
      var d = +p.distance || 0; allM += d; if (+p.roadType === 21) bigM += d;
      f.geometry.coordinates.forEach(function (c) {
        var last = path[path.length - 1], x = Math.round(c[0] * 1e6) / 1e6, y = Math.round(c[1] * 1e6) / 1e6;
        if (!last || last[0] !== x || last[1] !== y) path.push([x, y]);
      });
    });
    if (path.length < 2 || sec === null) return lib.send(res, 404, { error: "길을 찾지 못했어요" });
    lib.send(res, 200, { opt: opt, sec: sec, m: m, bigPct: allM ? Math.round(bigM / allM * 100) : 0, path: path });
  } catch (e) {
    lib.send(res, 502, { error: "TMAP 연결 실패" });
  }
};
