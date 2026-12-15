// 장소 · 주소 검색 중계: 키(KAKAO_REST_KEY · TMAP_APP_KEY)는 서버에만 있다. 광주 안 결과만 돌려준다
// 카카오 장소 검색을 먼저 쓰고, 카카오가 안 되면(키 없음 · 서비스 꺼짐 등) TMAP 장소 검색으로 찾는다
var lib = require("./_lib.js");
var B = lib.BOX, RECT = [B.w, B.s, B.e, B.n].join(",");

async function getJson(url, headers) {
  var r = await fetch(url, { headers: headers });
  if (r.status === 204) return {}; // TMAP: 찾은 곳 없음
  if (!r.ok) throw new Error("검색 " + r.status);
  return r.json();
}

async function byKakao(q, key, add) {
  var h = { Authorization: "KakaoAK " + key };
  var kw = await getJson("https://dapi.kakao.com/v2/local/search/keyword.json?size=15&rect=" + RECT + "&query=" + encodeURIComponent(q), h);
  (kw.documents || []).forEach(function (d) { add(d.place_name, d.road_address_name || d.address_name, d.y, d.x, (d.category_name || "").split(" > ").pop()); });
  var ad = await getJson("https://dapi.kakao.com/v2/local/search/address.json?size=10&query=" + encodeURIComponent(q), h);
  (ad.documents || []).forEach(function (d) { add(d.address_name, d.address_name, d.y, d.x, "주소"); });
}

async function byTmap(q, key, add) {
  var j = await getJson("https://apis.openapi.sk.com/tmap/pois?version=1&format=json&searchType=all&reqCoordType=WGS84GEO&resCoordType=WGS84GEO&count=20&centerLat=35.155&centerLon=126.835&radius=25&searchKeyword=" + encodeURIComponent(q), { appKey: key, Accept: "application/json" });
  var pois = (((j || {}).searchPoiInfo || {}).pois || {}).poi || [];
  pois.forEach(function (p) {
    var road = p.roadName ? p.roadName + " " + p.firstBuildNo + (+p.secondBuildNo ? "-" + p.secondBuildNo : "") : "";
    var jibun = (p.lowerAddrName || "") + (+p.firstNo ? " " + p.firstNo + (+p.secondNo ? "-" + p.secondNo : "") : "");
    var addr = "광주 " + (p.middleAddrName || "") + " " + (road || jibun).trim();
    add(p.name, addr.replace(/\s+/g, " ").trim(), p.frontLat || p.noorLat, p.frontLon || p.noorLon, String(p.lowerBizName || "").replace(/\\\//g, "/"));
  });
}

module.exports = async function (req, res) {
  if (!lib.guard(req, res, 120)) return;
  var q = String((req.query || {}).q || "").trim().slice(0, 60);
  if (!q) return lib.send(res, 200, { items: [] });
  var items = [], seen = {};
  function add(name, addr, lat, lng, cat) {
    // 2026년 행정구역 통합으로 주소가 "전남광주통합특별시 …" 로 나온다 → 화면에는 "광주 …" 로 줄여 보여 준다
    lat = +lat; lng = +lng; addr = String(addr || "").replace(/^전남광주통합특별시\s*/, "광주 ").replace(/^광주광역시\s*/, "광주 ");
    if (!lib.inBox(lat, lng) || addr.indexOf("광주") !== 0) return; // 광주가 아닌 곳은 뺀다 (경계선 안인지는 화면에서 한 번 더 본다)
    var k = name + "|" + lat.toFixed(4) + "|" + lng.toFixed(4); if (seen[k]) return; seen[k] = 1;
    items.push({ name: name, addr: addr, lat: lat, lng: lng, cat: cat || "" });
  }
  var via = "";
  if (process.env.KAKAO_REST_KEY) { try { await byKakao(q, process.env.KAKAO_REST_KEY, add); via = "kakao"; } catch (e) { via = ""; } }
  // 카카오가 안 되거나 하나도 못 찾으면 TMAP 으로도 찾아 본다
  if ((!via || !items.length) && process.env.TMAP_APP_KEY) { try { await byTmap(q, process.env.TMAP_APP_KEY, add); via = via ? via + "+tmap" : "tmap"; } catch (e) {} }
  if (!via) return lib.send(res, 502, { error: "검색 연결 실패" });
  lib.send(res, 200, { via: via, items: items.slice(0, 12) });
};
