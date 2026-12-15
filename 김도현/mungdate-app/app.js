/* 멍데이트 프로토타입 — 서버 없이 브라우저에서 바로 돈다.
   말투 규칙: brand/brand-skill.md (주인 닉네임 먼저, "~멍" 끝, 1~2문장, 반려견 이모지 1개,
   혼잡도는 들은 말로만, "실시간·지금 한산해·무조건·100%" 금지) */
(function () {
  "use strict";

  var PLACES = window.MUNG_PLACES || [];
  var DAYS = ["일", "월", "화", "수", "목", "금", "토"];
  var TIMES = [
    { key: "am", label: "오전", hour: 10 },
    { key: "pm", label: "오후", hour: 14 },
    { key: "eve", label: "저녁", hour: 18 }
  ];
  var GUS = ["동구", "서구", "남구", "북구", "광산구"];
  var EMOJI = ["🐾", "🐶", "🐕", "🦴", "🐩"];
  var RANDOM_NICKS = ["꼬리흔드는시바", "산책가는비숑", "간식찾는푸들", "낮잠자는웰시", "공물어온진도", "냄새맡는비글"];
  var GWANGJU = { lat: 35.1595, lon: 126.8526 };
  var STORE_KEY = "mungdate.v1";

  /* ---------- 저장 ---------- */
  function load() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch (e) { return {}; }
  }
  var saved = load();
  var state = {
    profile: Object.assign({ owner: "", dog: "", size: "medium", heat: false, cold: false, randomNick: "" }, saved.profile),
    alarm: Object.assign({ on: false, time: "08:00" }, saved.alarm),
    favorites: saved.favorites || [],
    day: new Date().getDay(),
    time: defaultTime(),
    weatherOverride: "auto",
    forecast: null,      // open-meteo 응답
    forecastError: false
  };
  if (!state.profile.randomNick) {
    state.profile.randomNick = pick(RANDOM_NICKS);
  }
  function persist() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({ profile: state.profile, alarm: state.alarm, favorites: state.favorites }));
    } catch (e) { /* 저장이 막힌 브라우저면 그냥 넘어간다 */ }
  }
  persist();

  /* ---------- 도우미 ---------- */
  function pick(list) { return list[Math.floor(Math.random() * list.length)]; }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function defaultTime() {
    var h = new Date().getHours();
    return h < 12 ? "am" : h < 17 ? "pm" : "eve";
  }
  function timeInfo(key) { return TIMES.filter(function (t) { return t.key === key; })[0]; }
  function nick() { return state.profile.owner.trim() || state.profile.randomNick; }
  function isWeekend(d) { return d === 0 || d === 6; }
  function dateForDay(d) {
    var now = new Date();
    var diff = (d - now.getDay() + 7) % 7;
    var t = new Date(now.getFullYear(), now.getMonth(), now.getDate() + diff);
    return t;
  }
  function ymd(dt) {
    var m = String(dt.getMonth() + 1).padStart(2, "0");
    var d = String(dt.getDate()).padStart(2, "0");
    return dt.getFullYear() + "-" + m + "-" + d;
  }
  function dayWord(d) {
    if (d === new Date().getDay()) return "오늘";
    var diff = (d - new Date().getDay() + 7) % 7;
    if (diff === 1) return "내일";
    return DAYS[d] + "요일";
  }
  function closedText(p) {
    if (!p.closedDays) return null;
    return p.closedDays.map(function (d) { return DAYS[d] + "요일"; }).join("·") + " 휴무";
  }

  /* ---------- 아이콘 ---------- */
  var I = {
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    paw: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5.5" cy="10" r="2"/><circle cx="9.5" cy="6" r="2"/><circle cx="14.5" cy="6" r="2"/><circle cx="18.5" cy="10" r="2"/><path d="M8 17.5c0-2.5 1.8-4.5 4-4.5s4 2 4 4.5c0 1.5-1.2 2.5-2.5 2.5h-3C9.2 20 8 19 8 17.5z"/></svg>',
    msg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>',
    help: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 0 1 4.6 1.3c0 1.7-2.1 2.2-2.1 3.7M12 17.5v.01"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    chev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
    back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>',
    sun: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    cloud: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 18h10a4 4 0 0 0 .6-8A6 6 0 0 0 6 9.5 4.3 4.3 0 0 0 7 18z"/></svg>',
    rain: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 15h10a4 4 0 0 0 .6-8A6 6 0 0 0 6 6.5 4.3 4.3 0 0 0 7 15z"/><path d="M8 18l-1 3M12 18l-1 3M16 18l-1 3"/></svg>',
    snow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/></svg>',
    star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.9z"/></svg>',
    starOn: '<svg viewBox="0 0 24 24" aria-hidden="true" style="fill:#E0A100;stroke:#B07E00"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.9z"/></svg>',
    thermo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/></svg>'
  };

  /* ---------- 날씨 (Open-Meteo, 키 필요 없음) ---------- */
  function fetchForecast() {
    var url = "https://api.open-meteo.com/v1/forecast?latitude=" + GWANGJU.lat + "&longitude=" + GWANGJU.lon +
      "&hourly=temperature_2m,precipitation_probability,weather_code" +
      "&timezone=Asia%2FSeoul&forecast_days=7";
    return fetch(url).then(function (r) {
      if (!r.ok) throw new Error("weather " + r.status);
      return r.json();
    }).then(function (j) {
      state.forecast = j; state.forecastError = false; render();
    }).catch(function () {
      state.forecastError = true; render();
    });
  }

  function codeLabel(code) {
    if (code === 0) return "맑음";
    if (code <= 2) return "구름 조금";
    if (code === 3) return "흐림";
    if (code === 45 || code === 48) return "안개";
    if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return "비";
    if ((code >= 71 && code <= 77) || code === 85 || code === 86) return "눈";
    if (code >= 95) return "뇌우";
    return "흐림";
  }

  // 고른 요일·시간대의 날씨 → { cond: clear|rain|hot|cold, label, temp, pop, source }
  function weatherFor(day, timeKey) {
    var ov = state.weatherOverride;
    if (ov !== "auto") {
      var fake = { clear: ["맑음", 20], rain: ["비", 16], hot: ["맑음", 31], cold: ["맑음", 1] }[ov];
      return { cond: ov, label: fake[0], temp: fake[1], pop: ov === "rain" ? 80 : 10, source: state.forecastError ? "직접 고름" : "시연용" };
    }
    var f = state.forecast;
    if (!f || !f.hourly) return null;
    var target = ymd(dateForDay(day)) + "T" + String(timeInfo(timeKey).hour).padStart(2, "0") + ":00";
    var idx = f.hourly.time.indexOf(target);
    if (idx < 0) return null;
    var temp = Math.round(f.hourly.temperature_2m[idx]);
    var pop = f.hourly.precipitation_probability ? f.hourly.precipitation_probability[idx] : null;
    var code = f.hourly.weather_code[idx];
    var label = codeLabel(code);
    var cond = "clear";
    if (label === "비" || label === "눈" || label === "뇌우" || (pop != null && pop >= 60)) cond = "rain";
    else if (temp >= 28) cond = "hot";
    else if (temp <= 5) cond = "cold";
    return { cond: cond, label: label, temp: temp, pop: pop, source: "자동" };
  }

  function weatherIcon(w) {
    if (!w) return I.cloud;
    if (w.label === "눈") return I.snow;
    if (w.cond === "rain") return I.rain;
    if (w.label === "맑음") return I.sun;
    return I.cloud;
  }

  /* ---------- 추천 점수 ---------- */
  function scorePlace(p, ctx) {
    var reasons = [];
    if (p.closedDays && p.closedDays.indexOf(ctx.day) >= 0) {
      return { place: p, excluded: true, why: DAYS[ctx.day] + "요일 휴무 (자료 기준)" };
    }
    var s = p.teamScore / 60 * 40;
    var w = ctx.weather;
    var prof = state.profile;

    if (w) {
      if (w.cond === "rain") {
        if (p.indoor === true) { s += 35; reasons.push({ icon: "rain", text: "비 소식이 있어 실내 장소를 먼저 골랐어요." }); }
        else if (p.indoor === false) { s -= 30; }
      } else if (w.cond === "hot") {
        if (p.pool) { s += 25; reasons.push({ icon: "sun", text: w.temp + "°로 더워서 물놀이할 수 있는 곳을 올렸어요." }); }
        if (p.shade) { s += 20; reasons.push({ icon: "sun", text: w.temp + "°로 더워서 그늘이 있는 곳을 올렸어요." }); }
        if (p.indoor === true) { s += 15; reasons.push({ icon: "sun", text: "더운 날이라 실내도 좋아요." }); }
        if (p.indoor === false && !p.shade && !p.pool) { s -= 10; }
      } else if (w.cond === "cold") {
        if (p.indoor === true) { s += 25; reasons.push({ icon: "thermo", text: w.temp + "°로 추워서 실내 장소를 올렸어요." }); }
        else if (p.indoor === false) { s -= 15; }
      } else {
        if (p.indoor === false) { s += 10; reasons.push({ icon: "sun", text: w.label + " · " + w.temp + "°라 야외에서 뛰기 좋아요." }); }
      }
    }

    if (prof.size === "large") {
      if (p.bigDogAlways) { s += 15; reasons.push({ icon: "paw", text: "대형견 공간이 따로 있어요." }); }
      if (p.bigDogDay === ctx.day) { s += 15; reasons.push({ icon: "paw", text: DAYS[ctx.day] + "요일은 대형견 데이예요." }); }
    }
    if (prof.heat && w && w.cond === "hot") {
      if (p.shade || p.pool || p.indoor === true) { s += 10; reasons.push({ icon: "paw", text: "우리 아이가 더위를 타서 더 시원한 곳을 골랐어요." }); }
      else if (p.indoor === false) { s -= 10; }
    }
    if (prof.cold && w && w.cond === "cold" && p.indoor === true) {
      s += 10; reasons.push({ icon: "paw", text: "우리 아이가 추위를 타서 실내를 골랐어요." });
    }

    var t = timeInfo(ctx.time);
    if (p.closeHour && t.hour >= p.closeHour - 1) {
      s -= 25; reasons.push({ icon: "help", text: "자료에 " + p.closeHour + "시에 문을 닫는다고 되어 있어 저녁엔 짧아요." });
    }
    if (p.review) {
      reasons.push({ icon: "msg", text: '"' + p.review.text + '"라는 방문 후기가 있어요. (후기 #' + p.review.no + ")" });
    }
    reasons.push({ icon: "check", text: "팀 장소 조사 점수 " + p.teamScore + "/60 (자료 양·최신성·공공성·화제성)." });

    return { place: p, excluded: false, score: s, reasons: reasons };
  }

  function recommend(ctx) {
    var all = PLACES.map(function (p) { return scorePlace(p, ctx); });
    var ok = all.filter(function (r) { return !r.excluded; }).sort(function (a, b) { return b.score - a.score; });
    var closed = all.filter(function (r) { return r.excluded; });
    return { top: ok.slice(0, 3), closed: closed };
  }

  function ctxNow() {
    return { day: state.day, time: state.time, weather: weatherFor(state.day, state.time) };
  }

  /* ---------- 반려견 말 (brand-skill 규칙) ---------- */
  function homeLine(ctx, top) {
    var n = nick(), e = pick(EMOJI);
    var when = dayWord(ctx.day) + " " + timeInfo(ctx.time).label;
    var w = ctx.weather;
    if (isWeekend(ctx.day)) return n + ", 주말엔 사람이 많대멍. 평일에 시간 되면 같이 가고싶멍 " + e;
    if (w && w.cond === "rain") return n + ", " + dayWord(ctx.day) + "은 비 소식이 있대멍. 실내에서 같이 놀고싶멍 " + e;
    if (w && w.cond === "hot") {
      if (state.profile.heat) return n + ", " + when + "엔 덥대멍. 나는 더위를 타서 그늘로 같이 가고싶멍 " + e;
      return n + ", " + when + "엔 덥대멍. 그늘 있는 곳에 같이 가고싶멍 " + e;
    }
    if (w && w.cond === "cold") return n + ", " + dayWord(ctx.day) + "은 춥대멍. 따뜻한 실내에 같이 가고싶멍 " + e;
    if (top) return n + ", " + when + "엔 날씨가 괜찮대멍. " + top.place.name + "에 같이 가고싶멍 " + e;
    return n + ", " + when + "에 같이 나가고싶멍 " + e;
  }

  function placeLine(p) {
    var n = nick(), e = pick(EMOJI);
    if (p.caution && p.caution.indexOf("울타리") >= 0) return n + ", 여긴 울타리가 없대멍. 줄 꼭 잡고 같이 가고싶멍 " + e;
    if (p.pool) return n + ", 여긴 물놀이도 할 수 있대멍. 더운 날 같이 가고싶멍 " + e;
    if (p.shade) return n + ", 여긴 그늘이 있대멍. 더운 날엔 여기서 같이 놀고싶멍 " + e;
    if (p.indoor === true) return n + ", 여긴 실내래멍. 비 오는 날 같이 가고싶멍 " + e;
    return n + ", " + p.name + "에 같이 가고싶멍 " + e;
  }

  function alarmLine() {
    var n = nick(), e = pick(EMOJI);
    return n + ", 오늘 날씨 보고 같이 나가고싶멍. 추천 3곳 골라놨멍 " + e;
  }

  /* ---------- 공통 조각 ---------- */
  function thumbClass(p) { return p.indoor === true ? "in" : p.indoor === false ? "out" : "unk"; }
  function thumbText(p) { return p.name.charAt(0); }

  function badgesFor(p, ctx) {
    var out = [];
    var ct = closedText(p);
    if (ct) out.push('<span class="badge b-review">' + I.msg + esc(ct) + " · 후기·영상 기준</span>");
    if (ctx && ctx.weather && (ctx.weather.cond === "rain" || ctx.weather.cond === "cold") && p.indoor === null) {
      out.push('<span class="badge b-need">' + I.help + "실내인지 확인 필요</span>");
    }
    if (!p.hours) out.push('<span class="badge b-need">' + I.help + "운영시간 확인 필요</span>");
    if (state.profile.size !== "small" && !p.bigDog) out.push('<span class="badge b-need">' + I.help + "크기 기준 확인 필요</span>");
    return out.join("");
  }

  function chipsFor(p) {
    var c = p.tags.map(function (t) { return '<span class="chip">' + esc(t) + "</span>"; });
    if (p.caution) c.push('<span class="chip warn">주의 · ' + esc(p.caution) + "</span>");
    return c.join("");
  }

  function dogBubble(text) {
    var initial = state.profile.dog.trim() ? esc(state.profile.dog.trim().charAt(0)) : I.paw;
    return '<section class="dog" aria-label="반려견의 한마디">' +
      '<div class="avatar" aria-hidden="true">' + initial + "</div>" +
      '<div class="bubble"><p>' + esc(text) + "</p></div></section>";
  }

  /* ---------- 화면: 홈 ---------- */
  function viewHome() {
    var ctx = ctxNow();
    var rec = recommend(ctx);
    var w = ctx.weather;
    var t = timeInfo(state.time);
    var dt = dateForDay(state.day);

    var weatherHtml;
    if (w) {
      weatherHtml = '<div class="wicon">' + weatherIcon(w) + "</div>" +
        '<div class="wtext"><span class="small">' + esc(dayWord(state.day) + " " + t.label + " · 광주") + "</span>" +
        '<span class="wmain">' + esc(w.label) + " · " + w.temp + "°" +
        (w.pop != null ? ' <span class="small">비 올 확률 ' + w.pop + "%</span>" : "") + "</span></div>" +
        '<span class="tag-auto">' + (w.source === "자동" ? "자동 반영" : w.source) + "</span>";
    } else if (state.forecastError) {
      weatherHtml = '<div class="wicon">' + I.cloud + '</div><div class="wtext"><span class="small">예보를 받지 못했어요</span>' +
        '<span class="wmain">아래 “날씨 고르기”로 정해 주세요</span></div>';
    } else {
      weatherHtml = '<div class="wicon">' + I.cloud + '</div><div class="wtext"><span class="small">광주 날씨</span>' +
        '<span class="wmain">불러오는 중…</span></div>';
    }

    var days = DAYS.map(function (d, i) {
      var dd = dateForDay(i);
      return '<button type="button" class="seg" data-day="' + i + '" aria-pressed="' + (i === state.day) + '" aria-label="' +
        d + "요일 " + (dd.getMonth() + 1) + "월 " + dd.getDate() + '일">' + d + "<small>" + dd.getDate() + "</small></button>";
    });
    // 오늘부터 순서대로 보여 준다
    var today = new Date().getDay();
    var ordered = days.slice(today).concat(days.slice(0, today)).join("");

    var times = TIMES.map(function (x) {
      return '<button type="button" class="seg" data-time="' + x.key + '" aria-pressed="' + (x.key === state.time) + '">' + x.label + "</button>";
    }).join("");

    var cards = rec.top.map(function (r, i) {
      var p = r.place;
      var short = r.reasons.filter(function (x) { return x.icon !== "check"; })[0];
      return '<article class="card" aria-label="' + esc((i + 1) + "위 " + p.name + ", " + p.gu) + '">' +
        '<div class="card-head"><div class="thumb ' + thumbClass(p) + '" aria-hidden="true">' + esc(thumbText(p)) + "</div>" +
        '<div class="card-meta"><span class="rank">' + (i + 1) + "위</span><h3>" + esc(p.name) + "</h3>" +
        '<span class="small">' + esc(p.gu + " · " + p.kind) + "</span></div></div>" +
        (short ? '<p class="small" style="color:var(--text)">' + esc(short.text) + "</p>" : "") +
        '<div class="chips">' + chipsFor(p) + "</div>" +
        '<div class="badges">' + badgesFor(p, ctx) + "</div>" +
        '<a class="more" href="#place-' + p.id + '">왜 추천했나요? ' + I.chev + "</a></article>";
    }).join("");

    var closedNote = rec.closed.length
      ? '<p class="note">' + esc(DAYS[state.day]) + "요일 휴무라 뺀 곳: " + esc(rec.closed.map(function (r) { return r.place.name; }).join(", ")) + "</p>"
      : "";

    return '<header class="top"><h1 class="logo">멍데이트</h1>' +
      '<span class="pill">' + I.pin + "광주</span></header>" +
      dogBubble(homeLine(ctx, rec.top[0])) +
      '<section class="weather" aria-label="날씨">' + weatherHtml + "</section>" +
      '<section class="section" aria-label="언제 나갈까요"><h2>언제 나갈까요?</h2>' +
      '<div class="days" role="group" aria-label="요일 고르기">' + ordered + "</div>" +
      '<div class="times" role="group" aria-label="시간대 고르기">' + times + "</div>" +
      '<label class="small" style="display:flex;align-items:center;gap:8px">' + (state.forecastError ? "날씨 고르기" : "날씨 바꿔 보기 (시연용)") +
      '<select id="wov" class="input" style="min-height:40px;flex:1">' +
      [(state.forecastError ? "auto:모름" : "auto:자동 (예보)"), "clear:맑음", "rain:비", "hot:더움 31°", "cold:추움 1°"].map(function (o) {
        var kv = o.split(":");
        return '<option value="' + kv[0] + '"' + (state.weatherOverride === kv[0] ? " selected" : "") + ">" + kv[1] + "</option>";
      }).join("") + "</select></label></section>" +
      '<section class="section" id="results" aria-label="같이 가기 좋은 곳" aria-live="polite">' +
      '<div class="row-between"><h2>같이 가기 좋은 곳</h2><span class="small">' +
      esc((dt.getMonth() + 1) + "/" + dt.getDate() + " " + DAYS[state.day] + " " + t.label) + "</span></div>" +
      '<div class="cards">' + (cards || '<div class="empty">조건에 맞는 곳이 없어요.</div>') + "</div>" +
      closedNote +
      '<p class="note">붐빔은 방문 후기에서 나온 말만 보여줘요. 장소별 시간대 혼잡도는 아직 모으는 중이에요 (데이터 필요). ' +
      "참고로 팀이 모은 블로그 후기 중 ‘주말’만 말한 후기가 34건, ‘평일’만 말한 후기가 8건이에요.</p></section>";
  }

  /* ---------- 화면: 장소 상세 ---------- */
  function viewPlace(id) {
    var p = PLACES.filter(function (x) { return String(x.id) === String(id); })[0];
    if (!p) return '<div class="section"><div class="empty">장소를 찾지 못했어요. <a href="#home">홈으로</a></div></div>';
    var ctx = ctxNow();
    var r = scorePlace(p, ctx);
    var fav = state.favorites.indexOf(p.id) >= 0;
    var whyHtml = r.excluded
      ? '<div class="why">' + I.help + "<p>" + esc(DAYS[ctx.day]) + "요일은 쉬는 날이라 이번 추천에서 뺐어요. (" + esc(r.why) + ")</p></div>"
      : r.reasons.map(function (x) { return '<div class="why">' + I[x.icon] + "<p>" + esc(x.text) + "</p></div>"; }).join("");

    function row(k, v) { return '<div class="kv-row"><span>' + k + "</span><span>" + v + "</span></div>"; }
    var need = function (t) { return '<span class="badge b-need">' + I.help + esc(t) + "</span>"; };
    var rev = function (t) { return '<span class="badge b-review">' + I.msg + esc(t) + "</span>"; };

    return '<header class="top"><a class="back" href="#home" aria-label="홈으로 돌아가기">' + I.back + "</a>" +
      '<button type="button" class="back" style="border:0;background:transparent;cursor:pointer" data-fav="' + p.id + '" aria-pressed="' + fav + '" aria-label="즐겨찾기">' +
      (fav ? I.starOn : I.star) + "</button></header>" +
      '<div class="hero thumb ' + thumbClass(p) + '" aria-hidden="true">' + esc(thumbText(p)) + "</div>" +
      '<section class="section" style="gap:6px;margin-top:16px"><span class="small">' + esc(p.gu + " · " + p.kind) + "</span>" +
      '<h1 style="font-size:23px;line-height:1.3">' + esc(p.name) + "</h1>" +
      '<div class="chips" style="margin-top:6px">' + chipsFor(p) + "</div></section>" +
      dogBubble(placeLine(p)) +
      '<section class="section"><div class="panel"><h2 style="font-size:17px">왜 추천했나요?</h2>' + whyHtml +
      '<p class="small">' + esc(dayWord(ctx.day) + " " + timeInfo(ctx.time).label) + " 기준이에요. 홈에서 요일·시간대를 바꾸면 이유도 바뀌어요.</p></div></section>" +
      '<section class="section"><div class="kv">' +
      row("운영시간", p.hours ? rev(p.hours + " · 자료 기준") : need("확인 필요")) +
      row("휴무", p.closedDays ? rev(closedText(p) + " · 자료 기준") : need("확인 필요")) +
      row("입장료", p.fee ? rev(p.fee) : need("확인 필요")) +
      row("크기 기준", p.bigDog ? rev(p.bigDog) : need("확인 필요")) +
      row("시간대 혼잡도", '<span class="badge b-nodata">데이터 필요</span>') +
      "</div><p class=\"note\">출처: " + esc(p.source) + ". 가기 전에 공식 안내를 한 번 더 확인해 주세요.</p></section>" +
      '<div class="actions"><a class="ghost" href="https://map.kakao.com/?q=' + encodeURIComponent(p.name) + '" target="_blank" rel="noopener">카카오맵에서 보기</a>' +
      '<button type="button" class="cta" data-alarm-here="1" style="min-height:52px;font-size:15px">이 시간에 알림 받기</button></div>';
  }

  /* ---------- 화면: 지도(구별 목록) ---------- */
  var mapGu = "전체";
  function viewMap() {
    var counts = {};
    GUS.forEach(function (g) { counts[g] = PLACES.filter(function (p) { return p.gu === g; }).length; });
    var chips = ["전체"].concat(GUS).map(function (g) {
      var n = g === "전체" ? PLACES.length : counts[g];
      return '<button type="button" class="seg" data-gu="' + g + '" aria-pressed="' + (mapGu === g) + '">' + g + "<small>" + n + "곳</small></button>";
    }).join("");
    var list = PLACES.filter(function (p) { return mapGu === "전체" || p.gu === mapGu; });
    var items = list.map(function (p) {
      return '<a class="list-item" href="#place-' + p.id + '"><div class="thumb ' + thumbClass(p) + '" aria-hidden="true">' + esc(thumbText(p)) + "</div>" +
        '<div style="flex:1;min-width:0"><h3>' + esc(p.name) + '</h3><span class="small">' + esc(p.gu + " · " + p.kind) + "</span></div>" + I.chev + "</a>";
    }).join("");
    if (!items) items = '<div class="empty">' + esc(mapGu) + " 장소는 아직 모으지 못했어요. (데이터 필요)</div>";
    return '<header class="top"><h1 class="logo">지도</h1></header>' +
      '<section class="section"><p class="small">광주 5개 구 반려견 동반 장소 ' + PLACES.length + "곳 (팀 장소 조사 기준). 지도 화면은 다음 단계에서 붙여요.</p>" +
      '<div class="gu-grid" role="group" aria-label="구 고르기">' + chips + "</div>" +
      '<div class="cards">' + items + "</div></section>";
  }

  /* ---------- 화면: 우리 아이 ---------- */
  function viewPet() {
    var pr = state.profile;
    function radio(v, label) {
      return '<label class="check"><input type="radio" name="size" value="' + v + '"' + (pr.size === v ? " checked" : "") + ">" + label + "</label>";
    }
    return '<header class="top"><h1 class="logo">우리 아이</h1></header>' +
      dogBubble(nick() + ", 나에 대해 알려주면 나한테 맞는 시간에 가고싶멍 " + pick(EMOJI)) +
      '<form class="section" id="petForm" novalidate>' +
      '<div class="field"><label for="owner">주인 닉네임</label>' +
      '<input class="input" id="owner" name="owner" maxlength="12" value="' + esc(pr.owner) + '" placeholder="' + esc(pr.randomNick) + '">' +
      '<span class="hint">비워 두면 랜덤 닉네임 “' + esc(pr.randomNick) + '”으로 불러요. <button type="button" id="reroll" style="border:0;background:none;color:var(--accent-text);font-weight:700;cursor:pointer;min-height:32px">다른 닉네임</button></span></div>' +
      '<div class="field"><label for="dog">반려견 이름</label><input class="input" id="dog" name="dog" maxlength="10" value="' + esc(pr.dog) + '" placeholder="예: 보리"></div>' +
      '<fieldset class="field" style="border:0;padding:0;margin:0"><legend class="label" style="margin-bottom:6px;font-size:14px;font-weight:700">크기</legend>' +
      '<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px">' + radio("small", "소형") + radio("medium", "중형") + radio("large", "대형") + "</div></fieldset>" +
      '<div class="field"><span class="label">체질</span>' +
      '<label class="check"><input type="checkbox" name="heat"' + (pr.heat ? " checked" : "") + ">더위를 잘 타요</label>" +
      '<label class="check"><input type="checkbox" name="cold"' + (pr.cold ? " checked" : "") + ">추위를 잘 타요</label></div>" +
      '<button type="submit" class="cta">저장하기</button>' +
      '<p class="note">입력한 정보는 이 기기 브라우저에만 저장돼요. 서버로 보내지 않아요.</p></form>';
  }

  /* ---------- 화면: 알림 ---------- */
  function viewAlarm() {
    var a = state.alarm;
    var opts = [];
    for (var h = 7; h <= 21; h++) {
      var v = String(h).padStart(2, "0") + ":00";
      opts.push('<option value="' + v + '"' + (a.time === v ? " selected" : "") + ">" + (h < 12 ? "오전 " + h : "오후 " + (h === 12 ? 12 : h - 12)) + "시</option>");
    }
    return '<header class="top"><h1 class="logo">알림</h1></header>' +
      '<section class="section">' +
      '<div class="switch-row"><div><h2 style="font-size:16px">나들이 알림</h2><p class="small">하루 1번, 고른 시간에만 와요</p></div>' +
      '<button type="button" class="switch" role="switch" id="alarmSwitch" aria-checked="' + a.on + '" aria-label="나들이 알림"></button></div>' +
      '<div class="field"><label for="alarmTime">받을 시간</label><select class="input" id="alarmTime"' + (a.on ? "" : " disabled") + ">" + opts.join("") + "</select></div>" +
      '<div class="field"><span class="label">이렇게 와요 (미리보기)</span>' +
      '<div class="bubble" style="border-radius:16px"><p style="font-size:17px">' + esc(alarmLine()) + "</p></div></div>" +
      '<p class="note">켜기와 끄기 모두 스위치 한 번이에요. 이 프로토타입은 실제 휴대폰 알림을 보내지 않아요.</p></section>';
  }

  /* ---------- 라우터 ---------- */
  var view = document.getElementById("view");
  function route() {
    // claude.ai 페이지는 #home, #place-3 처럼 단순한 #이름만 넘겨 준다
    var h = location.hash.replace(/^#\/?/, "") || "home";
    var parts = h.split(/[-\/]/);
    var tab = parts[0];
    var html;
    if (tab === "place") html = viewPlace(parts[1]);
    else if (tab === "map") html = viewMap();
    else if (tab === "pet") html = viewPet();
    else if (tab === "alarm") html = viewAlarm();
    else { tab = "home"; html = viewHome(); }
    view.innerHTML = html;
    var active = tab === "place" ? "home" : tab;
    document.querySelectorAll(".tabbar a").forEach(function (a) {
      if (a.dataset.tab === active) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    document.title = { home: "멍데이트", place: "장소 상세 · 멍데이트", map: "지도 · 멍데이트", pet: "우리 아이 · 멍데이트", alarm: "알림 · 멍데이트" }[tab];
  }
  function render() {
    var y = window.scrollY;
    route();
    window.scrollTo(0, y);
  }
  window.addEventListener("hashchange", function () { route(); window.scrollTo(0, 0); view.focus({ preventScroll: true }); });

  function toast(msg) {
    var old = document.querySelector(".toast"); if (old) old.remove();
    var t = document.createElement("div");
    t.className = "toast"; t.setAttribute("role", "status"); t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 2200);
  }

  /* ---------- 이벤트 ---------- */
  document.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.day != null) { state.day = Number(b.dataset.day); render(); return; }
    if (b.dataset.time) { state.time = b.dataset.time; render(); return; }
    if (b.dataset.gu) { mapGu = b.dataset.gu; render(); return; }
    if (b.dataset.fav) {
      var id = Number(b.dataset.fav), i = state.favorites.indexOf(id);
      if (i >= 0) { state.favorites.splice(i, 1); toast("즐겨찾기에서 뺐어요"); }
      else { state.favorites.push(id); toast("즐겨찾기에 넣었어요"); }
      persist(); render(); return;
    }
    if (b.dataset.alarmHere) {
      state.alarm.on = true;
      var hh = timeInfo(state.time).hour - 1;
      state.alarm.time = String(hh).padStart(2, "0") + ":00";
      persist(); location.hash = "#alarm"; toast("나들이 1시간 전에 알려줄게요"); return;
    }
    if (b.id === "alarmSwitch") {
      state.alarm.on = !state.alarm.on; persist(); render();
      toast(state.alarm.on ? "알림을 켰어요" : "알림을 껐어요"); return;
    }
    if (b.id === "reroll") {
      var cur = state.profile.randomNick, next = cur;
      while (next === cur) next = pick(RANDOM_NICKS);
      state.profile.randomNick = next; persist(); render(); return;
    }
  });

  document.addEventListener("change", function (e) {
    if (e.target.id === "wov") { state.weatherOverride = e.target.value; render(); }
    if (e.target.id === "alarmTime") { state.alarm.time = e.target.value; persist(); toast("알림 시간을 바꿨어요"); }
  });

  document.addEventListener("submit", function (e) {
    if (e.target.id !== "petForm") return;
    e.preventDefault();
    var f = e.target;
    state.profile.owner = f.owner.value.trim();
    state.profile.dog = f.dog.value.trim();
    state.profile.size = (f.querySelector("input[name=size]:checked") || {}).value || "medium";
    state.profile.heat = f.heat.checked;
    state.profile.cold = f.cold.checked;
    persist(); render(); toast("저장했어요. 추천에 바로 반영돼요");
  });

  if (!location.hash) location.hash = "#home";
  route();
  fetchForecast();
})();
