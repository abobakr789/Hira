/* حراء · متابعة العرض على جهاز الطالب
   يُحقن في عرض المعلم حين يُفتح داخل صفحة الطالب في الحصة المباشرة:
   يُخفي أدوات المعلم وملاحظاته، ويمنع التنقّل، ويتبع شريحة المعلم وعناصرها الظاهرة. */
(function R() {
  "use strict";
  /* ينتظر اكتمال حقن شرائح العمق (deepen.js) كي لا يحسب 9 شرائح فقط */
  if (window.HIRAA_DEEP && !window.__booted && (R.n = (R.n || 0) + 1) < 60) { setTimeout(R, 200); return; }
  var W = window, D = document;
  if (W.__follow) return;
  var ev = function (s) { try { return W.eval(s); } catch (e) { return undefined; } };
  var css = D.createElement("style");
  /* الإجابة النموذجية وزرّها ومؤقّت التفكير للمعلم وحده */
  css.textContent = "#tb,.pop,#notes,aside,#nP,#nN,#att,#pg,#hbTip,.ansp,.ansbtn,.thk,.cmp{display:none!important}html.fwAns .sl.on .ansp{display:block!important;opacity:1!important;transform:none!important}#wrap{top:0!important;bottom:0!important}" +
    "#fwBlack{position:fixed;inset:0;z-index:50;display:none;align-items:center;justify-content:center;background:#05080E;color:rgba(255,255,255,.55);font:700 28px Alexandria,system-ui,-apple-system,sans-serif;text-align:center;padding:20px}#fwBlack.on{display:flex}";
  D.head.appendChild(css);
  var EN = (D.documentElement.lang || "").indexOf("en") === 0, MSG_LOOK = EN ? "👀 Look at your teacher" : "👀 انظر إلى معلمك", MSG_TCH = EN ? "📊 Your teacher is reviewing the results" : "📊 معلمك يراجع النتائج";
  var black = D.createElement("div"); black.id = "fwBlack"; black.textContent = MSG_LOOK; D.body.appendChild(black);
  var block = function (e) { e.stopPropagation(); e.stopImmediatePropagation(); if (e.cancelable) e.preventDefault(); };
  ["keydown", "keyup", "keypress", "wheel"].forEach(function (t) { W.addEventListener(t, block, { capture: true, passive: false }); });
  var pass = false;
  D.addEventListener("click", function (e) { if (pass) return; if (e.target.closest && e.target.closest("a[href^='http'],video,audio")) return; block(e); }, true);
  /* ملء إطار الطالب كله بالشريحة (دالة العرض الأصلية تحجز مكان شريط المعلم) */
  var fit2 = function () { var st = D.getElementById("stage"); if (!st) return; var w = innerWidth, h = innerHeight, k = Math.min(w / 1920, h / 1080); st.style.transform = "translate(" + (w - 1920 * k) / 2 + "px," + (h - 1080 * k) / 2 + "px) scale(" + k + ")"; };
  W.addEventListener("resize", function () { setTimeout(fit2, 0); }); fit2();
  var SL = [].slice.call(D.querySelectorAll("#stage > .sl"));
  var cur = function () { var m = ((D.getElementById("pg") || {}).textContent || "").match(/(\d+)\s*\/\s*(\d+)/); if (m) return +m[1] - 1; var k = SL.findIndex(function (s) { return s.classList.contains("on"); }); return k < 0 ? 0 : k; };
  var builds = function (s) { return [].slice.call(s.querySelectorAll("[data-build-in]")).sort(function (a, c) { return (parseInt((a.dataset.buildIn || "").split(" ")[1], 10) || 0) - (parseInt((c.dataset.buildIn || "").split(" ")[1], 10) || 0); }); };
  /* نمط العمل وإشارة الصوت من المعلم */
  var RWM = { solo: ["🧍", EN ? "On your own" : "فردي", "#1E6BC2"], pair: ["👫", EN ? "In pairs" : "ثنائي", "#7C3AED"], group: ["👥", EN ? "In groups" : "مجموعات", "#0B7A75"], silent: ["🤫", EN ? "Silent work" : "صمت تام", "#B91C1C"], "class": ["💬", EN ? "Class talk" : "نقاش الصف", "#B8860B"] };
  var RWS = [["🔴", EN ? "Silence" : "صمت", "#D64545"], ["🟠", EN ? "Whisper" : "همس", "#E8833A"], ["🟡", EN ? "Quiet talk" : "حوار هادئ", "#E6B325"], ["🟢", EN ? "Class voice" : "صوت الصف", "#2E9E5B"]];
  var rwEl = D.createElement("div"); rwEl.id = "fwRW"; rwEl.style.cssText = "position:fixed;top:10px;inset-inline-start:10px;z-index:49;display:none;gap:8px;flex-wrap:wrap;font:800 22px/1.2 Alexandria,system-ui,-apple-system,sans-serif;pointer-events:none"; D.body.appendChild(rwEl);
  var rwKey = "";
  var rwShow = function (r) {
    var m = r && RWM[r.m], s = r && r.s >= 0 ? RWS[r.s] : null, key = r ? r.m + "|" + r.s : "";
    if (key === rwKey) return; rwKey = key;
    var chip = function (c, bg, dark) { return '<div style="display:flex;gap:8px;align-items:center;border-radius:16px;padding:6px 14px;color:' + (dark ? "#1B1405" : "#fff") + ";background:" + bg + ';box-shadow:0 6px 16px rgba(0,0,0,.35);border:2px solid rgba(255,255,255,.4)"><span style="font-size:28px">' + c[0] + "</span>" + c[1] + "</div>"; };
    rwEl.innerHTML = (m ? chip(m, m[2]) : "") + (s ? chip(s, s[2], r.s === 2) : ""); rwEl.style.display = m || s ? "flex" : "none";
  };
  /* نصّ الشريحة بخطّ كبير تحت الإطار على الهاتف (لعروض .lz): الشريحة المصغَّرة لا تُقرأ على شاشة ضيّقة.
     لا يظهر فيه ما هو مخفيّ عن الطالب: عناصر لم تُكشف بعد، ولا الإجابة النموذجية، ولا شرائح المعلم. */
  var txtKey = null, txtTimer = 0;
  var txtBox = function () {
    var fe = W.frameElement, host = fe && fe.closest && fe.closest(".dp-slide"); if (!host) return null;
    var P = host.ownerDocument, box = host.querySelector(".fw-text");
    if (box && box.__win === W) return box;
    if (box) box.remove();
    if (!P.getElementById("fwTextCss")) {
      var st = P.createElement("style"); st.id = "fwTextCss";
      st.textContent = ".fw-text{display:none;margin-top:8px;border-radius:16px;background:#fff;color:#1B2333;box-shadow:0 4px 14px rgba(0,0,0,.14);overflow:hidden}.fw-bar{display:flex;gap:6px;align-items:center;padding:6px 10px;border-bottom:1px solid #E3E8EF;font-weight:800}.fw-bar span{flex:1}.fw-bar button{min-width:44px;min-height:40px;border:1px solid #C9D3E0;border-radius:12px;background:#F4F7FB;color:#1B2333;font:800 18px inherit;cursor:pointer}.fw-body{max-height:46vh;overflow:auto;padding:10px 14px;font-size:var(--fw,22px);line-height:2;overflow-wrap:anywhere}.fw-body p{margin:0 0 .5em}@media (max-width:699px){.fw-text.on{display:block}}.dp-slide.full .fw-text{display:none}";
      P.head.appendChild(st);
    }
    if (!P.getElementById("fwFonts")) {
      var faces = [];
      [].forEach.call(D.styleSheets, function (sh) { try { [].forEach.call(sh.cssRules, function (r) { if (r.constructor.name === "CSSFontFaceRule") faces.push(r.cssText.replace(/url\("?([^")]+)"?\)/g, function (m, u) { return 'url("' + new URL(u, sh.href || D.baseURI).href + '")'; })); }); } catch (e) {} });
      if (faces.length) { var fs = P.createElement("style"); fs.id = "fwFonts"; fs.textContent = faces.join(""); P.head.appendChild(fs); }
    }
    box = P.createElement("div"); box.className = "fw-text"; box.__win = W;
    box.innerHTML = '<div class="fw-bar"><span>' + (EN ? "Slide text" : "نصّ الشريحة") + '</span><button type="button" data-d="-2" aria-label="' + (EN ? "Smaller text" : "تصغير الخط") + '">أ−</button><button type="button" data-d="2" aria-label="' + (EN ? "Larger text" : "تكبير الخط") + '">أ+</button></div><div class="fw-body"></div>';
    var size = 22; try { size = +P.defaultView.sessionStorage.getItem("fw-size") || 22; } catch (e) {}
    box.style.setProperty("--fw", size + "px");
    box.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; size = Math.max(18, Math.min(34, size + +b.dataset.d)); box.style.setProperty("--fw", size + "px"); try { P.defaultView.sessionStorage.setItem("fw-size", size); } catch (x) {} });
    host.appendChild(box); txtKey = null;
    return box;
  };
  var gone = function (e) { if (e.classList.contains("hid") || /^(BUTTON|IMG|SVG|ASIDE|SCRIPT|STYLE)$/i.test(e.tagName)) return true; var c = getComputedStyle(e); return c.display === "none" || c.visibility === "hidden"; };
  var isBlock = function (e) { var d = getComputedStyle(e).display; return d.indexOf("inline") !== 0 && d !== "contents"; };
  var copy = function (from, to, P) {
    [].forEach.call(from.childNodes, function (n) {
      if (n.nodeType === 3) to.appendChild(P.createTextNode(n.nodeValue));
      else if (n.nodeType === 1) {
        if (n.tagName === "BR") { to.appendChild(P.createElement("br")); return; }
        if (gone(n)) return;
        var c = getComputedStyle(n), sp = P.createElement("span"), rgb = (c.color.match(/\d+/g) || [0, 0, 0]).map(Number);
        sp.style.fontFamily = c.fontFamily; if (rgb[0] + rgb[1] + rgb[2] < 560) sp.style.color = c.color; if (+c.fontWeight >= 600) sp.style.fontWeight = c.fontWeight;
        copy(n, sp, P); to.appendChild(sp);
      }
    });
  };
  var walk = function (el, out, P) {
    if (gone(el)) return;
    /* بعد كشف الإجابة يظهر الخيار الصحيح معلَّمًا، كما يظهر في الشريحة */
    if (el.classList.contains("ok") && el.closest(".sl").querySelector(".ansx:not(.hid)")) { var m = P.createElement("p"); m.textContent = EN ? "✅ Correct answer:" : "✅ الإجابة الصحيحة:"; m.style.color = "#2E7D4F"; out.appendChild(m); }
    if ([].some.call(el.children, function (c) { return !gone(c) && isBlock(c); })) {
      [].forEach.call(el.childNodes, function (n) {
        if (n.nodeType === 1) walk(n, out, P);
        else if (n.nodeType === 3 && n.nodeValue.trim()) { var t = P.createElement("p"); t.textContent = n.nodeValue; out.appendChild(t); }
      });
      return;
    }
    var p = P.createElement("p"); p.style.fontFamily = getComputedStyle(el).fontFamily; copy(el, p, P);
    if (p.textContent.trim()) out.appendChild(p);
  };
  var txtShow = function (k, hide) {
    var box = txtBox(); if (!box) return;
    var s = SL[k], lz = s && s.querySelector(".lz"), P = box.ownerDocument, body = P.createElement("div");
    if (lz && !hide) { var h = s.querySelector("h2"); if (h) walk(h, body, P); walk(lz, body, P); }
    if (lz) box.dir = getComputedStyle(lz).direction;
    box.classList.toggle("on", !!body.textContent.trim());
    var key = k + "|" + body.innerHTML; if (key === txtKey) return; var same = txtKey !== null && txtKey.split("|")[0] === String(k); txtKey = key;
    var to = box.querySelector(".fw-body"), y = to.scrollTop; to.innerHTML = body.innerHTML; to.scrollTop = same ? y : 0;
  };
  /* أزرار «الإجابة النموذجية» في عروض العربية والدراسات والسنع: لا تعمل عند الطالب فتُخفى، وإجابتها تظهر حين يأذن المعلم («أظهر الإجابة على أجهزة الطلاب») كما في التربية الإسلامية */
  var bare = function (s) { return String(s || "").replace(/[\u064b-\u0652\u0670]/g, ""); }, shownA = {};
  var ansB = function (s) { return !s || s.querySelector(".ansp") ? [] : [].filter.call(s.querySelectorAll("button"), function (b) { return /الإجابة النموذجية|اجابة نموذجية|إجابة نموذجية|model answer/i.test(bare(b.textContent)); }); };
  SL.forEach(function (s) { [].forEach.call(s.querySelectorAll("button"), function (b) { if (/الإجابة النموذجية|إجابة نموذجية|model answer|ابدأ المؤقت|start (the )?timer/i.test(bare(b.textContent))) b.style.setProperty("display", "none", "important"); }); });
  var ansSync = function (k, on) {
    var hit = function (L) { pass = true; try { L.forEach(function (b) { b.click(); b.style.setProperty("display", "none", "important"); }); } finally { pass = false; } };
    Object.keys(shownA).forEach(function (i) { if (shownA[i] && (+i !== k || !on)) { hit(shownA[i].filter(function (b) { return !b.classList.contains("mdl"); })); shownA[i] = null; } });
    if (on && !shownA[k]) { var L = ansB(SL[k]); if (L.length) { shownA[k] = L; hit(L); } }
  };
  W.__follow = function (p) {
    if (!p) return;
    var k = Math.max(0, Math.min(SL.length - 1, +p.k || 0));
    /* شرائح المعلم (رصد نتائج الخروج) لا تظهر للطالب */
    var tch = !!(SL[k] && SL[k].querySelector("[data-tally]"));
    black.textContent = tch && !p.black ? MSG_TCH : MSG_LOOK; black.classList.toggle("on", !!p.black || tch);
    D.documentElement.classList.toggle("fwAns", !!p.ans && !tch);
    rwShow(p.rw);

    if (cur() !== k) { if (typeof W.show === "function") W.show(k); else ev("show(" + k + ")"); }
    var bl = builds(SL[k]), b = Math.max(0, Math.min(bl.length, +p.b || 0));
    bl.forEach(function (e, j) { e.classList.toggle("hid", j >= b); });
    ev("b=" + b); fit2(); ansSync(k, !!p.ans && !tch);
    clearTimeout(txtTimer); txtTimer = setTimeout(function () { txtShow(k, !!p.black || tch); }, 120);
  };
  if (W.__followPending) W.__follow(W.__followPending);
})();

/* أيقونات حراء الخطية بدل الرموز التعبيرية في واجهة الشريط فقط (hbar-hic.js يُولَّد من hic.js، ولا يمسّ الشرائح) */
(function () {
  try {
    if (window.__hbHic) return; window.__hbHic = 1;
    var cs = document.currentScript, src = cs && cs.src ? cs.src.replace(/follow\.js(\?.*)?$/, "hbar-hic.js") : "/hiraa/presenter/hbar-hic.js";
    if (!/\?v=/.test(src)) src += "?v=20261223q";
    var s = document.createElement("script"); s.src = src; s.defer = true; document.head.appendChild(s);
  } catch (e) {}
})();
