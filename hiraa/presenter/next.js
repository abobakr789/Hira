/* حراء · «قراري بعد النتيجة» في عروض التربية الإسلامية 1–12 (25 ديسمبر 2026)
   السبب: توصية التفتيش المتكررة «استعمال نتائج التقويم في تكييف الدرس» (claude/inspection-reports-lessons-2026-12-08.md).
   - الصفوف 6–12: على شريحة «رصد نتائج الخروج» نفسها، بعد أن يُدخل المعلم الأعداد.
   - الصفوف 1–5: زر «رصد النتيجة» على شريحة «تحدّي حراء» نفسها.
   القرار من محتوى الدرس: الشريحة التي شرحت السؤال الأضعف، وسؤال آخر من أسئلة الدرس لم يظهر في بطاقة الخروج.
   للمعلم فقط (يحقنه app.js للكادر). لا يضيف شرائح، ولا يعدّل ملف العرض ولا تعديلات المعلم المحفوظة: طبقة فوق الشريحة داخل المسرح. */
(function () {
  "use strict";
  var W = window, D = document, stage = D.getElementById("stage");
  if (!stage || W.__hiraaNext || !/\/IE-Y\d/.test(W.location.pathname)) return; W.__hiraaNext = 1;
  var EN = /\/IE-Y\d+-NN-/.test(W.location.pathname), T = function (a, e) { return EN ? e : a; };
  var SL = [].slice.call(stage.querySelectorAll(".slide,.sl")).filter(function (s) { return s.parentNode === stage; });
  var KEY = "hb-next-" + W.location.pathname, LOW = 70, HIGH = 85;   /* 70 حد الإتقان المكتوب على الشريحة أصلًا، و85 حد التحدي في مسارات الدرس */
  var PW = W.PW || null, EXQ = W.EXQ || [];
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var bare = function (t) { return String(t || "").replace(/[\u064B-\u0652\u0670\u06D6-\u06ED\u0640\u2066-\u2069]/g, "").replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").toLowerCase().replace(/\s+/g, " ").trim(); };
  var kind = function (s) { var x = s.dataset.sid; if (!x) return s.id; x = x.split(":"); return x[0] === "enr" ? "enr-" + x[1] : x[0]; };

  /* ---------- الشريحة التي شرحت السؤال ---------- */
  var STOP = {}; "ما من في علي الي عن هو هي ان او لا كل التي الذي هذا هذه ثم لان قال الله النبي ماذا لماذا كيف اي بين مع كان كانت the a an of to in is are and or what which why how does do did for on that it this his her with by from be was were he she they who when my we our as not".split(" ").forEach(function (w) { STOP[w] = 1; });
  var toks = function (t) {
    return (bare(t).match(/[\u0621-\u064A]+|[a-z']+/g) || []).map(function (w) {
      if (STOP[w]) return "";
      if (/[\u0621-\u064A]/.test(w)) { w = w.replace(/^(وال|بال|فال|كال|لل|ال)(?=..)/, ""); if (w.length > 4) w = w.replace(/(ها|هم|ون|ين|ات|ه|ي|ا)$/, ""); }
      else if (w.length > 4) w = w.replace(/('s|ing|es|ed|s)$/, "");
      return w.length > 1 && !STOP[w] ? w : "";
    }).filter(Boolean);
  };
  var textOf = function (el) { var c = el.cloneNode(true), w, n, o = []; [].forEach.call(c.querySelectorAll("style,script,aside,svg"), function (x) { x.remove(); }); w = D.createTreeWalker(c, NodeFilter.SHOW_TEXT); while ((n = w.nextNode())) o.push(n.nodeValue); return o.join(" "); };
  var tight = function (t) { return bare(t).replace(/[^\u0621-\u064Aa-z0-9]/g, ""); };
  var OK = /^(vocab|textone|ayah21|fahmflip|enr-isd|enr-dil|guidance|sira|learn\d?|learn|see|scene|read|readtext|recite|tasmee|quran|part\d|guide)$/;
  var C = null;
  var cands = function () {
    if (C) return C; C = [];
    SL.forEach(function (s, i) { var k = kind(s); if (!OK.test(k)) return; var c = {}, n = 0; toks(textOf(s)).forEach(function (w) { c[w] = 1; n++; }); C.push({ i: i, k: k, w: c, n: n }); });
    return C;
  };
  var taught = function (q, a) {
    var L = cands(), Q = {}, best = null; if (!L.length) return null;
    toks(q).forEach(function (w) { Q[w] = Q[w] || 1; }); toks(a).forEach(function (w) { Q[w] = 3; });
    L.forEach(function (c) {
      var v = 0; Object.keys(Q).forEach(function (w) { if (c.w[w]) v += Q[w] * Math.log(1 + L.length / L.filter(function (x) { return x.w[w]; }).length); });
      v /= 1 + 0.15 * Math.log(1 + c.n); if (/^(guid|see|scene|enr-dil)/.test(c.k)) v *= 0.6; if (c.k === "vocab" && /معني|means|meaning/.test(bare(q))) v *= 2.5;   /* تلخّص أو تمهّد ولا تشرح */
      if (v > 1 && (!best || v > best.v)) best = { v: v, i: c.i, k: c.k };
    });
    if (!best) { var f = L.filter(function (c) { return /^(fahmflip|learn1?|enr-isd)$/.test(c.k); })[0] || L[0]; best = { i: f.i, k: f.k }; }
    best.t = titleOf(best.i); return best;
  };
  var titleOf = function (i) { var h = SL[i].querySelector("h1,h2"); return h ? h.textContent.replace(/\s+/g, " ").replace(/[:：]\s*$/, "").trim() : T("شريحة الشرح", "the teaching slide"); };
  var find = function (ks) { for (var j = 0; j < ks.length; j++) for (var i = 0; i < SL.length; i++) if (kind(SL[i]) === ks[j]) return i; return -1; };

  /* سؤال آخر من بنك الدرس في الفكرة نفسها: المعيار نفسه وكلمة مشتركة، ولم يظهر في أي شريحة أخرى */
  var quizOf = function (q) { var b = tight(q); return ((PW && PW.quiz) || []).filter(function (x) { return tight(x.q) === b; })[0] || null; };
  var seen = null;
  var spare = function (q) {
    var me = quizOf(q); if (!me || me.sc == null) return null;
    if (!seen) seen = SL.filter(function (s) { return !/^pw_/.test(kind(s)); }).map(function (s) { return tight(textOf(s)); }).join("|");
    var mine = {}, best = null; toks(me.q + " " + me.o[me.a]).forEach(function (w) { mine[w] = 1; });
    PW.quiz.forEach(function (x) {
      if (x === me || x.sc !== me.sc || !x.o || x.o[x.a] == null || seen.indexOf(tight(x.q)) >= 0) return;
      var n = 0, u = {}; toks(x.q + " " + x.o[x.a]).forEach(function (w) { if (mine[w] && !u[w]) { u[w] = 1; n++; } });
      if (n && (!best || n > best.n)) best = { n: n, x: x };
    });
    return best && best.x;
  };

  /* ---------- القرار ---------- */
  var decide = function (rows, n) {
    var P = rows.map(function (r, i) { return { i: i, q: r.q, a: r.a, p: Math.round(r.c * 100 / n), miss: n - r.c }; });
    var w = P.slice().sort(function (x, y) { return x.p - y.p || x.i - y.i; })[0], low = P.filter(function (x) { return x.p < LOW; }), d = { p: w.p, n: w.i + 1, q: w.q };
    if (w.p >= HIGH) {
      d.act = "up"; d.to = find(["wajib", "hw21", "g4"]); if (d.to < 0) d.to = Math.max(SL.map(kind).lastIndexOf("g1"), SL.map(kind).lastIndexOf("gy21"));
      d.head = T("أتقن الصف الأسئلة كلها: أرفع التحدي", "The class has mastered every question: raise the challenge");
      d.txt = d.to >= 0 && /^g(\d|y21)$/.test(kind(SL[d.to])) ? T("أطرح تحدّي المجموعة 4 على الصف كله، وأبدأ الدرس القادم بموقف جديد لا باسترجاع.", "Give Group 4's challenge to the whole class, and open the next lesson with a new situation, not recall.")
        : T("واجب الجميع من مستوى «أتحدّى»، وأبدأ الدرس القادم بموقف جديد لا باسترجاع.", "Everyone takes the “Challenge” homework; open the next lesson with a new situation, not recall.");
      return d;
    }
    var s = taught(w.q, w.a); d.to = s ? s.i : -1; d.toT = s ? s.t : ""; d.ask = spare(w.q);
    if (w.p < LOW) {
      d.act = "re"; d.head = T("السؤال " + d.n + " (" + w.p + "%): أعيد شرحه الآن بطريقة أخرى", "Question " + d.n + " (" + w.p + "%): reteach it now in another way");
      d.txt = T("يشرح طالبان الفكرة بكلماتهما ومثال من حياتهما، ثم أكمل ما نقص.", "Two students explain the idea in their own words with an example from their lives, then I fill the gaps.");
      if (!d.ask) d.txt += " " + T("ثم يجيب من أخطأ عن السؤال نفسه مع ذكر السبب.", "Then those who missed it answer the same question again and give the reason.");
      var rest = low.filter(function (x) { return x !== w; }).map(function (x) { return x.i + 1; });
      if (rest.length) d.txt += " " + T("وأبدأ الدرس القادم " + (rest.length === 1 ? "بالسؤال " : rest.length === 2 ? "بالسؤالين " : "بالأسئلة ") + rest.join(T(" و", " and ")) + ".", "Open the next lesson with question" + (rest.length > 1 ? "s " : " ") + rest.join(" and ") + ".");
    } else {
      d.act = "pair"; d.head = T("السؤال " + d.n + " (" + w.p + "%): أثبّته في ثنائيات، دقيقة واحدة", "Question " + d.n + " (" + w.p + "%): secure it in pairs, one minute");
      d.txt = T("من أصاب يشرح لزميله ويذكر الدليل، ثم يعيد الزميل الشرح بكلماته.", "A student who got it right explains it with the evidence, then the partner explains it back.");
    }
    return d;
  };

  /* ---------- الشكل ---------- */
  var css = D.createElement("style"); css.id = "nx-css";
  css.textContent = ".nx{position:absolute;z-index:30;left:96px;right:96px;display:none;box-sizing:border-box;font-family:Alexandria,system-ui,-apple-system,sans-serif;color:#0B2E55;direction:rtl;text-align:right}.nx[dir=ltr]{direction:ltr;text-align:left}.nx.on{display:block}.nx *{box-sizing:border-box}.nx p{margin:0}" +
    ".nx-c{background:#fff;border:3px solid #1266BB;border-radius:28px;padding:16px 28px;display:flex;gap:24px;align-items:center}.nx-b{flex:1;min-width:0}.nx-k{font-size:23px;color:#35566F;line-height:1.4}.nx-h{font-size:32px;font-weight:700;line-height:1.45}.nx-t{font-size:26px;line-height:1.55}.nx-q{font-size:26px;line-height:1.55}.nx-q b{font-weight:700}" +
    ".nx-a{display:flex;flex-direction:column;gap:10px;flex:none;width:400px}.nx button{font:700 25px Alexandria,system-ui,-apple-system,sans-serif;border:0;border-radius:30px;padding:10px 22px;cursor:pointer;background:#E6F2FE;color:#0B3A6B;line-height:1.4}.nx button.go{background:#0D4C8C;color:#fff}.nx button.done{background:#D9F5E5;color:#0B5B3C}.nx button.in{display:inline;padding:2px 16px;font-size:23px}.nx button:focus-visible{outline:4px solid #F2B544;outline-offset:2px}" +
    ".nx-open{position:absolute;z-index:30;display:none;font:700 27px Alexandria,system-ui,-apple-system,sans-serif;background:#0D4C8C;color:#fff;border:0;border-radius:32px;padding:10px 32px;cursor:pointer}.nx-open.on{display:block}" +
    ".nx-r{display:flex;align-items:center;gap:14px;background:#F2F9FF;border-radius:20px;padding:8px 20px;font-size:28px;line-height:1.5}.nx-r>span:first-child{flex:1;min-width:0}.nx-r button{width:56px;height:56px;padding:0;border-radius:50%;background:#0F6FA8;color:#fff;font-size:32px;flex:none}.nx-r b{min-width:60px;text-align:center;font-size:36px}.nx-r i{font-style:normal;min-width:90px;text-align:center}" +
    ".nx-p{background:#fff;border-radius:32px;border:3px solid #1266BB;padding:24px 34px;display:flex;flex-direction:column;gap:12px;box-shadow:0 24px 60px rgba(11,46,85,.22)}.nx-p .nx-c{border:0;border-top:2px solid #CDE8FF;border-radius:0;padding:14px 0 0}.nx-top{display:flex;justify-content:space-between;align-items:center;font-size:36px;font-weight:700}" +
    ".nx-back{position:absolute;z-index:31;bottom:26px;left:50%;transform:translateX(-50%);display:none;font:700 26px Alexandria,system-ui,-apple-system,sans-serif;background:#0D4C8C;color:#fff;border:0;border-radius:32px;padding:10px 34px;cursor:pointer}.nx-back.on{display:block}" +
    "html.hb-port .nx,html.hb-port .nx-open,html.hb-port .nx-back,body.edit .nx-open{display:none!important}@media print{.nx,.nx-open,.nx-back{display:none!important}}";
  D.head.appendChild(css);
  if (EN) { var ef = SL.filter(function (x) { return /^(res|quick|quiz2)$/.test(kind(x)); })[0], ep = ef && (ef.querySelector(".t-sm") || ef.querySelector("p")); if (ep) css.textContent = css.textContent; }
  var mk = function (t, c) { var e = D.createElement(t); e.className = c; if (t === "button") e.type = "button"; else e.dir = EN ? "ltr" : "rtl"; ["click", "pointerup", "pointerdown", "touchend", "touchstart"].forEach(function (v) { e.addEventListener(v, function (x) { x.stopPropagation(); }); }); stage.appendChild(e); return e; };
  var cur = function () { for (var i = 0; i < SL.length; i++) if (SL[i].classList.contains("on")) return i; return -1; };
  var back = mk("button", "nx-back"), from = -1, target = -1; back.textContent = T("أرجع إلى النتيجة", "Back to the results");
  back.addEventListener("click", function () { var f = from; from = -1; W.show(f); paint(); });

  var log = function (d) {
    if (W.__hbDemo && W.__hbDemo()) return;   /* فصل التجربة لا يدخل ملف الأدلة */
    try { var a = JSON.parse(localStorage.getItem(KEY) || "[]"), day = new Date().toDateString(); a = a.filter(function (e) { return !(e.n === d.n && new Date(e.t).toDateString() === day); });
      a.push({ t: Date.now(), l: (W.__hbLiveId && W.__hbLiveId()) || 0, act: d.act, n: d.n, p: d.p, q: String(d.q || "").slice(0, 120), to: d.toT || "", ask: d.ask ? 1 : 0 }); localStorage.setItem(KEY, JSON.stringify(a.slice(-40))); } catch (e) {}
  };
  var cardHtml = function (d) {
    return '<div class="nx-c"><div class="nx-b"><p class="nx-k">' + T("قراري بعد النتيجة", "My decision after the results") + '</p><p class="nx-h">' + esc(d.head) + '</p><p class="nx-t">' + esc(d.txt) + "</p>" +
      (d.ask ? '<p class="nx-q">' + T("ثم أسأل من أخطأ: ", "Then ask those who missed it: ") + "<b>" + esc(d.ask.q) + '</b> <button class="in" data-x="ans">' + T("الإجابة", "Answer") + "</button></p>" : "") + '</div><div class="nx-a">' +
      (d.to >= 0 ? '<button class="go" data-x="go">' + (d.act === "up" ? T("أفتح شريحة التحدي", "Open the challenge slide") : T("أفتح: ", "Open: ") + esc(d.toT)) + "</button>" : "") + '<button data-x="done">' + T("نفّذتُه، أضفه إلى ملف الأدلة", "Done: add to the evidence file") + "</button></div></div>";
  };
  var wire = function (host, d, src) {
    host.onclick = function (e) {
      var b = e.target.closest("[data-x]"); if (!b) return; var x = b.dataset.x;
      if (x === "ans") b.textContent = d.ask.o[d.ask.a];
      else if (x === "go") { from = src; target = d.to; W.show(d.to); paint(); }
      else if (x === "done") { log(d); b.textContent = T("أُضيف إلى ملف الأدلة", "Added to the evidence file"); b.className = "done"; }
    };
  };

  /* ---------- 6–12: شريحة رصد نتائج الخروج ---------- */
  var res = find(["res"]), band = null, sig = "", hit = {};
  var tally = res >= 0 ? SL[res].querySelector("[data-tally]") : null;
  var num = function (k) { var e = tally.querySelector('[data-r="' + k + '"]'); return e ? parseInt(e.textContent, 10) || 0 : 0; };
  var bandPaint = function () {
    if (!tally) return; var n = +tally.dataset.tally, R = num("R"), rows = [], s = [R];
    for (var i = 0; i < n; i++) { var c = num("c" + i); s.push(c); var q = EXQ[i] || "", z = quizOf(q); rows.push({ q: q, a: z ? z.o[z.a] : "", c: c }); }
    s.push(Object.keys(hit).join("")); if (s.join() === sig) return; sig = s.join();
    if (!R || rows.some(function (r, i) { return !hit[i]; })) { band.dataset.has = ""; band.innerHTML = ""; return; }   /* لا قرار قبل رصد كل الأسئلة */
    var d = decide(rows, R), N = num("N"); if (N && R < N * 0.8) d.txt += " " + T("(أجاب " + R + " من " + N + " فقط، فالنتيجة لا تمثّل الصف كله.)", "(Only " + R + " of " + N + " answered, so this does not represent the whole class.)");
    band.dataset.has = "1"; band.innerHTML = cardHtml(d); wire(band, d, res);
    var last = tally.lastElementChild, k = stage.getBoundingClientRect().width / 1920 || 1, y = (last.getBoundingClientRect().bottom - stage.getBoundingClientRect().top) / k;
    band.style.top = Math.round(y > 200 ? y + 16 : 830) + "px";
  };
  if (tally) { band = mk("div", "nx"); tally.addEventListener("click", function (e) { var b = e.target.closest(".tl"); if (b) hit[b.dataset.k] = 1; setTimeout(function () { bandPaint(); paint(); }, 0); }); }

  /* ---------- 1–5: شريحة تحدّي حراء ---------- */
  var qk = res < 0 ? find(["quick", "quiz2"]) : -1, openB = null, panel = null, st = null;
  var quickRows = function () {
    var s = SL[qk];
    if (kind(s) === "quiz2") return [].map.call(s.querySelectorAll(".qz"), function (z) { var o = z.querySelector('.qzo[data-ok="1"]'); return { q: z.querySelector(".qzq").textContent.trim(), a: o ? o.textContent.trim() : "", c: 0 }; });
    var num1 = [].filter.call(s.querySelectorAll("p"), function (p) { return /^[1-9]$/.test(p.textContent.trim()) && p.nextElementSibling; });
    return num1.map(function (p) { var o = p.parentNode.querySelector("[data-build-in]"); return { q: p.nextElementSibling.textContent.trim(), a: o ? o.textContent.trim() : "", c: 0 }; });
  };
  var panelPaint = function () {
    var d = st.rows.every(function (r) { return r.hit; }) ? decide(st.rows, st.N) : null;
    var pm = function (k, v, x) { return '<button data-k="' + k + '" data-d="-1" aria-label="' + T("أنقص", "Less") + '">−</button><b>' + v + '</b><button data-k="' + k + '" data-d="1" aria-label="' + T("أزد", "More") + '">+</button><i>' + x + "</i>"; };
    panel.innerHTML = '<div class="nx-p"><div class="nx-top"><span>' + T("كم طالبًا أصاب؟", "How many got it right?") + '</span><button data-k="x">' + T("إغلاق", "Close") + '</button></div><div class="nx-r"><span>' + T("عدد الحاضرين", "Students present") + "</span>" + pm("N", st.N, "") + "</div>" +
      st.rows.map(function (r, i) { return '<div class="nx-r"><span>' + (i + 1) + ". " + esc(r.q) + "</span>" + pm(i, r.c, r.hit ? Math.round(r.c * 100 / st.N) + "%" : "") + "</div>"; }).join("") + (d ? cardHtml(d) : "") + "</div>";
    if (d) wire(panel, d, qk); else panel.onclick = null;
  };
  if (qk >= 0) {
    st = { N: 25, rows: quickRows(), open: false };
    if (st.rows.length) {
      openB = mk("button", "nx-open"); openB.textContent = T("رصد النتيجة", "Record the results"); openB.style.cssText = (EN ? "right" : "left") + ":120px;bottom:" + (kind(SL[qk]) === "quiz2" ? 40 : 96) + "px";
      panel = mk("div", "nx"); panel.style.top = "150px";
      openB.addEventListener("click", function () { st.open = true; panelPaint(); paint(); });
      panel.addEventListener("click", function (e) {
        var b = e.target.closest("[data-k]"); if (!b) return; var k = b.dataset.k, g = +b.dataset.d;
        if (k === "x") { st.open = false; paint(); return; }
        if (k === "N") { st.N = Math.max(1, Math.min(60, st.N + g)); st.rows.forEach(function (r) { r.c = Math.min(r.c, st.N); }); } else { st.rows[+k].hit = 1; st.rows[+k].c = Math.max(0, Math.min(st.N, st.rows[+k].c + g)); }
        panelPaint(); var f = panel.querySelector('[data-k="' + k + '"][data-d="' + g + '"]'); if (f) f.focus({ preventScroll: true });
      });
    }
  }

  function paint() {
    var i = cur();
    if (band) band.classList.toggle("on", i === res && !!band.dataset.has);
    if (openB) { openB.classList.toggle("on", i === qk && !st.open); panel.classList.toggle("on", i === qk && st.open); }
    if (from >= 0 && i !== target && i !== from) from = -1;   /* تابع المعلم درسه فيختفي زر الرجوع */
    back.classList.toggle("on", from >= 0 && i === target);
  }
  new MutationObserver(function (m) { if (m.some(function (x) { return SL.indexOf(x.target) >= 0; })) paint(); }).observe(stage, { subtree: true, attributes: true, attributeFilter: ["class"] });
  paint();
  W.__hiraaNextApi = { decide: decide, taught: taught, spare: spare, rows: function () { return st ? st.rows : EXQ.map(function (q) { var z = quizOf(q); return { q: q, a: z ? z.o[z.a] : "", c: 0 }; }); }, slides: SL, kind: kind };
})();
