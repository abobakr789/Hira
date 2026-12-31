/* أهداف الدرس ومعاييره داخل عرض المعلم (العربية لغير الناطقين): العربية أولًا، وزر للإنجليزية. البيانات من قاعدة البيانات، ولا تُغيَّر نصوص العرض ولا تعديلات المعلم. */
(function () {
  var G = window.__hiraaGoals; if (!G || document.getElementById("hg-css") || document.getElementById("c1css")) return; /* عروض c1 فيها الهدف والمعايير بنصها ومعها الإنجليزية */
  var slides = [].slice.call(document.querySelectorAll("section.sl")), plain = function (s) { return String(s || "").replace(/[\u064B-\u0652]/g, ""); };
  var goal = slides.filter(function (s) { var h = s.querySelector("h2"); return h && /معايير (ال)?نجاح|أهداف درسنا|هدف الدرس/.test(plain(h.textContent)); })[0];
  var host = goal || document.getElementById("s2") || slides[1]; if (!host) return;
  var css = document.createElement("style"); css.id = "hg-css";
  css.textContent = ".hg-open{position:absolute;left:50%;bottom:92px;transform:translateX(-50%);z-index:40;font:inherit;font-size:30px;font-weight:700;padding:10px 30px;border-radius:999px;border:2px solid #0FA4AF;background:#FFFDF8;color:#12294B;cursor:pointer}" +
    ".hg-p{position:absolute;inset:28px 40px 84px;z-index:60;background:#FFFDF8;border:2px solid #0FA4AF;border-radius:28px;padding:26px 44px;color:#12294B;overflow:auto;box-shadow:0 18px 50px rgba(18,41,75,.18)}.hg-p[hidden],.hg-p [hidden]{display:none!important}" +
    ".hg-bar{display:flex;gap:16px;direction:ltr;justify-content:flex-start}.hg-bar button{font:inherit;font-size:30px;font-weight:700;min-width:64px;padding:8px 28px;border-radius:999px;border:2px solid #12294B;background:#fff;color:#12294B;cursor:pointer}.hg-bar .hg-lang{background:#12294B;color:#fff}" +
    ".hg-p h3{font-size:46px;margin:6px 0 14px}.hg-obj{font-size:36px;line-height:1.75;background:#E3F5F6;border-radius:18px;padding:14px 26px;margin:0 0 18px}.hg-p ol{list-style:none;margin:0;padding:0;display:grid;gap:14px}" +
    ".hg-p li{display:flex;gap:20px;align-items:center;font-size:34px;line-height:1.65;background:#fff;border-radius:16px;padding:12px 22px;border:1px solid #E6DDCB}.hg-p li b{flex:none;width:150px;font-size:28px}";
  document.head.appendChild(css);
  var LV = [["#9A5B2E", "برونزي", "Bronze"], ["#5F6C78", "فضي", "Silver"], ["#8A6608", "ذهبي", "Gold"], ["#6B46A8", "تحدٍّ", "Challenge"]];
  var el = function (t, c, x) { var n = document.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; return n; };
  var block = function (d, en) {
    var w = el("div"); w.dir = en ? "ltr" : "rtl"; w.lang = en ? "en" : "ar";
    w.appendChild(el("h3", "", en ? "Lesson goal and success criteria" : "هَدَفُ الدَّرْسِ وَمَعاييرُ النَّجاحِ"));
    w.appendChild(el("p", "hg-obj", "🎯 " + d.obj));
    var ol = el("ol"); d.sc.forEach(function (t, i) { var li = el("li"), v = LV[Math.min(i, 3)], b = el("b", "", v[en ? 2 : 1]); b.style.color = v[0]; li.appendChild(b); li.appendChild(el("span", "", t)); ol.appendChild(li); });
    w.appendChild(ol); return w;
  };
  var panel = el("div", "hg-p"), bar = el("div", "hg-bar"), lang = el("button", "hg-lang", "English"), x = el("button", "", "✕"), ar = block(G.ar, false), en = block(G.en, true);
  lang.type = x.type = "button"; x.setAttribute("aria-label", "إغلاق"); if (G.first === "en") { ar.hidden = true; lang.textContent = "العربية"; } else en.hidden = true;
  bar.appendChild(lang); bar.appendChild(x); panel.appendChild(bar); panel.appendChild(ar); panel.appendChild(en);
  var open = el("button", "hg-open", G.first === "en" ? "🎯 Goals · العربية" : "🎯 الأهداف · English"); open.type = "button";
  ["click", "pointerup", "touchend"].forEach(function (ev) { panel.addEventListener(ev, function (e) { e.stopPropagation(); }); open.addEventListener(ev, function (e) { e.stopPropagation(); }); });
  lang.addEventListener("click", function () { var to = en.hidden; en.hidden = !to; ar.hidden = to; lang.textContent = to ? "العربية" : "English"; });
  x.addEventListener("click", function () { panel.hidden = true; });
  open.addEventListener("click", function () { panel.hidden = false; });
  /* شريحة الأهداف تفتح اللوحة مباشرة، إلا إن كان للمعلم تعديل محفوظ عليها فتبقى شريحته كما هي */
  var saved = false; try { var sv = JSON.parse(localStorage.getItem("hiraa-deck-" + (location.pathname.length > 1 ? location.pathname : "")) || "{}"); saved = !!(host.id && sv[host.id]); } catch (e) {}
  panel.hidden = !goal || saved;
  host.appendChild(open); host.appendChild(panel);
})();
