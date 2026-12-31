/* استوديو المجموعات المتصل — شاشة المعلم داخل العرض.
   يظهر زرّه حين توجد حصة مباشرة، ويعمل على رمز الدخول نفسه. كل القراءة والكتابة عبر الدالة dg_host (المضيف فقط). */
(function () {
  "use strict";
  var W = window, D = document, H = W.__hiraa;
  if (!H || !H.sb || !H.staff || W.__hbStudio) return;
  W.__hbStudio = 1;
  var EN = H.lang === "en" || /-NN-/i.test(String(H.deck || ""));
  var T = function (ar, en) { return EN ? en : ar; };
  var COL = ["#E58A2B", "#3F8FCF", "#6B54C6", "#3E9E5B", "#C94F6D", "#0F9D9D", "#8C5D27", "#546A7B"];
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var live = null, S = null, open = false, sig = "", n = 4, view = "work", guid = {}, busy = false, err = "";

  var css = D.createElement("style");
  css.textContent =
    "#hsBtn{position:fixed;z-index:2147482000;inset-inline-start:12px;bottom:calc(84px + env(safe-area-inset-bottom));display:flex;align-items:center;gap:7px;border:0;border-radius:999px;background:#0E3A40;color:#fff;font:800 14px/1 Alexandria,system-ui,-apple-system,sans-serif;padding:12px 16px;box-shadow:0 6px 18px rgba(0,0,0,.28);cursor:pointer}" +
    "#hsBtn[hidden]{display:none}body:has(#hbQuiz.on) #hsBtn{display:none}" +
    "#hsBtn b{background:#F2B632;color:#2B1C00;border-radius:999px;min-width:20px;padding:2px 6px;font-size:12px}" +
    "#hsBg{position:fixed;inset:0;z-index:2147482995;background:rgba(6,20,26,.62);display:flex;align-items:center;justify-content:center;padding:14px;font-family:Alexandria,system-ui,-apple-system,sans-serif}" +
    "#hsBg *{box-sizing:border-box}#hsBg [hidden]{display:none}" +
    "#hsBox{background:#F7FAF9;color:#102235;width:min(1060px,100%);max-height:100%;overflow:auto;border-radius:22px;padding:18px 20px 22px}" +
    ".hs-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px}.hs-top{justify-content:space-between;margin-bottom:12px}.hs-top h3{margin:0;font-size:22px}" +
    ".hs-b{border:2px solid #C9D8D6;background:#fff;color:#102235;border-radius:12px;padding:9px 14px;font:700 14px/1.4 inherit;cursor:pointer;min-height:40px}" +
    ".hs-b.pri{background:#0F766E;border-color:#0F766E;color:#fff}.hs-b.warn{border-color:#E0A100;background:#FFF6DC;color:#6B4E00}.hs-b.on{background:#0E3A40;border-color:#0E3A40;color:#fff}.hs-b:disabled{opacity:.45;cursor:default}" +
    ".hs-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:12px}" +
    ".hs-card{background:#fff;border:1px solid #DCE7E5;border-top:6px solid var(--c);border-radius:16px;padding:12px 14px;display:flex;flex-direction:column;gap:8px}" +
    ".hs-card h4{margin:0;font-size:17px}.hs-mem{font-size:13px;color:#566}.hs-task{font-size:14px;margin:0;color:#334}" +
    ".hs-body{font-size:16px;line-height:1.7;white-space:pre-wrap;overflow-wrap:anywhere;background:#F2F6F5;border-radius:10px;padding:10px;margin:0;min-height:48px}" +
    ".hs-pill{font-size:12px;font-weight:800;border-radius:999px;padding:3px 10px;background:#E7EEEC}.hs-pill.sent{background:#FFE8A3;color:#6B4E00}.hs-pill.published{background:#D5F2DF;color:#146236}.hs-pill.revision{background:#FBE0D5;color:#8A3413}" +
    ".hs-in{width:100%;border:2px solid #C9D8D6;border-radius:12px;padding:9px 11px;font:500 15px/1.5 inherit;background:#fff;color:#102235}" +
    ".hs-star{border:0;background:none;font-size:24px;line-height:1;cursor:pointer;color:#C9D2D6;padding:4px}.hs-star.on{color:#F2B632}" +
    ".hs-lbl{display:block;font-weight:700;font-size:13px;margin:8px 0 4px}" +
    ".hs-show .hs-body{font-size:22px}.hs-err{color:#A32D12;font-weight:700}.hs-hint{color:#566;font-size:14px;margin:4px 0 12px}";
  D.head.appendChild(css);

  var btn = D.createElement("button"); btn.type = "button"; btn.id = "hsBtn"; btn.hidden = true; D.body.appendChild(btn);
  var paintBtn = function () {
    btn.hidden = !live || open;
    var sent = S && S.works ? S.works.filter(function (w) { return w.status === "sent"; }).length : 0;
    btn.innerHTML = "🧩 " + T("المجموعات", "Groups") + (sent ? " <b>" + sent + "</b>" : "");
  };
  var bg = null;
  var rpc = function (action, data) {
    var id = live;
    if (!id) return Promise.resolve();
    return H.sb.rpc("dg_host", { p_live: id, p_action: action, p_data: data || {} }).then(function (r) {
      if (id !== live) return;
      if (r.error) err = T("تعذّر الاتصال. حاول مرة أخرى.", "Could not connect. Try again.");
      else { err = ""; S = r.data; }
      paintBtn(); paint();
    }, function () { err = T("تعذّر الاتصال. حاول مرة أخرى.", "Could not connect. Try again."); paint(); });
  };
  var close = function () { open = false; if (bg) { bg.remove(); bg = null; } sig = ""; paintBtn(); };

  var setup = function () {
    var names = [], i;
    for (i = 1; i <= n; i++) names.push(T("المجموعة " + i, "Group " + i));
    var old = {};
    Array.prototype.forEach.call(bg.querySelectorAll("[data-task]"), function (el) { old[el.getAttribute("data-task")] = el.value; });
    var prev = (S && S.teams) || [];
    var all = bg.querySelector("#hsAll"), allv = all ? all.value : "";
    return '<p class="hs-hint">' + T("يختار كل طالب مجموعته من جهازه، ويكتب أحدهم خلاصة العمل ثم يرسلها إليك.", "Each student picks a group on their device; one types the group's answer and sends it to you.") + "</p>" +
      '<div class="hs-row"><b>' + T("عدد المجموعات", "Number of groups") + "</b>" + [2, 3, 4, 5, 6].map(function (k) { return '<button type="button" class="hs-b' + (k === n ? " on" : "") + '" data-n="' + k + '">' + k + "</button>"; }).join("") + "</div>" +
      '<label class="hs-lbl" for="hsAll">' + T("مهمة مشتركة للجميع", "One task for every group") + '</label><textarea class="hs-in" id="hsAll" rows="2" maxlength="300">' + esc(allv) + "</textarea>" +
      names.map(function (nm, k) { var v = old[k] != null ? old[k] : (prev[k] && prev[k].task) || (W.__studioTasks && W.__studioTasks[k]) || ""; return '<label class="hs-lbl" for="hsT' + k + '">' + esc(nm) + " · " + T("مهمة خاصة (اختياري)", "own task (optional)") + '</label><input class="hs-in" id="hsT' + k + '" data-task="' + k + '" maxlength="300" value="' + esc(v) + '">'; }).join("") +
      '<div class="hs-row" style="margin-top:14px"><button type="button" class="hs-b pri" data-go="1">' + T("ابدأ عمل المجموعات", "Start group work") + "</button></div>";
  };

  var LBL = function (s) { return { draft: T("يكتبون", "Writing"), sent: T("بانتظار مراجعتك", "Waiting for you"), revision: T("يعدّلون", "Revising"), published: T("معروض للصف", "Shown to class") }[s] || T("لم يبدأوا", "Not started"); };
  var stars = function (k) { return "★★★".slice(0, k) + "☆☆☆".slice(0, 3 - k); };
  var cards = function () {
    return '<div class="hs-grid">' + S.teams.map(function (t, i) {
      var g = i + 1, w = S.works.filter(function (x) { return x.grp === g; })[0], st = w ? w.status : "";
      var mem = S.members.filter(function (m) { return m.grp === g; }).map(function (m) { return m.nick; });
      var gv = guid[g] != null ? guid[g] : (w ? w.guidance : "");
      return '<div class="hs-card" style="--c:' + COL[i % 8] + '"><div class="hs-row" style="justify-content:space-between"><h4>' + esc(t.name) + '</h4><span class="hs-pill ' + st + '">' + LBL(st) + "</span></div>" +
        '<div class="hs-mem">👥 ' + (mem.length ? mem.map(esc).join("، ") : T("لا أحد بعد", "No one yet")) + "</div>" +
        (t.task ? '<p class="hs-task" dir="auto">' + esc(t.task) + "</p>" : "") +
        (w && w.body ? '<p class="hs-body" dir="auto">' + esc(w.body) + "</p>" : "") +
        (w && w.body ? '<div class="hs-row">' + [1, 2, 3].map(function (k) { return '<button type="button" class="hs-star' + (w.stars >= k ? " on" : "") + '" data-star="' + k + '" data-g="' + g + '" aria-label="' + k + '">★</button>'; }).join("") + "</div>" +
          '<input class="hs-in" data-guid="' + g + '" maxlength="400" dir="auto" placeholder="' + T("توجيهك: نقطة قوة وخطوة تحسين", "Feedback: one strength, one next step") + '" value="' + esc(gv) + '">' +
          '<div class="hs-row"><button type="button" class="hs-b warn" data-rev="revision" data-g="' + g + '">' + T("أعدها للتعديل", "Send back") + "</button>" +
          (st === "published" ? '<button type="button" class="hs-b" data-rev="sent" data-g="' + g + '">' + T("أخفها عن الصف", "Hide from class") + "</button>"
            : '<button type="button" class="hs-b pri" data-rev="published" data-g="' + g + '">' + T("اعتمدها واعرضها", "Approve and show") + "</button>") + "</div>" : "") +
        "</div>";
    }).join("") + "</div>";
  };
  var shown = function () {
    var list = S.works.filter(function (w) { return w.status === "published"; });
    if (!list.length) return '<p class="hs-hint">' + T("لم تعتمد أي عمل بعد.", "Nothing approved yet.") + "</p>";
    return '<div class="hs-grid hs-show">' + list.map(function (w) {
      var i = w.grp - 1;
      return '<div class="hs-card" style="--c:' + COL[i % 8] + '"><div class="hs-row" style="justify-content:space-between"><h4>' + esc((S.teams[i] || {}).name || w.grp) + '</h4><span style="color:#E0A100;font-size:22px">' + stars(w.stars) + '</span></div><p class="hs-body" dir="auto">' + esc(w.body) + "</p></div>";
    }).join("") + "</div>";
  };

  var paint = function () {
    if (!open || !bg) return;
    var running = !!(S && S.exists && S.open);
    var s = JSON.stringify([running, view, n, err, S]);
    if (s === sig) return;
    var a = D.activeElement, fid = a && bg.contains(a) ? (a.id ? "#" + a.id : a.getAttribute("data-guid") ? '[data-guid="' + a.getAttribute("data-guid") + '"]' : "") : "", caret = fid && a.selectionStart;
    var box = bg.firstChild, y = box.scrollTop;
    var body = !S ? "<p>…</p>" : !running ? setup() :
      '<div class="hs-row" style="margin-bottom:12px"><button type="button" class="hs-b' + (view === "work" ? " on" : "") + '" data-view="work">' + T("عمل المجموعات", "Group work") + '</button><button type="button" class="hs-b' + (view === "show" ? " on" : "") + '" data-view="show">' + T("معرض الأعمال", "Showcase") + '</button><span style="flex:1"></span><button type="button" class="hs-b warn" data-end="1">' + T("أنهِ عمل المجموعات", "End group work") + "</button></div>" +
      (view === "show" ? shown() : cards());
    sig = s;
    box.innerHTML = '<div class="hs-row hs-top"><h3>🧩 ' + T("استوديو المجموعات", "Group Studio") + '</h3><button type="button" class="hs-b" data-x="1">✕ ' + T("إغلاق", "Close") + "</button></div>" + (err ? '<p class="hs-err">' + err + "</p>" : "") + body;
    box.scrollTop = y;
    if (fid) { var f = bg.querySelector(fid); if (f) { f.focus(); try { f.setSelectionRange(caret, caret); } catch (e) {} } }
  };

  var onClick = function (e) {
    var b = e.target.closest("button"); if (!b) return;
    var d = b.dataset;
    if (d.x) return close();
    if (d.n) { n = +d.n; return paint(); }
    if (d.view) { view = d.view; return paint(); }
    if (d.go) {
      var all = (bg.querySelector("#hsAll").value || "").trim();
      var teams = [];
      for (var i = 0; i < n; i++) teams.push({ name: T("المجموعة " + (i + 1), "Group " + (i + 1)), task: (bg.querySelector('[data-task="' + i + '"]').value || "").trim() || all });
      view = "work"; return rpc("open", { teams: teams });
    }
    if (d.end) { if (b.dataset.sure) return rpc("close"); b.dataset.sure = 1; b.textContent = T("اضغط مرة ثانية للإنهاء", "Press again to end"); return; }
    var g = +d.g; if (!g || busy) return;
    var w = S.works.filter(function (x) { return x.grp === g; })[0]; if (!w) return;
    var data = { grp: g, status: d.rev || w.status, guidance: guid[g] != null ? guid[g] : w.guidance, stars: d.star ? +d.star : w.stars };
    if (d.star && data.status === "draft") data.status = "sent";
    if (data.status !== "sent" && data.status !== "published" && data.status !== "revision") data.status = "sent";
    busy = true; rpc("review", data).then(function () { busy = false; });
  };

  btn.onclick = function () {
    open = true; sig = ""; view = "work";
    bg = D.createElement("div"); bg.id = "hsBg"; bg.dir = EN ? "ltr" : "rtl"; bg.lang = EN ? "en" : "ar";
    bg.innerHTML = '<div id="hsBox" role="dialog" aria-modal="true"></div>';
    bg.addEventListener("click", onClick);
    bg.addEventListener("input", function (e) { var g = e.target.getAttribute("data-guid"); if (g) guid[g] = e.target.value; });
    // مفاتيح الأسهم والمسافة تقلّب الشرائح؛ لا تُمرَّر من داخل الاستوديو
    ["keydown", "keyup", "keypress", "touchstart", "touchend", "wheel"].forEach(function (ev) { bg.addEventListener(ev, function (e) { if (ev === "keydown" && e.key === "Escape") close(); e.stopPropagation(); }, { passive: true }); });
    D.body.appendChild(bg); paintBtn(); paint(); rpc("state");
  };

  var tick = 0;
  setInterval(function () {
    var id = W.__hbLiveId ? W.__hbLiveId() : null;
    if (id !== live) { live = id; S = null; guid = {}; if (!id) close(); paintBtn(); if (id) rpc("state"); return; }
    tick++;
    if (live && (open ? tick % 2 === 0 : (S && S.exists && S.open && tick % 4 === 0))) rpc("state");
  }, 1500);
})();
