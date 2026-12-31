/* حراء · هوية المنصة في عرض المعلم (25 ديسمبر 2026)
   يُحقن في عرض الدرس قبل الشريط (hbar.js) وقبل متابعة الطالب (follow.js): رأس سماوي بطائرة الورق، وخلفية المنصة، وبطاقات بيضاء، وخط Alexandria، ودرجات الأزرق.
   لا يعدّل ملف العرض ولا تعديلات المعلم المحفوظة. إزالة سطر الحقن في app.js تعيد الشكل السابق.
   منذ 25 ديسمبر 2026 مساءً: كل المواد (العربية، والدراسات، وMSC، والسنع، والمسارات الدولية، والروضة). ما يخصّها تحت NX، وعروض الإسلامية 1–12 كما اعتُمدت.
   تبقى بألوانها: الصور والرسوم، وإطار الآيات والحديث، والأحمر للخطأ، والأخضر للصواب، والقناديل. */
(function () {
  "use strict";
  var W = window, D = document, stage = D.getElementById("stage");
  if (!stage || W.__hiraaId) return; W.__hiraaId = 1;
  var EN = (D.documentElement.lang || "").toLowerCase().indexOf("en") === 0, me = D.currentScript && D.currentScript.src || "";
  var ROOT = me ? new URL("../../", me).href : (W.__hiraaRoot || "../../../");

  var NX = !/\/IE-Y\d/.test(W.location.pathname);   /* كل ما عدا عروض التربية الإسلامية 1–12 */

  /* ---------- تحويل الألوان ---------- */
  var hsl = function (r, g, b) { r /= 255; g /= 255; b /= 255; var x = Math.max(r, g, b), n = Math.min(r, g, b), l = (x + n) / 2, d = x - n, s = d ? d / (1 - Math.abs(2 * l - 1)) : 0, h = 0; if (d) h = x === r ? ((g - b) / d + 6) % 6 : x === g ? (b - r) / d + 2 : (r - g) / d + 4; return [h * 60, s, l]; };
  var conv = function (r, g, b, bg) {
    var c = hsl(r, g, b), h = c[0], s = c[1], l = c[2], x = Math.max(r, g, b) - Math.min(r, g, b);
    if (h > 196 && h < 232 && l < 0.9) return null;               /* أزرق أصلًا */
    if (l > 0.965 && x < 8 && !(x > 3 && h < 90)) return null;   /* أبيض */
    if (x < 14 && l < 0.9) return null;                           /* رمادي */
    if ((h < 14 || h > 346) && l < 0.8) return null;              /* أحمر: خطأ وتنبيه */
    if (l >= 0.8) return h < 70 ? "#EAF5FF" : h < 160 ? "#E3F1FD" : h < 200 ? "#DDF0FF" : h < 235 ? "#E6F2FE" : h < 320 ? "#DFEBFB" : "#EDF4FD";
    if (l < 0.3) return x < 14 ? null : h < 70 ? "#0D4C8C" : "#0B3A6B";
    if (s < 0.28) return l < 0.6 ? "#35566F" : "#A5C9E8";
    if (l > 0.66) return "#8CC4F2";
    return h < 70 ? "#1266BB" : h < 165 ? "#1B7FCC" : h < 197 ? "#0F6FA8" : h < 335 ? "#4A63B8" : "#2B78B8";
  };
  var one = function (m) {
    var r, g, b, a = "", t;
    if (m.charAt(0) === "#") { t = m.slice(1); if (t.length === 3 || t.length === 4) t = t.replace(/./g, "$&$&"); if (t.length !== 6 && t.length !== 8) return m; r = parseInt(t.substr(0, 2), 16); g = parseInt(t.substr(2, 2), 16); b = parseInt(t.substr(4, 2), 16); if (t.length === 8) return m; }
    else { t = m.match(/[\d.]+/g); if (!t || t.length < 3 || /%/.test(m)) return m; r = +t[0]; g = +t[1]; b = +t[2]; a = t[3]; if (a !== undefined && +a < 0.45) return m; }
    var o = conv(r, g, b); if (!o) return m;
    return a !== undefined && a !== "" ? "rgba(" + parseInt(o.substr(1, 2), 16) + "," + parseInt(o.substr(3, 2), 16) + "," + parseInt(o.substr(5, 2), 16) + "," + a + ")" : o;
  };
  var COL = /#[0-9a-f]{3,8}\b|rgba?\([^)]*\)/gi;
  var paint = function (v) { return v.indexOf("url(") >= 0 ? v : v.replace(COL, one); };
  /* الأصفر القوي خلفيةً نصّها داكن: يصير سماويًا فاتحًا لا أزرق غامقًا */
  var paintP = function (p, v) { if (!NX) return paint(v); if (/background/.test(p)) v = v.replace(COL, function (m) { var h = m, t, c; if (h.charAt(0) === "#") { h = h.slice(1); if (h.length === 3) h = h.replace(/./g, "$&$&"); if (h.length !== 6) return m; t = [parseInt(h.substr(0, 2), 16), parseInt(h.substr(2, 2), 16), parseInt(h.substr(4, 2), 16)]; } else { t = (m.match(/[\d.]+/g) || []).map(Number); if (t.length !== 3) return m; } c = hsl(t[0], t[1], t[2]); return c[0] >= 41 && c[0] < 66 && c[1] > 0.55 && c[2] >= 0.5 && c[2] < 0.8 ? "#CDE8FF" : m; });
    return paint(/^--/.test(p) ? v.replace(COL, unred) : v); };
  var isRed = function (m) { var h = m.replace("#", ""), c; if (h.length === 3) h = h.replace(/./g, "$&$&"); if (!/^[0-9a-f]{6}$/i.test(h)) return false; c = hsl(parseInt(h.substr(0, 2), 16), parseInt(h.substr(2, 2), 16), parseInt(h.substr(4, 2), 16)); return (c[0] < 14 || c[0] > 346) && c[1] > 0.25 && c[2] < 0.8; };
  var unred = function (m) { return isRed(m) ? "#2B78B8" : m; };

  /* ---------- قواعد الأنماط والأنماط المكتوبة داخل الشرائح ---------- */
  var KEEP = /\.tframe|\.lp\b|\.lamp|\.ok\b|\.no\b|\.right|\.wrong|\.good|\.bad|\.win\b|\.correct|\.bi-|#hs|#hb|\.hb|\.flag|\.sig|\.mic|\.rec|@font-face|\.xd[gyr]\b/;
  var rule = function (r) {
    if (r.cssRules && r.cssRules.length && r.type !== 1) { [].forEach.call(r.cssRules, rule); }
    var st = r.style; if (!st || r.type === 5) return; var sel = r.selectorText || "", k = KEEP.test(sel), i, p, v, n, L = [], edge = "";
    for (i = 0; i < st.length; i++) L.push(st[i]);
    L.forEach(function (p) { v = st.getPropertyValue(p); if (!v) return; n = v;
      if (!k && /color|background|border|shadow|outline|fill|stroke|^--/.test(p)) n = paintP(p, v);
      if (/^border-(top|left|right|inline-start|inline-end|inline)-width$/.test(p) && parseFloat(v) >= 5 && !k && !/v-bub|::/.test(sel)) { n = "2px"; edge = p.replace("width", "color"); }
      if (n !== v) try { st.setProperty(p, n, st.getPropertyPriority(p)); } catch (e) {} });
    if (!k && (p = r.cssText.match(/border-(?:right|left|inline-start|inline-end|top): (\d+)px solid var/)) && +p[1] >= 5) edge = p[0].split(":")[0], n = "border";
    if (n === "border") { try { st.setProperty(edge, "2px solid #CFE1F2", "important"); } catch (e) {} return; }
    if (edge) try { st.setProperty(edge, "#CFE1F2", "important"); } catch (e) {}
  };
  var seen = [], sheets = function () { [].forEach.call(D.styleSheets, function (s) { try { if (seen.indexOf(s.ownerNode) >= 0) return; seen.push(s.ownerNode); if (s.ownerNode && /^(hb|hs|hic|hiraa-id|bi-)/.test(s.ownerNode.id || "")) return; [].forEach.call(s.cssRules, rule); } catch (e) {} }); };
  sheets();
  /* الشريط الملوّن الغليظ على حافة البطاقة يصير حدًّا رفيعًا كبطاقات المنصة */
  var EDGE = /border-(?:top|left|right|inline-start|inline-end)\s*:\s*(\d+)px solid [^;]+/g, THIN = "border:2px solid #CFE1F2";
  /* شريحة تذكر لونين فأكثر بالاسم (الأحمر، الأخضر…): لا تُمسّ ألوان ما بداخلها */
  var CW = /(?:^|[^\u0621-\u064A])(?:وال|بال|لل|ال|و|ب)?(?:احمر|حمراء|اخضر|خضراء|اصفر|صفراء|برتقالي|برتقاليه|بنفسجي|بنفسجيه)(?![\u0621-\u064A])|\b(?:red|green|yellow|purple|pink|brown)\b/i;
  var hue = function (e) { var s = e.closest && e.closest(".sl"); if (!s || s === e) return false; if (s.__hue === undefined) { var c = s.cloneNode(true); [].forEach.call(c.querySelectorAll("aside,style,script"), function (x) { x.remove(); }); var m = {}; (c.textContent.replace(/[\u064B-\u065F\u0670\u0640]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").match(new RegExp(CW.source, "gi")) || []).forEach(function (w) { w = w.toLowerCase().replace(/[^a-z\u0621-\u064A]/g, "").replace(/^(وال|بال|لل|ال)/, ""); m[/حمر/.test(w) ? "r" : /خضر/.test(w) ? "g" : /صفر/.test(w) ? "y" : /برتق/.test(w) ? "o" : /بنفس/.test(w) ? "p" : w] = 1; }); s.__hue = Object.keys(m).length > 1; } return s.__hue; };
  var WRONG = /خط[أا]|✗|✘|❌|👎|wrong|false|incorrect/i, NEG = /خط[أا]|لا نقول|لا تقل|✗|✘|✕|❌|👎|🚫|⚠|احذر|تنبيه|خطر|wrong|false|incorrect|danger|warning|avoid|don.t/i, bare = function (s) { return s.replace(/[\u064B-\u065F]/g, ""); };
  /* الأحمر لونَ شريحةٍ (لا خطأً) يصير أزرق: لونه هو لون شارة المرحلة أعلى الشريحة */
  var theme = function (s) { if (s.__th) return; s.__th = 1; var c = null; [].some.call(s.querySelectorAll("p[style*='border:2px solid'],span[style*='border:2px solid']"), function (e) { var m = e.getAttribute("style").match(/border:2px solid (#[0-9a-fA-F]{6})/); if (m) c = m[1]; return m; });
    if (!c || !isRed(c)) return; var rx = new RegExp(c, "gi"); [].forEach.call(s.querySelectorAll("[style]"), function (e) { var a = e.getAttribute("style"); if (rx.test(a) && !(e.textContent.trim().length < 16 && WRONG.test(bare(e.textContent)) && !/border:2px solid[^;]*;padding:4px/.test(a))) e.setAttribute("style", a.replace(rx, "#2B78B8")); rx.lastIndex = 0; }); };
  var inl = function (e) {
    if (NX && hue(e) && !(e.parentNode && e.parentNode.classList && e.parentNode.classList.contains("sl"))) { e.__id = e.getAttribute("style"); return; }
    if (e.closest && e.closest("svg,.tframe") ) return; var a = e.getAttribute("style"); if (!a || e.__id === a) return;
    if (/border-radius:\s*50%/.test(a) && /position:\s*absolute/.test(a) && !e.firstElementChild && !e.textContent.trim() && (NX ? /(?:^|;)\s*width:\s*(?:[2-9]\d\d|\d{4})px/ : /width:\s*[2-9]\d\dpx/).test(a)) { e.style.setProperty("display", "none", "important"); e.__id = e.getAttribute("style"); return; }   /* دوائر الزينة الكبيرة */
    var dot = /border-radius:\s*50%/.test(a) && !e.textContent.trim() && !e.firstElementChild; if (dot) { e.__id = a; return; }
    if (NX && !NEG.test(bare(e.textContent))) a = a.replace(/((?:^|;)\s*(?:color|border[\w-]*)\s*:)([^;]+)/g, function (m, p, v) { return p + v.replace(COL, unred); });   /* حدّ أحمر للزينة لا للخطأ */
    var n = a.replace(/([\w-]+)\s*:\s*([^;]+)/g, function (m, p, v) { return /color|background|border|shadow|^--/.test(p) ? p + ":" + paintP(p, v) : m; });
    n = n.replace(EDGE, function (m, w) { return +w >= (/top/.test(m) ? 7 : 5) ? THIN : m; });
    if (n !== e.getAttribute("style")) e.setAttribute("style", n); e.__id = e.getAttribute("style");
  };
  var sweep = function (n) { if (n.nodeType !== 1) return; if (NX) { if (n.classList.contains("sl")) theme(n); else if (n === stage) [].forEach.call(n.querySelectorAll(":scope>.sl"), theme); } if (n.hasAttribute("style")) inl(n); [].forEach.call(n.querySelectorAll("[style]"), inl); };
  sweep(stage);
  [].forEach.call(stage.querySelectorAll('svg[viewBox="0 0 1920 200"] path'), function (e) { e.setAttribute("fill", "#8CC4F2"); });   /* موجة أسفل الشريحة */
  new MutationObserver(function (L) { L.forEach(function (m) { if (m.type === "childList") [].forEach.call(m.addedNodes, sweep); }); }).observe(stage, { childList: true, subtree: true });

  /* ---------- الرأس السماوي وما تحته ---------- */
  var F = function (fam, file, w, x) { return '@font-face{font-family:"' + fam + '";font-weight:' + w + ';src:url("' + ROOT + "art/fonts/" + file + '.woff2") format("woff2");font-display:block' + (x || "") + "}"; };
  var side = EN ? "right" : "left", inn = EN ? "left" : "right";
  var path = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 124" fill="none"><path d="M8 96C96 108 128 40 214 52s86 58 168 30 74-40 120-46" stroke="#fff" stroke-width="5" stroke-dasharray="4 15" stroke-linecap="round"/></svg>');
  var wave = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080"><path d="M0 830C330 760 560 900 960 880s620-140 960-70V1080H0z" fill="#DDF1FF"/><path d="M0 905C360 830 640 960 1020 940s600-110 900-50V1080H0z" fill="#fff"/></svg>');
  var css = D.createElement("style"); css.id = "hiraa-id";
  css.textContent = F("Alexandria", "alexandria-arabic", "100 900", ";size-adjust:88%;unicode-range:U+0600-06FF,U+0750-077F,U+200C-200F,U+FB50-FDFF,U+FE70-FEFC") + F("Alexandria", "alexandria-latin", "100 900", ";size-adjust:94%;unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02C6-02DC,U+2000-200B,U+2010-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215") + F("Alexandria", "alexandria-latin-ext", "100 900", ";size-adjust:94%;unicode-range:U+0100-0130,U+0132-0151,U+0154-024F,U+02B0-02C5,U+0300-036F,U+1E00-1EFF") + F("Alexandria", "alexandria-symbols", "100 900", ";size-adjust:94%;unicode-range:U+2070-20A0,U+2116,U+2126,U+2150-2190,U+2192,U+2194-2211,U+2213-2214,U+2216-22FF,U+25A0-25CA") +
    "html body #stage>.sl.sl:not([data-tone=deep]){background:#F3FAFF!important;color:#14304D}html body #stage>.sl.sl[data-tone=deep]{background:#0B2F52!important}" +
    "html body #stage>.sl.sl:not([data-tone=deep]):has(>.titlebar)::before{content:'';position:absolute;inset:0 0 auto 0;height:124px;z-index:0;background:#BFE6FF url(\"" + path + "\") " + side + " 250px center/520px 116px no-repeat}" +
    "html body #stage>.sl.sl:not([data-tone=deep]):has(>.titlebar)::after{content:'';position:absolute;top:22px;" + side + ":690px;width:118px;height:64px;z-index:0;background:url(\"" + ROOT + "art/home/sky/plane.webp\") center/contain no-repeat" + (EN ? "" : ";transform:scaleX(-1)") + "}" +
    "html body #stage>.sl>.titlebar{top:0!important;height:124px;align-items:center}" +
    "html body #stage>.sl:not([data-tone=deep])>.titlebar h1{color:#0B2F52!important;border:0!important;background:none!important;padding:0!important;font-size:60px;line-height:1.4!important;position:relative;top:6px}" +
    "html body #stage>.sl>.logo{top:31px!important;opacity:1!important}" +
    "html body #stage>.sl .foot{color:#4C6178}" +
    "html body #stage>.sl>svg[viewBox='0 0 1920 1080']>circle{display:none}" +
    "html body #stage .ansbtn.ansbtn{background:#1266BB!important;color:#fff!important;box-shadow:0 6px 16px rgba(18,102,187,.25)!important}html body #stage .ansbtn.pinned{background:#0D4C8C!important}html body #stage .ansbtn .xbulb{filter:brightness(0) invert(1)}" +
    "html body #stage .pr.pr{border:2px solid #CFE1F2!important}" +
    /* الغلاف: سماء هادئة بطائرة الورق وموجة بيضاء */
    "html body #stage>.sl.sl:has(>.cv2t){background:#BFE6FF url(\"" + wave + "\") center bottom/1920px 1080px no-repeat!important}" +
    "html body #stage>.sl.sl:has(>.cv2t)::before{content:'';position:absolute;top:70px;" + side + ":330px;width:760px;height:168px;background:url(\"" + path + "\") center/contain no-repeat}" +
    "html body #stage>.sl.sl:has(>.cv2t)::after{content:'';position:absolute;top:54px;" + side + ":1040px;width:190px;height:100px;background:url(\"" + ROOT + "art/home/sky/plane.webp\") center/contain no-repeat" + (EN ? "" : ";transform:scaleX(-1)") + "}" +
    "html body #stage>.sl .cv2bar{display:none}html body #stage>.sl .cv2a{z-index:1}html body #stage>.sl .cv2a img{background:#fff;border-radius:32px;padding:14px;width:auto!important;max-width:960px;box-shadow:0 10px 28px rgba(11,47,82,.12)}";
  D.head.appendChild(css);

  /* عروض الصفوف 1–5: لا رأس ثابت فيها، فيُقاس موضع عنوان كل شريحة ويوضع الشريط السماوي خلفه */
  if (NX) {
    css.textContent += "html body #stage>.sl.hid-b::before,html body #stage>.sl.hid-cv::before{content:'';position:absolute;inset:0;z-index:-1}" +
      "html body #stage>.sl.hid-b::before{bottom:auto;height:var(--hid-h,150px);background:#BFE6FF url(\"" + path + "\") " + side + " 290px top 18px/520px 116px no-repeat}" +
      "html body #stage>.sl.hid-b::after{content:'';position:absolute;top:30px;" + side + ":730px;width:118px;height:64px;z-index:-1;background:url(\"" + ROOT + "art/home/sky/plane.webp\") center/contain no-repeat" + (EN ? "" : ";transform:scaleX(-1)") + "}" +
      "html body #stage>.sl.hid-b.hid-np::before{background-image:none}" +
      "html body #stage>.sl.hid-b,html body #stage>.sl.hid-cv{isolation:isolate}html body #stage>.sl.hid-b h2.hid-h{color:#0B2F52!important}html body #stage>.sl.hid-b h2.hid-h::after,html body #stage>.sl.hid-b .hd>i{display:none!important}" +
      "html body #stage>.sl.sl.hid-cv{background:#BFE6FF url(\"" + wave + "\") center bottom/1920px 1080px no-repeat!important}html body #stage>.sl.hid-cv h1{color:#0B2F52!important}" +
      "html body #stage>.sl>i.dc,html body #stage>.sl.hid-cv>.cvbg,html body #stage>.sl.hid-cv .cvsun{display:none!important}html body #stage>.sl>.bnd{background:transparent!important}" +
      "html body #stage>.sl>.hid-tt{position:absolute;display:block;right:120px;top:104px;font:700 60px/1.45 Alexandria,system-ui,-apple-system,sans-serif;color:#0B2F52;animation:none!important}" +
      "html body #stage>.sl.hid-t>.bd{gap:12px!important}html body #stage>.sl.hid-t>.bd .c{padding-top:12px!important;padding-bottom:12px!important;line-height:1.5!important}" +
      "html body #stage .cvL,html body #stage .cvL span{background:#fff!important;box-shadow:0 10px 24px rgba(11,47,82,.14)!important}html body #stage .cvL{border-color:#fff!important;color:#1266BB!important}html body #stage .cvL span{color:#1266BB!important}" +
      "html body #stage .mabtn,html body #stage .mfb{background:#1266BB!important;color:#fff!important;box-shadow:0 6px 16px rgba(18,102,187,.25)!important;animation:none!important}html body #stage .mabox,html body #stage .mfo{background:#fff!important;border:2px solid #8CC4F2!important}";
    var mark = function (sl, i) {
      if (sl.classList.contains("hid-b") || sl.classList.contains("hid-cv")) return;
      if (sl.querySelector("h1") || (i === 0 && !sl.querySelector("h2"))) { sl.classList.add("hid-cv");
        [].forEach.call(sl.children, function (e) { if (e.tagName === "DIV" && !e.firstElementChild && !e.textContent.trim() && e.offsetWidth >= 1900 && e.offsetHeight >= 1000) e.style.setProperty("display", "none", "important"); });
        [].forEach.call(sl.querySelectorAll("[style*='#E2574C'],[style*='#E1574A']"), function (e) { e.setAttribute("style", e.getAttribute("style").replace(/#E2574C|#E1574A/gi, "#fff").replace(/box-shadow:[^;]+/, "box-shadow:0 10px 24px rgba(11,47,82,.14)")); });
        /* عنوان الغلاف الطويل يصغر قليلًا حتى يبقى كل النص داخل الشريحة */
        var h1 = sl.querySelector("h1"), low = function () { var S0 = sl.getBoundingClientRect(), m = 0; [].forEach.call(sl.querySelectorAll("h1,p:not(.cvb),span"), function (e) { if (e.closest("aside,.cvpic,svg")) return; var q = e.getBoundingClientRect(); if (q.height) m = Math.max(m, (q.bottom - S0.top) / (S0.width / 1920 || 1)); }); return m; };
        if (h1) for (var z = parseFloat(W.getComputedStyle(h1).fontSize), n = 0; n < 6 && low() > 985; n++) h1.style.setProperty("font-size", (z *= 0.93) + "px", "important");
        return; }
      var h = sl.querySelector("h2"), R = sl.getBoundingClientRect(), k = R.width / 1920 || 1, T = R.top;
      var y = function (v) { return (v - T) / k; }, b, bot;
      if (!h || !h.textContent.trim()) { h = null; [].forEach.call(sl.querySelectorAll("p,h3"), function (e) { var q = e.getBoundingClientRect(); if (q.height && y(q.top) < 230 && e.textContent.trim() && parseFloat(W.getComputedStyle(e).fontSize) >= 40 && (!h || q.top < h.getBoundingClientRect().top)) h = e; }); }   /* عنوان المجموعة مكتوب في فقرة */
      /* «أنقد العبارة» في الدراسات بلا عنوان في ملفها: يُكتب على الرأس هنا (عنصر div فلا يدخل في تعديلات المعلم المحفوظة) */
      if (!h && sl.id === "critique" && !EN) { h = D.createElement("div"); h.className = "hid-h hid-tt"; h.setAttribute("role", "heading"); h.setAttribute("aria-level", "2"); h.textContent = /[\u064B-\u0652]/.test((stage.querySelector("h2") || sl).textContent) ? "أَنْقُدُ الْعِبارَةَ" : "أنقد العبارة"; sl.appendChild(h); }
      if (!h) { sl.style.setProperty("--hid-h", "132px"); sl.classList.add("hid-b"); return; }
      b = h.getBoundingClientRect(); bot = y(b.bottom); if (!b.height || y(b.top) > 260) return;
      /* بطاقة العنوان البيضاء وشريطها الجانبي: العنوان على الرأس مباشرة كبقية الشرائح */
      var c = h.parentElement; if (c !== sl && c.children.length === 1 && /background:\s*(#fff|white|rgb\(255)/i.test(c.getAttribute("style") || "")) { c.style.setProperty("background", "none", "important"); c.style.setProperty("box-shadow", "none", "important"); c.style.setProperty("padding-inline", "0", "important"); var v = c.previousElementSibling; if (v && !v.textContent.trim() && !v.firstElementChild) v.style.setProperty("display", "none", "important"); }
      var p = h.parentElement; while (p && p !== sl) { var qb = y(p.getBoundingClientRect().bottom); if (qb < 330 && qb > bot) bot = qb; p = p.parentElement; }
      [].forEach.call(sl.querySelectorAll(":scope>.hrow"), function (e) { var q = y(e.getBoundingClientRect().bottom); if (q < 330 && q > bot) bot = q; });
      [].forEach.call(sl.querySelectorAll(".hbar"), function (e) { e.style.visibility = "hidden"; });
      sl.style.setProperty("--hid-h", Math.round(Math.min(330, bot + 14)) + "px"); h.classList.add("hid-h"); sl.classList.add("hid-b");
      /* الخط العربي أعرض قليلًا: إن خرج آخر البطاقات عن الشريحة ضاقت المسافات بينها */
      var bd = sl.querySelector(":scope>.bd"); if (bd && [].some.call(bd.querySelectorAll("p,button,h3"), function (e) { return y(e.getBoundingClientRect().bottom) > 1072; })) sl.classList.add("hid-t");
      /* الطائرة وخطّها يختفيان حيث يصل إليهما العنوان أو الشارات */
      var g = D.createRange(), hit = false; [].forEach.call(sl.querySelectorAll("h2,p,span,small"), function (e) { if (hit || !e.textContent.trim() || e.closest("aside,.bnd,.st")) return; g.selectNodeContents(e); [].forEach.call(g.getClientRects(), function (q) { if (!q.width || y(q.top) > 100) return; var l = (EN ? R.right - q.right : q.left - R.left) / k; if (l < 862 && l + q.width / k > 290 && y(q.bottom) > 26) hit = true; }); });
      if (hit) sl.classList.add("hid-np");
    };
    var all = function () { [].forEach.call(stage.querySelectorAll(":scope>.sl"), mark); };
    (D.fonts && D.fonts.ready ? D.fonts.ready : Promise.resolve()).then(function () { setTimeout(all, 40); });
    /* شرائح العربية التي تُضاف بعد الفتح (deepen.js): أنماطها ورأسها بعد اكتمالها */
    if (W.HIRAA_DEEP) { var n0 = 0, iv = setInterval(function () { if (!W.__booted && n0++ < 150) return; clearInterval(iv); sheets(); all(); setTimeout(all, 500); }, 80); }
  } else if (!stage.querySelector(".titlebar")) {
    var K = function () { var b = stage.getBoundingClientRect(); return (b.width / 1920) || 1; }, out = [];
    var band = function (sl, i) {
      if (!sl.id) sl.id = "hid-s" + i;
      var h = sl.querySelector("h2"), k = K(), T = sl.getBoundingClientRect().top; if (!h || sl.querySelector("h1")) return;
      var b = h.getBoundingClientRect(), top = (b.top - T) / k, bot = (b.bottom - T) / k; if (!b.height || top > 260) return;
      var p = h.parentElement; while (p && p !== sl) { var q = p.getBoundingClientRect(), qb = (q.bottom - T) / k; if (qb < 330 && qb > bot) bot = qb; p = p.parentElement; }
      [].forEach.call(sl.querySelectorAll("div[style]"), function (e) { if (!e.firstElementChild && !e.textContent.trim() && /height:\s*[6-9]px/.test(e.getAttribute("style")) && /width:\s*(1\d\dpx|100%)/.test(e.getAttribute("style"))) e.style.visibility = "hidden"; });
      var H = Math.round(Math.min(330, bot + 18));
      out.push("html body #stage>#" + CSS.escape(sl.id) + "::before{height:" + H + "px}");
      sl.classList.add("hid-b");
    };
    css.textContent += "html body #stage>.sl.hid-b::before{content:'';position:absolute;inset:0 0 auto 0;height:150px;background:#BFE6FF url(\"" + path + "\") " + (EN ? "right" : "left") + " 290px top 18px/520px 116px no-repeat}" +
      "html body #stage>.sl.hid-b::after{content:'';position:absolute;top:22px;" + side + ":730px;width:118px;height:64px;background:url(\"" + ROOT + "art/home/sky/plane.webp\") center/contain no-repeat" + (EN ? "" : ";transform:scaleX(-1)") + "}" +
      "html body #stage>.sl.hid-b{isolation:isolate}html body #stage>.sl.hid-b::before,html body #stage>.sl.hid-b::after{z-index:-1}html body #stage>.sl.hid-b h2{color:#0B2F52!important}html body #stage>.sl.hid-b>.stg{display:none!important}";
    var go = function () { [].forEach.call(stage.querySelectorAll(":scope>.sl"), band); css.textContent += out.join(""); };
    (D.fonts && D.fonts.ready ? D.fonts.ready : Promise.resolve()).then(function () { setTimeout(go, 60); });
  }
  /* الطائرة تختفي حيث تزاحمها أزرار الرأس */
  css.textContent += "html body #stage>.sl.hid-np.hid-np::after{display:none!important}";
  setTimeout(function () { var b = stage.getBoundingClientRect(), k = (b.width / 1920) || 1; [].forEach.call(stage.querySelectorAll(":scope>.sl>.titlebar"), function (t) { var S = t.parentNode.getBoundingClientRect(), hit = [].some.call(t.querySelectorAll("button,.pill,span,a,p"), function (e) { var r = e.getBoundingClientRect(); if (!r.width) return false; var l = EN ? (S.right - r.right) / k : (r.left - S.left) / k, w = r.width / k; return l < 812 && l + w > 686; }); if (hit) t.parentNode.classList.add("hid-np"); }); }, 80);
  D.documentElement.classList.add("hiraa-id");
})();
