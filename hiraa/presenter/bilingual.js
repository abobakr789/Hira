/* عروض GCSE العربية لغير العرب (25-12-2026): عرض ثنائي اللغة.
   العنوان والتعليمات الصفية بالعربية وتحتها ترجمة صغيرة (g)، والشرح والأهداف وملاحظات المعلم بالإنجليزية (r)، والنصوص والنماذج العربية كما هي.
   زر «EN» يُخفي الترجمة الصغيرة ويُظهرها. لا يغيّر ملف العرض ولا يُحفظ في تعديلات المعلم: كل نصّ إنجليزي عنصر مستقلّ بجانب الأصل، وما عدّله المعلم يبقى كما كتبه.
   البيانات في window.__hiraaBi: { common, lesson } من art/gcse-deck/. */
(function () {
  "use strict";
  var D = document, W = window, B = W.__hiraaBi; if (!B || D.getElementById("bi-css")) return;
  var M = {}, k; for (k in B.exam || {}) { var ev = B.exam[k], nl = ev.indexOf("\n"); M[String(k).replace(/\s+/g, " ").trim()] = nl < 0 ? ["r", ev] : ["g", ev.slice(nl + 1)]; } [B.common, B.workshop, B.lesson].forEach(function (o) { for (k in o || {}) M[k] = o[k]; });
  var norm = function (s) { return String(s || "").replace(/[\u2066-\u2069\u200e\u200f]/g, "").replace(/\s+/g, " ").trim(); };
  var bare = function (s) { return norm(s).replace(/[\u064b-\u0652]/g, ""); }, TT = (B.common || {})["@titles"] || {}, OBJ = (B.lesson || {})["@o"];
  var ttl = function (t) { return TT[bare(t)] || ""; };
  var RX = [
    // عروض الورش
    [/^(\d+) (درجة|درجات)$/, function (m) { return ["r", m[1] + " marks"]; }],
    [/^الدرجات: (\d+)$/, function (m) { return ["r", "Marks: " + m[1]]; }],
    [/^(\d+) (دقيقة|دقائق)$/, function (m) { return ["r", m[1] + " minutes"]; }],
    [/^(\d+)(?:–(\d+))? من (\d+)$/, function (m) { return ["r", m[1] + (m[2] ? "–" + m[2] : "") + " of " + m[3]]; }],
    [/^السؤال \((\d) د\)$/, function (m) { return ["r", "The question (" + m[1] + " min)"]; }],
    [/^السؤال (\d) من (\d) · (.+)$/, function (m) { var t = look(m[3]); return ["g", "Question " + m[1] + " of " + m[2] + (t && t[1] ? " · " + t[1] : "")]; }],
    [/^من إجابة طالب (\(.+\))$/, function (m) { return ["r", "From a student's answer " + m[1]]; }],
    [/^الإجابة (الأقوى|الأضعف) (\(.+\))$/, function (m) { return ["r", "The " + (m[1] === "الأقوى" ? "stronger" : "weaker") + " answer " + m[2]]; }],
    [/^إجابة بمستوى (\S+)$/, function (m) { return ["g", "An answer at " + m[1]]; }],
    [/^تعرض المجموعة (\d)$/, function (m) { return ["g", "Group " + m[1] + " presents"]; }],
    [/^(نقرأ|نستمع|نقرأ معًا|نستمع معًا): (.+)$/, function (m) { var t = look(m[2]); return t && t[1] ? ["g", { "نقرأ": "We read", "نستمع": "We listen", "نقرأ معًا": "We read together", "نستمع معًا": "We listen together" }[m[1]] + ": " + t[1]] : null; }],
    [/^يكتب الطلاب الأجوبة على السبورات الصغيرة قبل الكشف\. الأسئلة من بطاقة خروج الدرس السابق: (.+)$/, function (m) { return ["r", "Students write their answers on mini whiteboards before you reveal them. The questions come from the last lesson's exit ticket" + (ttl(m[1]) ? ": " + ttl(m[1]) : "") + "."]; }],
    [/^يقرأ الطلاب الإجابة، ويسجّل كل زوج ملاحظتين، ثم اكشف التعليق\. عدد الكلمات: (\d+)\.$/, function (m) { return ["r", "Students read the answer and each pair notes two comments, then reveal the notes. Word count: " + m[1] + "."]; }],
    [/^مجموع الشرائح (\d+) دقيقة\./, function (m) { return ["r", "The slides take " + m[1] + " minutes. If time is short, move the analysis of two worked answers, or joining the parts, to the start of the next lesson."]; }],
    [/^اختر عبارتين، وضع كلًّا منهما في جملة عن موضوع «(.+)»\.$/, function (m) { var t = look(m[1]); return ["g", "Choose two phrases and use each one in a sentence about «" + (t && t[1] || m[1]) + "»."]; }],
    [/^أكمل «سؤال الامتحان» في ورشة الدرس على حراء بالتوقيت \((\d+) دقيقة\)، ثم صحّحه بالمعيار\.$/, function (m) { return ["g", "Finish the «Exam question» in the lesson workshop on Hiraa in the time given (" + m[1] + " minutes), then mark it with the mark scheme."]; }],
    [/^ما أدقّ مقابل عربي لـ: (.+)$/, function (m) { return ["g", "What is the most accurate Arabic for this?"]; }],
    [/^أسمّي خمس مفردات جديدة عن «(.+)»\.$/, function (m) { return ttl(m[1]) && ["r", "I can name five new words on «" + ttl(m[1]) + "»."]; }],
    [/^أكتب ثلاث جمل عن «.+» مستخدما التركيب («.+»)\.$/, function (m) { return ["r", "I can write three sentences with the structure " + m[1] + "."]; }],
    [/^أربط جملي عن «.+» بثلاثة روابط وأسأل زميلي للاستيضاح\.$/, function () { return ["r", "I can link my sentences with three linking words and ask a partner to explain more."]; }],
    [/^أبدي رأيا في «.+» بحديث دقيقة وأعلّله بمثال من خارج الدرس\.$/, function () { return ["r", "I can give my opinion in a one-minute talk and support it with an example from outside the lesson."]; }],
    [/^نتدرّب اليوم على: /, function (m, n) { return n ? ["h", ""] : null; }],
    [/^(الدرس القادم|من الدرس السابق): (.+)$/, function (m) { var t = ttl(m[2]); return t && ["g", (m[1] === "الدرس القادم" ? "Next lesson: " : "From the last lesson: ") + t]; }],
    [/^استعملوا التركيب («.+») في ثلاث جمل\.$/, function (m) { return ["g", "Use the structure " + m[1] + " in three sentences."]; }],
    [/^([أبجد])\. لم يُذكر\.$/, function (m) { return ["r", m[1] + ". Not mentioned."]; }],
    [/^أكمل: «/, function () { return ["g", "Complete the sentence"]; }],
    [/^ما ترجمة («.+»)؟$/, function (m) { return ["g", "What is the translation of " + m[1] + "?"]; }],
    [/^تدريب سريع \((\d)\)$/, function (m) { return ["g", "Quick practice (" + m[1] + ")"]; }],
    [/^المجموعة (\d+): (.+)$/, function (m) { var t = M[m[2]]; return ["g", "Group " + m[1] + (t && t[1] ? ": " + t[1] : "")]; }],
    [/^نموذج: .+$/, function () { return ["g", "Model answer"]; }],
    [/^معيار النجاح: (.+)$/, function (m) { var t = look(m[1]); return t && t[1] ? ["r", "Success criterion: " + t[1]] : null; }],
    [/^ابدأ المؤقّت: (\d+) د$/, function (m) { return ["r", "Start timer: " + m[1] + " min"]; }],
    [/^ما معنى («.+»)؟$/, function (m) { return ["g", "What does " + m[1] + " mean?"]; }],
    [/^(اقرأ النص مرّتين بسرعة طبيعية ولا تعرضه قبل الإجابة\.) النص: ([^]+)$/, function (m) { return ["r", "Read the text twice at a natural speed, and do not show it before the answers. Text: " + m[2]]; }]
  ];
  var look = function (t, id, nx) { t = norm(t); var v = M[t + "@" + id] || M[t]; if (v) return v; for (var i = 0; i < RX.length; i++) { var m = t.match(RX[i][0]); if (m) return RX[i][1](m, nx) || null; } var tt = ttl(t); return tt ? ["g", tt] : null; };
  D.documentElement.lang = "en"; // شريط العرض وأدواته بالإنجليزية
  var css = D.createElement("style"); css.id = "bi-css";
  css.textContent = ".bi{display:block;direction:ltr;unicode-bidi:isolate}.bi-g{font:500 .7em/1.4 Alexandria,system-ui,-apple-system,sans-serif;color:#1B6E8C;text-align:right;margin-top:2px}" +
    ".tt .bi-g{font-size:26px;line-height:1.3;margin-top:-2px}.tt h2:not(.bi-src){display:inline-block}.tt h2+.bi-g{display:inline-block;font-size:34px;margin:0 28px 0 0}.tt{top:64px}.cvt .bi-g{font-size:32px}.fact .bi-g,h3+.bi-g{margin-bottom:6px}.bi-r{text-align:left}.fact .bi-r{text-align:center}.tt .bi-r{font-size:31px;line-height:1.5;color:#2F6F6B;text-align:right}.tag.bi-r{display:inline-block}.cvt .bi-r{text-align:right}" +
    ".mdl .bi-g,.stu .bi-g,.no .bi-g{color:inherit;opacity:.8}.bi-src{display:none!important}body.bi-off .bi-g{display:none}body.edit .bi{display:none}body.edit .bi-src{display:revert!important}" +
    ".bi-hd{direction:rtl;text-align:right;margin:0}.w .bi-hd.bi-g{font:700 62px/1.4 Alexandria,system-ui,-apple-system,sans-serif;color:#035C58}.bi-in{font:500 34px/1.3 Alexandria,system-ui,-apple-system,sans-serif;color:#1B6E8C;margin-right:22px;unicode-bidi:isolate}body.bi-off .bi-sw{display:block!important}.w .q .bi-g{color:#CDEDEA}.w .c .bi-r{color:inherit}.w .li.bi-r{direction:ltr}.w .kmk{unicode-bidi:isolate}.w .bi-r>.kmk{margin-right:14px}" +
    "#biT{position:fixed;left:16px;bottom:16px;z-index:12;font:700 17px/1 Alexandria,system-ui,-apple-system,sans-serif;padding:12px 18px;border-radius:999px;border:2px solid #8CCBB0;background:#123A38;color:#fff;cursor:pointer;direction:ltr}#biT[aria-pressed=false]{opacity:.72}#biT.in{position:static;padding:9px 14px;font-size:15px;margin-inline-start:8px;background:transparent}#biT.in[aria-pressed=true]{background:#8CCBB0;color:#12294B}#notes{direction:ltr!important;text-align:left}";
  D.head.appendChild(css);
  // المقتطف العربي بين «» يبقى من اليمين إلى اليسار داخل السطر الإنجليزي
  var fill = function (n, t) { t.split(/(«[^»]*»)/).forEach(function (x) { if (/^«/.test(x) && /[\u0600-\u06ff]/.test(x) && !/[A-Za-z]/.test(x)) { var q = D.createElement("bdi"); q.dir = "rtl"; q.lang = "ar"; q.textContent = x; n.appendChild(q); } else if (x) n.appendChild(D.createTextNode(x)); }); };
  var slides = [].slice.call(D.querySelectorAll("section.sl")), KEY = "hiraa-deck-" + (location.pathname.length > 1 ? location.pathname : W.HIRAA_CODE || "");
  // عروض الورش (ws2deck): الرقم والوسم والعنوان الفرعي عناصر داخل السطر نفسه
  var core = function (e) { var c = e.cloneNode(true); c.querySelectorAll(".num,small,en,.kmk,.solo,svg").forEach(function (x) { x.remove(); }); return norm(c.textContent); };
  var after = function (e, n) { n.lang = "en"; e.after(n); };
  var wk = function (s) {
    s.querySelectorAll("aside").forEach(function (a) { var v = look(a.textContent); if (v && v[1]) a.textContent = v[1]; });
    s.querySelectorAll(".tab span").forEach(function (a) { var q = a.textContent.split(" · "); if (q[1]) a.textContent = q[1]; });
    s.querySelectorAll(".tab i").forEach(function (a) { a.textContent = a.textContent.replace(/(\d+) د$/, "$1 min"); a.dir = "ltr"; });
    s.querySelectorAll("button.bt").forEach(function (b) { var q = b.textContent.split(" · "), v = q[1] ? ["r", q[1]] : look(b.textContent); if (v && v[1]) { b.textContent = v[1]; b.dir = "ltr"; } b.dataset.h = "Hide"; });
    s.querySelectorAll(".kop > span:last-child, .kso b").forEach(function (b) { var v = look(b.textContent); if (v && v[0] === "r") { b.textContent = v[1]; b.dir = "auto"; } });
    s.querySelectorAll(".pn").forEach(function (x) { new MutationObserver(function () { if (/ من /.test(x.textContent)) x.textContent = x.textContent.replace(" من ", " of "); }).observe(x, { childList: true, characterData: true, subtree: true }); x.textContent = x.textContent.replace(" من ", " of "); });
    var hd = s.querySelector("h2.hd"); if (hd) { var t = core(hd), sm = hd.querySelector("small"), v1 = /[A-Za-z]{3}/.test(t) ? null : look(t), v2 = sm && look(sm.textContent);
      if (v1 && v1[1] || v2 && v2[1]) { var h = D.createElement("div"); h.className = "hd bi bi-g bi-hd"; h.dir = "rtl"; h.appendChild(D.createTextNode(t + (v1 && v1[1] ? " " : ""))); if (v1 && v1[1]) { var g = D.createElement("span"); g.dir = "ltr"; g.className = "bi-in"; fill(g, v1[1]); h.appendChild(g); }
        if (sm) { var m2 = D.createElement("small"); m2.appendChild(D.createTextNode(v2 && v2[0] === "r" ? "" : norm(sm.textContent))); if (v2 && v2[1]) { if (v2[0] !== "r") m2.appendChild(D.createTextNode(" — ")); var g2 = D.createElement("bdi"); g2.dir = "ltr"; fill(g2, v2[1]); m2.appendChild(g2); } h.appendChild(m2); }
        hd.classList.add("bi-src", "bi-sw"); after(hd, h); } }
    s.querySelectorAll("h1,h3,p,div.o,div.k").forEach(function (e) {
      if (e.closest(".bi") || e.querySelector("p,h3")) return; var t = core(e), en = e.querySelector("en"), lab = "", v, m;
      if ((m = t.match(/^(•|[أ-ي]{1,2}\)|\d\)) (.+)$/)) && !look(t)) { lab = m[1] + " "; t = m[2]; }
      if (en) { if (e.closest(".q,.tx,.li")) return; v = ["r", norm(en.textContent)]; } else { if (e.tagName === "H3" && / · [A-Z]/.test(t)) return; v = look(t); }
      if (!v || !v[1] || v[0] === "h" || v[0] === "b" || v[1] === t) return;
      var n = D.createElement("span"); n.dir = "ltr"; if (v[0] === "g") { n.className = "bi bi-g"; fill(n, v[1]); after(e, n); return; }
      n.className = "bi bi-r " + e.className; if (e.getAttribute("style")) n.style.cssText = e.getAttribute("style"); if (/^H/.test(e.tagName)) { var c = getComputedStyle(e); n.style.fontFamily = c.fontFamily; n.style.fontWeight = 700; n.style.color = c.color; n.style.fontSize = e.tagName === "H1" ? c.fontSize : "1.08em"; }
      e.querySelectorAll(":scope > .num, :scope > .kmk").forEach(function (x) { var y = x.cloneNode(true), w = look(y.textContent); if (w && w[1]) y.textContent = w[1]; n.appendChild(y); });
      var tx = D.createElement("span"); fill(tx, lab + v[1]); n.appendChild(tx); e.classList.add("bi-src"); after(e, n);
    });
    s.querySelectorAll(".kmk").forEach(function (y) { if (y.closest("p,h1,h2,h3")) return; var w = look(y.textContent); if (w && w[1]) y.textContent = w[1]; if (/^[\d–]+ of/.test(y.textContent)) y.dir = "ltr"; });
  };
  // مقاس نصّ شرائح الورش بعد إضافة الترجمة (منطق العرض نفسه)
  var wfit = function () { D.querySelectorAll(".w .bx").forEach(function (b) { var f = +(b.dataset.f || 38), pg = [].slice.call(b.querySelectorAll(".pg"));
      var over = function () { return b.scrollHeight > b.clientHeight + 2 || [].some.call(b.querySelectorAll(".tx,.c,.an,.q,.row,.g2"), function (x) { if (x.scrollHeight > x.clientHeight + 1) return true; var l = x.lastElementChild; return !!l && /(^| )(an|c|q)( |$)/.test(x.className) && l.offsetHeight > 0 && l.offsetTop + l.offsetHeight > (x === l.offsetParent ? 0 : x.offsetTop) + x.offsetHeight - 12; }); };
      var full = function () { if (!pg.length) return over(); var on = pg.findIndex(function (x) { return x.classList.contains("on"); }), r = false; pg.forEach(function (x, j) { pg.forEach(function (y, i) { y.classList.toggle("on", i === j); }); r = r || over(); }); pg.forEach(function (y, i) { y.classList.toggle("on", i === on); }); return r; };
      b.style.setProperty("--f", f + "px"); while (f > 23 && full()) { f -= 1; b.style.setProperty("--f", f + "px"); } }); };
  slides.forEach(function (s) {
    if (s.classList.contains("w")) { s.lang = "ar"; wk(s); return; }
    s.lang = "ar"; var id = s.id; s.querySelectorAll(".fact").forEach(function (x) { x.classList.add("fit"); }); // ليصغُر النص إن ضاقت البطاقة
    s.querySelectorAll("aside").forEach(function (a) { var v = look(a.textContent, id); if (v && v[1]) a.textContent = v[1]; });
    s.querySelectorAll(".st span").forEach(function (a) { var v = look(a.textContent, id); if (v && v[0] === "b") a.textContent = v[1]; });
    s.querySelectorAll("th").forEach(function (a) { var v = look(a.textContent, id); if (v && v[1]) { a.textContent = v[1]; a.dir = "ltr"; } });
    s.querySelectorAll("button.b").forEach(function (b) { var v = look(b.textContent, id); if (v && v[1]) { b.textContent = v[1]; b.dataset.t = v[1]; b.dir = "ltr"; new MutationObserver(function () { if (b.textContent === "إخفاء") b.textContent = "Hide"; }).observe(b, { childList: true, characterData: true, subtree: true }); } });
    s.querySelectorAll(".key span").forEach(function (x) { [].forEach.call(x.childNodes, function (n) { var v = n.nodeType === 3 && look(n.nodeValue, id); if (v && v[1]) n.nodeValue = v[1]; }); });
    s.querySelectorAll("h1,h2,h3,p,span.tag").forEach(function (e) {
      if (e.closest(".bi") || e.querySelector("p,h3") || e.classList.contains("bi-src")) return; var v; var nx = e.nextElementSibling, en = !!(nx && nx.classList.contains("en"));
      if (id === "g04" && OBJ && en && e.tagName === "P" && e.parentElement.closest(".c,.mdl,.bd") && !e.closest(".rowx,.cr")) { v = ["r", OBJ]; nx.classList.add("bi-src"); } else { if (e.tagName === "H1" && s.querySelector(".cvt .en")) return; v = look(e.textContent, id, en); }
      if (!v || v[0] === "b") return;
      if (v[0] === "h") { e.classList.add("bi-src"); return; } if (!v[1]) return;
      var n = D.createElement("span"); n.lang = "en"; n.dir = "ltr"; fill(n, v[1]);
      if (v[0] === "r") { n.className = "bi bi-r " + e.className; if (e.getAttribute("style")) n.style.cssText = e.getAttribute("style"); n.style.fontWeight = getComputedStyle(e).fontWeight; if (/^H/.test(e.tagName)) { var c = getComputedStyle(e); n.style.font = c.font; n.style.color = c.color; n.style.marginBottom = c.marginBottom; } e.classList.add("bi-src"); e.after(n); }
      else { n.className = "bi bi-g"; if (getComputedStyle(e).textAlign === "center") n.style.textAlign = "center"; var p = e.parentElement, f = getComputedStyle(p); if (f.display === "flex" && !/column/.test(f.flexDirection)) { var w = D.createElement("div"); w.style.cssText = "flex:1;min-width:0"; p.insertBefore(w, e); w.appendChild(e); w.appendChild(n); } else e.after(n); }
    });
  });
  var refit = function () { wfit(); slides.forEach(function (s) { var d = s.querySelector(".bd"); if (d) delete d.dataset.z; }); var i = slides.findIndex(function (s) { return s.classList.contains("on"); }); if (W.show) W.show(Math.max(0, i)); };
  var on = true; try { on = localStorage.getItem("hiraa-deck-en") !== "0"; } catch (e) {}
  var b = D.createElement("button"); b.id = "biT"; b.type = "button"; b.title = "Show or hide the small English translation"; D.body.appendChild(b);
  var paint = function () { D.body.classList.toggle("bi-off", !on); b.setAttribute("aria-pressed", String(on)); b.textContent = on ? "EN ✓" : "EN"; refit(); };
  b.onclick = function (e) { e.stopPropagation(); on = !on; try { localStorage.setItem("hiraa-deck-en", on ? "1" : "0"); } catch (x) {} paint(); };
  // حركات الشرائح بالإنجليزية، والزر ينتقل إلى شريط العرض حين يكتمل
  var FX = { smart: "Smart", fade: "Fade", slide: "Slide", zoom: "Zoom", none: "None" };
  var n0 = 0, iv = setInterval(function () { D.querySelectorAll("#fx option, #hbFx option").forEach(function (o) { if (FX[o.value] && o.textContent !== FX[o.value]) o.textContent = FX[o.value]; });
    var z = D.getElementById("hbZ"); if (z && b.parentElement !== z.parentElement) { b.className = "in"; z.parentElement.appendChild(b); } if (z && D.getElementById("hbFx") && n0++ > 6 || n0 > 90) clearInterval(iv); if (!z) n0 += .5; }, 200);
  paint(); if (D.fonts && D.fonts.ready) D.fonts.ready.then(function () { setTimeout(refit, 300); });
})();
