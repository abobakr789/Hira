/* صور البطاقات التعليمية وخط Alexandria: جميع الصفوف (Y*-*)، المساران.
   لا يغيّر نص البطاقات ولا تفاعلها: يضيف صورة داعمة فوق نص الوجه الأمامي،
   ويضيفها كذلك للوجه الخلفي في بطاقات المفردات فقط. تعريف الخط نفسه في index.html
   وحده (تكراره هنا كان يعيد تحميل ملفاته). */
(function () {
  "use strict";
  if (window.__fcPics) return; window.__fcPics = true;
  const BASE = location.href.split("#")[0].replace(/[^/]*$/, "") + "art/fc/";
  let man = null, manGrade = null, loading = null, dbRows = {};
  const norm = (s) => String(s || "").normalize("NFKD").replace(/[\u064B-\u065F\u0670\u0640]/g, "").replace(/[^\p{L}\p{N}]/gu, "").toLowerCase();
  const code = () => { const m = location.hash.match(/#\/lesson\/((?:[A-Z]+-)?Y(\d+)-(?:[A-Z]+-)?T\d+-L\d+)/); return m ? m[1] : null; };
  const grade = () => { const m = location.hash.match(/#\/lesson\/(?:[A-Z]+-)?Y(\d+)-/); return m ? m[1] : null; };
  const css = document.createElement("style");
  css.textContent = ".fc-card.has-pic{height:440px}.fc-pic{display:block;width:min(100%,300px);aspect-ratio:4/3;object-fit:cover;border-radius:18px;margin:0 auto 10px;box-shadow:0 4px 14px rgba(16,42,76,.15)}.fc-b .fc-pic{width:min(100%,200px);margin:0 auto 12px}.fc-card.fc-th .fc-face{font-weight:700;font-family:Alexandria,'Amiri',system-ui,-apple-system,sans-serif}.fc-card.fc-th .fc-b{font-weight:700}@media(max-width:560px){.fc-card.has-pic{height:400px}.fc-pic{width:min(100%,240px)}}";
  document.head.appendChild(css);
  const load = () => {
    const g = grade(); if (!g) return Promise.resolve();
    if (manGrade === g && man) return Promise.resolve();
    if (loading && loading.g === g) return loading.p;
    const p = fetch(BASE + "88-g" + g + ".json").then((r) => r.ok ? r.json() : {}).then((j) => { man = j; manGrade = g; }).catch(() => { man = {}; manGrade = g; });
    loading = { g, p }; return p;
  };
  /* 20 Dec 2026: pictures the content editor links himself (table fc_card_images, bucket fc-images) win over art/fc/88-g*.json */
  const cfg = () => window.HIRAA_CONFIG || {};
  const loadDb = (c) => {
    if (dbRows[c]) return dbRows[c]; const u = cfg().supabaseUrl, k = cfg().supabaseKey; if (!u || !k) return (dbRows[c] = Promise.resolve({}));
    return (dbRows[c] = fetch(u + "/rest/v1/fc_card_images?select=card_key,kind,file&lesson_code=eq." + encodeURIComponent(c), { headers: { apikey: k } })
      .then((r) => r.ok ? r.json() : []).then((rows) => { const o = {}; rows.forEach((x) => { o[x.card_key] = [u + "/storage/v1/object/public/fc-images/" + String(x.file).split("/").map(encodeURIComponent).join("/"), x.kind]; }); return o; }).catch(() => ({})));
  };
  const mk = (k) => { const i = document.createElement("img"); i.className = "fc-pic"; i.alt = ""; i.decoding = "async"; i.src = /^https?:/.test(k) ? k : BASE + k; return i; };
  function apply() {
    const c = code(); if (!c) return;
    const card = document.getElementById("fcCard"); if (!card || card.dataset.pic) return;
    card.dataset.pic = "1"; card.classList.add("fc-th");
    Promise.all([load(), loadDb(c)]).then(([, d]) => {
      const m = man && man[c]; if (!m && !Object.keys(d).length) return;
      const f = card.querySelector(".fc-f"); if (!f) return;
      const t = f.cloneNode(true); t.querySelectorAll("small").forEach((x) => x.remove());
      const key = norm(t.textContent), hit = d[key] || (m && m[key]); if (!hit) return;
      f.insertBefore(mk(hit[0]), f.firstChild); card.classList.add("has-pic");
      if (hit[1] === "w") { const b = card.querySelector(".fc-b"); if (b) b.insertBefore(mk(hit[0]), b.firstChild); }
    });
  }
  let q = false;
  new MutationObserver(() => { if (!location.hash.startsWith("#/lesson/")) return; if (q) return; q = true; requestAnimationFrame(() => { q = false; apply(); }); }).observe(document.body, { childList: true, subtree: true });
})();
