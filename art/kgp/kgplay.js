/* ألعاب الروضة لطفل لا يقرأ: ثماني ألعاب بملء الشاشة، وزر لعب واحد يمر بها كلها، ويد ترشد، وصعوبة تتكيّف، وملصقات تُجمع في «لوحتي». (24 Dec 2026)
   البيانات: data.json (الإسلامية)، data-ar.json (العربية)، data-ss.json (الاجتماعيات).
   HiraKG.strip(box, {code|codes, en, onFinish, back, root, pid}) — صوت المعلّم من art/kgp/voice/index.json ({"العبارة":"ملف.mp3"})، وإلا فصوت الجهاز. */
window.HiraKG = (function () {
  const V = "17";
  let DATA = {}, VOICE = {}, TIMINGS = {}, run = 0, audio = null, said = "", saidF = "", mineSay = 0, vboxCb = null;
  let voiceP;
  const MACROS_TXT = {
    "@hi": "السَّلامُ عَلَيْكُم! هَيّا نَلْعَبْ مَعًا!", "@yes1": "أَحْسَنْت!", "@yes2": "رائِع!", "@yes3": "نَعَم! هذا صَحيح!",
    "@yes4": "يا سَلام!", "@yes5": "مُمْتاز!", "@yes6": "ما شاءَ الله!", "@big1": "ثَلاثُ إِجاباتٍ صَحيحَة! رائِع!",
    "@big2": "واو! ما هذِهِ السُّرْعَة!", "@oops1": "هَمْم… نُفَكِّرُ قَليلا.", "@oops2": "أوه! لا بَأْس. نُجَرِّبُ مَرَّةً أُخْرى.",
    "@oops3": "قَريب! نَسْمَعُ مَرَّةً ثانِيَة.", "@giggle": "هذا مُضْحِك!", "@lamp": "قِنْديل! ما أَجْمَلَه!", "@gift": "هَدِيَّةٌ لَك! ماذا فيها؟",
    "@hi:en": "As-salamu alaykum! Let's play together!", "@yes1:en": "Well done!", "@yes2:en": "Amazing!", "@yes3:en": "Yes! That's right!",
    "@yes4:en": "You did it!", "@yes5:en": "Excellent!", "@yes6:en": "Masha Allah!", "@big1:en": "Three in a row! Wow!",
    "@big2:en": "Wow! So fast!", "@oops1:en": "Hmm… let's think.", "@oops2:en": "Oh! That's okay. Let's try again.",
    "@oops3:en": "So close! Let's listen again.", "@giggle:en": "That's funny!", "@lamp:en": "A lantern! It's so pretty!", "@gift:en": "A gift for you! What's inside?"
  };
  const dispOf = (t) => MACROS_TXT[t] || String(t || "").replace(/[«»]/g, "").trim();
  const loadVoices = () => voiceP || (voiceP = Promise.all([
    fetch("art/kgp/voice/index.json?v=" + V).then((r) => (r.ok ? r.json() : {})).catch(() => ({})),
    fetch("art/kgp/voice/timings.json?v=" + V).then((r) => (r.ok ? r.json() : {})).catch(() => ({})),
  ]).then(([v, tm]) => { VOICE = v || {}; TIMINGS = tm || {}; }));
  const load = (sub) => DATA[sub] || (DATA[sub] = Promise.all([
    fetch("art/kgp/data" + (sub ? "-" + sub : "") + ".json?v=" + V).then((r) => { if (!r.ok) throw 0; return r.json(); }),
    loadVoices(),
  ]).then(([d]) => d).catch((e) => { DATA[sub] = null; throw e; }));
  const keyOf = (code) => { const m = /^(AR-|SS-)?KG([12])-(N|NN)-T\d-L(\d+)/.exec(code || ""); return m ? { sub: (m[1] || "").slice(0, 2).toLowerCase(), key: m[2] + "-" + m[4].padStart(2, "0") } : null; };
  const snd = (k) => { try { window.HiraArcade.sound.p(k); } catch (e) {} };
  /* حركة الفم مع الصوت نفسه: نقرأ شدّة التسجيل كل 20 مللي ثانية. وصوت الجهاز لا تُعرف شدّته، فنقدّر المقاطع */
  const ENV = {}; let tts0 = 0, lipCtx;
  const envelope = (u) => ENV[u] || (ENV[u] = fetch(u).then((r) => r.arrayBuffer()).then((b) => { lipCtx = lipCtx || new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(1, 1, 22050); return new Promise((ok, no) => lipCtx.decodeAudioData(b, ok, no)); }).then((b) => { const d = b.getChannelData(0), n = Math.round(b.sampleRate / 50), E = []; let top = 0.01; for (let i = 0; i < d.length; i += n) { let q = 0; for (let j = i; j < i + n && j < d.length; j += 4) q += d[j] * d[j]; q = Math.sqrt((q * 4) / n); E.push(q); top = Math.max(top, q); } ENV[u].e = E.map((x) => Math.min(1, x / (top * 0.72))); }).catch(() => {}));
  const guess = (t) => Math.max(0.05, Math.abs(Math.sin(t * 10.5)) * (0.55 + 0.4 * Math.sin(t * 3.7 + 1)));
  const mouth = () => { if (audio && audio.lip && !audio.paused && !audio.ended) { const E = (ENV[audio.lip] || {}).e; return E ? E[Math.floor(audio.currentTime * 50)] || 0 : guess(audio.currentTime); } return 0; };
  /* آيفون وآيباد لا يشغّلان صوتًا إلا من عنصر بدأ بلمسة: عنصر واحد نفتحه بأول لمسة ثم نبدّل ملفه */
  let player = null, unlocked = false;
  const SILENT = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=";
  const unlock = () => { if (unlocked) return; unlocked = true; try { player = player || new Audio(); if (!audio) { player.src = SILENT; const p = player.play(); if (p) p.catch(() => {}); } } catch (e) {} };
  const playFile = (u, lip, n, end, fail) => { const a = player || (player = new Audio()); a.onended = end; a.lip = lip ? u : ""; a.src = u; audio = a; a.play().catch((e) => { if (mineSay === n && !(e && e.name === "AbortError")) fail(); }); };
  function stop() { mineSay++; tts0 = 0; try { if (audio) audio.pause(); audio = null; } catch (e) {} }
  /* الجملة المختلطة تُنطق كل قطعة بلغتها: Listen: «بابٌ». Find the picture. */
  const cut = (t) => (/[A-Za-z]/.test(t) ? t.split(/([\u0600-\u06FF][\u0600-\u06FF\s]*)/) : [t]).map((x) => x.replace(/[«»]/g, " ").trim()).filter((x) => /[A-Za-z0-9\u0600-\u06FF]/.test(x));
  /* تسجيل قصير يكفي عبارات كثيرة: «أين صورة؟» + الكلمة، و Letter ب = تسجيل اسم الحرف */
  function pieces(t) {
    const m = /^(أَيْنَ صورَةُ): (.+)؟$/.exec(t) || /^(Where is the picture): (.+)\?$/.exec(t), n = /^Listen: «(.+)»\. Find the picture\.$/.exec(t), l = /^Letter (.)$/.exec(t);
    const r = m ? [m[1] + (m[1][0] === "W" ? "?" : "؟"), m[2]] : n ? ["Listen, then find the picture.", n[1]] : l ? [`حَرْفُ «${l[1]}»`] : null;
    return r && r.every((x) => VOICE[x]) ? r : null;
  }
  /* f: صوت من البيئة (جرس، مطر…) يُسمع بعد السؤال */
  function say(t, f) {
    said = t; saidF = f || ""; stop();
    const parts = (VOICE[t] ? [t] : pieces(t) || cut(t)).concat(f ? [{ f }] : []);
    const n = ++mineSay;
    if (vboxCb) vboxCb({ type: "start", text: dispOf(t), parts: parts.filter((x) => !x.f).map((x) => ({ k: x, fn: VOICE[x] || "", text: dispOf(x) })), n });
    const tts = (x) => { if (mineSay === n) go(); };
    function go() {
      const x = parts.shift();
      if (!x) { if (vboxCb && mineSay === n) vboxCb({ type: "done", n }); return; }
      if (mineSay !== n) return;
      if (f && parts.length === 1) setTimeout(() => { if (mineSay === n && parts.length === 1) go(); }, 4500);
      if (x.f) { playFile(x.f, false, n, () => { if (vboxCb && mineSay === n) vboxCb({ type: "done", n }); }, () => { if (vboxCb && mineSay === n) vboxCb({ type: "done", n }); }); return; }
      if (VOICE[x]) {
        const fn = VOICE[x], u = "art/kgp/voice/" + fn;
        envelope(u);
        if (vboxCb) vboxCb({ type: "part", fn, text: dispOf(x), timings: TIMINGS[fn] || null, n });
        playFile(u, true, n, go, () => tts(x));
      } else {
        if (vboxCb) vboxCb({ type: "done", n });
        setTimeout(() => { if (mineSay === n) go(); }, Math.min(1800, 450 + dispOf(x).length * 45));
      }
    }
    go();
  }
  const svg = (b, v) => `<svg viewBox="0 0 ${v || "48 48"}" fill="none" stroke="#0B2F52" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${b}</svg>`;
  /* قنديل حراء المعتمد (art/home/journey): مطفأ ومضاء، نبدّل بينهما بالصنف lit */
  const LAMP = "art/home/journey/lamp-", lamp = `<span class="kgp-lm" aria-hidden="true"><img alt="" draggable="false" src="${LAMP}off.webp"><img class="n" alt="" draggable="false" src="${LAMP}on.webp"></span>`;
  const flame = svg('<path d="M24 4q15 15 13 27a13 13 0 0 1-26 0q0-9 7-14 1 5 4 6 3-9 2-19z" fill="#F2A33A"/><path d="M24 24q7 7 6 12a6 6 0 0 1-12 0q0-5 6-12z" fill="#FFE07A" stroke="none"/>');
  const GIFT = '<svg viewBox="0 0 120 130" fill="none" stroke="#0B2F52" stroke-width="5" stroke-linejoin="round" aria-hidden="true"><path d="M16 62h88v56q0 6-6 6H22q-6 0-6-6z" fill="#E2829A"/><path d="M50 62h20v62H50z" fill="#F2C14E"/><g class="lid"><rect x="8" y="40" width="104" height="24" rx="7" fill="#F09CB0"/><path d="M50 40h20v24H50z" fill="#F2C14E"/><path d="M60 40Q26 38 32 16q12-14 28 24 16-38 28-24 6 22-28 24z" fill="#F2C14E"/></g></svg>';
  const ICON = {
    listen: svg('<path d="M14 20a10 10 0 1 1 20 0c0 8-8 9-8 15a6 6 0 0 1-11 3" fill="#F4CFA3"/><path d="M20 21a4 5 0 0 1 8 0"/><path d="M39 12q4 7 0 14"/>'),
    story: svg('<rect x="3" y="12" width="12" height="17" rx="3" fill="#A8C686"/><rect x="18" y="12" width="12" height="17" rx="3" fill="#F2C14E"/><rect x="33" y="12" width="12" height="17" rx="3" fill="#D9925B"/><path d="M38 38H10m4-4-4 4 4 4"/>'),
    pairs: svg('<rect x="5" y="10" width="17" height="27" rx="4" fill="#1266BB"/><rect x="26" y="10" width="17" height="27" rx="4" fill="#fff"/><circle cx="34.500" cy="23.500" r="5" fill="#F2C14E"/>'),
    sort: svg('<path d="M4 25h18l-3 15H7z" fill="#D9925B"/><path d="M26 25h18l-3 15H29z" fill="#A8C686"/><circle cx="13" cy="14" r="6" fill="#F2C14E"/><rect x="29" y="8" width="12" height="12" rx="3" fill="#1266BB"/>'),
    go: svg('<rect x="3" y="7" width="13" height="13" rx="4" fill="#F2C14E"/><rect x="3" y="28" width="13" height="13" rx="4" fill="#A8C686"/><rect x="32" y="7" width="13" height="13" rx="4" fill="#A8C686"/><rect x="32" y="28" width="13" height="13" rx="4" fill="#F2C14E"/><path d="M16 14l16 20M16 34l16-20"/>'),
    full: svg('<path d="M8 18V8h10M30 8h10v10M40 30v10H30M18 40H8V30" stroke-width="4"/>'),
    hear: svg('<path d="M8 19h7l10-9v28l-10-9H8z" fill="#fff"/><path d="M31 17q5 7 0 14M36 12q9 12 0 24"/>'),
    play: svg('<path d="M14 8v32l27-16z" fill="#fff" stroke-width="4"/>'),
    album: svg('<rect x="5" y="8" width="38" height="32" rx="6" fill="#BDE3F7"/><path d="M7 34q9-12 17-4 8-10 17 2v3q0 3-3 3H10q-3 0-3-4z" fill="#7CC08A"/><circle cx="32" cy="18" r="5" fill="#F2C14E"/>'),
    home: svg('<path d="M7 23 24 8l17 15"/><path d="M12 21v19h24V21" fill="#F7E3B5"/><path d="M21 40V29h6v11"/>'),
    again: svg('<path d="M38 24a14 14 0 1 1-5-10.700" stroke-width="4"/><path d="M34 5v9h-9" stroke-width="4"/>'),
  };
  const NAMES = { listen: ["اِسْمَعْ وَالْمِسْ", "Listen and tap"], story: ["اِسْمَعِ الْحِكايَةَ ثُمَّ رَتِّبْها", "Listen to the story, then put it in order"], pairs: ["اِبْحَثْ عَنِ الْمُتَشابِهَيْنِ", "Find the two the same"], sort: ["ضَعْ كُلَّ صورَةٍ في سَلَّتِها", "Put each picture in its basket"], go: ["صِلْ ما يَتَناسَبُ", "Join the pairs"], shade: ["ظِلُّ الصّورَةِ", "Shadows"], puz: ["رَكِّبِ الصّورَةَ", "Build the picture"], pop: ["الْفُقاعاتُ", "Bubbles"] };
  const SHORT = { listen: ["اِسْمَعْ وَالْمِسْ", "Listen and tap"], story: ["رَتِّبِ الْحِكايَةَ", "The story"], pairs: ["المُتَشابِهانِ", "Find the pair"], sort: ["السِّلالُ", "Baskets"], go: ["صِلْ", "Join"], pop: ["الْفُقاعاتُ", "Bubbles"], shade: ["الظِّلُّ", "Shadows"], puz: ["التَّرْكيبُ", "Puzzle"], album: ["لَوْحَتي", "My picture"] };
  /* المشهد: سماء حراء من بانرات المعلم لكل مادة، وغيم ينساب، وطائرة الورق تعبر */
  const PLANE = "art/home/sky/plane.webp", CLOUD = "art/home/sky/cloud.webp";
  const scene = (sub) => `<div class="kgp-scene" aria-hidden="true"><img class="sk" alt="" src="art/kgp/sky/${sub}.webp?v=1"><img class="cl" alt="" src="${CLOUD}"><img class="cl b" alt="" src="${CLOUD}"><img class="pl" alt="" src="${PLANE}"></div>`;
  const basket = `<svg class="kgp-bsk" viewBox="0 0 200 116" preserveAspectRatio="none" aria-hidden="true"><path d="M12 22h176l-20 84q-2 8-12 8H44q-10 0-12-8z" fill="#E0A25F" stroke="#0B2F52" stroke-width="4"/><path d="M20 48h160M26 74h148M33 98h134" stroke="#B87A3C" stroke-width="5"/><path d="M52 26l8 86M84 26l4 86M116 26l-4 86M148 26l-8 86" stroke="#C98C49" stroke-width="5"/><rect x="4" y="8" width="192" height="22" rx="11" fill="#F0BC7C" stroke="#0B2F52" stroke-width="4"/></svg>`;
  const CSS = `
.kgp-lm{display:block;position:relative;width:100%;height:100%}.kgp .kgp-lm img,.kgp-lm img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;padding:0;margin:0;border-radius:0;animation:none;filter:none;transition:opacity .3s}.kgp-lm .n{opacity:0}
:is(.lit,.on,.dn,.flip,.bk,.kgp-bub,.kgp-float) .kgp-lm img{opacity:0}:is(.lit,.on,.dn,.flip,.bk,.kgp-bub,.kgp-float) .kgp-lm .n{opacity:1;filter:drop-shadow(0 0 3px #FFD75E) drop-shadow(0 0 5px #FFE58A)}:is(.kgp-bub,.kgp-float) .kgp-lm{width:58%;height:66%;margin:auto}.kgp-float{display:grid;place-items:center}.kgp-won i{aspect-ratio:146/260}
.kgp{font-family:Alexandria,system-ui,-apple-system,sans-serif;color:#0B2F52;text-align:center;margin:0 0 16px;position:relative}
.kgp button{font-family:Alexandria,system-ui,-apple-system,sans-serif;color:#0B2F52;cursor:pointer;-webkit-tap-highlight-color:transparent}
.kgp :is(button,.kgp-item,.kgp-pc,.kgp-stk):focus-visible{outline:5px solid #1266BB;outline-offset:3px}
.kgp,.kgp *,.kgp-dlg{box-sizing:border-box}.kgp svg{display:block}
.kgp-scene{container-type:size;position:absolute;inset:0;overflow:hidden;border-radius:inherit;background:#22AEFD}.kgp-scene .sk{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 100%}
.kgp-scene .cl{position:absolute;top:14%;left:0;width:clamp(120px,20%,260px);opacity:.9;animation:kgp-drift 70s linear infinite}.kgp-scene .cl.b{top:33%;width:clamp(90px,14%,190px);opacity:.7;animation-duration:104s;animation-delay:-60s}
.kgp-air{container-type:size;position:absolute;inset:0;overflow:hidden;border-radius:inherit;pointer-events:none;z-index:0}.kgp-hero>.kgp-duo{z-index:2}.kgp-hero>.kgp-play{z-index:1}.kgp-hero>:is(.kgp-path,.kgp-alb){z-index:3}.kgp-hero .kgp-scene .pl{display:none}:is(.kgp-scene,.kgp-air) .pl{position:absolute;left:0;top:0;width:clamp(54px,8%,104px);animation:kgp-fly 17s linear -3s infinite}
@media(max-aspect-ratio:1/1){.kgp-dlg .kgp-scene .sk{object-position:85% 100%}}
/* الواجهة: مشهد فيه زر لعب كبير وطريق القناديل، ثم الألعاب */
.kgp-hero{position:relative;overflow:hidden;border:3px solid #fff;border-radius:28px;height:290px;margin-bottom:18px;isolation:isolate}
.kgp-hero>.kgp-duo{position:absolute;bottom:0;inset-inline-start:3%;display:flex;height:262px}.kgp-pup,.kgp-duo img{height:100%;aspect-ratio:560/790;display:block;flex:none}.kgp-duo img,.kgp-guide img{object-fit:contain;object-position:50% 100%}.kgp-hero .kgp-pup+.kgp-pup{margin-inline-start:-74px}
.kgp .kgp-play{position:absolute;left:50%;top:44%;width:128px;height:128px;margin:-64px;border-radius:50%;border:5px solid #fff;background:#1266BB;box-shadow:0 8px 0 #0D4C8C;display:grid;place-items:center;padding:0;animation:kgp-call 2.2s ease-in-out infinite}.kgp .kgp-play:active{transform:translateY(6px);box-shadow:0 2px 0 #0D4C8C;animation:none}.kgp-play svg{width:62px;height:62px;margin-inline-start:8px}[dir=rtl] .kgp-play svg,[dir=rtl] .kgp-next svg{transform:scaleX(-1)}
.kgp-path{position:absolute;bottom:14px;inset-inline-end:16px;display:flex;gap:4px;background:#fffd;border:3px solid #fff;border-radius:22px;padding:6px 14px}.kgp-path i{width:26px;height:35px}
.kgp .kgp-alb{position:absolute;top:16px;inset-inline-end:16px;width:84px;height:84px;border-radius:24px;border:3px solid #fff;background:#fff;box-shadow:0 5px 0 #A5D0F3;display:grid;place-items:center;padding:0}.kgp-alb svg{width:54px;height:54px}.kgp-alb b{position:absolute;top:-10px;inset-inline-start:-10px;min-width:32px;height:32px;padding:0 6px;border-radius:16px;background:#1266BB;color:#fff;font:800 18px/32px Alexandria,system-ui,-apple-system,sans-serif}
.kgp-menu{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
.kgp .kgp-trip{display:flex;align-items:center;gap:18px;width:100%;margin:16px 0;padding:12px 22px;min-height:112px;border:4px solid #fff;border-radius:26px;background:linear-gradient(100deg,#0D4C8C,#1266BB);color:#fff;text-align:start;box-shadow:0 7px 0 #A5D0F3;cursor:pointer;font-family:inherit}.kgp-trip>i{flex:none;display:grid;place-items:center;width:84px;height:84px;border-radius:50%;background:#fff;color:#0D4C8C;font:800 46px/1 Alexandria,system-ui,-apple-system,sans-serif;padding-bottom:8px}.kgp-trip>i .kgp-lm{height:70px}.kgp-trip b{display:block;font-size:26px;line-height:1.5}.kgp-trip small{font-size:18px;color:#fff}.kgp-trip:focus-visible{outline:4px solid #0B2F52;outline-offset:3px}
.kgp-pick{position:relative;min-width:0;overflow:hidden;background:#fff;border:3px solid #fff;border-radius:26px;padding:0;box-shadow:0 6px 0 #A5D0F3;transition:transform .15s}
.kgp-pick:hover{transform:translateY(-3px)}.kgp-pick:active{transform:translateY(5px);box-shadow:0 1px 0 #A5D0F3}
.kgp-pick .pv{display:flex;align-items:center;justify-content:center;gap:6px;height:128px;padding:8px;position:relative}
.kgp-pick .pv .c{background:#fff;border:2.5px solid #fff;border-radius:16px;padding:5px;display:flex;justify-content:center;flex:0 1 auto;min-width:0;line-height:0;transition:transform .25s}.kgp-pick .pv .c img{width:44px;height:44px;min-width:0;object-fit:contain}.kgp-pick:hover .pv .c:nth-child(odd){transform:rotate(-5deg)}.kgp-pick:hover .pv .c:nth-child(even){transform:rotate(5deg)}
.kgp-pick .pv .c .kgp-gl{font-size:28px;line-height:44px;width:44px}.kgp-pick .pv .ln{width:22px;border-top:5px dotted #1266BB}.kgp-pick .pv .ic svg{width:46px;height:46px}
.kgp-pick .pv .bk{position:relative;width:104px;height:96px}.kgp-pick .pv .bk img{position:absolute;left:22px;top:0;width:60px;height:60px;object-fit:contain}.kgp-pick .pv .bk .kgp-bsk{position:absolute;left:0;bottom:0;width:104px;height:56px}
.kgp-pick .pv .flip{background:#8CCBF6}.kgp-pick .pv .flip .kgp-lm img{width:100%;height:100%}.kgp-pick .pv .flip i{display:block;flex:1 1 44px;width:44px;min-width:0;height:44px}
.kgp-pick .pv .b{width:58px;height:58px;border-radius:50%;border:2.5px solid #fff;background:#fff9;display:grid;place-items:center}.kgp-pick .pv .b img{width:36px;height:36px;object-fit:contain}.kgp-pick .pv .b .kgp-gl{font-size:24px;line-height:36px}.kgp-pick .pv .b:nth-child(2){transform:translateY(-14px)}.kgp-pick .pv .sh img{filter:brightness(0) opacity(.6)}
.kgp-pick .pv .pz{position:relative;width:96px;height:96px;display:block}.kgp-pick .pv .pz svg{position:absolute;overflow:visible}
.kgp-pick b{display:block;font-weight:800;font-size:1.25rem;color:#0D4C8C;padding:8px 6px 10px;background:#fff;border-top:0}
.kgp-pick .dn{position:absolute;top:8px;inset-inline-start:8px;width:24px;height:32px;z-index:1}
.kgp-pick .pv{background:#DDF1FF}.kgp-pick:is(.pop,.sort,.puz) .pv{background:#C4E6FE}.kgp-pick{color:#0B2F52}
/* شاشة اللعب: ملء النافذة دائمًا */
html:has(.kgp-dlg[open]){overflow:hidden}
.kgp-dlg{border:0;padding:0;margin:0;width:100vw;max-width:none;height:100vh;height:100dvh;max-height:none;background:none;overflow:hidden}.kgp-dlg::backdrop{background:#14294A}
.kgp-dlg .kgp-game{--u:min(1vw,1.5vh);margin:0;width:100%;height:100%;padding:max(14px,env(safe-area-inset-top)) max(18px,env(safe-area-inset-right)) 0 max(18px,env(safe-area-inset-left));display:flex;flex-direction:column;isolation:isolate;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;animation:kgp-iris .55s ease-out both}
.kgp-game>*{position:relative}.kgp-game>.kgp-scene{position:absolute;z-index:-1;border-radius:0}
.kgp-bar{display:flex;align-items:center;gap:12px;z-index:4;width:100%;max-width:1240px;margin:0 auto}.kgp-bar .sp{flex:1}
.kgp-round{width:68px;height:68px;flex:none;border-radius:50%;border:3px solid #fff;background:#1266BB;display:grid;place-items:center;padding:0;box-shadow:0 5px 0 #A5D0F3}.kgp-round:active{transform:translateY(4px);box-shadow:0 1px 0 #A5D0F3}.kgp-round:not(.w){box-shadow:0 5px 0 #0D4C8C}.kgp-round.w{background:#fff}.kgp-round svg{width:38px;height:38px}
.kgp-round.on{animation:kgp-talk .5s ease-in-out infinite alternate}
.kgp-lamps{min-width:0;flex:0 1 auto;display:flex;gap:5px;justify-content:center;background:#fffd;border:3px solid #fff;border-radius:22px;padding:6px 14px}.kgp-lamps i{flex:0 1 28px;width:28px;min-width:9px;height:37px}.kgp-lamps .lit{animation:kgp-pop .6s}.kgp-lamps.hot .lit{animation:kgp-lamp 1.1s ease-in-out infinite}.kgp-swoop{position:absolute!important;left:0;top:0;width:clamp(96px,16vw,190px);z-index:8;pointer-events:none}.kgp-dot{position:absolute!important;width:13px;height:13px;border-radius:50%;background:#fff;z-index:7;pointer-events:none;animation:kgp-dot .9s ease-out forwards}@keyframes kgp-dot{to{transform:scale(.1) translateY(30px);opacity:0}}
.kgp-stage{flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center;padding:10px 0 16px;position:relative;z-index:2;width:100%;max-width:1240px;margin:0 auto}.kgp-stage.bye{animation:kgp-bye .32s ease-in both}
.kgp-grid{display:grid;margin:0 auto;width:100%;justify-content:center}.kgp-grid.lone>:nth-child(3){grid-column:1/-1;justify-self:center;width:var(--t)}
.kgp .kgp-tile{aspect-ratio:1;min-width:0;background:#fff;border:3px solid #fff;border-radius:30px;display:flex;align-items:center;justify-content:center;gap:4px;padding:7%;position:relative;box-shadow:0 8px 0 #A5D0F3;animation:kgp-in .45s cubic-bezier(.3,1.5,.6,1) both;transition:transform .14s,opacity .3s,filter .3s}
.kgp-tile:hover{transform:translateY(-3px)}.kgp-tile:active{transform:translateY(6px) scale(.98);box-shadow:0 2px 0 #A5D0F3}.kgp-tile img{max-width:100%;max-height:100%;min-width:0;min-height:0;flex:1 1 0;width:0;height:100%;object-fit:contain;pointer-events:none;border-radius:14px}.kgp-tile>img{animation:kgp-bob 1.9s ease-in-out infinite alternate}.kgp-tile:nth-child(even)>img{animation-delay:-.9s}.kgp-go .kgp-tile>img{animation:none}
.kgp .kgp-tile.ok{background:#E2F5DC;border-color:#2F7D40;box-shadow:0 8px 0 #2F7D40;animation:kgp-pop .6s}.kgp .kgp-tile.no{animation:kgp-shake .45s}.kgp .kgp-tile.out{opacity:.35;filter:grayscale(.8);pointer-events:none}.kgp .kgp-tile.tip{animation:kgp-tip .9s ease-in-out infinite}
.kgp-word{position:absolute;inset-inline:-3px;bottom:-3px;background:#2F7D40;color:#fff;font-weight:800;font-size:clamp(15px,2.6vw,26px);line-height:1.5;padding:2px 6px 4px;border-radius:0 0 27px 27px;animation:kgp-rise .3s both;pointer-events:none}
.kgp-word.under{bottom:auto;top:calc(100% + 14px);inset-inline:-8px;border:3px solid #fff;border-radius:16px;padding:4px 6px 6px;z-index:3}
.kgp-gl{font-family:Alexandria,system-ui,-apple-system,sans-serif;font-weight:800;font-size:clamp(44px,13vh,120px);line-height:1.45;pointer-events:none;display:block;text-align:center}
.kgp-ask{display:block;width:min(170px,calc(var(--sh)*.3));height:min(170px,calc(var(--sh)*.3));flex:none;object-fit:contain;margin:0 auto 18px;background:#fff;border:3px solid #fff;border-radius:50%;padding:20px;animation:kgp-in .35s both}
.kgp-guide{position:absolute!important;bottom:max(12px,env(safe-area-inset-bottom));inset-inline:0;display:flex;justify-content:center;padding:0 14px;z-index:12;pointer-events:none}
.kgp-vbox{pointer-events:auto;display:flex;align-items:center;gap:14px;max-width:min(94%,760px);min-width:min(240px,82%);min-height:66px;padding:10px 20px;border-radius:999px;border:3px solid #1266BB;background:rgba(255,255,255,.96);box-shadow:0 8px 24px rgba(11,47,82,.18),0 4px 0 #A5D0F3;color:#0B2F52;font-family:Alexandria,system-ui,-apple-system,sans-serif;font-weight:800;font-size:clamp(18px,2.7vw,27px);line-height:1.45;text-align:start;cursor:pointer;transition:transform .14s,border-color .2s,background .2s}
.kgp-vbox:active{transform:translateY(3px)}.kgp-vbox.on{border-color:#0D4C8C;background:#F4FAFF}.kgp-vbox.ok{border-color:#2F7D40;background:#EEF9F0}.kgp-vbox.soft{border-color:#D9925B;background:#FFF7EE}
.kgp-vspk{flex:none;width:44px;height:44px;border-radius:50%;background:#1266BB;display:grid;place-items:center;padding:8px}.kgp-vspk svg{width:100%;height:100%}
.kgp-wave{flex:none;display:flex;align-items:center;gap:3px;height:26px;width:18px}.kgp-wave i{display:block;width:4px;height:6px;border-radius:4px;background:#1266BB;transition:height .06s linear}
.kgp-vtxt{flex:1;min-width:0;display:flex;flex-wrap:wrap;gap:0 .28em;align-items:baseline}.kgp-w{opacity:.16;transform:translateY(3px);transition:opacity .16s ease,transform .16s ease,color .12s ease,background .12s ease;border-radius:8px;padding:0 3px}
.kgp-w.seen{opacity:1;transform:none}.kgp-w.now{opacity:1;color:#0D4C8C;background:#FFF0B8;transform:scale(1.06)}
.kgp-badge-win{display:flex;align-items:center;justify-content:center;width:clamp(84px,16vh,140px);height:clamp(84px,16vh,140px);border-radius:50%;background:linear-gradient(145deg,#FFE07A,#F2A33A);border:5px solid #fff;box-shadow:0 8px 0 #C98C49;margin:8px 0}.kgp-badge-win svg{width:60%;height:60%}
.kgp-hand{position:absolute!important;left:0;top:0;width:78px;height:78px;margin:-8px 0 0 -26px;z-index:20;pointer-events:none;filter:drop-shadow(0 4px 0 #0003)}
/* السلال */
.kgp-item{width:clamp(78px,calc(var(--sh)*.37),230px);height:clamp(78px,calc(var(--sh)*.37),230px);margin:0 auto 14px;background:#fff;border:3px solid #fff;border-radius:30px;padding:14px;display:grid;place-items:center;box-shadow:0 8px 0 #A5D0F3;cursor:grab;touch-action:none;animation:kgp-para .8s cubic-bezier(.3,1.2,.6,1) both;z-index:5;position:relative}.kgp-item img{width:100%;height:100%;min-height:0;object-fit:contain;pointer-events:none;border-radius:12px}.kgp-item.drag{cursor:grabbing;animation:none;transition:none}.kgp-item.home{animation:none;transition:transform .3s}.kgp-item.gone{visibility:hidden}
.kgp-bins{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:clamp(4px,calc(var(--sw)*.02),20px);max-width:min(1000px,calc(var(--sh)*2));width:100%;margin:0 auto}
.kgp .kgp-bin{min-width:0;height:clamp(96px,calc(var(--sh)*.5),320px);background:none;border:0;padding:0;position:relative}.kgp-bin .kgp-bsk{position:absolute;inset:auto 0 0;width:100%;height:66%;filter:drop-shadow(0 6px 0 #0002)}
.kgp-tag{position:absolute;left:50%;bottom:8%;transform:translateX(-50%);width:min(calc(var(--sh)*.2),124px,84%);aspect-ratio:1;background:#fff;border:3px solid #fff;border-radius:20px;padding:7px;display:grid;place-items:center;pointer-events:none}.kgp-tag img{position:absolute;inset:7px;width:calc(100% - 14px);height:calc(100% - 14px);object-fit:contain;border-radius:8px}.kgp-tag .kgp-gl{font-size:clamp(28px,6vh,54px);line-height:1.5;white-space:nowrap}.kgp-tag.wide{width:auto;aspect-ratio:auto;min-width:84px;max-width:96%;padding:7px 12px}.kgp-tag.wide .kgp-gl{font-size:clamp(18px,4vh,34px)}
.kgp-in{position:absolute;inset:4% 8% auto;display:flex;justify-content:center;pointer-events:none}.kgp-in img{width:min(calc(var(--sh)*.15),92px);height:min(calc(var(--sh)*.17),106px);object-fit:contain;margin:0 -7px;animation:kgp-drop .5s cubic-bezier(.3,1.6,.6,1) both}
.kgp .kgp-bin.ok{animation:kgp-pop .6s}.kgp .kgp-bin.no{animation:kgp-shake .45s}.kgp .kgp-bin.over,.kgp .kgp-bin.tip{animation:kgp-tip .7s ease-in-out infinite}
/* صل */
.kgp-go{display:grid;grid-template-columns:1fr 1fr;--r:clamp(14px,calc(var(--sh)*.035),28px);column-gap:clamp(60px,calc(var(--sw)*.3),420px);row-gap:var(--r);width:100%;max-width:1060px;margin:0 auto;position:relative}.kgp-go>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}
.kgp .kgp-go .kgp-tile{aspect-ratio:auto;height:min(190px,calc((var(--sh) - var(--r)*var(--n))/var(--n)));touch-action:none;padding:clamp(4px,calc(var(--sh)*.015),12px);z-index:1}.kgp-go .kgp-gl{font-size:clamp(26px,calc(var(--sh)*.12),84px);line-height:1.3}.kgp-go .kgp-tile.sel{background:#FFF0B8;transform:scale(1.05)}
.kgp-go path{fill:none;stroke-width:11;stroke-linecap:round}
/* الفقاعات */
.kgp-sea{position:absolute;inset:0;overflow:hidden}.kgp-bub,.kgp-float{background:radial-gradient(circle at 50% 50%,#fffffff2 0 48%,#eefaffcc 66%,#c9eeffb0 82%,#fdd9f2b8 92%,#fff 98%);box-shadow:inset 0 0 0 2.5px #fff,inset 9px 9px 18px #ffc9ec66,inset -9px -9px 20px #7fe3ff8c}.kgp .kgp-bub{position:absolute;left:0;top:0;width:var(--s);height:var(--s);border-radius:50%;border:0;display:grid;place-items:center;padding:0;will-change:transform;touch-action:manipulation}.kgp-bub::before,.kgp-float::before{content:"";position:absolute;left:17%;top:12%;width:24%;height:13%;border-radius:50%;background:#fff;transform:rotate(-38deg);box-shadow:0 0 5px #fff}.kgp-bub i.in{display:grid;place-items:center;width:100%;height:100%;border-radius:50%}.kgp-bub img{width:60%;height:60%;object-fit:contain;pointer-events:none}.kgp-bub .kgp-gl{font-size:calc(var(--s)*.46);line-height:1.3}.kgp-bub svg{height:58%}.kgp-bub.bonus{width:calc(var(--s)*.7);height:calc(var(--s)*.7)}.kgp-bub.no i.in{animation:kgp-wob .5s}.kgp-bub.tip{box-shadow:inset 0 0 0 3px #fff,0 0 0 7px #FFC52E}
.kgp-drop{position:absolute;border-radius:50%;background:#e9f9ff;box-shadow:inset 0 0 0 2px #fff;pointer-events:none;z-index:3}
.kgp-ring{position:absolute;width:var(--s);height:var(--s);margin:calc(var(--s)/-2);border-radius:50%;border:6px solid #fff;pointer-events:none;animation:kgp-ring .4s ease-out forwards;z-index:3}
/* الظل */
.kgp-row{display:flex;justify-content:center;gap:clamp(12px,3vw,44px);touch-action:none}.kgp-row+.kgp-row{margin-top:clamp(12px,calc(var(--sh)*.08),54px)}.kgp-row{--g:clamp(8px,calc(var(--sw)*.03),40px);gap:var(--g)!important;--q:min(230px,calc((var(--sw) - var(--g)*(var(--n) - 1) - 6px)/var(--n)),calc(var(--sh)*.43))}
.kgp-slot{width:var(--q);height:var(--q);border:4px dashed #0b2f5299;border-radius:30px;background:#ffffffa6;display:grid;place-items:center;padding:12px;position:relative}.kgp-slot img{width:100%;height:100%;min-height:0;object-fit:contain;filter:brightness(0) opacity(.55);transition:filter .5s;pointer-events:none}.kgp-slot.ok{border:4px solid #2F7D40;background:#E2F5DC;animation:kgp-pop .6s}.kgp-slot.ok img{filter:none}.kgp-slot.over,.kgp-slot.tip{animation:kgp-tip .7s ease-in-out infinite}.kgp-slot.no{animation:kgp-shake .45s}
.kgp .kgp-pc{position:relative;background:none;border:0;padding:0;cursor:grab;touch-action:none;animation:kgp-in .45s cubic-bezier(.3,1.5,.6,1) both;z-index:3}.kgp .kgp-pc.sq{width:var(--q);height:var(--q);background:#fff;border:3px solid #fff;border-radius:30px;box-shadow:0 8px 0 #A5D0F3;padding:12px}.kgp-pc img{width:100%;height:100%;object-fit:contain;pointer-events:none}.kgp-pc.drag{z-index:9;animation:none;cursor:grabbing}.kgp-pc.home{animation:none;transition:transform .3s}.kgp-pc.gone{visibility:hidden}.kgp-pc.sel{filter:drop-shadow(0 0 0 #000) drop-shadow(0 0 7px #F2A33A)}
/* التركيب */
.kgp-puz{display:flex;align-items:center;justify-content:center;gap:clamp(18px,6vw,90px);direction:ltr}.kgp-board{position:relative;width:var(--b);height:var(--b);flex:none;border:6px solid #fff;border-radius:20px;background:#fff;box-shadow:0 9px 0 #A5D0F3}.kgp-board>img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;padding:6%;opacity:.17;pointer-events:none}.kgp-board.ok{animation:kgp-pop .6s}.kgp-board.ok>img{opacity:1;z-index:4;background:#FFF6E0;border-radius:15px;animation:kgp-in .5s cubic-bezier(.3,1.5,.6,1)}.kgp-board .kgp-hole{position:absolute;pointer-events:auto}.kgp-board .kgp-hole.tip{background:#FFC52E99;border-radius:12px;animation:kgp-talk .5s infinite alternate}
.kgp-tray{display:grid;grid-template-columns:repeat(2,auto);gap:clamp(8px,2vh,22px);justify-items:center}.kgp-pc svg,.kgp-board svg{overflow:visible;pointer-events:none}.kgp-pc.jig{filter:drop-shadow(0 5px 0 #0003)}.kgp-board .kgp-set{position:absolute;animation:kgp-pop .4s}
/* الحكاية */
.kgp-film{display:flex;justify-content:center;gap:clamp(8px,1.6vw,22px);background:#0D4C8C;border-radius:26px;padding:24px 14px;width:fit-content;max-width:100%;margin:0 auto clamp(10px,calc(var(--sh)*.05),40px);--q:min(260px,calc((var(--sw) - 34px)/var(--n) - 12px),calc(var(--sh)*.5 - 52px));background-image:radial-gradient(circle,#fff 0 5px,#0000 6px),radial-gradient(circle,#fff 0 5px,#0000 6px);background-size:30px 14px;background-position:8px 6px,8px calc(100% - 6px);background-repeat:repeat-x}
.kgp-frame{width:var(--q);aspect-ratio:1;border-radius:16px;background:#fff3;border:3px dashed #fff8;display:grid;place-items:center;position:relative;color:#fff;font:800 clamp(34px,8vh,70px)/1 Alexandria,system-ui,-apple-system,sans-serif;font-variant-numeric:lining-nums}.kgp-frame.on{background:#fff;border:3px solid #fff}.kgp-frame.now{transform:scale(1.12);z-index:2;box-shadow:0 0 0 6px #F2C14E;transition:transform .4s}.kgp-frame .pic{position:absolute;inset:6%;display:flex;gap:4px;animation:kgp-in .4s cubic-bezier(.3,1.5,.6,1)}.kgp-frame .pic img{flex:1 1 0;min-width:0;height:100%;object-fit:contain}
.kgp-under{display:flex;justify-content:center;gap:clamp(12px,2.6vw,34px)}.kgp .kgp-under .kgp-tile{width:min(230px,calc((var(--sw) - 34px)/var(--n) - 12px),calc(var(--sh)*.4))}.kgp-tile .pic{position:absolute;inset:7%;display:flex;gap:4px}.kgp-under .gone{visibility:hidden}.kgp-game:focus{outline:0}
/* البطاقتان */
.kgp .kgp-tile.fl{background:none;border:0;box-shadow:none;padding:0;perspective:900px}.kgp-fl{position:absolute;inset:0;transform-style:preserve-3d;transition:transform .42s cubic-bezier(.4,.1,.3,1.2)}.up>.kgp-fl{transform:rotateY(180deg)}.kgp-fl>span{position:absolute;inset:0;border:3px solid #fff;border-radius:30px;box-shadow:0 8px 0 #A5D0F3;backface-visibility:hidden;-webkit-backface-visibility:hidden;display:flex;align-items:center;justify-content:center;overflow:hidden}.kgp-fl .bk{background:#8CCBF6}.kgp-fl .bk::before{content:"";position:absolute;inset:8px;border-radius:20px;border:3px solid #ffffff66}.kgp-fl .bk i{width:40%;aspect-ratio:3/4}.kgp-fl .ft{background:#fff;transform:rotateY(180deg);padding:9%}.fl.ok .ft{background:#E2F5DC;border-color:#2F7D40;box-shadow:0 8px 0 #2F7D40}
.kgp-spark{position:absolute;width:30px;height:30px;left:50%;top:50%;margin:-15px;pointer-events:none;animation:kgp-spark .8s ease-out forwards;z-index:6}
.kgp-fly{position:absolute!important;width:46px;height:46px;margin:-23px;z-index:9;pointer-events:none;transition:transform .65s cubic-bezier(.4,-.3,.6,1),opacity .2s .55s}
.kgp-bit{position:absolute!important;top:-20px;width:13px;height:19px;border-radius:3px;animation:kgp-fall linear forwards;z-index:1;pointer-events:none}
/* النهاية والهدية */
.kgp-end{display:flex;flex-direction:column;align-items:center}.kgp-end .kgp-duo{display:flex;align-items:flex-end;gap:clamp(0px,2vw,26px)}.kgp-end .kgp-duo>span{--k:min(440px,calc(var(--sh) - 176px),calc(var(--sw)*.62));display:block;height:max(110px,var(--k));margin-inline:calc(var(--k)*-.11);cursor:pointer}.kgp-stage.fin{pointer-events:none}.kgp-stage.fin :is(button,.kgp-duo>span){pointer-events:auto}.kgp-float{position:absolute!important;bottom:-120px;width:var(--s);height:var(--s);border-radius:50%;z-index:1;animation:kgp-rise2 linear both;display:grid;place-items:center;cursor:pointer;border:0;padding:0}.kgp-float svg{width:46%}.kgp-float .kg-g{fill:#FFC52E}
.kgp-won{display:flex;justify-content:center;gap:16px;margin:12px 0 0}.kgp-won i{width:clamp(26px,calc(var(--sh)*.1),78px);animation:kgp-in .5s cubic-bezier(.3,1.7,.6,1) both}.kgp-won i:nth-child(2){margin-top:-12px}
.kgp .kgp-gift{width:clamp(76px,min(calc(var(--sh)*.28),calc(var(--sw)*.26)),200px);height:clamp(76px,min(calc(var(--sh)*.28),calc(var(--sw)*.26)),200px);z-index:2;background:none;border:0;padding:0;align-self:center;position:relative;animation:kgp-call 1.2s ease-in-out infinite}.kgp-gift svg{width:100%;height:100%;overflow:visible}.kgp-gift.open{animation:none;cursor:default}.kgp-gift.open .lid{transform:translateY(-34px) rotate(-14deg);transition:transform .35s}.kgp-gift .st{position:absolute;inset:-6% 8% 20%;animation:kgp-out .6s cubic-bezier(.3,1.6,.6,1) both}.kgp-stk img,.kgp-gift .st img{width:100%;height:100%;object-fit:contain;filter:drop-shadow(3px 0 0 #fff) drop-shadow(-3px 0 0 #fff) drop-shadow(0 3px 0 #fff) drop-shadow(0 -3px 0 #fff) drop-shadow(0 3px 2px #0004);pointer-events:none}
.kgp-acts{display:flex;align-items:center;justify-content:center;gap:26px;margin:clamp(2px,calc(var(--sh)*.03),18px) 0 4px}.kgp-acts .kgp-round{width:80px;height:80px}.kgp .kgp-next{width:112px;height:112px;animation:kgp-call 1.6s ease-in-out infinite}.kgp-next svg{width:54px;height:54px;margin-inline-start:7px}.kgp-end .arc-pts{margin:4px 0 0;background:#fffd;border-radius:14px;padding:4px 16px}.kgp-end .arc-pts:empty{display:none}
/* لوحتي */
.kgp-canvas{flex:1;min-height:0;position:relative;margin:0 -18px;touch-action:none}.kgp .kgp-stk{position:absolute;width:clamp(76px,17vh,150px);height:clamp(76px,17vh,150px);margin:calc(clamp(76px,17vh,150px)/-2);background:none;border:0;padding:0;cursor:grab;touch-action:none;transition:scale .15s}.kgp-stk.drag{cursor:grabbing;scale:1.18;z-index:8}
.kgp-old{margin:18px 0 0}.kgp-old>summary{cursor:pointer;font-weight:700;padding:12px 4px;min-height:44px}
@media(max-width:900px){.kgp-menu{gap:12px}}
.kgp-rep{margin:12px 0;background:#fff;border:2px solid #A5D0F3;border-radius:18px;color:#0B2F52;font-size:16px;line-height:1.6;text-align:start}.kgp-rep summary{min-height:48px;padding:10px 16px;font-weight:700;cursor:pointer}.kgp-rep>div{padding:0 16px 14px}.kgp-rep h3{margin:14px 0 4px;font-size:18px}.kgp-rep p,.kgp-rep ul{margin:4px 0}.kgp-rep ul{padding-inline-start:24px}.kgp-rep select{font:inherit;min-height:44px;padding:4px 10px;border:2px solid #A5D0F3;border-radius:12px;background:#fff;color:inherit}.kgp-rep table{width:100%;border-collapse:collapse;margin-top:6px}.kgp-rep th,.kgp-rep td{padding:7px 8px;border-bottom:1px solid #D3E9FB;text-align:center}.kgp-rep th:first-child{text-align:start}.kgp-rep .no,.kgp-rep .nt{color:#4B6785}@media(max-width:700px){.kgp-menu{grid-template-columns:1fr 1fr}.kgp-hero{height:250px;border-radius:24px}.kgp-hero>.kgp-duo{height:184px;bottom:38px}.kgp-hero .kgp-pup+.kgp-pup{margin-inline-start:-56px}.kgp-hero>.kgp-duo{inset-inline-start:0}.kgp .kgp-play{width:112px;height:112px;margin:-56px;top:48%}.kgp-air .pl{animation:kgp-flyp 11s linear -2s infinite}[dir=rtl] .kgp-play{left:30%}[dir=ltr] .kgp-play{left:70%}.kgp-path{bottom:10px;inset-inline-end:10px;left:auto;transform:none;gap:2px;padding:4px 8px}.kgp-path i{width:18px;height:25px}.kgp .kgp-alb{width:66px;height:66px}.kgp-alb svg{width:42px;height:42px}
.kgp-pick .pv{height:104px;gap:5px;padding:6px}.kgp-pick .pv .c img,.kgp-pick .pv .flip i{width:36px;height:36px}.kgp-pick .pv .c .kgp-gl{width:36px;line-height:36px;font-size:24px}.kgp-pick b{font-size:1.1rem}
.kgp-dlg .kgp-game{padding:max(10px,env(safe-area-inset-top)) 10px 0}.kgp-round{width:54px;height:54px}.kgp-round svg{width:30px;height:30px}.kgp-bar{gap:7px}.kgp-lamps{padding:4px 7px;gap:2px}.kgp-lamps i{flex-basis:20px;width:20px;height:27px}.kgp-full{display:none}
.kgp .kgp-tile,.kgp-fl>span{border-radius:22px}.kgp-word{border-radius:0 0 19px 19px}.kgp-tag{border-radius:16px;padding:5px}.kgp-canvas{margin:0 -10px}.kgp-acts{gap:16px}.kgp-acts .kgp-round{width:64px;height:64px}.kgp .kgp-next{width:92px;height:92px}}
@media(max-aspect-ratio:1/1){.kgp-puz{flex-direction:column}.kgp-tray{grid-template-columns:repeat(2,auto)}.kgp-tray.t6{grid-template-columns:repeat(3,auto)}}
@media(max-width:380px){.kgp-hero>.kgp-duo{height:150px}.kgp-hero .kgp-pup+.kgp-pup{margin-inline-start:-48px}.kgp .kgp-play{width:92px;height:92px;margin:-46px}[dir=rtl] .kgp-play{left:25%}[dir=ltr] .kgp-play{left:75%}}
@media(max-width:350px){.kgp-round{width:46px;height:46px}.kgp-bar{gap:4px}.kgp-lamps{padding:4px 5px}}
@media(max-height:480px){.kgp-dlg .kgp-game{padding-top:max(8px,env(safe-area-inset-top))}.kgp-round{width:46px;height:46px}.kgp-round svg{width:26px;height:26px}.kgp-lamps i{flex-basis:18px;width:18px;height:24px}.kgp-stage{padding-top:6px}.kgp-item{margin-bottom:4px}.kgp-film{padding:14px 10px;background-size:22px 8px;background-position:6px 3px,6px calc(100% - 3px);--q:min(calc((var(--sw) - 30px)/var(--n) - 12px),calc(var(--sh)*.5 - 34px))}.kgp-tile,.kgp-frame{border-radius:18px!important}.kgp-acts .kgp-round{width:50px;height:50px}.kgp .kgp-next{width:64px;height:64px}.kgp-won{margin-top:2px}.kgp-end .kgp-duo>span{--k:calc(var(--sh) - 116px)}.kgp-end .arc-pts{position:absolute;inset-inline-end:0;bottom:8px}}
@keyframes kgp-in{from{transform:scale(.4);opacity:0}}@keyframes kgp-pop{40%{transform:scale(1.13)}}@keyframes kgp-rise{from{transform:translateY(60%);opacity:0}}@keyframes kgp-drop{from{transform:translateY(-90px)}}@keyframes kgp-para{from{transform:translateY(-60vh) rotate(-14deg)}60%{transform:translateY(6px) rotate(5deg)}}
@keyframes kgp-shake{20%,60%{transform:translateX(9px) rotate(2deg)}40%,80%{transform:translateX(-9px) rotate(-2deg)}}@keyframes kgp-tip{50%{transform:scale(1.07) translateY(-4px)}}@keyframes kgp-talk{to{transform:scale(1.1)}}@keyframes kgp-call{50%{transform:scale(1.07)}}
@keyframes kgp-bye{to{opacity:0;transform:translateY(24px) scale(.96)}}@keyframes kgp-iris{from{clip-path:circle(0 at 50% 50%)}to{clip-path:circle(75% at 50% 50%)}}@keyframes kgp-ring{to{transform:scale(1.7);opacity:0;border-width:1px}}@keyframes kgp-out{from{transform:translateY(60%) scale(.2)}}
@keyframes kgp-drift{from{transform:translateX(-280px)}to{transform:translateX(105vw)}}@keyframes kgp-flyp{0%{transform:translate(-22cqw,6.0cqh) rotate(29deg)}5%{transform:translate(-15cqw,8.4cqh) rotate(27deg)}10%{transform:translate(-8cqw,9.5cqh) rotate(21deg)}15%{transform:translate(-1cqw,8.7cqh) rotate(14deg)}20%{transform:translate(6cqw,6.5cqh) rotate(11deg)}25%{transform:translate(13cqw,4.0cqh) rotate(13deg)}30%{transform:translate(20cqw,2.6cqh) rotate(18deg)}35%{transform:translate(27cqw,3.0cqh) rotate(25deg)}40%{transform:translate(34cqw,5.0cqh) rotate(29deg)}45%{transform:translate(41cqw,7.6cqh) rotate(28deg)}50%{transform:translate(48cqw,9.3cqh) rotate(23deg)}55%{transform:translate(55cqw,9.2cqh) rotate(17deg)}60%{transform:translate(62cqw,7.4cqh) rotate(12deg)}65%{transform:translate(69cqw,4.9cqh) rotate(11deg)}70%{transform:translate(76cqw,2.9cqh) rotate(16deg)}75%{transform:translate(83cqw,2.6cqh) rotate(22deg)}80%{transform:translate(90cqw,4.1cqh) rotate(28deg)}85%{transform:translate(97cqw,6.6cqh) rotate(29deg)}90%{transform:translate(104cqw,8.8cqh) rotate(25deg)}95%{transform:translate(111cqw,9.5cqh) rotate(19deg)}100%{transform:translate(118cqw,8.3cqh) rotate(13deg)}}@keyframes kgp-fly{0%{transform:translate(calc(-14.0cqw + 0.0cqmin),calc(30.0cqh - 0.0cqmin)) rotate(26deg)}2.1%{transform:translate(calc(-11.1cqw + 0.0cqmin),calc(31.3cqh - 0.0cqmin)) rotate(31deg)}4.2%{transform:translate(calc(-8.1cqw + 0.0cqmin),calc(32.4cqh - 0.0cqmin)) rotate(30deg)}6.2%{transform:translate(calc(-5.2cqw + 0.0cqmin),calc(33.5cqh - 0.0cqmin)) rotate(28deg)}8.3%{transform:translate(calc(-2.3cqw + 0.0cqmin),calc(34.3cqh - 0.0cqmin)) rotate(26deg)}10.4%{transform:translate(calc(0.6cqw + 0.0cqmin),calc(34.8cqh - 0.0cqmin)) rotate(23deg)}12.5%{transform:translate(calc(3.6cqw + 0.0cqmin),calc(35.0cqh - 0.0cqmin)) rotate(20deg)}14.6%{transform:translate(calc(6.5cqw + 0.0cqmin),calc(34.9cqh - 0.0cqmin)) rotate(18deg)}16.7%{transform:translate(calc(9.4cqw + 0.0cqmin),calc(34.4cqh - 0.0cqmin)) rotate(15deg)}18.8%{transform:translate(calc(12.4cqw + 0.0cqmin),calc(33.7cqh - 0.0cqmin)) rotate(13deg)}20.8%{transform:translate(calc(15.3cqw + 0.0cqmin),calc(32.8cqh - 0.0cqmin)) rotate(11deg)}22.9%{transform:translate(calc(18.2cqw + 0.0cqmin),calc(31.6cqh - 0.0cqmin)) rotate(9deg)}25%{transform:translate(calc(21.1cqw + 0.0cqmin),calc(30.4cqh - 0.0cqmin)) rotate(9deg)}27.1%{transform:translate(calc(22.9cqw + 1.6cqmin),calc(29.6cqh - 0.1cqmin)) rotate(1deg)}29.2%{transform:translate(calc(23.5cqw + 5.1cqmin),calc(29.3cqh - 1.2cqmin)) rotate(-16deg)}31.2%{transform:translate(calc(24.2cqw + 9.1cqmin),calc(29.0cqh - 4.2cqmin)) rotate(-40deg)}33.3%{transform:translate(calc(24.8cqw + 11.9cqmin),calc(28.8cqh - 10.3cqmin)) rotate(-73deg)}35.4%{transform:translate(calc(25.5cqw + 10.1cqmin),calc(28.5cqh - 18.4cqmin)) rotate(-113deg)}37.5%{transform:translate(calc(26.2cqw + 2.4cqmin),calc(28.2cqh - 23.8cqmin)) rotate(-159deg)}39.6%{transform:translate(calc(26.8cqw + -7.0cqmin),calc(28.0cqh - 21.7cqmin)) rotate(-206deg)}41.7%{transform:translate(calc(27.5cqw + -11.8cqmin),calc(27.7cqh - 14.2cqmin)) rotate(-249deg)}43.8%{transform:translate(calc(28.1cqw + -10.8cqmin),calc(27.4cqh - 6.7cqmin)) rotate(-286deg)}45.8%{transform:translate(calc(28.8cqw + -7.0cqmin),calc(27.2cqh - 2.3cqmin)) rotate(-313deg)}47.9%{transform:translate(calc(29.4cqw + -3.2cqmin),calc(27.0cqh - 0.4cqmin)) rotate(-330deg)}50%{transform:translate(calc(30.1cqw + 0.0cqmin),calc(26.7cqh - 0.0cqmin)) rotate(-343deg)}52.1%{transform:translate(calc(33.5cqw + 0.0cqmin),calc(26.9cqh - 0.0cqmin)) rotate(-343deg)}54.2%{transform:translate(calc(36.9cqw + 0.0cqmin),calc(26.0cqh - 0.0cqmin)) rotate(-350deg)}56.2%{transform:translate(calc(40.3cqw + 0.0cqmin),calc(24.2cqh - 0.0cqmin)) rotate(-356deg)}58.3%{transform:translate(calc(43.8cqw + 0.0cqmin),calc(21.8cqh - 0.0cqmin)) rotate(-360deg)}60.4%{transform:translate(calc(47.2cqw + 0.0cqmin),calc(18.8cqh - 0.0cqmin)) rotate(-363deg)}62.5%{transform:translate(calc(50.6cqw + 0.0cqmin),calc(15.5cqh - 0.0cqmin)) rotate(-364deg)}64.6%{transform:translate(calc(54.0cqw + 0.0cqmin),calc(12.2cqh - 0.0cqmin)) rotate(-364deg)}66.7%{transform:translate(calc(57.4cqw + 0.0cqmin),calc(8.9cqh - 0.0cqmin)) rotate(-362deg)}68.8%{transform:translate(calc(60.8cqw + 0.0cqmin),calc(6.1cqh - 0.0cqmin)) rotate(-359deg)}70.8%{transform:translate(calc(64.2cqw + 0.0cqmin),calc(3.9cqh - 0.0cqmin)) rotate(-353deg)}72.9%{transform:translate(calc(67.6cqw + 0.0cqmin),calc(2.7cqh - 0.0cqmin)) rotate(-346deg)}75%{transform:translate(calc(71.1cqw + 0.0cqmin),calc(2.1cqh - 0.0cqmin)) rotate(-344deg)}77.1%{transform:translate(calc(74.5cqw + 0.0cqmin),calc(1.7cqh - 0.0cqmin)) rotate(-342deg)}79.2%{transform:translate(calc(77.9cqw + 0.0cqmin),calc(1.5cqh - 0.0cqmin)) rotate(-341deg)}81.2%{transform:translate(calc(81.3cqw + 0.0cqmin),calc(1.5cqh - 0.0cqmin)) rotate(-339deg)}83.3%{transform:translate(calc(84.7cqw + 0.0cqmin),calc(1.7cqh - 0.0cqmin)) rotate(-338deg)}85.4%{transform:translate(calc(88.1cqw + 0.0cqmin),calc(2.1cqh - 0.0cqmin)) rotate(-336deg)}87.5%{transform:translate(calc(91.5cqw + 0.0cqmin),calc(2.7cqh - 0.0cqmin)) rotate(-336deg)}89.6%{transform:translate(calc(94.9cqw + 0.0cqmin),calc(3.3cqh - 0.0cqmin)) rotate(-335deg)}91.7%{transform:translate(calc(98.3cqw + 0.0cqmin),calc(3.9cqh - 0.0cqmin)) rotate(-335deg)}93.8%{transform:translate(calc(101.8cqw + 0.0cqmin),calc(4.5cqh - 0.0cqmin)) rotate(-336deg)}95.8%{transform:translate(calc(105.2cqw + 0.0cqmin),calc(5.0cqh - 0.0cqmin)) rotate(-337deg)}97.9%{transform:translate(calc(108.6cqw + 0.0cqmin),calc(5.4cqh - 0.0cqmin)) rotate(-338deg)}100%{transform:translate(calc(112.0cqw + 0.0cqmin),calc(5.5cqh - 0.0cqmin)) rotate(-340deg)}}@keyframes kgp-bob{to{transform:translateY(-5px) rotate(1.2deg)}}@keyframes kgp-wob{25%{transform:scale(1.14,.86)}50%{transform:scale(.88,1.12)}75%{transform:scale(1.07,.94)}}@keyframes kgp-lamp{50%{filter:drop-shadow(0 0 9px #FFD24A)}}@keyframes kgp-rise2{from{transform:translate(0,0)}to{transform:translate(var(--dx),-125vh)}}
@keyframes kgp-spark{to{transform:translate(var(--x),var(--y)) rotate(200deg) scale(.3);opacity:0}}@keyframes kgp-fall{to{transform:translateY(110vh) rotate(720deg)}}
@media(prefers-reduced-motion:reduce){:is(.kgp-scene,.kgp-air) .pl{left:14%;top:14%}.kgp *,.kgp-dlg *{animation:none!important;transition:none!important}}`;
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const face1 = (x) => (x.t ? `<span class="kgp-gl" dir="rtl">${x.t}</span>` : imgs(x.p));
  const imgs = (p) => [].concat(p).map((s) => `<img alt="" draggable="false" src="${s}">`).join("");
  const isLead = (p) => /\/ss\/(zayed|mbz|mbr)\.webp$/.test(p || "");
  const calm = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
  const mem = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} return null; };
  const ORDER = ["listen", "pop", "pairs", "shade", "go", "sort", "puz", "story"];
  const has = (L, g) => L[g] && (L[g].length || L[g].b || L[g].r);

  /* أصوات قصيرة تُحسب هنا: فرقعة، ووضع في المكان، ونغمة تعلو مع كل صواب متتالٍ */
  let AC; const tone = (f, at, d, v, f2, type) => { try { if (localStorage.getItem("hiraArcSnd") === "0") return; AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === "suspended") AC.resume(); const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + at; o.type = type || "sine"; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + d + 0.03); } catch (e) {} };
  const SCALE = [523, 587, 659, 784, 880, 1047, 1175, 1319];
  const fx = { good: (n) => { const f = SCALE[Math.min(n, 7)]; tone(f, 0, 0.28, 0.1, 0, "triangle"); tone(f * 1.5, 0.09, 0.34, 0.07, 0, "triangle"); }, no: () => tone(230, 0, 0.2, 0.07, 165), pop: () => { tone(340, 0, 0.09, 0.16, 1250); }, place: () => { tone(190, 0, 0.08, 0.14, 90); tone(720, 0.05, 0.12, 0.05); }, pick: () => tone(520, 0, 0.06, 0.05, 700), whoosh: () => { tone(260, 0, 0.5, 0.035, 900, "triangle"); tone(880, 0.4, 0.5, 0.025, 240, "triangle"); }, giggle: () => [0, 1, 2].forEach((i) => tone(760 + i * 60, i * 0.09, 0.07, 0.05, 980 + i * 60, "triangle")), lamp: () => [0, 1, 2, 3, 4].forEach((i) => tone(SCALE[i + 2], i * 0.055, 0.25, 0.05, 0, "triangle")), flip: () => tone(420, 0, 0.09, 0.05, 640), open: () => [0, 1, 2, 3].forEach((i) => tone(392 * Math.pow(1.26, i), i * 0.08, 0.3, 0.07, 0, "triangle")), win: () => [0, 2, 3, 5, 7].forEach((n, i) => tone(SCALE[n], i * 0.12, 0.42, 0.09, 0, "triangle")) };

  /* قطعة تركيب بلسان وتجويف: المربع كله 100×100 */
  function jig(c, r, cols, rows, uid) {
    const w = 100 / cols, h0 = 100 / rows, x = c * w, y = r * h0, s = Math.min(w, h0) * 0.2, sign = (a, b) => ((a * 7 + b * 13) % 2 ? 1 : -1);
    /* ضلع من (x0,y0) إلى (x1,y1)، ولسانه في اتجاه k */
    const side = (x0, y0, x1, y1, k) => { if (!k) return `L${x1} ${y1}`; const dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l, nx = uy * k, ny = -ux * k, P = (a, b) => `${(x0 + dx / 2 + ux * a * s + nx * b * s).toFixed(2)} ${(y0 + dy / 2 + uy * a * s + ny * b * s).toFixed(2)}`; return `L${P(-0.45, 0)}C${P(-0.3, 0.35)} ${P(-0.85, 0.4)} ${P(-0.75, 0.85)}C${P(-0.65, 1.35)} ${P(0.65, 1.35)} ${P(0.75, 0.85)}C${P(0.85, 0.4)} ${P(0.3, 0.35)} ${P(0.45, 0)}L${x1} ${y1}`; };
    const d = `M${x} ${y}` + side(x, y, x + w, y, r ? -sign(c, r) : 0) + side(x + w, y, x + w, y + h0, c < cols - 1 ? sign(c + 1, r + 5) : 0) + side(x + w, y + h0, x, y + h0, r < rows - 1 ? sign(c, r + 1) : 0) + side(x, y + h0, x, y, c ? -sign(c, r + 5) : 0) + "Z";
    return { x, y, w, h: h0, svg: (src) => `<svg viewBox="${x} ${y} ${w} ${h0}" width="100%" height="100%" aria-hidden="true"><defs><clipPath id="${uid}-${c}-${r}"><path d="${d}"/></clipPath></defs><g clip-path="url(#${uid}-${c}-${r})"><rect x="-5" y="-5" width="110" height="110" fill="#FFF6E0"/><path d="M-5-5h55v55H-5z" fill="#BFE6EF"/><path d="M50-5h55v55H50z" fill="#FFE7A3"/><path d="M-5 50h55v55H-5z" fill="#CDE8BC"/><path d="M50 50h55v55H50z" fill="#FFD9C7"/><image href="${src}" x="6" y="6" width="88" height="88"/></g><path d="${d}" fill="none" stroke="#0B2F52" stroke-width="1.3" stroke-linejoin="round"/></svg>` };
  }
  let uids = 0;
  const HAND = '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M17 25V8a4 4 0 0 1 8 0v12l12 3q5 1.5 4 7l-2 10q-1 5-6 5H23q-4 0-6-4L9 30q-2-4 1-6t7 1z" fill="#fff" stroke="#0B2F52" stroke-width="2.5" stroke-linejoin="round"/></svg>';

  /* صندوق الصوت الناطق: بديل سالم وسلامة بالكامل، بلا دمية */
  const puppet = () => ({ do() {}, look() {}, busy: () => false, dispose() {} });
  const needPuppet = () => Promise.resolve();

  function open(o, L, game, queue) {
    unlock();
    const root = o.root, k = o.en ? 1 : 0, mine = ++run;
    root.querySelectorAll(".kgp-dlg").forEach((d) => d.remove());
    const T = (a, b) => (o.en ? b : a);
    const alive = () => mine === run && root.contains(box);
    const later = (f, ms) => setTimeout(() => { if (alive()) f(); }, ms);
    root.insertAdjacentHTML("beforeend", `<dialog class="kgp-dlg" aria-label="${(SHORT[game] || SHORT.album)[k]}"><div class="kgp kgp-game" tabindex="-1" dir="${o.en ? "ltr" : "rtl"}">${scene(o.sub || "ie")}<div class="kgp-bar"><button type="button" class="kgp-round w" data-home aria-label="${T("رجوع", "Back")}">${ICON.home}</button><span class="sp"></span><div class="kgp-lamps"></div><span class="sp"></span><button type="button" class="kgp-round w kgp-full" data-full aria-label="${T("ملء الشاشة", "Full screen")}">${ICON.full}</button><button type="button" class="kgp-round" data-hear aria-label="${T("أعد الصوت", "Say it again")}">${ICON.hear}</button></div><div class="kgp-stage"></div><div class="kgp-guide"><button type="button" class="kgp-vbox" data-vbox aria-live="polite" aria-label="${T("إعادة سماع السؤال", "Replay question")}"><span class="kgp-vspk" aria-hidden="true">${ICON.hear}</span><span class="kgp-wave" aria-hidden="true"><i></i><i></i><i></i></span><span class="kgp-vtxt" dir="auto"></span></button></div></div></dialog>`);
    const dlg = root.lastElementChild, box = dlg.firstChild, stage = box.querySelector(".kgp-stage"), lamps = box.querySelector(".kgp-lamps"), guide = box.querySelector(".kgp-guide"), hear = box.querySelector("[data-hear]");
    const vbox = box.querySelector("[data-vbox]"), vtxt = vbox.querySelector(".kgp-vtxt"), vbars = [...vbox.querySelectorAll(".kgp-wave i")];
    try { dlg.showModal(); box.focus({ preventScroll: true }); } catch (e) { dlg.setAttribute("open", ""); dlg.style.cssText = "position:fixed;inset:0;z-index:9999"; }
    let pup = puppet();
    let vWords = [], vParts = [], vPartIdx = -1, vRaf = 0, vCurTimings = null, vActiveN = 0, vPlaying = false;
    const weightOf = (w) => { const b = w.replace(/[\u064B-\u0652\u0670\u0640]/g, ""); return Math.max(1, b.length * 0.9) + (/[.!؟?]$/.test(w) ? 1.4 : /[،,:;؛]$/.test(w) ? 0.8 : 0); };
    const showAllWords = () => { vWords.forEach((el) => { el.classList.add("seen"); el.classList.remove("now"); }); };
    const stopWave = () => { vPlaying = false; if (vRaf) cancelAnimationFrame(vRaf); vRaf = 0; vbars.forEach((b) => (b.style.height = "6px")); vbox.classList.remove("on"); hear.classList.remove("on"); };
    const tickWave = () => {
      if (!alive()) return stopWave();
      const playing = !!(audio && !audio.paused && !audio.ended);
      const m = playing ? mouth() : 0;
      vbars[0].style.height = Math.round(6 + m * 18) + "px";
      vbars[1].style.height = Math.round(6 + Math.min(1, m * 1.25) * 20) + "px";
      vbars[2].style.height = Math.round(6 + m * 14) + "px";
      if (playing && vWords.length && vPartIdx >= 0 && vPartIdx < vParts.length) {
        const t = audio.currentTime, dur = audio.duration || 0;
        const pInfo = vParts[vPartIdx];
        const span = pInfo.count;
        let rel = -1;
        if (vCurTimings && vCurTimings.length === span) {
          for (let i = 0; i < span; i++) {
            const [s0, s1] = vCurTimings[i];
            if (t >= s0) vWords[pInfo.offset + i].classList.add("seen");
            if (t >= s0 && t <= s1 + 0.05) rel = i;
          }
        } else if (dur > 0.05) {
          const slice = vWords.slice(pInfo.offset, pInfo.offset + span).map((el) => weightOf(el.textContent));
          const tot = slice.reduce((a, b) => a + b, 0) || 1;
          let acc = 0;
          for (let i = 0; i < span; i++) {
            const s0 = (acc / tot) * dur; acc += slice[i]; const s1 = (acc / tot) * dur;
            if (t >= s0) vWords[pInfo.offset + i].classList.add("seen");
            if (t >= s0 && t <= s1) rel = i;
          }
        }
        vWords.forEach((el, idx) => el.classList.toggle("now", rel >= 0 && idx === pInfo.offset + rel));
      }
      if (vPlaying) vRaf = requestAnimationFrame(tickWave);
    };
    vboxCb = (ev) => {
      if (!alive()) return;
      if (ev.type === "start") {
        vActiveN = ev.n; vPartIdx = -1; vPlaying = true;
        vbox.classList.remove("ok", "soft");
        const isOk = /^@(yes|big)/.test(said), isSoft = /^@oops/.test(said);
        if (isOk) vbox.classList.add("ok"); else if (isSoft) vbox.classList.add("soft");
        let ws = [];
        if (ev.parts && ev.parts.length > 1) {
          let off = 0;
          vParts = ev.parts.map((pt) => {
            const pw = String(pt.text || "").split(/\s+/).filter(Boolean);
            ws.push(...pw);
            const o2 = { offset: off, count: pw.length };
            off += pw.length;
            return o2;
          });
        } else {
          ws = String(ev.text || "").split(/\s+/).filter(Boolean);
          vParts = [{ offset: 0, count: ws.length }];
        }
        vtxt.innerHTML = ws.map((w, i) => `<span class="kgp-w" data-i="${i}">${w.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`)}</span>`).join(" ");
        vWords = [...vtxt.querySelectorAll(".kgp-w")];
        if (layout) layout();
        vbox.classList.add("on"); hear.classList.add("on");
        if (!vRaf) vRaf = requestAnimationFrame(tickWave);
      } else if (ev.type === "part" && ev.n === vActiveN) {
        vPlaying = true;
        vPartIdx++;
        vCurTimings = ev.timings || null;
        if (!vRaf) vRaf = requestAnimationFrame(tickWave);
      } else if (ev.type === "done" && ev.n === vActiveN) {
        showAllWords(); stopWave();
      }
    };
    const tell = (t, f) => { say(t, f); };
    vbox.onclick = () => { if (said) tell(said, saidF); };
    const leave = () => { run++; vboxCb = null; stopWave(); stop(); pup.dispose(); if (document.fullscreenElement) document.exitFullscreen(); fx.pick(); dlg.remove(); o.back(); };
    dlg.oncancel = (e) => { e.preventDefault(); leave(); };
    box.querySelector("[data-home]").onclick = leave;
    hear.onclick = () => tell(said, saidF);
    const full = box.querySelector("[data-full]"); if (box.requestFullscreen) full.onclick = () => (document.fullscreenElement ? document.exitFullscreen() : box.requestFullscreen().catch(() => {})); else full.remove();
    let lit = 0, total = 0, max = 0, slips = 0, streak = 0;
    /* المقاسات كلها من المساحة الباقية فعلًا بعد الشريط وصندوق الصوت (--sw و--sh) */
    let area = { w: 0, h: 0 }, solo = false, onFit = null, fitted = null; const lim = (x, a, b) => Math.max(a, Math.min(b, x));
    const layout = () => { if (!box.isConnected || !stage.isConnected) return;
      const vH = solo ? 0 : Math.max(88, (vbox.offsetHeight || 66) + 22);
      stage.style.paddingBottom = (solo ? 10 : vH) + "px"; stage.style.paddingInlineStart = "0px"; stage.style.paddingInlineEnd = "0px";
      const c = getComputedStyle(stage), px = (k) => parseFloat(c[k]) || 0; area = { w: stage.clientWidth - px("paddingLeft") - px("paddingRight"), h: stage.clientHeight - px("paddingTop") - px("paddingBottom") }; box.style.setProperty("--sw", area.w + "px"); box.style.setProperty("--sh", area.h + "px");
      if (fitted) fitted(); if (onFit) onFit(); };
    /* شبكة n بطاقة: نجرّب كل عدد أعمدة ونأخذ أكبر بطاقة تتّسع لها المساحة */
    const fit = (el, n, extra = 0) => { fitted = () => { if (!el.isConnected) return; const gp = lim(Math.min(area.w, area.h) * 0.03, 10, 26); let best = 0, cols = 1; for (let c = 1; c <= n; c++) { const r = Math.ceil(n / c); if (n % c && n > 3) continue; const t = Math.min((area.w - gp * (c - 1) - 4) / c, (area.h - extra - (gp + 8) * r) / r, 290); if (t > best + 0.5) { best = t; cols = c; } } el.style.cssText = `grid-template-columns:repeat(${cols},${Math.floor(best)}px);gap:${gp + 8}px ${gp}px`; el.style.setProperty("--t", Math.floor(best) + "px"); el.classList.toggle("lone", n === 3 && cols === 2); }; fitted(); };
    new ResizeObserver(layout).observe(box);
    const setLamps = (n, pts) => { total = n; max = pts || n; lamps.innerHTML = `<i>${lamp}</i>`.repeat(n); };
    const at = (e) => { const a = e.getBoundingClientRect(), b = box.getBoundingClientRect(); return [a.left + a.width / 2 - b.left, a.top + a.height / 2 - b.top]; };
    const stage2 = (html) => { fitted = onFit = null; zoom = 1; stage.innerHTML = html; return stage.firstElementChild; };
    /* بين جولة وأخرى تخرج القديمة قبل أن تدخل الجديدة */
    const swap = (f) => { stage.classList.add("bye"); later(() => { stage.classList.remove("bye"); f(); }, 320); };
    /* شعلة تطير من الإجابة إلى القنديل فيضيء */
    const light = (from) => { const e = lamps.children[lit++]; if (!e) return; const [x, y] = Array.isArray(from) ? from : at(from), [u, v] = at(e), f = document.createElement("i"); f.className = "kgp-fly"; f.innerHTML = flame; f.style.left = x + "px"; f.style.top = y + "px"; box.append(f); void f.offsetWidth; f.style.transform = `translate(${u - x}px,${v - y}px) scale(.5)`; f.style.opacity = 0; later(() => { f.remove(); e.className = "lit"; }, 650); };
    const act = (m) => pup.do(m), eye = (e, ms) => { const c = e.getBoundingClientRect(); pup.look(c.left + c.width / 2, c.top + c.height / 2, ms); };
    /* طائرة الورق تنقضّ عبر الشاشة وتترك أثرًا: مع كل سلسلة صواب، ومع كل صورة جديدة في السلال */
    const swoop = (small) => { if (calm()) return; const W = box.clientWidth, H = box.clientHeight, p = document.createElement("img"), d = small ? 1100 : 1700; p.className = "kgp-swoop"; p.alt = ""; p.src = PLANE; box.append(p); fx.whoosh(); const w = p.offsetWidth || 120;
      const K = small ? [[-w, H * 0.2, 6], [W * 0.5, H * 0.12, -2], [W + w, H * 0.02, -14]] : [[-w, H * 0.72, -8], [W * 0.3, H * 0.52, -16], [W * 0.56, H * 0.24, -30], [W * 0.62, H * 0.12, -90], [W * 0.48, H * 0.08, -190], [W * 0.42, H * 0.2, -280], [W * 0.6, H * 0.34, -352], [W + w, H * 0.1, -382]];
      const a = p.animate(K.map(([x, y, r]) => ({ transform: `translate(${x}px,${y}px) rotate(${r}deg)` })), { duration: d, easing: "linear" }); a.onfinish = () => p.remove(); setTimeout(() => p.remove(), d + 300);
      const n = setInterval(() => { if (!p.isConnected) return clearInterval(n); const c = at(p), e = document.createElement("i"); e.className = "kgp-dot"; e.style.left = c[0] - 6 + "px"; e.style.top = c[1] - 6 + "px"; box.append(e); setTimeout(() => e.remove(), 900); }, 55); };
    /* ثلاث إجابات صحيحة متتالية: قفزة بلفّة، وطائرة، وقناديل تتوهّج */
    const cheer = () => { const hot = streak && streak % 3 === 0; lamps.classList.toggle("hot", streak >= 3); act(hot ? "big" : "yes"); if (hot) later(() => swoop(), 250); };
    const spark = (b) => { if (calm()) return; for (let i = 0; i < 9; i++) { const s = document.createElement("i"); s.className = "kgp-spark"; s.innerHTML = flame; const a = (i / 9) * 6.283; s.style.setProperty("--x", Math.cos(a) * 110 + "px"); s.style.setProperty("--y", Math.sin(a) * 110 + "px"); b.append(s); setTimeout(() => s.remove(), 850); } };
    const burst = (b, into = box) => { const [x, y] = at(b), r = b.offsetWidth / 2, ring = document.createElement("i"); ring.className = "kgp-ring"; ring.style.cssText = `--s:${r * 2}px;left:${x}px;top:${y}px`; into.append(ring); setTimeout(() => ring.remove(), 420); if (calm()) return;
      for (let i = 0; i < 12; i++) { const d = document.createElement("i"), a = (i / 12) * 6.283 + Math.random() * 0.4, s = 7 + Math.random() * 12, q = r * (1.3 + Math.random() * 0.7); d.className = "kgp-drop"; d.style.cssText = `width:${s}px;height:${s}px;left:${x + Math.cos(a) * r * 0.9 - s / 2}px;top:${y + Math.sin(a) * r * 0.9 - s / 2}px`; into.append(d); d.animate([{ transform: "none", opacity: 1 }, { transform: `translate(${Math.cos(a) * q * 0.6}px,${Math.sin(a) * q * 0.6 - 8}px)`, opacity: 1, offset: 0.45 }, { transform: `translate(${Math.cos(a) * q * 0.75}px,${Math.sin(a) * q * 0.5 + 70}px) scale(.4)`, opacity: 0 }], { duration: 650, easing: "ease-out" }).onfinish = () => d.remove(); setTimeout(() => d.remove(), 900); } };
    const good = (b, lampToo = true) => { b.classList.remove("tip", "no"); b.classList.add("ok"); spark(b); fx.good(streak++); if (lampToo) light(b); eye(b, 450); cheer(); };
    const bad = (b) => { slips++; streak = 0; b.classList.remove("no"); void b.offsetWidth; b.classList.add("no"); fx.no(); lamps.classList.remove("hot"); eye(b, 600); act("oops"); };
    const word = (b, t, c = "") => b.insertAdjacentHTML("beforeend", `<span class="kgp-word${c}" dir="auto">${t}</span>`);
    const grid = (n, extra) => { onFit = null; const g = stage2('<div class="kgp-grid"></div>'); fit(g, n, extra); return g; };
    const tile = (g, html, fn, i) => { const b = document.createElement("button"); b.type = "button"; b.className = "kgp-tile"; b.style.animationDelay = i * 0.08 + "s"; b.innerHTML = html; b.onclick = () => fn(b); g.append(b); return b; };

    /* يد تُري الطفل ما يفعل: لمسة أو سحب. تختفي مع أول لمسة، وتعود إن سكت الطفل */
    let hand; const noHand = () => { if (hand) hand.remove(); hand = null; };
    const show = (...els) => { noHand(); els = els.filter((e) => e && e.isConnected); if (!els.length || calm()) return; const P = els.map(at); hand = document.createElement("i"); hand.className = "kgp-hand"; hand.innerHTML = HAND; box.append(hand);
      const tr = (p, s) => `translate(${p[0]}px,${p[1]}px) scale(${s})`, F = P.length === 1 ? [{ transform: tr(P[0], 1.25), opacity: 0 }, { transform: tr(P[0], 1.25), opacity: 1, offset: 0.25 }, { transform: tr(P[0], 0.9), opacity: 1, offset: 0.5 }, { transform: tr(P[0], 1.25), opacity: 1, offset: 0.75 }, { transform: tr(P[0], 1.25), opacity: 0 }] : [{ transform: tr(P[0], 1.25), opacity: 0 }, { transform: tr(P[0], 0.95), opacity: 1, offset: 0.2 }, ...P.slice(1).map((p, i) => ({ transform: tr(p, 0.95), opacity: 1, offset: 0.2 + (0.6 * (i + 1)) / (P.length - 1) })), { transform: tr(P[P.length - 1], 1.25), opacity: 0 }];
      const a = hand.animate(F, { duration: 1100 + 500 * P.length, iterations: 2, easing: "ease-in-out" }), me = hand; a.onfinish = () => { me.remove(); if (hand === me) hand = null; }; };
    let help = null, quiet; const wait = (ms) => { clearTimeout(quiet); quiet = setTimeout(() => { if (alive() && help) { help(); wait(9000); } }, ms || 8000); };
    const guideWith = (f, now) => { help = f; wait(); if (now) later(() => help === f && f(true), now); };
    box.addEventListener("pointerdown", () => { noHand(); wait(); }, true);
    box.addEventListener("pointermove", (e) => { if (e.buttons || e.pointerType === "mouse") pup.look(e.clientX, e.clientY, 700); }, true);

    /* سحب أي عنصر: over(e) رقم الهدف، وdrop(رقم) صحيح إذا قُبل. لمسة بلا سحب = tap */
    let zoom = 1; const drag = (el, { can, over, drop, tap, start }) => { let sx, sy, on = false, moved = false;
      el.onpointerdown = (e) => { if (!can()) return; e.preventDefault(); on = true; moved = false; sx = e.clientX; sy = e.clientY; el.classList.remove("home"); el.classList.add("drag"); try { el.setPointerCapture(e.pointerId); } catch (e2) {} fx.pick(); if (start) start(); };
      el.onpointermove = (e) => { if (!on) return; if (Math.hypot(e.clientX - sx, e.clientY - sy) > 10) moved = true; if (moved) el.style.transform = `translate(${(e.clientX - sx) / zoom}px,${(e.clientY - sy) / zoom}px) scale(1.06) rotate(-3deg)`; over(e, true); };
      const end = (e, ok) => { if (!on) return; on = false; el.classList.remove("drag"); const j = ok && moved ? over(e) : -1; over(null); if (j >= 0 && drop(j)) return; el.classList.add("home"); el.style.transform = ""; if (ok && !moved) tap(); };
      el.onpointerup = (e) => end(e, true); el.onpointercancel = (e) => end(e, false);
      el.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (can()) tap(); } }; };
    const hit = (els, e, pad = 16) => els.findIndex((b) => { const c = b.getBoundingClientRect(); return e.clientX > c.left - pad && e.clientX < c.right + pad && e.clientY > c.top - pad && e.clientY < c.bottom + pad; });

    function done() {
      help = null; clearTimeout(quiet); noHand();
      const won = slips === 0 ? 3 : slips <= 2 ? 2 : 1, C = ["#FFC52E", "#1266BB", "#F09CB0", "#fff", "#7CC08A"], next = queue && queue[0];
      const dk = o.mem + ".done", D = mem(dk) || {}, dc = D[o.id] || []; if (!dc.includes(game)) { dc.push(game); D[o.id] = dc; mem(dk, D); push(o); }
      const st = newSticker(o, L);
      stage2(`<div class="kgp-end"><div class="kgp-won" role="img" aria-label="${won} / 3">${[0, 1, 2].map((i) => `<i class="${i < won ? "on" : ""}" style="animation-delay:${i * 0.25}s">${lamp}</i>`).join("")}</div><div class="kgp-duo">${st ? `<button type="button" class="kgp-gift" aria-label="${T("افتح الهدية", "Open the gift")}">${GIFT}</button>` : `<span class="kgp-badge-win" aria-hidden="true">${svg('<path d="M24 5l5.7 11.6L42.5 18.4l-9.2 9 2.2 12.7L24 34l-11.5 6.1 2.2-12.7-9.2-9 12.8-1.8z" fill="#fff" stroke="#0B2F52" stroke-width="2.5"/>')}</span>`}</div><div class="kgp-acts"><button type="button" class="kgp-round w" data-menu aria-label="${T("كل الألعاب", "All games")}">${ICON.home}</button>${next ? `<button type="button" class="kgp-round kgp-next" data-next aria-label="${T("اللعبة التالية", "Next game")}: ${SHORT[next][k]}">${ICON.play}</button>` : ""}<button type="button" class="kgp-round ${next ? "w" : ""}" data-again aria-label="${T("مرّة أخرى", "Again")}">${ICON.again}</button></div><p class="arc-pts" aria-live="polite"></p></div>`);
      solo = true; guide.hidden = true; guide.style.display = "none"; pup.dispose(); layout(); stage.classList.add("fin"); lamps.querySelectorAll("i").forEach((e) => (e.className = "lit")); fx.win();
      if (!calm()) for (let i = 0; i < 44; i++) { const c = document.createElement("i"); c.className = "kgp-bit"; c.style.cssText = `left:${Math.random() * 100}%;background:${C[i % 5]};animation-duration:${2 + Math.random() * 2}s;animation-delay:${Math.random() * 0.9}s`; box.append(c); setTimeout(() => c.remove(), 5200); }
      const duo = []; pup = puppet();
      if (!calm()) for (let i = 0; i < 12; i++) { const b = document.createElement("button"); b.type = "button"; b.tabIndex = -1; b.setAttribute("aria-hidden", "true"); b.className = "kgp-float"; b.innerHTML = lamp; b.style.cssText = `--s:${64 + Math.random() * 44}px;--dx:${(Math.random() - 0.5) * 120}px;left:${3 + Math.random() * 86}%;animation-duration:${7 + Math.random() * 5}s;animation-delay:${i * 0.9}s`; b.onpointerdown = () => { burst(b); fx.pop(); fx.good(streak++ % 8); b.remove(); }; b.onanimationend = () => b.remove(); box.append(b); }
      tell(T("رائِعٌ! أَنْهَيْتَ اللُّعْبَةَ.", "Excellent! You finished."));
      const gift = stage.querySelector(".kgp-gift"); if (gift) { gift.onclick = () => { if (gift.classList.contains("open")) return; gift.classList.add("open"); fx.open(); gift.insertAdjacentHTML("beforeend", `<span class="st"><img alt="" src="${st.p}"></span>`); spark(gift); keepSticker(o, st); tell(st.n[k]); }; later(() => show(gift), 2600); }
      stage.querySelector("[data-again]").onclick = () => { fx.pick(); open(o, L, game, queue); };
      stage.querySelector("[data-menu]").onclick = leave;
      if (next) stage.querySelector("[data-next]").onclick = () => { fx.pick(); open(o, L, next, queue.slice(1)); };
      const pts = stage.querySelector(".arc-pts"), score = Math.max(0, Math.round(max - slips));
      if (o.onFinish) Promise.resolve(o.onFinish("kg-" + game, score, max, [])).then((h) => { pts.innerHTML = h || ""; }).catch(() => {});
    }

    const G = {
      /* يتكيّف: خياران أولًا، ثم ثلاثة بعد الصواب من أول مرة، ويعود إلى خيارين بعد الخطأ */
      listen() {
        const R = shuffle(L.listen).slice(0, 5); setLamps(R.length); let i = 0, hard = false;
        (function next() {
          if (i === R.length) return done();
          const r = R[i], w = shuffle(r.o.filter((x) => !x.ok)), O = r.o.filter((x) => x.ok).concat(hard || isLead(w[0].p) ? w : w.slice(0, 1)); let busy = false, miss = 0, right;
          const g = grid(O.length, 62 + (r.s ? Math.min(area.h * 0.3, 170) + 18 : 0));
          if (r.s) g.insertAdjacentHTML("beforebegin", `<img class="kgp-ask" alt="" src="${r.s}">`);
          const all = shuffle(O).map((x, n) => { const b0 = tile(g, face1(x), (b) => {
            if (busy) return;
            if (x.ok) { busy = true; help = null; good(b); word(b, x.n[k], " under"); tell(x.n[k]); i++; hard = miss === 0; later(() => swap(next), 2100); return; }
            miss++; tell(x.n[k]);
            if (isLead(x.p)) slips += 0.5; /* صورة قائد: نقول اسمه ونعيد السؤال، بلا علامة خطأ */
            else { bad(b); later(() => b.classList.add("out"), 500); }
            if (miss >= 2 || O.length === 2) later(() => right.classList.add("tip"), 900);
            later(() => { if (!busy) tell(r.q[k], r.a); }, 1700);
          }, n); if (x.ok) right = b0; return b0; });
          act("ask"); tell(r.q[k], r.a);
          guideWith((first) => { if (!first) tell(r.q[k], r.a); show(...all); }, i === 0 ? 1500 : 0); /* اليد تمر على الصور كلها فلا تدل على الجواب */
        })();
      },
      /* الفقاعات: يسمع، ثم يفرقع كل فقاعة فيها المطلوب. لا وقت ينفد */
      pop() {
        const R = shuffle(L.pop.map((i) => L.listen[i])).slice(0, 4), N = 3; setLamps(R.length); let i = 0, speed = 1;
        stage.style.position = "static";
        (function next() {
          if (i === R.length) { stage.style.position = ""; return done(); }
          const r = R[i], ok = r.o.find((x) => x.ok), no = shuffle(r.o.filter((x) => !x.ok)); let left = N, miss = 0, live = true;
          const sea = stage2('<div class="kgp-sea"></div>'), W0 = box.clientWidth, H0 = box.clientHeight, s = Math.max(Math.min(88, W0 * 0.3), Math.min(W0 * 0.25, H0 * 0.21, 190)), top = lamps.getBoundingClientRect().bottom - box.getBoundingClientRect().top + 10;
          let W = W0, H = H0; sea.style.setProperty("--s", s + "px");
          const X = shuffle([...Array(N).fill(ok), ...no.flatMap((x) => (no.length > 1 ? [x, x] : [x, x, x]))]), still = calm(), lanes = Math.max(3, Math.floor(W / (s * 1.15)));
          const bubble = (x, n) => { const b = document.createElement("button"); b.type = "button"; b.className = "kgp-bub"; b.innerHTML = `<i class="in">${x ? face1(x) : lamp}</i>`; b.setAttribute("aria-label", x ? x.n[k] : T("قنديل", "Lantern")); b._ok = x === ok;
            b._ = { x: 10 + ((n % lanes) + 0.5) * ((W - 20) / lanes) - s / 2, y: H * 0.36 + Math.floor(n / lanes) * s * 1.2 + (n % 2) * s * 0.35 + (x ? 0 : H * 0.6), vx: 0, vy: 0, v: (0.05 + Math.random() * 0.018) * H * speed * (x ? 1 : 1.7), p: Math.random() * 6, s: x ? s : s * 0.7 };
            if (still) { b._.x = 12 + (n % lanes) * ((W - 24) / lanes); b._.y = top + Math.floor(n / lanes) * (s + 14); } sea.append(b); return b; };
          /* الفرقعة تدفع ما حولها */
          const blast = (b) => { burst(b, sea); const m = b._; B.forEach((z) => { if (z === b || z._gone) return; const q = z._, dx = q.x + q.s / 2 - m.x - m.s / 2, dy = q.y + q.s / 2 - m.y - m.s / 2, d = Math.hypot(dx, dy) || 1, f = Math.max(0, 1 - d / (s * 2.6)) * s * 3.4; q.vx += (dx / d) * f; q.vy += (dy / d) * f; }); b._gone = true; b.remove(); };
          const B = X.map((x, n) => { const b = bubble(x, n);
            b.onclick = () => { if (!live || b._gone) return;
              if (!b._ok) { b.classList.remove("tip"); bad(b); setTimeout(() => b.classList.remove("no"), 600); b._.vy -= s * 1.6; tell(x.n[k]); if (++miss >= 2) B.forEach((z) => z._ok && !z._gone && z.classList.add("tip")); later(() => live && tell(r.q[k]), 1600); return; }
              const c = at(b); fx.pop(); fx.good(streak++); eye(b, 350); blast(b); tell(x.n[k]);
              if (--left === 0) { live = false; help = null; light(c); cheer(); B.forEach((z, m) => !z._gone && later(() => { if (!z._gone) { fx.pop(); blast(z); } }, 260 + m * 90)); i++; speed = miss ? 0.85 : Math.min(1.6, speed + 0.2); later(() => swap(next), 1900); } else if (!pup.busy()) act("yes"); };
            return b; });
          /* قنديل طائر في كل جولة بعد الأولى: مفاجأة بلا صواب ولا خطأ */
          if (i > 0 && !still) { const b = bubble(null, (Math.random() * lanes) | 0); b.classList.add("bonus"); b.onclick = () => { if (b._gone) return; fx.pop(); fx.lamp(); spark(sea.appendChild(Object.assign(document.createElement("i"), { style: `position:absolute;left:${at(b)[0]}px;top:${at(b)[1]}px;width:0;height:0;z-index:4` }))); blast(b); swoop(true); }; B.push(b); }
          /* الفقاعات لا تمر أمام وجه الدليل ما دام في الشاشة متسع (الشاشات العريضة) */
          const gr = guide.getBoundingClientRect(), br = box.getBoundingClientRect(), gl = gr.left + gr.width / 2 < br.left + W / 2, gw = gl ? gr.right - br.left - gr.width * 0.14 : br.right - gr.left - gr.width * 0.14, gx = !still && W - gw > s * 3.4 ? (gl ? gw : W - gw) : 0, gy = gr.top - br.top + 10;
          let t0 = 0; const move = (t) => { if (!alive() || !sea.isConnected) return; W = box.clientWidth; H = box.clientHeight; const d = t0 ? Math.min(0.04, (t - t0) / 1000) : 0; t0 = t;
            if (!still) { const A = B.filter((b) => !b._gone);
              A.forEach((b, n) => { for (let m = n + 1; m < A.length; m++) { const p = b._, q = A[m]._, dx = q.x + q.s / 2 - p.x - p.s / 2, dy = q.y + q.s / 2 - p.y - p.s / 2, l = Math.hypot(dx, dy) || 1, o2 = (p.s + q.s) / 2 + 5 - l; if (o2 > 0) { const f = o2 * 9 * d; p.x -= (dx / l) * f; p.y -= (dy / l) * f; q.x += (dx / l) * f; q.y += (dy / l) * f; } } });
              A.forEach((b) => { const q = b._; q.p += d * 1.5; q.vx *= 1 - 2.4 * d; q.vy *= 1 - 2.4 * d; q.x = Math.max(4, Math.min(W - q.s - 4, q.x + (q.vx + Math.sin(q.p) * 13) * d)); if (gx && q.y + q.s > gy) { const o2 = gl ? gx - q.x : q.x + q.s - gx; if (o2 > 0) q.x += (gl ? 1 : -1) * Math.min(o2, Math.max(60, o2 * 3) * d); } q.y += (q.vy - q.v) * d; if (q.y < top - 6) { if (b.classList.contains("bonus")) { b._gone = true; b.remove(); return; } q.y = H + 12; q.vx = q.vy = 0; q.x = 4 + Math.random() * (W - q.s - 8); if (gx && (gl ? q.x < gx : q.x + q.s > gx)) q.x = gl ? gx + Math.random() * (W - gx - q.s - 4) : 4 + Math.random() * (gx - q.s - 8); } }); }
            B.forEach((b) => { if (b._gone) return; const q = b._, e = still ? 1 : Math.max(0.05, Math.min(1, (q.y - top + 8) / (s * 0.45))); b.style.opacity = Math.min(1, e * 1.4); b.style.transform = `translate(${q.x}px,${q.y}px) scale(${0.55 + 0.45 * e}) scale(${1 + 0.018 * Math.sin(q.p * 2.1)},${1 - 0.018 * Math.sin(q.p * 2.1)})`; }); if (!still) requestAnimationFrame(move); };
          requestAnimationFrame(move); act("ask"); tell(r.q[k]);
          guideWith((first) => { if (!first) { tell(r.q[k]); B.forEach((z) => z._ok && !z._gone && z.classList.add("tip")); } }, 0);
        })();
      },
      go() {
        const used = new Set(), P0 = shuffle(L.go.r).filter(([a, b]) => { const u = a.t || a.p; return !used.has(u) && !used.has(b.p) && used.add(u) && used.add(b.p); });
        const boards = P0.length >= 6 ? [P0.slice(0, 3), P0.slice(3, 6)] : [P0.slice(0, 4)]; setLamps(boards.flat().length); let bi = 0;
        const C = ["#E2829A", "#5BA7C9", "#F2A33A", "#7CC08A"];
        (function board() {
          const P = boards[bi++]; if (!P) return done();
          const g = stage2(`<div class="kgp-go" style="--n:${P.length}"><svg aria-hidden="true"></svg></div>`), sv = g.firstChild, A = shuffle(P.map((_, i) => i)), B = shuffle(P.map((_, i) => i)); if (P.length > 1 && A.every((v, i) => v === B[i])) B.push(B.shift());
          let sel = null, left = P.length, live = null, dragging = false; const ties = [];
          const mid = (e, side) => { const a = e.getBoundingClientRect(), b = g.getBoundingClientRect(), r = getComputedStyle(g).direction === "rtl"; return [(side === undefined ? a.left + a.width / 2 : (side === 0) === r ? a.left : a.right) - b.left, a.top + a.height / 2 - b.top]; };
          const line = (c) => { const l = document.createElementNS("http://www.w3.org/2000/svg", "path"); l.setAttribute("stroke", c); sv.append(l); return l; };
          const put = (l, p, q) => { const x = (p[0] + q[0]) / 2, y = Math.abs(q[0] - p[0]) * 0.12; l.setAttribute("d", `M${p[0]} ${p[1]}C${x} ${p[1] + y} ${x} ${q[1] + y} ${q[0]} ${q[1]}`); }; /* حبل مرتخٍ لا خط مستقيم */
          const clear = () => { if (sel) sel.classList.remove("sel"); sel = null; if (live) live.remove(); live = null; };
          const join = (a, b) => {
            if (a._s === b._s || a._i !== b._i) { if (a._s !== b._s) { bad(b); tell(b._x.n[k]); } clear(); return; }
            clear(); const l = line(C[left % 4]); ties.push([l, a, b]); put(l, mid(a, a._s), mid(b, b._s)); const n = l.getTotalLength(); if (!calm()) l.animate([{ strokeDasharray: n, strokeDashoffset: n }, { strokeDasharray: n, strokeDashoffset: 0 }], { duration: 350, easing: "ease-out" }); a.classList.add("ok"); good(b); tell(a._x.n[k]); later(() => tell(b._x.n[k]), 1300); if (--left === 0) { help = null; later(() => swap(board), 3000); }
          };
          const start = (b) => { sel = b; b.classList.add("sel"); fx.pick(); tell(b._x.n[k]); };
          for (let r = 0; r < P.length; r++) for (const s of [0, 1]) {
            const i = (s ? B : A)[r], x = P[i][s], b = tile(g, face1(x), () => {}, r); b._s = s; b._i = i; b._x = x; b.onclick = null;
            b.onpointerdown = (e) => { if (b.classList.contains("ok")) return; e.preventDefault(); if (sel && sel !== b) { if (sel._s !== b._s) return join(sel, b); clear(); } else if (sel === b) { clear(); return; } start(b); dragging = true; try { b.setPointerCapture(e.pointerId); } catch (e2) {} };
            b.onpointermove = (e) => { if (!dragging || sel !== b) return; const q = g.getBoundingClientRect(), to = [e.clientX - q.left, e.clientY - q.top], m = mid(b); if (Math.hypot(to[0] - m[0], to[1] - m[1]) < 40) return; if (!live) live = line("#0B2F52"); put(live, mid(b, b._s), to); };
            b.onpointerup = (e) => { dragging = false; if (!live) return; const T0 = [...g.querySelectorAll(".kgp-tile")], j = hit(T0, e, 14), t = T0[j]; if (t && t !== b && !t.classList.contains("ok")) join(b, t); else clear(); };
            b.onpointercancel = () => { dragging = false; clear(); };
            b.onkeydown = (e) => { if (e.key !== "Enter" && e.key !== " ") return; e.preventDefault(); if (b.classList.contains("ok")) return; if (sel && sel !== b) join(sel, b); else if (!sel) start(b); };
          }
          onFit = () => ties.forEach(([l, a, b]) => put(l, mid(a, a._s), mid(b, b._s)));
          act("ask"); tell(L.go.q[k]);
          guideWith((first) => { const a = [...g.querySelectorAll(".kgp-tile:not(.ok)")], x = a.find((e) => e._s === 0); if (!first) tell(L.go.q[k]); if (x) show(x, a.find((e) => e._s === 1 && e._i === x._i)); }, bi === 1 ? 1600 : 0);
        })();
      },
      /* الحكاية: تُعرض في شريط، ثم تُخلط الصور ويضعها في الشريط، ثم تُعاد كاملة */
      story() {
        const P = L.story; setLamps(P.length);
        stage.innerHTML = `<div class="kgp-film" style="--n:${P.length}">${P.map((_, i) => `<span class="kgp-frame"><b>${i + 1}</b></span>`).join("")}</div><div class="kgp-under" style="--n:${P.length}"></div>`;
        const F = [...stage.querySelectorAll(".kgp-frame")], under = stage.lastElementChild;
        const fill = (i) => { F[i].classList.add("on"); F[i].innerHTML = `<span class="pic">${imgs(P[i].p)}</span>`; };
        const play = (cb) => { P.forEach((x, i) => later(() => { F.forEach((f, n) => f.classList.toggle("now", n === i)); fill(i); tell(x.n[k]); }, i * 2900 + 200)); later(() => { F.forEach((f) => f.classList.remove("now")); cb(); }, P.length * 2900 + 300); };
        play(() => {
          F.forEach((f, i) => { f.classList.remove("on"); f.innerHTML = `<b>${i + 1}</b>`; });
          let n0 = 0, m = shuffle(P.map((_, i) => i)); if (m.every((v, i) => v === i)) m.reverse(); const E = [];
          const put = (i, b) => { if (i !== n0) { bad(b); tell(T("حاوِلْ مَرَّةً أُخْرى", "Try again")); later(() => E[n0] && E[n0].classList.add("tip"), 700); return false; }
            b.classList.add("gone"); fill(i); fx.place(); good(F[i]); tell(P[i].n[k]); n0++; if (n0 === P.length) { help = null; later(() => play(done), 2400); } return true; };
          m.forEach((i, n) => { const b = E[i] = tile(under, `<span class="pic">${imgs(P[i].p)}</span>`, () => {}, n); b._i = i; b.onclick = null; b.style.touchAction = "none"; drag(b, { can: () => n0 < P.length && !b.classList.contains("gone"), over: (e, paint) => (e ? hit(F, e) : -1), drop: (j) => (j === n0 ? put(i, b) : (bad(b), false)), tap: () => put(i, b) }); });
          act("ask"); tell(T("ماذا حَدَثَ أَوَّلًا؟ ثُمَّ ماذا؟", "What happened first? Then next?"));
          guideWith((first) => { if (first) return show(E[0], F[0]); tell(T("ماذا حَدَثَ أَوَّلًا؟ ثُمَّ ماذا؟", "What happened first? Then next?")); show(F[n0]); }, 1600);
        });
      },
      /* البطاقتان: زوجان أولًا، ثم ثلاثة أو أربعة */
      pairs() {
        const A = shuffle(L.pairs), rounds = A.length >= 4 ? [A.slice(0, 2), slips === 0 && A.length >= 6 ? A.slice(2, 6) : shuffle(A).slice(0, 3)] : [A.slice(0, 3)]; setLamps(rounds.flat().length); let ri = 0;
        const back = `<span class="bk"><i>${lamp}</i></span>`;
        (function round() {
          const C = rounds[ri++]; if (!C) return done(); let first = null, found = 0, busy = false;
          const g = grid(C.length * 2);
          const all = shuffle(C.concat(C)).map((c, n) => { const b0 = tile(g, `<span class="kgp-fl">${back}<span class="ft">${imgs(c.p)}</span></span>`, (b) => {
            if (busy || b.classList.contains("ok") || (first && first.b === b)) return;
            b.classList.add("up"); fx.flip(); tell(c.n[k]);
            if (!first) { first = { b, c }; return; }
            const a = first; first = null; busy = true;
            if (a.c === c) later(() => { busy = false; a.b.classList.add("ok"); good(b); [b, a.b].forEach((z) => word(z.querySelector(".ft"), c.n[k])); if (++found === C.length) { help = null; later(() => swap(round), 1700); } }, 420);
            else { streak = 0; slips += 0.25; act("oops"); later(() => { a.b.classList.remove("up"); b.classList.remove("up"); fx.flip(); busy = false; }, 1400); }
          }, n); b0.classList.add("fl"); b0.setAttribute("aria-label", T("بطاقة", "Card") + " " + (n + 1)); b0._c = c; return b0; });
          act("ask"); tell(T("اِبْحَثْ عَنِ الْمُتَشابِهَيْنِ", "Find the two the same"));
          guideWith((firstTime) => { const z = all.filter((b) => !b.classList.contains("up")); if (z.length) show(z[0], ...(firstTime ? [] : [z[z.length - 1]])); }, ri === 1 ? 1500 : 0);
        })();
      },
      sort() {
        const S = L.sort, R = shuffle(S.i).slice(0, 8); setLamps(R.length); let i = 0, busy = true, miss = 0, it = null;
        stage.innerHTML = `<div class="kgp-now"><div class="kgp-item gone"></div></div><div class="kgp-bins"></div>`;
        const now = stage.firstChild, bins = stage.lastChild;
        const els = S.b.map((x, j) => { const b = document.createElement("button"); b.type = "button"; b.className = "kgp-bin"; b.setAttribute("aria-label", x.n[k]); b.innerHTML = `<span class="kgp-in"></span>${basket}<span class="kgp-tag${x.t && x.t.length > 2 ? " wide" : ""}">${face1(x)}</span>`; b.onclick = () => put(j, b); bins.append(b); return b; });
        function next() {
          if (i === R.length) return done();
          busy = false; miss = 0; els.forEach((b) => b.classList.remove("ok", "no", "tip")); now.innerHTML = `<div class="kgp-item" tabindex="0"><img alt="" draggable="false" src="${R[i].p}"></div>`; it = now.firstChild; swoop(true); tell(R[i].n[k]);
          /* تُسحب الصورة إلى السلّة، أو تُلمس السلّة */
          drag(it, { can: () => !busy, over: (e, paint) => { const j = e ? hit(els, e, 20) : -1; els.forEach((b, n) => b.classList.toggle("over", !!paint && n === j)); return j; }, drop: (j) => { const ok = j === R[i].b; put(j, els[j]); return ok; }, tap: () => tell(R[i].n[k]) });
          const x = R[i]; guideWith((first) => { if (R[i] !== x || busy) return; if (!first) tell(x.n[k]); show(it, els[x.b]); }, i === 0 ? 1500 : 0); /* الأولى نموذج */
        }
        function put(j, b) {
          if (busy) return; const x = R[i];
          if (j !== x.b) { bad(b); tell(S.b[j].n[k]); if (++miss >= 2) els[x.b].classList.add("tip"); later(() => { if (!busy && R[i] === x) tell(x.n[k]); }, 1700); return; }
          busy = true; help = null; it.classList.add("gone"); b.querySelector(".kgp-in").insertAdjacentHTML("beforeend", `<img alt="" src="${x.p}">`); fx.place(); good(b); tell(S.b[j].n[k]); i++; later(next, 1700);
        }
        /* يسمع السؤال ثم اسم كل سلّة قبل أن يبدأ */
        act("ask"); tell(S.q[k]);
        let intro = true; const begin = () => { if (!intro) return; intro = false; els.forEach((b) => b.classList.remove("tip")); next(); };
        S.b.forEach((x, j) => later(() => { if (!intro) return; els[j].classList.add("tip"); tell(x.n[k]); later(() => intro && els[j].classList.remove("tip"), 1100); }, 2000 + j * 1400));
        bins.addEventListener("pointerdown", begin, true); later(begin, 2000 + S.b.length * 1400);
      },
      /* الظل: كل صورة إلى ظلّها، ثلاثة ثم أكثر */
      shade() {
        const A = shuffle(L.shade), rounds = [A.slice(0, 3)].concat(A.length >= 6 ? [A.slice(3, 7)] : A.length >= 4 ? [shuffle(A).slice(0, 4)] : []); setLamps(rounds.flat().length); let ri = 0;
        const q = () => tell(T("صِلْ كُلَّ صورَةٍ بِما يُناسِبُها", "Join the pictures that go together"));
        (function round() {
          const C = rounds[ri++]; if (!C) return done(); let left = C.length, sel = null; 
          const X = shuffle(C); let Y = shuffle(C); if (Y.every((c, i) => c === X[i])) Y.push(Y.shift());
          stage.innerHTML = `<div class="kgp-row" style="--n:${C.length}">${X.map((c) => `<div class="kgp-slot">${imgs(c.p)}</div>`).join("")}</div><div class="kgp-row" style="--n:${C.length}"></div>`;
          const S = [...stage.querySelectorAll(".kgp-slot")], tray = stage.lastElementChild;
          const place = (c, el, j) => { if (S[j].classList.contains("ok")) return false; if (X[j] !== c) { bad(S[j]); tell(c.n[k]); el._miss = (el._miss || 0) + 1; if (el._miss >= 2) S[X.indexOf(c)].classList.add("tip"); return false; }
            el.classList.add("gone"); fx.place(); good(S[j]); tell(c.n[k]); if (sel) sel.classList.remove("sel"); sel = null; if (--left === 0) { help = null; later(() => swap(round), 1700); } return true; };
          const P = Y.map((c, i) => { const el = document.createElement("button"); el.type = "button"; el.className = "kgp-pc sq"; el.style.animationDelay = i * 0.08 + "s"; el.setAttribute("aria-label", c.n[k]); el.innerHTML = imgs(c.p); el._c = c; tray.append(el);
            drag(el, { can: () => !el.classList.contains("gone"), start: () => tell(c.n[k]), over: (e, paint) => { const j = e ? hit(S, e) : -1; S.forEach((s, n) => s.classList.toggle("over", !!paint && n === j && !s.classList.contains("ok"))); return j; }, drop: (j) => place(c, el, j), tap: () => { const was = sel; if (sel) sel.classList.remove("sel"); sel = was === el ? null : el; if (sel) sel.classList.add("sel"); } }); return el; });
          S.forEach((s, j) => (s.onclick = () => { if (sel) place(sel._c, sel, j); else if (s.classList.contains("ok")) tell(X[j].n[k]); }));
          act("ask"); q(); guideWith((first) => { const el = P.find((e) => !e.classList.contains("gone")); if (!el) return; if (!first) q(); show(el, S[X.indexOf(el._c)]); }, ri === 1 ? 1500 : 0);
        })();
      },
      /* التركيب: أربع قطع ثم ست */
      puz() {
        const A = shuffle(L.puz).slice(0, 2), sizes = [[2, 2], [3, 2]]; setLamps(2, 10); let ri = 0;
        const name = () => tell(T("رَكِّبِ الصّورَةَ", "Build the picture"));
        (function round() {
          const c = A[ri]; if (!c) return done(); const [cols, rows] = sizes[ri++], uid = "kj" + ++uids, tall = box.clientHeight > box.clientWidth, cs = getComputedStyle(stage), room = stage.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight), high = area.h, b = Math.min(high * (tall ? 0.52 : 0.94), room * (tall ? 0.86 : 0.5), 560);
          const J = []; for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) J.push(jig(q, r, cols, rows, uid));
          const pw = b / cols, ph = b / rows, sc = Math.min(1, tall ? Math.min((room - 10) / (pw * cols * 1.34), (high - b - 24) / (ph * 2.4)) : Math.min((room - b - 60) / (pw * 2.4), high / (ph * (J.length / 2) * 1.32)));
          const w = stage2(`<div class="kgp-puz"><div class="kgp-board" style="--b:${b}px"><img alt="" src="${c.p}">${J.map((p) => `<span class="kgp-hole" style="left:${p.x}%;top:${p.y}%;width:${p.w}%;height:${p.h}%"></span>`).join("")}</div><div class="kgp-tray${J.length === 6 ? " t6" : ""}"></div></div>`), board = w.firstChild, tray = w.lastChild, H = [...board.querySelectorAll(".kgp-hole")]; let left = J.length, sel = null;
          tray.style.gap = Math.round(pw * sc * 0.28) + "px"; const w0 = w.scrollWidth, h0 = w.offsetHeight, a0 = area.w, c0 = area.h; onFit = () => { zoom = area.w === a0 && area.h === c0 ? 1 : Math.min(1, area.w / Math.max(w0, b * 1.1), area.h / h0); w.style.transform = zoom < 1 ? `scale(${zoom})` : ""; };
          const place = (i, el, j) => { if (H[j]._ok) return false; if (i !== j) { slips += 0.5; streak = 0; fx.no(); act("oops"); el._miss = (el._miss || 0) + 1; if (el._miss >= 2) H[i].classList.add("tip"); return false; }
            H[i]._ok = true; H[i].classList.remove("tip"); const p = J[i]; board.insertAdjacentHTML("beforeend", `<span class="kgp-set" style="left:${p.x}%;top:${p.y}%;width:${p.w}%;height:${p.h}%">${p.svg(c.p)}</span>`); el.classList.add("gone"); if (sel) sel.classList.remove("sel"); sel = null; fx.place(); fx.good(streak++); cheer();
            if (--left === 0) { help = null; later(() => { good(board); tell(c.n[k]); later(() => swap(round), 2300); }, 350); } return true; };
          const P = shuffle(J.map((_, i) => i)).map((i, n) => { const el = document.createElement("button"); el.type = "button"; el.className = "kgp-pc jig"; el.style.cssText = `width:${pw * sc}px;height:${ph * sc}px;animation-delay:${n * 0.07}s`; el.setAttribute("aria-label", T("قطعة", "Piece") + " " + (n + 1)); el.innerHTML = J[i].svg(c.p).split(uid).join(uid + "t"); el._i = i; tray.append(el);
            const near = (e) => { const r = board.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; return x < -0.08 || y < -0.08 || x > 1.08 || y > 1.08 ? -1 : Math.min(rows - 1, Math.max(0, Math.floor(y * rows))) * cols + Math.min(cols - 1, Math.max(0, Math.floor(x * cols))); };
            drag(el, { can: () => !el.classList.contains("gone"), over: (e) => (e ? near(e) : -1), drop: (j) => place(i, el, j), tap: () => { const was = sel; if (sel) sel.classList.remove("sel"); sel = was === el ? null : el; if (sel) sel.classList.add("sel"); } }); return el; });
          H.forEach((s, j) => (s.onclick = () => sel && place(sel._i, sel, j)));
          act("ask"); name(); guideWith((first) => { const el = P.find((e) => !e.classList.contains("gone")); if (!el) return; if (!first) name(); show(el, H[el._i]); }, ri === 1 ? 1500 : 0);
        })();
      },
      /* لوحتي: ملصقات الطفل يضعها حيث يشاء، بلا صواب ولا خطأ */
      album() {
        lamps.remove(); pup.dispose(); guide.remove(); stage.remove(); const cv = document.createElement("div"); cv.className = "kgp-canvas"; box.append(cv); const S = stickers(o); let z = 1;
        S.forEach((s, i) => { const b = document.createElement("button"); b.type = "button"; b.className = "kgp-stk"; b.setAttribute("aria-label", s.n[k]); b.innerHTML = `<img alt="" draggable="false" src="${s.p}">`; const pos = () => { b.style.left = s.x + "%"; b.style.top = s.y + "%"; }; pos(); cv.append(b); let on = false;
          b.onpointerdown = (e) => { e.preventDefault(); on = true; b.style.zIndex = ++z; b.classList.add("drag"); try { b.setPointerCapture(e.pointerId); } catch (e2) {} fx.pick(); tell(s.n[k]); };
          b.onpointermove = (e) => { if (!on) return; const r = cv.getBoundingClientRect(); s.x = Math.max(6, Math.min(94, ((e.clientX - r.left) / r.width) * 100)); s.y = Math.max(9, Math.min(90, ((e.clientY - r.top) / r.height) * 100)); pos(); };
          b.onpointerup = b.onpointercancel = () => { if (!on) return; on = false; b.classList.remove("drag"); fx.place(); s.t = Date.now(); mem(o.mem + ".stk", S); push(o); };
          b.onkeydown = (e) => { const d = { ArrowLeft: [-3, 0], ArrowRight: [3, 0], ArrowUp: [0, -3], ArrowDown: [0, 3] }[e.key]; if (!d) return; e.preventDefault(); s.x = Math.max(6, Math.min(94, s.x + d[0])); s.y = Math.max(9, Math.min(90, s.y + d[1])); pos(); s.t = Date.now(); mem(o.mem + ".stk", S); push(o); }; });
      },
    };
    if (game !== "album") layout();
    fx.open();
    if (game === "album") return G.album();
    const spoken = game === "pop" ? NAMES.listen : NAMES[game];
    if (game === "shade" || game === "puz") later(() => G[game](), 500); /* السؤال نفسه هو التعليمات */
    else { tell(spoken[k]); later(() => G[game](), game === "story" ? 2800 : 1700); }
  }

  /* الملصقات في الجهاز لكل لاعب، ومعها نسخة في حسابه (HiraKGStore في app.js): نرسل ما هنا فيعود مدموجًا بما هناك. بلا إنترنت أو بلا حساب يبقى الجهاز وحده */
  const okPic = (p) => /^(art|resources\/kg\/art)\/[A-Za-z0-9_/-]{1,80}\.(webp|png)$/.test(p || "");
  const synced = {}; let pushT = 0;
  const sync = async (o) => { const f = window.HiraKGStore; if (!f || !o.pid) return; const K = o.mem, sent = JSON.stringify([mem(K + ".stk"), mem(K + ".done")]);
    const r = await f(o.pid, mem(K + ".stk") || [], mem(K + ".done") || {}).catch(() => null); if (!r) return; synced[K] = 1;
    if (JSON.stringify([mem(K + ".stk"), mem(K + ".done")]) !== sent) return push(o); /* لعب الطفل أثناء الإرسال: نعيده ولا نكتب فوقه */
    if (Array.isArray(r.stickers)) mem(K + ".stk", r.stickers.filter((x) => okPic(x.p) && Array.isArray(x.n))); if (r.done) mem(K + ".done", r.done); };
  const push = (o) => { if (!window.HiraKGStore || !o.pid) return; clearTimeout(pushT); pushT = setTimeout(() => sync(o), document.querySelector(".kgp-canvas") ? 6000 : 1500); };
  const stickers = (o) => mem(o.mem + ".stk") || [];
  const newSticker = (o, L) => { const own = new Set(stickers(o).map((s) => s.p)); if (own.size >= 40) return null; return shuffle((L.puz || []).concat((L.shade || []).filter((c) => /icons-v/.test(c.p)))).find((c) => !own.has(c.p)) || null; };
  const keepSticker = (o, c) => { const S = stickers(o), n = S.length; S.push({ p: c.p, n: c.n, x: 12 + ((n * 37) % 76), y: 22 + ((n * 23) % 58), t: Date.now() }); mem(o.mem + ".stk", S); push(o); };

  /* صورة مصغّرة من لعبة الدرس نفسه */
  function preview(g, L) {
    const c = (x) => `<span class="c">${face1(x)}</span>`, P = (L.pairs || []).length ? L.pairs : (L.sort ? L.sort.i : L.listen[0].o);
    if (g === "listen") return `<span class="ic">${ICON.listen}</span>${L.listen[0].o.filter((x) => !isLead(x.p)).concat(P).slice(0, 2).map(c).join("")}`;
    if (g === "pop") return L.listen[L.pop[0]].o.concat(P).slice(0, 3).map((x) => `<span class="b">${face1(x)}</span>`).join("");
    if (g === "shade") return `<span class="c">${imgs(L.shade[0].p)}</span><span class="ln"></span><span class="c sh">${imgs(L.shade[0].p)}</span>`;
    if (g === "puz") { const u = "kp" + ++uids; return `<span class="pz">${[0, 1, 2, 3].map((n) => { const p = jig(n % 2, n >> 1, 2, 2, u); return `<span style="position:absolute;left:${p.x}%;top:${p.y}%;width:50%;height:50%;${n === 1 ? "transform:translate(14px,-7px) rotate(12deg)" : ""}">${p.svg(L.puz[0].p)}</span>`; }).join("")}</span>`; }
    if (g === "go") return `${c(L.go.r[0][0])}<span class="ln"></span>${c(L.go.r[0][1])}`;
    if (g === "sort") return `<span class="bk"><img alt="" src="${L.sort.i[0].p}">${basket}</span>`;
    if (g === "story") return L.story.slice(0, 3).map((x) => `<span class="c"><img alt="" src="${x.p[x.p.length - 1]}"></span>`).join("");
    return `${c(P[0])}<span class="c flip"><i>${lamp}</i></span>${c(P[0])}`;
  }

  /* codes (دروس وحدة): ألعاب من الدروس كلها، وحكاية وسلال من درس يُختار عشوائيًّا */
  function mix(Ls) {
    const seen = new Set(), pick = (g) => { const a = shuffle(Ls.filter((x) => x[g] && (x[g].length || x[g].b))); return a[0] && a[0][g]; }, listen = [], pop = [];
    Ls.forEach((x) => shuffle((x.listen || []).map((r, i) => [r, (x.pop || []).includes(i)])).slice(0, 3).forEach(([r, p]) => { if (p) pop.push(listen.length); listen.push(r); }));
    return { listen, pop: pop.length >= 3 ? pop : null, pairs: Ls.flatMap((x) => x.pairs || []).filter((c) => !seen.has(c.p) && seen.add(c.p)), story: pick("story"), sort: pick("sort"), shade: pick("shade"), puz: shuffle(Ls.flatMap((x) => x.puz || [])).slice(0, 8), go: shuffle(Ls.filter((x) => x.go)).map((x) => x.go)[0] };
  }
  /* «رحلة الحرف» في دروس العربية للناطقين بها: الروضة الأولى درس لكل حرف (4 حروف ثم مراجعة)، والثانية درس لكل أسرة حروف */
  const ABC = [..."أبتثجحخدذرزسشصضطظعغفقكلمنهوي"], FAM = ["بتثني", "جحخ", "سشصض", "طظعغ", "فقك", "لمه", "أدذرزو"];
  /* الصف الأول: كل درس حرف بحرفه، والمراجعات بحروفها. والمسار غير الناطق فيه درسان لحرفين */
  const Y1L = { N: { 1: { 1: "أ", 2: "ب", 3: "ت", 4: "ث", 6: "أبتث", 7: "ج", 8: "ح", 9: "خ", 10: "جحخ", 11: "د", 12: "ذ", 14: "ر", 15: "ز", 16: "دذرز", 17: "س", 18: "ش" }, 2: { 1: "ص", 2: "ض", 3: "ط", 4: "ظ", 6: "صضطظ", 7: "ع", 8: "غ", 9: "ف", 10: "ق", 11: "عغفق", 12: "ك", 13: "ل", 15: "م", 16: "ن", 17: "كلمن", 18: "ه", 19: "و", 20: "ي", 22: "هوي" } }, NN: { 2: { 1: "أ", 2: "ب", 3: "ت", 4: "ث", 5: "ج", 6: "ح", 7: "خ", 8: "دذ", 9: "رز", 10: "سش" }, 3: { 1: "ص", 2: "ض", 3: "طظ", 4: "عغ", 5: "فق", 6: "كل", 7: "من", 8: "هو", 9: "ي" } } };
  const letters = (code) => { const y = /^AR-Y1-(NN?)-T(\d)-L(\d+)$/.exec(code || ""); if (y) { const z = (Y1L[y[1]][y[2]] || {})[+y[3]]; return z ? [...z] : null; } const m = /^AR-KG([12])-NN?-T(\d)-L(\d+)/.exec(code || ""), n = m ? +m[3] : 0; if (!m) return null; if (m[1] === "2") return m[2] === "1" && FAM[n - 1] ? [...FAM[n - 1]] : null; if (n <= 35 && n % 5 === 0) return ABC.slice((n / 5 - 1) * 4, (n / 5) * 4).filter(Boolean); const at = ABC[n - 1 - Math.floor(n / 5)]; return n <= 34 && at ? [at] : null; };
  const js = (u, ok) => (ok() ? Promise.resolve() : new Promise((y, no) => { const s = document.createElement("script"); s.src = u; s.onload = y; s.onerror = () => { s.remove(); no(); }; document.head.append(s); }));
  const needLetter = () => Promise.all([js("art/kgp/letter.js?v=5", () => window.HiraKGLetter), js("art/kgp/lplay.js?v=9", () => window.HiraKGL)]);
  function letterTile(host, o, Z) {
    const b = document.createElement("button"), one = Z.length === 1; b.type = "button"; b.className = "kgp-trip"; b.innerHTML = `<i>${one ? Z[0] : lamp}</i><span><b>${one ? (o.en ? `Letter journey: ${Z[0]}` : `رحلة حرف «${Z[0]}»`) : o.en ? "Letters journey" : "رحلة الحروف"}</b><small>${one ? (o.en ? "Meet it, find it, then write it" : "نتعرّفه، ثم نجده، ثم نكتبه") : Z.join(" ")}</small></span>`;
    b.onclick = async () => { const root = o.root || host; b.disabled = true; unlock(); try { await Promise.all([needLetter(), needPuppet()]); if (!root.isConnected) return; const el = document.createElement("div"); el.className = "kgl-root"; const old = [...root.childNodes]; root.replaceChildren(el);
        const back = o.back || (() => root.replaceChildren(...old)); await window.HiraKGLetter.journey(el, { pid: o.pid, level: /KG1/.test(o.code) ? "a" : "b", letters: Z, back }).catch(back); } catch (e) { b.disabled = false; b.querySelector("small").textContent = o.en ? "Could not open. Check the internet and try again." : "لم تُفتح الرحلة. تحقّق من الإنترنت ثم أعد المحاولة."; } };
    host.querySelector(".kgp-hero").after(b); /* فوق الألعاب، فيراها الطفل أولًا */
  }
  /* «ماذا تفعل؟» في دروس الآداب والأخلاق من التربية الإسلامية للناطقين بالعربية (kg_act.txt) */
  const ACTS = "1-07 1-08 1-09 1-10 1-11 1-12 1-14 1-22 1-23 1-24 2-07 2-08 2-09 2-10 2-11 2-12 2-14 2-23 2-24".split(" ");
  const actKey = (code) => { const m = /^KG([12])-NN?-T1-L(\d+)$/.exec(code || ""), k = m && m[1] + "-" + m[2]; return ACTS.includes(k) ? k : null; };
  const needAct = () => js("art/kgp/act.js?v=5", () => window.HiraKGAct).then(() => js("art/kgp/lplay.js?v=9", () => window.HiraKGL));
  const ACT = { m: "hiraa.kga.", i: "؟", t: "ماذا تفعل؟", s: "مواقف نختار فيها التصرّف الحسن", te: "What should you do?", se: "Choose the kind thing to do", sub: "ie", g: "do", get: (k, en) => needAct().then(() => window.HiraKGAct.load("ie-" + k, en)) };
  /* الصفان الأول والثاني: الدرس ← مجموعة المواقف (رقم الدرس يختلف أحيانًا بين المسارين) */
  const ACT12 = { "Y1-N": { "1-03": "sidq", "1-12": "hayawan", "2-03": "nazafa", "2-04": "awn", "2-05": "usra", "2-10": "birr", "3-01": "makhluqat", "3-04": "taam", "3-06": "tasamuh", "3-07": "ziraa" }, "Y1-NN": { "1-03": "sidq", "1-12": "hayawan", "2-03": "nazafa", "2-04": "awn", "2-05": "usra", "2-11": "birr", "3-01": "makhluqat", "3-04": "taam", "3-07": "tasamuh", "3-08": "ziraa" }, "Y2-N": { "1-05": "khayr", "2-05": "amana", "2-11": "taam", "3-02": "najwa", "3-05": "ihtiram", "3-08": "nabat", "3-10": "jiran" } }; ACT12["Y2-NN"] = ACT12["Y2-N"];
  const STORY = { "1-02": "masouda", "1-10": "khuwaylid", "1-18": "asifa", "2-02": "qubbaa", "2-10": "biba", "3-02": "muthallath", "3-10": "noura" };
  const GUEST = { ...ACT, m: "hiraa.kgg.", i: "<img alt=\"\" src=\"art/icons-v13/coffee.webp\" style=\"width:60px;margin-top:8px\">", t: "ضيف في مجلسنا", s: "نستقبل ضيفنا بسنع أهلنا", sub: "ss", get: (k) => needAct().then(() => window.HiraKGAct.load(k)) };
  const MAP = { m: "hiraa.kgm.", i: "<img alt=\"\" src=\"art/icons-v13/map.webp\" style=\"width:62px;margin-top:8px\">", t: "أين تقع إمارتي؟", s: "نطير فوق خريطة الوطن، ونجد إماراتنا السبع", sub: "ss", g: "map", te: "Where is my emirate?", se: "Fly over the map and find the seven emirates", get: (k, en) => needMap().then(() => window.HiraKGMap.load(k, en)) };
const THEN = { ...ACT, m: "hiraa.kgh.", i: `<img alt="" src="art/icons-v13/clock.webp" style="width:62px;margin-top:8px">`, t: "قديمًا والآن", s: "نمسح الصورة القديمة، فنرى ما نستعمله الآن", te: "Then and now", se: "Wipe the old picture and see what we use today", sub: "ss", get: (k, en) => needAct().then(() => window.HiraKGAct.load(k, en)) };
  const WORK = { ...THEN, m: "hiraa.kgw.", i: `<img alt="" src="art/icons-v13/boat.webp" style="width:62px;margin-top:8px">`, t: "مهن أجدادي", s: "نعرف كيف عمل الأجداد في البحر" }, SOUQ = { ...THEN, m: "hiraa.kgq.", i: `<img alt="" src="art/icons-v15/shopping-bags.webp" style="width:62px;margin-top:8px">`, t: "السوق قديمًا والآن", s: "أين نشتري حاجاتنا؟", te: "The souq, then and now", se: "Where do we buy what we need?" };
  const TALE = { ...ACT, m: "hiraa.kgt.", i: `<img alt="" src="art/icons-v13/open-book.webp" style="width:62px;margin-top:8px">`, t: "أرتّب القصة", s: "نرتّب أحداث القصة، ثم نجيب عن سؤالين", te: "", se: "", sub: "ar", get: (k) => needAct().then(() => window.HiraKGAct.load("ar-" + k)) };
  /* الدراسات: الدرس ← [البطاقة، المفتاح] */
  const SOC = { "SS-KG2-N-T2-L08": [THEN, "ss-08"], "SS-KG2-NN-T2-L08": [THEN, "ss-08"], "SS-Y2-T3-L10": [THEN, "ss-10"], "SS-Y2-T3-L11": [THEN, "ss-12"], "SS-Y2-T3-L12": [THEN, "ss-12"], "SS-Y1-T2-L01": [THEN, "ss-naql"], "SS-Y1-T2-L02": [THEN, "ss-naql"], "SS-Y1-T2-L03": [THEN, "ss-naql"], "SS-Y1-T2-L04": [WORK, "ss-mihan"], "SS-Y1-T2-L06": [WORK, "ss-mihan"], "SS-Y1-NN-T2-L14": [THEN, "ss-madi"], "SS-Y1-NN-T3-L06": [SOUQ, "ss-souq"] };
  const need2 = (f, ok) => js(`art/kgp/${f}.js?v=${f === "read" ? 2 : 1}`, ok).then(() => js("art/kgp/lplay.js?v=9", () => window.HiraKGL));
  const SURAH = { m: "hiraa.kgs.", i: `<img alt="" src="art/icons-v13/open-book.webp" style="width:62px;margin-top:8px">`, t: "أرتّب السورة", s: "نستمع إلى السورة، ثم نرتّب آياتها", te: "Order the surah", se: "Listen, then put the ayahs in order", sub: "ie", g: "surah", get: (k) => need2("surah", () => window.HiraKGSurah).then(() => window.HiraKGSurah.load(k)) };
  const READ = { m: "hiraa.kgr.", i: `<img alt="" src="art/icons-v13/pencil.webp" style="width:58px;margin-top:8px">`, t: "أركّب وأقرأ", s: "نركّب الكلمة من مقاطعها، ثم نقرؤها", te: "Build and read", se: "Build the word from its parts, then read it", sub: "ar", g: "mk", q: ["rd"], get: (k) => need2("read", () => window.HiraKGRead).then(() => window.HiraKGRead.load(k)) };
  const VOX = { ...READ, m: "hiraa.kgv.", i: `<img alt="" src="art/icons-v13/speaking.webp" style="width:62px;margin-top:8px">`, t: "أقرأ بصوتي", s: "أقرأ وأسمع صوتي. لا يُحفظ التسجيل ولا يُرسل", te: "Read in my voice", se: "Read, then hear yourself. Nothing is saved or sent", g: "vo", q: [] };
  /* سور دروس الصفين الأول والثاني بمساريهما (الرقم = رقم السورة)؛ ما زاد على ثماني آيات ليس هنا */
  const SR = { "Y1-N": { "1-02": 1, "1-05": 112, "1-08": 105, "2-01": 113, "2-08": 114, "2-11": 106, "3-02": 108, "3-09": 110 }, "Y1-NN": { "1-02": 1, "1-05": 105, "1-08": 113, "2-01": 112, "2-08": 114, "2-12": 107, "3-02": 111, "3-06": 108, "3-10": 110 }, "Y2-N": { "1-04": 103, "1-07": 94, "2-08": 97 }, "Y2-NN": { "1-02": 103, "1-04": 109, "1-07": 94, "2-04": 106, "2-08": 97 } };
  /* بطاقات الدرس: [اللعبة، المفتاح]. en: ما يُعرض في واجهة إنجليزية */
  const cards = (code, en) => { const C = [], m = /^(.*)-T(\d)-L(\d+)$/.exec(code || ""); if (!m) return C; const [, a, t, l] = m, n = +l, ie = actKey(code), mp = mapKey(code), g = guestKey(code), sr = (SR[a] || {})[t + "-" + l];
    if (sr) C.push([SURAH, String(sr)]);
    if (/^AR-KG2-NN?$/.test(a)) { const k = "2-" + l; if (n >= 9 && n <= 24) C.push([VOX, k]); if ((n >= 9 && n <= 19) || n === 24 || n === 40) C.push([READ, k]); }
    if (a === "AR-Y1-N" && t === "3" && n <= 6) C.push([VOX, "y1-" + n], [READ, "y1-" + n]);
    const nn = /-NN$/.test(a), y = (ACT12[a] || {})[t + "-" + l]; if (nn || !en) { if (y) C.push([ACT, (a[1] === "1" ? "y1-" : "y2-") + y]); if (ie) C.push([ACT, ie]); if (mp) C.push([MAP, mp]); if (SOC[code]) C.push(SOC[code]); if (g) C.push([GUEST, g]); if (a === "AR-Y2-N" && STORY[t + "-" + l]) C.push([TALE, STORY[t + "-" + l]]); }
    return C; };
  function actTile(host, o, key, Q) {
    const b = document.createElement("button"), mk = Q.m + (o.pid || "guest"), won = (mem(mk) || []).includes(key); b.type = "button"; b.className = "kgp-trip"; b.innerHTML = `<i>${won ? lamp : Q.i}</i><span><b>${o.en && Q.te ? Q.te : Q.t}</b><small>${o.en && Q.se ? Q.se : Q.s}</small></span>`;
    b.onclick = async () => { b.disabled = true; unlock(); try { const [L] = await Promise.all([Q.get(key, o.en), needPuppet()]); if (!host.isConnected) return; b.disabled = false;
        let log = []; await window.HiraKGL.play({ log: (x) => log.push(x), code: o.code, sub: Q.sub, en: o.en, pid: o.pid, root: o.root || document.body, back: o.back || (() => {}), onFinish: async (g) => { if (Q.q && Q.q.length && g && !String(g).endsWith(Q.q[Q.q.length - 1])) return ""; const d = mem(mk) || []; if (!d.includes(key)) mem(mk, [...d, key]); /* أول محاولة في كل سؤال، بلا مساعدة */ const T = log.filter((x) => !x.aid).slice(0, 60).map((x) => [String(x.want), x.ok ? 1 : 0]); log = []; if (window.HiraKGPlayStore && T.length) Promise.resolve(window.HiraKGPlayStore(o.pid, o.code, Q.g, T)).catch(() => {}); return ""; } }, L, Q.g, Q.q || []); } catch (e) { b.disabled = false; b.querySelector("small").textContent = o.en ? "Could not open. Check the internet and try again." : "لم تُفتح اللعبة. تحقّق من الإنترنت ثم أعد المحاولة."; } };
    host.querySelector(".kgp-hero").after(b);
  }
  /* تقرير بسيط لمن يدير الفصل: من لعب، وكم أصاب من أول محاولة، وما الذي احتاج فيه إلى مساعدة. يظهر في الحصة وحدها، لا للطفل */
  function report(host, o, C) {
    const load = C.length && window.HiraKGPlayData && window.HiraKGPlayData(); if (!load) return; const T = (a, b) => (o.en ? b : a), esc = (t) => String(t).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`), nm = (Q) => (o.en && Q.te ? Q.te : Q.t);
    const d = document.createElement("details"); d.className = "kgp-rep"; d.innerHTML = `<summary>${T("تقرير المعلم: من لعب؟", "Teacher report: who has played?")}</summary><div><p>${T("جارٍ التحميل…", "Loading…")}</p></div>`; const box = d.lastElementChild; host.querySelector(".kgp").append(d);
    let ready = false; d.ontoggle = async () => { if (!d.open || ready) return; ready = true; let D = null; try { D = await load(o.code); } catch (e) {}
      if (!D) { ready = false; box.innerHTML = `<p>${T("تعذّر تحميل التقرير. حاول بعد قليل.", "Could not load the report. Try again soon.")}</p>`; return; } if (!D.classes.length) { box.innerHTML = `<p>${T("لا فصل مرتبط بحسابك لهذا الدرس.", "No class of yours is linked to this lesson.")}</p>`; return; }
      const W = {}; await Promise.all(C.map(async ([Q, k]) => { try { const L = await Q.get(k, o.en); (L.acts || []).forEach((a) => { W[a.id] = a.t; (a.order || []).forEach((x, i) => (W[a.id + "." + (i + 1)] = x)); }); if (L.map) Object.keys(L.map.em).forEach((e) => (W[e] = L.map.em[e].n)); } catch (e) {} }));
      const word = (g, id) => W[id] || (g === "surah" ? T("الآية ", "Ayah ") + id : id);
      const draw = (cid) => { const c = D.classes.find((x) => x.id === cid) || D.classes[0], ids = new Set(c.kids.map((x) => x.id));
        box.innerHTML = (D.classes.length > 1 ? `<label>${T("الفصل", "Class")} <select>${D.classes.map((x) => `<option value="${esc(x.id)}" ${x === c ? "selected" : ""}>${esc(x.name)}</option>`).join("")}</select></label>` : `<p><b>${esc(c.name)}</b></p>`) + C.map(([Q]) => { const R = D.rows.filter((r) => r.game === Q.g && ids.has(r.student_id)), by = Object.fromEntries(R.map((r) => [r.student_id, r])), cnt = {}; R.forEach((r) => r.miss.forEach((m) => (cnt[m] = (cnt[m] || 0) + 1))); const hard = Object.entries(cnt).sort((a, b) => b[1] - a[1]).slice(0, 3), vo = Q.g === "vo";
          return `<h3>${esc(nm(Q))} <small>(${T(`لعب ${R.length} من ${c.kids.length}`, `${R.length} of ${c.kids.length} played`)})</small></h3>${hard.length ? `<p class="hd"><b>${T("احتاجوا فيه إلى مساعدة:", "Needed help with:")}</b></p><ul>${hard.map(([m, n]) => `<li>${esc(word(Q.g, m))} <b>(${n})</b></li>`).join("")}</ul>` : ""}<table><thead><tr><th scope="col">${T("الطفل", "Child")}</th><th scope="col">${vo ? T("قرأ", "Read") : T("من أول محاولة", "First try")}</th><th scope="col">${T("المرات", "Times")}</th></tr></thead><tbody>${c.kids.map((x) => { const r = by[x.id]; return `<tr><th scope="row">${esc(x.n)}</th>${r ? `<td>${vo ? T(`${r.total} جمل`, `${r.total} lines`) : T(`${r.first_ok} من ${r.total}`, `${r.first_ok} of ${r.total}`)}</td><td>${r.plays}</td>` : `<td class="no">${T("لم يلعب بعد", "Not yet")}</td><td>—</td>`}</tr>`; }).join("")}</tbody></table>`; }).join("") + `<p class="nt">${T("هذه آخر مرة لعب فيها الطفل، وقد يساعده أحد في البيت. لا درجات هنا.", "This is the child's latest play. Someone may have helped at home. No marks here.")}</p>`;
        const s = box.querySelector("select"); if (s) s.onchange = () => draw(s.value); }; draw(); };
  }
  /* «أين تقع إمارتي؟» في درسَي الإمارات السبع من الدراسات (الروضة، للناطقين بالعربية) */
  const mapKey = (code) => ({ "SS-KG1-N-T2-L05": "1-05", "SS-KG2-N-T2-L05": "2-05", "SS-KG1-NN-T2-L05": "1-05", "SS-KG2-NN-T2-L05": "2-05", "SS-Y1-NN-T3-L01": "2-05" })[code] || null;
  const needMap = () => js("art/kgp/map.js?v=3", () => window.HiraKGMap).then(() => js("art/kgp/lplay.js?v=9", () => window.HiraKGL));
  /* «ضيف في مجلسنا»: بطاقة وحدها فوق ألعاب دروس السنع في الصفين الأول والثاني (ليست من دروس الروضة) */
  const guestKey = (code) => { const m = /^SN-Y[12]-T2-L0([235])$/.exec(code || ""); return m ? "sn-0" + m[1] : null; };
  function tile(host, o) { const C = cards(o.code, o.en), Z = letters(o.code); if (!C.length && !Z) return false; if (!document.getElementById("kgpCss")) { const s = document.createElement("style"); s.id = "kgpCss"; s.textContent = CSS; document.head.append(s); } host.innerHTML = `<div class="kgp" dir="${o.en ? "ltr" : "rtl"}"><i class="kgp-hero" style="display:none"></i></div>`; C.forEach(([Q, k]) => actTile(host, o, k, Q)); if (Z) letterTile(host, o, Z); report(host, o, C); return true; }
  async function strip(host, o) {
    const at = (o.codes || [o.code]).map(keyOf).filter(Boolean); if (!at.length) return false;
    let d; try { [d] = await Promise.all([load(at[0].sub), needPuppet()]); } catch (e) { return false; }
    const Ls = at.map((x) => d[x.key]).filter(Boolean), L = o.codes ? Ls.length && mix(Ls) : Ls[0];
    if (!L || !host.isConnected) return false;
    if (!document.getElementById("kgpCss")) { const s = document.createElement("style"); s.id = "kgpCss"; s.textContent = CSS; document.head.append(s); }
    const games = ORDER.filter((g) => has(L, g));
    if (!games.length) return false;
    const k = o.en ? 1 : 0, sub = at[0].sub || "ie"; o = { ...o, sub, id: (at[0].sub || "ie") + at.map((x) => x.key).join(), mem: "hiraa.kgp." + (o.pid || "guest") };
    if (!synced[o.mem]) { await Promise.race([sync(o), new Promise((z) => setTimeout(z, 1500))]); if (!host.isConnected) return false; }
    const did = ((mem(o.mem + ".done") || {})[o.id] || []).filter((g) => games.includes(g)), n = stickers(o).length;
    host.innerHTML = `<div class="kgp" dir="${o.en ? "ltr" : "rtl"}"><div class="kgp-hero">${scene(sub)}<button type="button" class="kgp-play" aria-label="${o.en ? "Play all the games" : "العب الألعاب كلها"}">${ICON.play}</button><div class="kgp-air" aria-hidden="true"><img class="pl" alt="" src="${PLANE}"></div><div class="kgp-path" role="img" aria-label="${did.length} / ${games.length}">${games.map((g) => `<i class="${did.includes(g) ? "lit" : ""}">${lamp}</i>`).join("")}</div>${n ? `<button type="button" class="kgp-alb" aria-label="${SHORT.album[k]}">${ICON.album}<b>${n}</b></button>` : ""}</div>
      <div class="kgp-menu">${games.map((g) => `<button type="button" class="kgp-pick ${g}" data-kg="${g}">${did.includes(g) ? `<span class="dn">${lamp}</span>` : ""}<span class="pv">${preview(g, L)}</span><b>${SHORT[g][k]}</b></button>`).join("")}</div></div>`;
    host.querySelectorAll("[data-kg]").forEach((b) => (b.onclick = () => open(o, L, b.dataset.kg)));
    /* زر اللعب الكبير: يبدأ بما لم يُلعب، ثم ينتقل من لعبة إلى التي تليها */
    host.querySelector(".kgp-play").onclick = () => { const q = games.filter((g) => !did.includes(g)), a = q.length ? q : games; open(o, L, a[0], a.slice(1)); };
    const al = host.querySelector(".kgp-alb"); if (al) al.onclick = () => open(o, L, "album");
    const Z = letters(o.code), CC = o.codes ? [] : cards(o.code, o.en); CC.forEach(([Q, k]) => actTile(host, o, k, Q)); if (Z) letterTile(host, o, Z); report(host, o, CC);
    return true;
  }
  window.addEventListener("hashchange", () => { run++; stop(); document.querySelectorAll(".kgp-dlg").forEach((d) => d.remove()); });
  return { strip, keyOf, letters, needLetter, actKey, mapKey, guestKey, cards, tile };
})();
