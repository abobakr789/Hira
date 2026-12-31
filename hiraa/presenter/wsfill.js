/* حراء · الإجابة على ورقة العمل في المنصة (25 ديسمبر 2026)
   يُحقن في صفحة ورقة العمل نفسها داخل إطار المنصة، فتصير فراغاتها حقولًا يجيب فيها الطالب، ويكتب المعلم ملاحظته تحت كل سؤال.
   لا يغيّر ملف الورقة ولا نسخة الطباعة. المفاتيح: "رقم الصفحة.رقم السؤال"، والقيم قائمة مرتّبة بحقول السؤال. */
(function () {
  "use strict";
  var W = window, D = document; if (W.__ws) return;
  var EN = (D.documentElement.lang || "").toLowerCase().indexOf("en") === 0 || D.documentElement.dir === "ltr" || D.body.dir === "ltr", T = function (a, e) { return EN ? e : a; };
  var $ = function (s, r) { return [].slice.call((r || D).querySelectorAll(s)); };
  var el = function (t, c, h) { var x = D.createElement(t); if (c) x.className = c; if (h != null) x.innerHTML = h; return x; };
  var txt = function (e) { return (e ? e.textContent : "").replace(/\s+/g, " ").trim(); };
  var blank = function (e) { return !txt(e).replace(/[.…_\s]/g, "") && !e.querySelector("img,svg,input,textarea"); };
  var pic = function (e) { return "svg:" + [].map.call(e.querySelectorAll("svg,img"), function (g) { return g.tagName === "IMG" ? (g.getAttribute("src") || "").slice(-60) : g.innerHTML.replace(/\s+/g, ""); }).join("|"); };
  var lab1 = function (e) { var c = e.cloneNode(true); [].forEach.call(c.querySelectorAll("svg"), function (g) { g.remove(); }); return txt(c) || pic(e); };
  var ring = function (e) { return /^[◯○☐□]$/.test(txt(e)); };
  var Q = {}, ORDER = [], locked = false, mode = "fill", onChange = function () {};
  var css = el("style"); css.id = "wsf-css";
  css.textContent = [
    "@media screen{html,body{background:#EFF8FF}.page{height:auto!important;min-height:0!important;overflow:visible!important}.fit{zoom:1!important;transform:none!important}.nm,.pb{display:none!important}.self{position:static!important;margin-top:14px;flex-wrap:wrap;gap:8px 16px}.self .wo{padding:4px 12px}.pg{width:auto!important;max-width:210mm;height:auto!important;min-height:0!important;overflow:visible!important}.pg .ft{position:static!important;margin-top:12px}.task .mt{gap:52px}.task .mt .c{flex:1 1 0;min-width:0}.task .mt .c .row{padding:4px 6px}.faces{flex-wrap:wrap;gap:8px 14px!important}.faces .wo{padding:4px 14px;font-size:15px}}",
    ".wf{font:inherit;color:#0D4C8C;background:#F3FAFF;border:1.6px solid #9CC7EE;border-radius:8px;box-sizing:border-box}",
    ".wf:focus{outline:3px solid #BFE0FF;border-color:#1266BB}",
    "textarea.wf{display:block;width:100%;padding:8px 12px;line-height:1.7;resize:vertical;margin:5px 0}td>textarea.wf{margin:0;min-height:60px}",
    "input.wf{padding:3px 10px;min-height:34px;max-width:100%}select.wf{padding:3px 6px;min-height:36px;min-width:58px}",
    ".wo{cursor:pointer;border-radius:8px}.wo:hover{background:#EAF5FF}.wo:focus-visible{outline:3px solid #2F9BF0;outline-offset:1px}",
    ".wo.on{background:#1266BB!important;color:#fff!important;border-color:#1266BB!important}.wo.on *{color:#fff!important}.wo.pic.on,.wo.wp.on{background:#DCEEFF!important;box-shadow:0 0 0 3px #1266BB}.wo.pic.on *,.wo.wp.on *{color:inherit!important}",
    ".wtk{cursor:pointer;text-align:center!important;font-size:19px;font-weight:700;color:#1266BB}.wtk:hover{background:#EAF5FF}",
    ".wn{display:inline-flex;min-width:22px;height:22px;align-items:center;justify-content:center;border-radius:50%;background:#1266BB;color:#fff;font-size:12px;margin-inline-end:7px}",
    ".wmt{position:relative}.wmt .dot{cursor:pointer}.wmt .c>div{cursor:pointer;border-radius:10px}.wmt .c>div.sel{box-shadow:0 0 0 3px #2F9BF0}.wmt>svg.wl{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible}",
    ".wdr{position:relative;touch-action:none}.wdr canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:crosshair;border-radius:inherit}.wdt{display:flex;gap:7px;align-items:center;margin:5px 0;flex-wrap:wrap}.wdt button{width:32px;height:32px;border-radius:50%;border:3px solid #fff;box-shadow:0 0 0 1.5px #9CC7EE;cursor:pointer;padding:0}.wdt button.on{box-shadow:0 0 0 3px #1266BB}.wdt button.tx{width:auto;border-radius:16px;padding:0 14px;background:#fff;color:#0D4C8C;font:inherit;font-size:13px;border-width:0}",
    ".wsfb{margin:10px 0 4px;border:1.6px solid #9CC7EE;border-radius:12px;background:#F3FAFF;padding:10px 14px;font-size:14px;line-height:1.7;color:#14304D;break-inside:avoid}.wsfb b.h{color:#0D4C8C}",
    ".wsfb .mk{display:inline-flex;gap:6px;flex-wrap:wrap;margin-inline-end:8px;font-size:inherit}.wsfb .mk button{font:inherit;font-size:13px;padding:5px 13px;border-radius:18px;border:1.6px solid #CFE1F2;background:#fff;color:#14304D;cursor:pointer}.wsfb .mk button.on[data-m='2']{background:#1E7A4C;border-color:#1E7A4C;color:#fff}.wsfb .mk button.on[data-m='1']{background:#B26A00;border-color:#B26A00;color:#fff}.wsfb .mk button.on[data-m='0']{background:#B3261E;border-color:#B3261E;color:#fff}",
    ".wsfb .tag{display:inline-block;padding:2px 12px;border-radius:14px;color:#fff;font-size:13px}.wsfb .m2{background:#1E7A4C}.wsfb .m1{background:#B26A00}.wsfb .m0{background:#B3261E}",
    ".wsfb .sg{display:inline-block;color:#4C6178;font-size:12.5px}.wsfb .sg[hidden]{display:none}.wsfb .sg.lk{background:#FFF3DC;color:#7A4A00;border-radius:10px;padding:1px 10px}.wsfb .ky{margin-top:4px;color:#4C6178}.wsfb .ky summary{cursor:pointer;font-size:13px}.wsfb .was{border-inline-start:4px solid #9CC7EE;padding:2px 12px;margin:6px 0;color:#4C6178}.wsfb .re{background:#fff;border:1.4px solid #CFE1F2;border-radius:10px;padding:5px 12px;margin:6px 0}",
    "body.wlock .wo,body.wlock .wtk,body.wlock .wmt .c>div{cursor:default}body.wlock .wdt{display:none}body.wlock .wf:disabled{opacity:1;color:#0D4C8C;-webkit-text-fill-color:#0D4C8C}",
    "@media screen and (max-width:740px){.page:has(.fit){width:auto!important;height:auto!important;margin:0 0 12px!important;overflow:visible!important}.page .fit{padding:10px!important;transform:none!important;width:auto!important}.page:has(.fit) .self{position:static!important;flex-wrap:wrap;gap:6px 14px;padding:8px 10px}.fit .hd,.fit .hd>div,.fit .strip,.fit .nm{flex-wrap:wrap;gap:6px 10px}.fit .hd .t{font-size:17pt}.fit .strip>*{flex:1 1 130px;min-width:0}.fit .row:has(>.pics,>.th){flex-wrap:wrap}.fit .row:has(>.pics,>.th)>.s{flex:1 1 100%}.fit .mt{gap:14px}.fit .mt .c{min-width:0}.fit .mt .c div{min-width:0;overflow-wrap:anywhere}.fit table{font-size:.86em}.fit td,.fit th{overflow-wrap:break-word;padding:4px}.fit img{max-width:100%}.fit div:has(>.big){flex-wrap:wrap;justify-content:center}.fit div:has(>.big)>b{flex:1 1 100%}.fit .x5hd,.fit .x5nm,.fit .tree{flex-wrap:wrap;gap:6px 10px}.fit .x5hd .r{max-width:100%}.fit .mt .c div{min-height:0;font-size:.8em;padding:6px 6px;gap:5px}.act .g3{grid-template-columns:1fr!important}.fit .x5s>div{grid-template-columns:1fr!important}.fit .x5s>div>div{flex-wrap:wrap}.fit .x5s>div>div>span{flex:1 1 40%}.page .mt:has(>i){grid-template-columns:minmax(0,1fr) 14px minmax(0,1fr)}.page .mt:has(>i)>div{min-width:0;padding:4px 6px;gap:4px;overflow-wrap:break-word;font-size:.8em}.page .mt:has(>i)>div img{max-width:30px;height:auto;flex:none}.page>.me{flex-wrap:wrap;gap:6px 14px}.page .hd:has(>.hr){flex-wrap:wrap;gap:6px 10px}.page .hd>.hr{flex-wrap:wrap;max-width:100%}.page .mt.wmt>.c{min-width:0;flex:1 1 0}.page .mt.wmt{gap:22px}.page .mt.wmt>.c>div{height:auto!important;flex:1 0 auto!important;padding:4px 7px;gap:4px;font-size:.8em}.page .mt.wmt>.c *{min-width:0;overflow-wrap:break-word}.page .mt.wmt>.c img,.page .mt.wmt>.c svg:not(.solo){max-width:30px;height:auto;flex:none}.page .mt.wmt>.c img:only-child{max-width:54px}.page .bank{flex-wrap:wrap}.page .bank>*{white-space:normal;max-width:100%}.page .st:has(.wf){display:block}.page svg[viewBox][style*='width:1'][style*='mm']{max-width:100%;height:auto!important}.page .qh:has(>.wf){flex-wrap:wrap}.page .qh>.wf{max-width:100%}.page .q div[style*='mm;margin'],.page>div[style*='mm;margin'],.page .q table.fx{max-width:100%}}" +
    "@media screen and (max-width:740px){.page:not(:has(.fit)){width:auto!important;margin:0 0 12px!important}.page:not(:has(.fit)) .opts{flex-wrap:wrap!important}.page:not(:has(.fit)) .row{flex-wrap:wrap}.page:not(:has(.fit)) .row .opts{flex:0 1 auto!important;max-width:100%;gap:6px!important}.page:not(:has(.fit)) .row .opts span{min-width:56px!important}#biT{font-size:14px!important;padding:8px 12px!important}body:has(#biT){padding-top:44px!important}.pg{padding:12px 10px!important;margin:0 0 12px!important}.task{padding:8px!important}.task .mt{gap:34px}.task .mt .c .row{flex-direction:column;align-items:flex-start;gap:4px}.task .mt .row span{font-size:26px!important}.task .mt .row svg,.task .mt .row img{width:34px!important;height:34px!important}.task .mt .row b,.task .mt .chip{font-size:14px!important}.task .mt .chip{padding:4px 10px}.task table{display:block;overflow-x:auto}.wf{font-size:16px!important}.q table{display:block;overflow-x:auto}.o4,.opts{grid-template-columns:1fr!important}.wo{min-height:40px}}"
  ].join("\n");
  D.head.appendChild(css);

  var changed = function (k) { if (!locked) onChange(k); };
  var press = function (e, fn) { e.tabIndex = 0; e.setAttribute("role", "button"); e.addEventListener("click", function () { if (!locked) fn(); }); e.addEventListener("keydown", function (v) { if ((v.key === "Enter" || v.key === " ") && !locked) { v.preventDefault(); fn(); } }); };
  /* كل حقل: get() قيمة قابلة للحفظ أو null، set(v)، say(v) نصّها للتقرير، lock(b) */
  var choice = function (k, items, many, label, cls) {
    var on = [], paint = function () { items.forEach(function (x, i) { var y = on.indexOf(i) >= 0; x.classList.toggle("on", y); x.setAttribute("aria-pressed", String(y)); }); };
    items.forEach(function (x, i) { x.classList.add("wo"); if (cls) x.classList.add(cls); press(x, function () { var p = on.indexOf(i); if (many) { if (p >= 0) on.splice(p, 1); else { on.push(i); if (on.length > many) on.shift(); } } else on = p >= 0 ? [] : [i]; paint(); changed(k); }); });
    var O = items.map(function (x) { return lab1(x); }), val = function (i) { return /^svg:/.test(O[i]) ? i : O[i]; }, idx = function (v) { return typeof v === "number" ? v : O.indexOf(v); };   /* تُحفظ الإجابة بنصها، فلا يغيّرها ترتيب الخيارات */
    return { m: { t: "choice", many: many || 0, o: O }, get: function () { return on.length ? on.map(val) : null; }, set: function (v) { on = Array.isArray(v) ? v.map(idx).filter(function (i) { return i >= 0 && i < items.length; }) : []; paint(); }, say: function (v) { return (v || []).map(function (x) { var i = idx(x); return i < 0 ? String(x) : label(items[i], i); }).join("، "); } };
  };
  var input = function (k, e) { e.classList.add("wf"); e.addEventListener("input", function () { changed(k); }); return { get: function () { return e.value.trim() ? e.value : null; }, set: function (v) { e.value = v == null ? "" : v; if (e.tagName === "TEXTAREA") { e.style.height = "auto"; if (e.scrollHeight > e.offsetHeight) e.style.height = e.scrollHeight + 6 + "px"; } }, say: function (v) { return String(v == null ? "" : v); }, lock: function (b) { e.disabled = b; } }; };
  var area = function (rows, name) { var t = el("textarea"); t.rows = rows; t.maxLength = 3000; t.setAttribute("aria-label", name || T("إجابتي", "My answer")); t.dir = "auto"; return t; };
  var line = function (w, name) { var t = el("input"); t.type = "text"; t.maxLength = 300; t.style.width = w; t.dir = "auto"; t.autocomplete = "off"; t.setAttribute("aria-label", name || T("إجابتي", "My answer")); return t; };
  var pick = function (opts, name) { var s = el("select"); s.setAttribute("aria-label", name); s.innerHTML = '<option value=""></option>' + opts.map(function (o) { return "<option>" + o + "</option>"; }).join(""); return s; };
  /* الرسم بالإصبع أو القلم: خطوط بإحداثيات من 0 إلى 1000 */
  var draw = function (k, box) {
    box.classList.add("wdr"); if (!box.offsetHeight || box.offsetHeight < 60) box.style.minHeight = "120px";
    var cv = el("canvas"), bar = el("div", "wdt"), L = [], cur = null, col = "#14304D", w = 5; box.appendChild(cv); box.parentNode.insertBefore(bar, box);
    ["#14304D", "#1266BB", "#1E7A4C", "#D9822B", "#C0392B", "#8E5BB5"].forEach(function (c, i) { var b = el("button"); b.type = "button"; b.style.background = c; b.setAttribute("aria-label", T("لون", "Colour") + " " + (i + 1)); if (!i) b.classList.add("on"); b.onclick = function () { col = c; $("button", bar).forEach(function (x) { x.classList.toggle("on", x === b); }); }; bar.appendChild(b); });
    var un = el("button", "tx", T("تراجع", "Undo")), cl = el("button", "tx", T("امسح الكل", "Clear")); un.type = cl.type = "button"; bar.appendChild(un); bar.appendChild(cl);
    var paint = function () { var r = box.getBoundingClientRect(), d = Math.min(2, W.devicePixelRatio || 1); cv.width = Math.max(1, r.width * d); cv.height = Math.max(1, r.height * d); var g = cv.getContext("2d"); g.lineCap = g.lineJoin = "round"; L.forEach(function (s) { g.strokeStyle = s.c; g.lineWidth = s.w * cv.width / 1000; g.beginPath(); for (var i = 0; i < s.p.length; i += 2) g[i ? "lineTo" : "moveTo"](s.p[i] * cv.width / 1000, s.p[i + 1] * cv.height / 1000); if (s.p.length === 2) g.lineTo(s.p[0] * cv.width / 1000 + 0.1, s.p[1] * cv.height / 1000); g.stroke(); }); };
    var at = function (e) { var r = cv.getBoundingClientRect(); return [Math.round(1000 * (e.clientX - r.left) / r.width), Math.round(1000 * (e.clientY - r.top) / r.height)]; };
    var size = function () { return L.reduce(function (a, s) { return a + s.p.length; }, 0); };
    cv.addEventListener("pointerdown", function (e) { if (locked || size() > 24000) return; e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (x) {} cur = { c: col, w: w, p: at(e) }; L.push(cur); paint(); });
    cv.addEventListener("pointermove", function (e) { if (!cur) return; var p = at(e), n = cur.p.length; if (Math.abs(p[0] - cur.p[n - 2]) + Math.abs(p[1] - cur.p[n - 1]) < 5 || size() > 24000) return; cur.p.push(p[0], p[1]); paint(); });
    var end = function () { if (cur) { cur = null; changed(k); } }; cv.addEventListener("pointerup", end); cv.addEventListener("pointercancel", end);
    un.onclick = function () { L.pop(); paint(); changed(k); }; cl.onclick = function () { L = []; paint(); changed(k); };
    if (W.ResizeObserver) new ResizeObserver(paint).observe(box);
    return { m: { t: "draw" }, get: function () { return L.length ? L : null; }, set: function (v) { L = Array.isArray(v) ? v.slice() : []; paint(); }, say: function (v) { return v && v.length ? T("(رسم)", "(drawing)") : ""; } };
  };
  var match = function (k, m) {
    var C = $(".c", m), A = [].slice.call(C[0].children), B = [].slice.call(C[1].children), P = {}, sel = null; m.classList.add("wmt");
    var sv = D.createElementNS("http://www.w3.org/2000/svg", "svg"); sv.setAttribute("class", "wl"); m.appendChild(sv);
    var mid = function (e, side) { var dt = e.querySelector(".dot"), d = dt || e, r = d.getBoundingClientRect(), o = m.getBoundingClientRect(), z = o.width / (m.offsetWidth || o.width) || 1; if (!dt && side) { var lft = C[0].getBoundingClientRect().left < C[1].getBoundingClientRect().left; return [((side === 1) === lft ? r.right + 3 - o.left : r.left - 3 - o.left) / z, (r.top + r.height / 2 - o.top) / z]; } return [(r.left + r.width / 2 - o.left) / z, (r.top + r.height / 2 - o.top) / z]; };
    var paint = function () { sv.innerHTML = Object.keys(P).map(function (a) { if (!A[a] || !B[P[a]]) return ""; var p = mid(A[a], 1), q = mid(B[P[a]], 2); return '<line x1="' + p[0] + '" y1="' + p[1] + '" x2="' + q[0] + '" y2="' + q[1] + '" stroke="#1266BB" stroke-width="3.5" stroke-linecap="round"/>'; }).join(""); A.concat(B).forEach(function (x) { x.classList.toggle("sel", !!sel && sel[1] === x); }); };
    var tap = function (side, i, x) { return function () { if (sel && sel[0] !== side) { var a = side ? sel[2] : i, b = side ? i : sel[2]; Object.keys(P).forEach(function (z) { if (P[z] === b) delete P[z]; }); P[a] = b; sel = null; changed(k); } else if (sel && sel[1] === x) sel = null; else { sel = [side, x, i]; if (!side && P[i] != null) { delete P[i]; changed(k); } } paint(); }; };
    A.forEach(function (x, i) { press(x, tap(0, i, x)); }); B.forEach(function (x, i) { press(x, tap(1, i, x)); });
    if (W.ResizeObserver) new ResizeObserver(paint).observe(m); W.addEventListener("load", paint);
    return { m: { t: "mt", a: A.map(function (x) { return lab1(x); }), b: B.map(function (x) { return lab1(x); }) }, get: function () { return Object.keys(P).length ? Object.assign({}, P) : null; }, set: function (v) { P = Object.assign({}, v || {}); sel = null; paint(); }, say: function (v) { return Object.keys(v || {}).map(function (a) { return (txt(A[a]) || T("الصورة ", "Picture ") + (+a + 1)) + " ← " + (txt(B[v[a]]) || T("الصورة ", "Picture ") + (+v[a] + 1)); }).join("؛ "); } };
  };
  /* مطابقة برقم أو حرف: قائمة صغيرة قيمتها ترتيب المعنى */
  var pair = function (k, cell, label, mean, F, marks) {
    var s = pick((marks || mean.map(function (x, j) { return j + 1; })), label); cell.innerHTML = ""; cell.appendChild(s); [].forEach.call(s.options, function (o, i) { o.value = i ? String(i) : ""; });
    var f = input(k, s); s.addEventListener("change", function () { changed(k); }); f.say = function (v) { return v ? label + " ← " + (mean[v - 1] || "") : ""; }; f.m = { t: "match", l: label, o: mean }; F.push(f);
  };
  var sel = function (k, box, opts, label, F, type) { var x = pick(opts, label), f; box.innerHTML = ""; box.appendChild(x); f = input(k, x); x.addEventListener("change", function () { changed(k); }); f.m = { t: type, l: label, o: opts }; f.say = function (v) { return v ? label + ": " + v : ""; }; F.push(f); };
  var TF = /صح ?[\/|·أ]|صواب ?[\/|·أ]|صحيح ?[\/|] ?خطأ|✓|True|False|^صح$|^صواب$/i, NUM = /الترتيب|^Order|الرقم/;
  var nz0 = function (x) { return x.replace(/[\u064b-\u065f\u0670]/g, ""); };
  var table = function (k, t, qt, F) {
    var rows = [].slice.call(t.rows), H = rows[0] && $("th", rows[0]).length ? [].slice.call(rows[0].cells) : null, body = H ? rows.slice(1) : rows;
    var name = function (r, i) { var a = i ? txt(r.cells[0]).slice(0, 90) : "", h = H && txt(H[i]).replace(/[:：؟?]+$/, ""); return a && h ? a + " (" + h + ")" : a || h || ""; };
    if (H && H.length === 3 && !txt(H[1]) && body.every(function (r) { return r.cells[1] && blank(r.cells[1]); }) && body.some(function (r) { return txt(r.cells[2]); })) {   /* أصل الكلمة بمعناها */
      H[1].style.width = "86px"; var mean = body.map(function (r) { return txt(r.cells[2]); }), lab = body.map(function (r) { return txt(r.cells[0]); });
      body.forEach(function (r, i) { r.cells[2].insertAdjacentHTML("afterbegin", '<span class="wn">' + (i + 1) + "</span>"); var s = pick(mean.map(function (x, j) { return j + 1; }), lab[i]); r.cells[1].innerHTML = ""; r.cells[1].appendChild(s); var f = input(k, s); s.addEventListener("change", function () { changed(k); }); f.say = function (v) { return v ? lab[i] + " ← " + (mean[v - 1] || "") : ""; }; f.m = { t: "match", l: lab[i], o: mean }; F.push(f); });
      return;
    }
    if (H && H.length === 3 && /^(Letter|الحرف|حرف)$/i.test(txt(H[1])) && body.every(function (r) { return r.cells.length === 3 && blank(r.cells[1]); })) {   /* المصطلح بحرف معناه */
      var ms = body.map(function (r) { return txt(r.cells[2]); }), lt = ms.map(function (x, i) { return (x.match(/^([A-Zأ-ي])\s*\)/) || [0, String(i + 1)])[1]; }), mm = ms.map(function (x) { return x.replace(/^[A-Zأ-ي]\s*\)\s*/, ""); });
      body.forEach(function (r) { pair(k, r.cells[1], txt(r.cells[0]).replace(/^\d+\)\s*/, ""), mm, F, lt); }); return;
    }
    if (!H && body.length > 1 && body.every(function (r) { return r.cells.length === 2 && !blank(r.cells[0]) && !blank(r.cells[1]); }) && /match|أصل/i.test(qt)) {   /* كلمة ومعناها بلا عمود فارغ */
      var m2 = body.map(function (r) { return txt(r.cells[1]); });
      body.forEach(function (r, i) { r.cells[1].insertAdjacentHTML("afterbegin", '<span class="wn">' + (i + 1) + "</span>"); var c = r.insertCell(1); c.style.cssText = (r.cells[0].getAttribute("style") || "") + ";width:86px;text-align:center"; pair(k, c, txt(r.cells[0]), m2, F); }); return;
    }
    if (H) $("td", t).forEach(function (c) { if (c.children.length === 1 && c.firstElementChild.classList.contains("tick") && !txt(c)) c.textContent = "◯"; });
    var rub = H && H.length > 2 && /^(سلم تقديري|Rubric)$/i.test(nz0(txt(H[0]))), two = H && H.map(function (h) { var p = txt(h).split(/\s*\/\s*/); return p.length === 2 && p[0].length < 16 && p[1].length < 16 && !TF.test(txt(h)) && /^(yes|good|bad|right|just|unjust|every|fact|correct|safe|kind|نعم|حقيقة|رأي|صواب|عدل|حسن|يجوز|واجب|حق|آمن)/i.test(nz0(p[0])) ? p : null; });
    body.forEach(function (r) {
      var C = [].slice.call(r.cells), em = C.filter(function (c) { return blank(c) || ring(c); }); if (!em.length) return;
      if (two) em = em.filter(function (c) { var z = two[c.cellIndex]; if (!z) return true; c.style.textAlign = "center"; sel(k, c, z, txt(r.cells[0]).slice(0, 90), F, "sel"); return false; });
      var narrow = function (c) { var i = c.cellIndex, s = (c.getAttribute("style") || "") + ";" + (H && H[i] ? H[i].getAttribute("style") || "" : ""), m = s.match(/width:\s*(\d+)px/); return m ? +m[1] : 999; };
      var ticks = em.filter(function (c) { return ring(c) || rub || (H && em.length > 1 && narrow(c) <= 140 && !TF.test(txt(H[c.cellIndex]))); });
      if (ticks.length > 1) {
        ticks.forEach(function (c) { c.textContent = ""; c.classList.add("wtk"); }); var on = -1, P = function () { ticks.forEach(function (c, i) { c.textContent = i === on ? "✓" : "◯"; }); }; P();
        ticks.forEach(function (c, i) { press(c, function () { on = on === i ? -1 : i; P(); changed(k); }); });
        var lead = txt(C.filter(function (c) { return ticks.indexOf(c) < 0 && txt(c); })[0]);
        F.push({ m: { t: "tick", l: lead, o: ticks.map(function (c, i) { return H ? txt(H[c.cellIndex]) : String(i + 1); }) }, get: function () { return on < 0 ? null : on; }, set: function (v) { on = v == null ? -1 : +v; P(); }, say: function (v) { return v == null ? "" : lead + ": " + (H ? txt(H[ticks[v] ? ticks[v].cellIndex : 0]) : v + 1); } });
        em = em.filter(function (c) { return ticks.indexOf(c) < 0; });
      }
      em.forEach(function (c) {
        var i = c.cellIndex, h = H ? txt(H[i]) : "", nm = name(r, i), f, x;
        if ((H && TF.test(h)) || (!H && narrow(c) <= 90 && TF.test(qt))) { x = pick(["✓", "✗"], nm); c.style.textAlign = "center"; c.innerHTML = ""; c.appendChild(x); f = input(k, x); f.m = { t: "tf", l: nm }; x.addEventListener("change", function () { changed(k); }); }
        else if (NUM.test(h) || narrow(c) <= 90) { x = line("64px", nm); c.style.textAlign = "center"; c.innerHTML = ""; c.appendChild(x); f = input(k, x); f.m = { t: "num", l: nm }; }
        else { x = area(2, nm); c.innerHTML = ""; c.appendChild(x); f = input(k, x); f.m = { t: "cell", l: nm }; }
        f.say = function (v) { return v ? (nm ? nm + ": " : "") + v : ""; }; F.push(f);
      });
    });
  };
  var build = function (k, box, F) {
    var qh = box.querySelector(".qh"), qt = txt(qh || box), many = /(إجابتين|(أختار|اختر|أحدد|حدد) (اثنين|اثنتين)|two answers|choose two|tick two)/i.test(qt) ? 2 : /(كل ما|جميع ما|all that)/i.test(qt) ? 9 : 0;
    var qb = nz0(qt);
    /* قالب الدراسات لغير الناطقين: وصل بين عمودين، ورسم يُكتب فيه إن لم يكن رسمًا */
    if (box.classList.contains("task")) {
      if (!$(".mt", box).length) $("div", box).some(function (d) { var K = [].slice.call(d.children); if (K.length === 2 && $(".row", K[0]).length > 1 && [].every.call(K[1].children, function (x) { return x.classList.contains("chip"); })) { d.classList.add("mt"); K[0].classList.add("c"); K[1].classList.add("c"); return true; } });
      if (/^\d*\s*Circle/i.test(qt)) $(".chips", box).forEach(function (c) { c.classList.add("opts"); many = 9; });
      if (!/draw|poster|design|timeline|map|diagram|picture|sketch|label|colou?r|chart|logo|badge/i.test(qt)) $(".box", box).forEach(function (b) { b.className = "ln"; b.style.cssText = ""; for (var i = 0; i < 3; i++) b.insertAdjacentHTML("afterend", '<div class="ln"></div>'); });
    }
    /* «(   )» في آخر الجملة أو أولها: حكم أو حرف أو ترتيب، و«☐ ✓ ☐ ✗» */
    var pr = $(".row", box).filter(function (r) { return /[(（]\s*[)）]/.test(txt(r)) && r.querySelector(".s"); }), bk = null;
    if (pr.length) {
      var kk = $(".k", box).map(txt).filter(function (x) { return /\|/.test(x) && /^[أ-ي]\s*\)/.test(x); })[0]; if (kk) bk = kk.split(/\s*\|\s*/).map(function (x) { return x.match(/^([أ-ي])\s*\)\s*(.*)$/); }).filter(Boolean);
      var kind = bk && /حرف/.test(qb) ? "let" : /ارقم|أرقم|رقم الاحداث|ارتب|أرتب|رتب/.test(qb) ? "ord" : /✓|✗|صح/.test(qb) ? "tf" : "";
      if (kind) pr.forEach(function (r) { var e = r.querySelector(".s"), lb = txt(e).replace(/[(（]\s*[)）]/, "").replace(/^\d+\s*[.)]\s*/, "").trim().slice(0, 120); e.innerHTML = e.innerHTML.replace(/[(（](?:\s|&nbsp;)*[)）]/, '<span class="wp1"></span>'); var h = e.querySelector(".wp1"); if (!h) return;
        if (kind === "let") pair(k, h, lb, bk.map(function (x) { return x[2]; }), F, bk.map(function (x) { return x[1]; })); else if (kind === "ord") sel(k, h, pr.map(function (x, i) { return String(i + 1); }), lb, F, "ord"); else sel(k, h, ["✓", "✗"], lb, F, "tf"); });
    }
    $(".row", box).forEach(function (r) { [].slice.call(r.children).forEach(function (e) { if (/^[☐□]\s*✓\s*[☐□]\s*✗$/.test(txt(e))) sel(k, e, ["✓", "✗"], txt(r.querySelector(".s")).slice(0, 120), F, "tf"); }); });
    $(".lv", box).forEach(function (e) { var P = txt(e).split(/\s*[☐□]\s*/).filter(Boolean).map(function (x) { return x.replace(/\s*·\s*$/, ""); }); if (P.length < 2) return; e.innerHTML = P.map(function (x) { return '<span style="display:block;padding:5px 12px;margin:4px 0;border:1.4px solid #CFE1F2"></span>'; }).join(""); $("span", e).forEach(function (x, i) { x.textContent = P[i]; }); F.push(choice(k, $("span", e), /level|مستوا/i.test(qt) ? 0 : 9, txt)); F.self = 1; });
    var seen = [], inside = function (e) { return seen.some(function (s) { return s.contains(e); }); }, afterTrace = false;
    $(".opts,.o4,.pics,.th,.mt,.box,.tree,.trace,.ln,table,.gap", box).forEach(function (e) {
      if (inside(e)) return; var c = e.classList;
      if (e.tagName === "TABLE") { seen.push(e); table(k, e, qt, F); }
      else if (c.contains("opts") || c.contains("o4")) { seen.push(e); var ch = [].slice.call(e.children).filter(txt); if (ch.length > 1) F.push(choice(k, ch, many, function (x) { return x ? txt(x) : ""; })); }
      else if (c.contains("pics")) { seen.push(e); var ro = e.closest(".row"), lb = ro ? txt(ro.querySelector(".s")) : ""; F.push(choice(k, [].slice.call(e.children), 0, function (x, i) { return (lb ? lb + " ← " : "") + T("الصورة ", "picture ") + (i + 1); }, "wp")); }
      else if (c.contains("th")) { seen.push(e); var r2 = e.closest(".row"), l2 = r2 ? txt(r2.querySelector(".s")) : ""; F.push(choice(k, [].slice.call(e.children), 0, function (x, i) { return (l2 ? l2 + " ← " : "") + (i ? T("خطأ", "false") : T("صحيح", "true")); }, "wp")); }
      else if (c.contains("mt")) { seen.push(e); if ($(".c", e).length === 2) F.push(match(k, e)); }
      else if (c.contains("box")) { seen.push(e); F.push(draw(k, e)); }
      else if (c.contains("tree")) { seen.push(e); $("span", e).filter(blank).forEach(function (s) { s.innerHTML = ""; var x = line("120px"); s.appendChild(x); F.push(input(k, x)); }); }
      else if (c.contains("trace")) { afterTrace = true; }
      else if (c.contains("gap")) { var g = line("130px", T("الفراغ", "Gap")); var gt = txt(e.parentNode).slice(0, 200); e.replaceWith(g); var gf = input(k, g); gf.m = { t: "gap", l: gt }; F.push(gf); }
      else if (c.contains("ln")) {
        var g2 = [e], n = e.nextElementSibling; while (n && n.classList.contains("ln")) { g2.push(n); n = n.nextElementSibling; } seen = seen.concat(g2);
        if (afterTrace) { var b = el("div", "box"); b.style.cssText = "height:" + Math.max(110, g2.length * 62) + "px;border:1.6px solid #9CC7EE;border-radius:12px;background:#fff repeating-linear-gradient(#fff 0 54px,#CFE1F2 54px 55px)"; e.replaceWith(b); g2.slice(1).forEach(function (x) { x.remove(); }); F.push(draw(k, b)); afterTrace = false; return; }
        var p = e.previousElementSibling, a = area(Math.max(2, g2.length), p && p !== qh ? txt(p).slice(0, 80) : qt.slice(0, 80)), pl = p && !p.classList.contains("qh") ? txt(p).slice(0, 90) : ""; e.replaceWith(a); g2.slice(1).forEach(function (x) { x.style.display = "none"; }); var f = input(k, a); f.say = function (v) { return v ? (pl ? pl + " " : "") + v : ""; }; F.push(f);
      }
    });
    /* فراغات منقّطة داخل الجمل */
    var tw = D.createTreeWalker(box, NodeFilter.SHOW_TEXT), L = [], n; while ((n = tw.nextNode())) if (/\.{4,}|…{2,}|_{3,}/.test(n.data) && !(qh && qh.contains(n) && F.some(function (f) { return f.m && f.m.t === "choice"; })) && !(n.parentNode.closest && n.parentNode.closest("textarea,select,.wf,.wo,.nm"))) L.push(n);
    L.forEach(function (n) { var fr = D.createDocumentFragment(), P = n.data.split(/(\.{4,}|…{2,}|_{3,})/), whole = txt(n.parentNode).slice(0, 90); P.forEach(function (s, i) { if (i % 2) { var x = line(Math.min(260, Math.max(110, s.length * 8)) + "px", whole); fr.appendChild(x); var f = input(k, x); f.say = function (v) { return v ? String(v) : ""; }; f.m = { t: "gap", l: whole }; F.push(f); } else if (s) fr.appendChild(D.createTextNode(s)); }); n.replaceWith(fr); });
    if (!F.length && !box.classList.contains("self")) { var z = area(2, qt.slice(0, 80)); box.appendChild(z); F.push(input(k, z)); }
  };
  $(".page,.pg").forEach(function (p, i) {
    $(".task", p).forEach(function (t) { var h = t.querySelector("p"); if (h) h.classList.add("qh"); });
    $(".q,.task", p).forEach(function (q, j) { if (q.parentNode.closest(".q")) return; var k = i + "." + j, F = [], h = q.querySelector(".qh"), n = h && h.querySelector(".n"), t = txt(h || q); if (n && txt(n) && t.indexOf(txt(n)) === 0) t = t.slice(txt(n).length).trim();
      /* عنوان قصير مثل «تحليل مصدر» لا يكفي للمعلم والتقرير: يُضاف نص السؤال نفسه */
      var more = ""; if (h && t.length < 70 && !$(".opts,.o4,.pics,.th,.mt,.trace", q).length) { var cq = q.cloneNode(true); $(".qh,table,.lv,script,.bank", cq).forEach(function (x) { x.remove(); }); more = txt(cq).replace(/[.…_]{3,}/g, " … ").replace(/\s+/g, " ").trim(); if (more.length < 8) more = ""; }
      build(k, q, F); if (more && F.some(function (f) { return !f.m || f.m.t === "cell"; })) t += " " + more; if (F.length) { Q[k] = { box: q, F: F, t: t.slice(0, 400), page: i }; if (F.self || q.hasAttribute("data-self")) Q[k].self = 1; ORDER.push(k); } });
    $(".self", p).forEach(function (s) { var k = i + ".s", it = [].slice.call(s.children).slice(1); if (it.length < 2) return; Q[k] = { box: s, F: [choice(k, it, 0, function (x) { return x ? txt(x) : ""; })], t: T("أقيّم نفسي", "How do I feel?"), page: i, self: 1 }; ORDER.push(k); });
    $(".faces", p).forEach(function (s) { var k = i + ".s", it = [].slice.call(s.children); if (it.length !== 3 || Q[k]) return; [T("أحتاج مساعدة", "I need help"), T("أعرف قليلًا", "I am getting there"), T("أعرف جيّدًا", "I can do it")].forEach(function (x, j) { it[j].textContent = x; }); Q[k] = { box: s, F: [choice(k, it, 0, function (x) { return x ? txt(x) : ""; })], t: T("أقيّم نفسي", "How did I do?"), page: i, self: 1 }; ORDER.push(k); });
  });

  var MK = [T("تحتاج مراجعة", "Needs another look"), T("صحيحة جزئيًّا", "Partly right"), T("صحيحة", "Correct")], esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  /* التصحيح من المفتاح: e.a قائمة بإجابة كل حقل مغلق (أو null لما يُقرأ) */
  var nz = function (x) { return String(x == null ? "" : x).replace(/[\u064b-\u065f\u0670\u0640\u06d6-\u06ed\u200b-\u200f]/g, "").replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ؤ/g, "و").replace(/ئ/g, "ي").replace(/ة/g, "ه").replace(/ﷺ|صلى الله عليه وسلم/g, " ").toLowerCase().replace(/[^0-9a-zء-ي]+/g, " ").replace(/^ (?=.)|(.) $/g, "$1").trim(); };
  var near = function (a, b) { a = nz(a).replace(/^(ال|the |a )/, ""); b = nz(b).replace(/^(ال|the |a )/, ""); if (!a) return false; if (a === b) return true; if (b.length < 4 || Math.abs(a.length - b.length) > 1) return false; for (var i = 0; i < Math.min(a.length, b.length) && a[i] === b[i];) i++; var x = a.slice(i), y = b.slice(i); return x.slice(1) === y.slice(1) || x === y.slice(1) || x.slice(1) === y; };
  var noem = function (x) { return x.replace(/[\p{Extended_Pictographic}\uFE0F\u200D\u20E3]/gu, "").trim() || x; };
  var check = function (k, e) {   /* {n, ok, blank, bad:[نص الحقل], right:[الصواب], open} */
    var q = Q[k], R = { n: 0, ok: 0, blank: 0, bad: [], right: [], open: 0, seen: 0 };
    q.F.forEach(function (f, i) { var a = e && e.a ? e.a[i] : null, v = f.get(), m = f.m || {}, one = function (good, name, right) { R.n++; if (good) R.ok++; else { if (v == null) R.blank++; if (name) R.bad.push(name); if (right) R.right.push(right); } };
      if (a == null) { if (m.t !== "draw" && v != null) R.open++; if (m.t === "draw" && v != null) R.seen++; if (m.t !== "draw") R.need = 1; return; }
      if (m.t === "choice") { var L = m.o || [], t = function (j) { return typeof j === "number" ? (/^svg:/.test(L[j]) ? "" : L[j]) : j; }; one(JSON.stringify((v || []).slice().sort()) === JSON.stringify(a.slice().sort()), "", a.map(t).filter(Boolean).join(T("، ", ", "))); }
      else if (m.t === "mt") Object.keys(a).forEach(function (x) { var nm = /^svg:/.test(m.a[x]) ? "" : noem(m.a[x]), rt = /^svg:/.test(m.b[a[x]]) ? "" : noem(m.b[a[x]]); one(!!v && v[x] != null && m.b[v[x]] === m.b[a[x]], nm, nm && rt ? nm + " ← " + rt : ""); });
      else if (m.t === "match") one(v != null && m.o[v - 1] === m.o[a - 1], m.l, m.l + " ← " + (m.o[a - 1] || ""));
      else if (m.t === "tick") one(v != null && +v === +a, m.l, m.l + ": " + (m.o[a] || ""));
      else if (m.t === "ord" || m.t === "sel") one(String(v == null ? "" : v) === String(a), m.l, m.l + ": " + a);
      else if (m.t === "tf") one(v === a, String(m.l || "").replace(/ \([^)]*\)$/, ""), String(m.l || "").replace(/ \([^)]*\)$/, "") + " " + a);
      else if (m.t === "gap") one(near(v, a) || (/[،,]| and /.test(a) && String(a).split(/[،,]| and /).some(function (z) { return near(v, z); })), "", String(a));
    }); return R; };
  /* ملاحظة مقترحة للأسئلة المغلقة: في الجولة الأولى تدلّ ولا تكشف، وبعدها تذكر الصواب */
  var auto = function (k, e, round) {
    if (!e || e.x) return null; var r = check(k, e); if (r.need && r.open) return null;   /* فيها كتابة: تُقرأ كاملة */
    if (!r.n) return r.need && !r.open ? { m: 0, c: T("لم تُجب عن هذا السؤال. أجب عنه ثم سلّم من جديد.", "You have not answered this question yet. Answer it, then send again.") } : null;
    if (r.need) { if (r.blank === r.n) return { m: 0, c: T("لم تُجب عن هذا السؤال. أجب عنه ثم سلّم من جديد.", "You have not answered this question yet. Answer it, then send again.") }; return { m: r.ok ? 1 : 0, c: T("أكمل الجزء المكتوب من السؤال.", "Complete the written part of this question.") + (r.ok < r.n ? " " + T("وراجع بقية الإجابة.", "Check the rest of your answer too.") : "") }; }
    if (r.ok === r.n) return { m: 2, c: "" };
    if (r.blank === r.n) return { m: 0, c: T("لم تُجب عن هذا السؤال. أجب عنه ثم سلّم من جديد.", "You have not answered this question yet. Answer it, then send again.") };
    var bad = r.bad.slice(0, 3).map(function (x) { return EN ? "“" + x + "”" : "«" + String(x).replace(/[«»]/g, "") + "»"; }).join(T("، ", ", ")), c;
    if (round > 1 && r.right.length) c = T("الصواب: ", "Correct answer: ") + r.right.slice(0, 4).join(T("؛ ", "; ")) + ".";
    else if (r.n === 1) c = T("هذه الإجابة غير صحيحة. ارجع إلى الدرس ثم اختر من جديد.", "This is not the right answer. Go back to the lesson, then try again.");
    else c = T("أصبت في " + r.ok + " من " + r.n + ". ", "You got " + r.ok + " of " + r.n + " right. ") + (bad ? T("راجع: ", "Check: ") + bad + "." : T("ارجع إلى الدرس وراجع الباقي.", "Go back to the lesson and check the rest."));
    return { m: r.ok ? 1 : 0, c: c }; };
  var SET = {}, FB = {}, bars = function (o) {   /* o = {mode:"review"|"see"|"reply", marks, replies, was, re} */
    $(".wsfb").forEach(function (x) { x.remove(); }); FB = {}; SET = {};
    ORDER.forEach(function (k) {
      if (Q[k].self) return; var m = (o.marks || {})[k] || {}, was = (o.was || {})[k], re = (o.re || {})[k], now = say(k);
      if (o.mode !== "review" && m.m == null && !m.c) return;
      var b = el("div", "wsfb"), h = "";
      if (o.mode === "review") {
        h = (was != null && was !== now ? '<div class="was"><b class="h">' + T("إجابته قبل الملاحظة:", "Answer before feedback:") + "</b> " + esc(was || "—") + "</div>" : "") + (o.prev && o.prev[k] && o.prev[k].c ? '<div class="was"><b class="h">' + T("ملاحظتي السابقة:", "My last comment:") + "</b> " + esc(o.prev[k].c) + "</div>" : "") + (re ? '<div class="re"><b class="h">' + T("ردّ الطالب:", "Student's reply:") + "</b> " + esc(re) + "</div>" : "") +
          '<span class="mk" role="group" aria-label="' + T("تقدير السؤال", "Mark") + '">' + [2, 1, 0].map(function (i) { return '<button type="button" data-m="' + i + '">' + MK[i] + "</button>"; }).join("") + "</span><textarea class=\"wf\" rows=\"1\" maxlength=\"1000\" dir=\"auto\" placeholder=\"" + T("ملاحظتي على هذا السؤال", "My comment on this question") + '"></textarea><small class="sg" hidden></small>' + (o.keys && o.keys[k] && o.keys[k].m && !o.keys[k].x ? '<details class="ky"><summary>' + T("نموذج الإجابة", "Model answer") + "</summary><div dir=\"auto\">" + esc(o.keys[k].m) + "</div></details>" : "");
        b.innerHTML = h; var st = { m: m.m == null ? null : m.m }, ta = b.querySelector("textarea"), pt = function () { $(".mk button", b).forEach(function (x) { var y = +x.dataset.m === st.m; x.classList.toggle("on", y); x.setAttribute("aria-pressed", String(y)); }); };
        ta.value = m.c || ""; $(".mk button", b).forEach(function (x) { x.onclick = function () { st.t = 1; sg.hidden = true; st.m = st.m === +x.dataset.m ? null : +x.dataset.m; pt(); o.onMark && o.onMark(); }; }); ta.oninput = function () { st.t = 1; sg.hidden = true; o.onMark && o.onMark(); }; pt();
        var sg = b.querySelector(".sg"); SET[k] = function (x) { if (st.t || !x) return; st.m = x.m == null ? null : x.m; ta.value = x.c || ""; pt(); sg.hidden = false; sg.textContent = x.look ? T("تحتاج قراءتك أنت", "Please read this one yourself") : T("مقترحة", "Suggested"); sg.classList.toggle("lk", !!x.look); ta.style.height = "auto"; ta.style.height = Math.max(40, ta.scrollHeight + 4) + "px"; };
        FB[k] = function () { var c = ta.value.trim(); return st.m == null && !c ? null : { m: st.m, c: c }; };
      } else {
        h = (m.m != null ? '<span class="tag m' + m.m + '">' + MK[m.m] + "</span> " : "") + (m.c ? '<div><b class="h">' + (o.who || T("ملاحظة معلمي:", "My teacher's comment:")) + "</b> " + esc(m.c) + "</div>" : "") + (o.mode === "reply" && (m.c || m.m !== 2) ? '<textarea class="wf" rows="1" maxlength="1000" dir="auto" placeholder="' + T("ردّي على الملاحظة: ماذا فهمت؟ وماذا سأحسّن؟", "My reply: what did I understand, and what will I improve?") + '"></textarea>' : re ? '<div class="re"><b class="h">' + T("ردّ الطالب:", "Student's reply:") + "</b> " + esc(re) + "</div>" : "");
        b.innerHTML = h; var t2 = b.querySelector("textarea"); if (t2) { t2.value = re || ""; t2.oninput = function () { onChange(k, 1); }; FB[k] = function () { return t2.value.trim() || null; }; }
      }
      Q[k].box.appendChild(b);
    });
  };
  var say = function (k, vals) { var q = Q[k]; return q.F.map(function (f, i) { var v = vals ? vals[i] : f.get(); try { return v == null ? "" : f.say(v); } catch (e) { return ""; } }).filter(Boolean).join(" · "); };
  var api = W.__ws = {
    en: EN, order: ORDER, check: check, auto: auto, set1: function (k, x) { SET[k] && SET[k](x); }, q: function (k) { return Q[k]; }, on: function (f) { onChange = f; }, bars: bars, say: say,
    get: function () { var o = {}; ORDER.forEach(function (k) { var v = Q[k].F.map(function (f) { return f.get(); }); if (v.some(function (x) { return x != null; })) o[k] = v; }); return o; },
    set: function (o) { ORDER.forEach(function (k) { var v = (o || {})[k] || []; Q[k].F.forEach(function (f, i) { try { f.set(v[i] == null ? null : v[i]); } catch (e) {} }); }); },
    fb: function () { var o = {}; Object.keys(FB).forEach(function (k) { var v = FB[k](); if (v) o[k] = v; }); return o; },
    texts: function () { var o = {}; ORDER.forEach(function (k) { o[k] = Q[k].t; }); return o; },
    says: function () { var o = {}; ORDER.forEach(function (k) { var s = say(k); if (s) o[k] = s.slice(0, 3000); }); return o; },
    count: function () { var n = 0, d = 0; ORDER.forEach(function (k) { if (Q[k].self) return; n++; if (Q[k].F.some(function (f) { return f.get() != null; })) d++; }); return [d, n]; },
    lock: function (b) { locked = !!b; D.body.classList.toggle("wlock", locked); ORDER.forEach(function (k) { Q[k].F.forEach(function (f) { f.lock && f.lock(locked); }); }); },
    go: function (k) { if (Q[k]) Q[k].box.scrollIntoView({ block: "center", behavior: "smooth" }); }
  };
})();
