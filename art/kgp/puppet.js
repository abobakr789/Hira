/* دمية سالم وسلامة لألعاب الروضة: رسم المعلم المعتمد مقطّعًا (رأس، ثوب، أكفّ، أقدام)، والملامح والأكمام تُرسم حيّة، وكل مفصل على نابض.
   القطع من _tools/kg/build_kg_puppet.py. الاستعمال: const p = HiraPuppet.mount(host, "salem"|"salama", {flip, voice}); p.do("yes"|"big"|"oops"|"ask"|"wave"|"giggle"|"dance"|"read"), p.look(x,y)|p.look(null), p.dispose()
   voice(): شدّة الصوت الآن 0..1 (أو 0 إن سكت) فيتحرّك الفم معها. (25 Dec 2026) */
window.HiraPuppet = (function () {
  const W = 560, H = 790, GY = 760, D = Math.PI / 180, cache = {};
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), smooth = (x) => { x = clamp(x); return x * x * (3 - 2 * x); }, mix = (a, b, t) => a + (b - a) * t, rnd = (a, b) => a + Math.random() * (b - a), pick = (a) => a[(Math.random() * a.length) | 0];
  /* side: جهة اليد التي تشير في الرسم. المواضع بإحداثيات صورة pose-welcome */
  const CH = {
    salem: { base: 230, g: "L", sh: { L: [194, 247], R: [286, 254] }, len: [70, 68], w: [23, 25, 26, 26], ink: "#272637", c: "#f5f5fb", s: "#dcdfee", head: [243, 214], rigid: 206, soft: 130, tail: 0.3, order: ["head", "arms0", "feet", "torso", "arms"],
      eye: [{ x: 201.5, y: 126, rx: 14.5, ry: 19, px: 9.6, py: 11.6 }, { x: 264.5, y: 134.5, rx: 18.5, ry: 20, px: 11.2, py: 12.6 }], brow: [[[186, 97], [197, 82], [215, 87]], [[253, 93], [272, 90], [287, 108]]], bw: 4.6, mouth: [229, 167, 23, 0.05], skin: "#ffc983", blush: [[188, 153], [271, 163]] },
    salama: { base: 172, g: "R", sh: { L: [103, 280], R: [226, 262] }, len: [62, 60], w: [22, 24, 26, 22], ink: "#18202e", c: "#86b3e4", s: "#6b9bd2", head: [178, 205], rigid: 186, soft: 62, tail: 0, up: 20, order: ["feet", "arms0", "torso", "arms", "head", "fore"],
      eye: [{ x: 161, y: 126, rx: 20.5, ry: 20.5, px: 11.4, py: 14.6, lash: [[-20, -5, -31, -9], [-21, 0, -33, 0]] }, { x: 226.5, y: 117, rx: 12.5, ry: 20, px: 8.2, py: 14.4, lash: [[10, -13, 16, -18], [12, -8, 18, -11]] }], brow: [[[133, 98], [148, 78], [173, 82]], [[214, 77], [226, 65], [239, 83]]], bw: 4, mouth: [200, 161, 20.5, -0.06], skin: "#ffd2a0", blush: [[140, 150], [234, 144]] },
  };
  /* اللباس (26-12-2026، طلب المعلم): لكل درس لباس ثابت لا يتغير داخله. 0 الرسم المعروف، وما عداه art/wear/<الاسم><رقم> (المولّد _tools/kg/build_wear.py).
     ودرس فيه صورة أخرى للشخصية بلباسها المعروف يبقى على 0 حتى لا يظهر الشخص نفسه بلباسين. */
  const WC = { salem: [null, { c: "#a9d8f6", s: "#8cc0e2" }], salama: [null, { c: "#f0bc99", s: "#d69c78" }, { c: "#e3d7b3", s: "#c5b78f" }] }, now = { salem: 0, salama: 0 };
  const FIX = { salem: /art\/boy|icons-v13\/cover-eyes|icons-v13\/sleeping|icons-v13\/thanks|art\/lantern|subjects\/sanaa|art\/boy|art\/family|oral\/scared/, salama: /icons-v13\/family|art\/mother|art\/family|art\/girl/ };
  const paint = (t) => t.replace(/art\/(?:wear\/salem\d\/i-|icons-v13\/)(quiet|speaking|sad-child|angry-child)\.webp/g, (m, f) => (now.salem ? `art/wear/salem${now.salem}/i-${f}.webp` : `art/icons-v13/${f}.webp`)).replace(/art\/(?:wear\/(salem|salama)\d|(salem|salama))\/([a-z-]+\.webp)/g, (m, a, b, f) => { const w = a || b; return now[w] ? `art/wear/${w}${now[w]}/${f}` : `art/${w}/${f}`; });
  function dress(code, L, journey) { /* journey: رحلة الحرف، وسالم يمشي فيها برسمه الأبيض */
    const m = /L0*(\d+)$/.exec([].concat(code || "")[0] || ""), n = m ? +m[1] >> 1 : (Math.random() * 6) | 0; let t = ""; try { t = JSON.stringify(L) || ""; } catch (e) { /* */ }
    for (const w in WC) now[w] = FIX[w].test(t) || (journey && w === "salem") ? 0 : n % WC[w].length;
    const seen = new Set(), walk = (o) => { if (!o || typeof o !== "object" || seen.has(o)) return; seen.add(o); for (const k of Object.keys(o)) if (typeof o[k] === "string") { if (o[k].includes("art/")) o[k] = paint(o[k]); } else walk(o[k]); }; try { walk(L); } catch (e) { /* */ } return L;
  }
  const load = (who, n = 0) => cache[who + n] || (cache[who + n] = Promise.all([fetch(`art/kgp/puppet/${who}.json?v=1`).then((r) => { if (!r.ok) throw 0; return r.json(); }), new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = n ? `art/wear/${who}${n}/puppet.webp` : `art/kgp/puppet/${who}.webp?v=2`; })]).catch((e) => { delete cache[who + n]; if (n) return load(who, 0).then(([a, i]) => [a, i, 1]); throw e; }));

  /* النوابض: [الشدّة، التخميد]. الأقل تخميدًا يتجاوز هدفه قليلًا ثم يستقر، كما يتحرّك الجسم */
  const SP = { a1: [130, 0.72], a2: [150, 0.62], b1: [110, 0.75], b2: [130, 0.64], ar: [170, 0.5], br: [170, 0.5], tilt: [46, 1], nod: [70, 1], turn: [50, 1], lean: [40, 1], sq: [260, 0.42], x: [40, 0.9], gx: [420, 1], gy: [420, 1], happy: [190, 0.95], lid: [200, 1], brL: [150, 0.7], brR: [150, 0.7], brT: [150, 0.8], open: [420, 0.85], smile: [140, 0.9], round: [200, 0.9], blush: [40, 1], sho: [160, 0.7] };
  const REST = { a1: 17, a2: 7, b1: 15, b2: 6, ar: 0, br: 0, tilt: 0, nod: 0, turn: 0, lean: 0, sq: 0, x: 0, gx: 0, gy: 0.05, happy: 0, lid: 0, brL: 0, brR: 0, brT: 0, open: 0, smile: 0.75, round: 0, blush: 0, sho: 0, ah: "rest", bh: "rest" };
  /* وقفات السكون: يبدّل بينها فلا يتجمّد على صورة واحدة */
  const STAND = [{}, {}, { b1: 50, b2: -48, bh: "fist", br: 30, lean: 2 }, { a1: 14, a2: -58, b1: 14, b2: -58, ar: -12, br: -12 }, { lean: -2.5, tilt: 3 }];

  /* الحركات: t بالثواني، P أهداف النوابض، O إزاحات مباشرة. تعيد false حين تنتهي */
  const env = (t, a, b, f = 0.18) => smooth((t - a) / f) * (1 - smooth((t - b) / f));
  const hop = (t, a, d, h) => { const u = (t - a) / d; return u > 0 && u < 1 ? 4 * h * u * (1 - u) : 0; };
  const joy = (t, P, O, H) => { /* H: قفزات [البدء، المدة، الارتفاع] */
    const L = H[H.length - 1], end = L[0] + L[1] + 0.55, up = t > H[0][0] - 0.06 && t < end; O.calm = 1; O.y = 0; P.smile = 1; P.happy = t > 0.12 && t < end + 0.15 ? 1 : 0; P.open = up ? 0.8 : 0.15; P.blush = 0.9; P.ah = P.bh = up || t < H[0][0] ? "fist" : "rest";
    if (up) { P.a1 = P.b1 = 148; P.a2 = P.b2 = 170; P.nod = -4; } else if (t < H[0][0]) { P.a1 = P.b1 = 26; P.a2 = P.b2 = 120; }
    for (const [a, d, h] of H) { O.y += hop(t, a, d, h); if ((t > a - 0.2 && t < a - 0.02) || (t > a + d - 0.05 && t < a + d + 0.13)) P.sq = -0.15; }
    return t < end + 0.7; };
  const CLIP = {
    /* قفزة فرح هادئة: انثناء، ثم ارتفاع والذراعان إلى أعلى، ثم هبوط لين، ثم تنزل الذراعان. بلا رجّ ولا ميل ولا استدارة (طلب المعلم 25-12-2026) */
    jump(t, P, O) { return joy(t, P, O, [[0.26, 0.56, 92]]); },
    clap(t, P, O) { const e = env(t, 0.12, 1.75), c = Math.sin(t * 24); P.happy = t < 1.8 ? 1 : 0; P.smile = 1; P.open = 0.55; P.blush = 0.8;
      if (t < 1.85) { P.a1 = P.b1 = 30; P.a2 = P.b2 = -92; P.ah = P.bh = "open"; P.ar = P.br = -58; P.tilt = 3; } O.a2 = O.b2 = e * (9 + 13 * c); O.y = e * Math.sin(t * 7) ** 2 * 9; return t < 2.1; },
    thumb(t, P, O) { P.smile = 1; P.blush = 0.7; if (t < 1.7) { P.a1 = 42; P.a2 = 152; P.ah = "thumb"; P.ar = -4; P.b1 = 50; P.b2 = -48; P.bh = "fist"; P.br = 30; P.tilt = -7; P.lean = 3; } P.brL = 4; O.wink = env(t, 0.45, 0.95, 0.09); P.open = t > 0.3 && t < 1 ? 0.45 : 0.1; O.a2 = env(t, 0.35, 0.95) * -7 * Math.sin((t - 0.35) * 13); P.nod = t > 0.5 && t < 0.7 ? 6 : 0; return t < 1.95; },
    pump(t, P, O) { /* «نعم!»: يرفع قبضته ثم يشدّها إلى أسفل مرتين */
      P.happy = t > 0.25 && t < 1.5 ? 1 : 0; P.smile = 1; P.open = t < 1.4 ? 0.75 : 0.1; P.blush = 0.8; const dn = (t > 0.28 && t < 0.52) || (t > 0.76 && t < 1.1); if (t < 1.4) { P.ah = "fist"; P.a1 = dn ? 26 : 74; P.a2 = dn ? 142 : 168; P.b1 = 26; P.b2 = -20; P.bh = "fist"; P.sq = dn ? -0.075 : 0.03; P.nod = dn ? 9 : -5; P.lean = dn ? -3 : 3; } O.y = hop(t, 0.1, 0.24, 18) + hop(t, 0.54, 0.24, 24); return t < 1.7; },
    dance(t, P, O) { return joy(t, P, O, [[0.26, 0.54, 78], [1.06, 0.54, 78]]); },
    big(t, P, O) { return joy(t, P, O, [[0.28, 0.62, 112], [1.2, 0.56, 84]]); }, /* سلسلة صواب: قفزتان عاليتان */
    /* الخطأ: دهشة لطيفة أو تفكير، ثم ابتسامة وإشارة إلى الصور. لا حزن ولا هزّ رأس بالنفي */
    think(t, P, O) { if (t < 1.25) { P.a1 = 26; P.a2 = -140; P.ah = "fist"; P.ar = -20; P.b1 = 26; P.b2 = -78; P.tilt = 8; P.smile = 0.15; P.round = 0.5; P.open = 0.1; P.brL = 8; P.brR = -3; if (t > 0.4) { P.gx = 0.55; P.gy = -0.85; } O.front = 1; O.a2 = 3 * Math.sin(t * 9); } else return again(t - 1.25, P, O); return true; },
    shrug(t, P, O) { if (t < 1.05) { P.a1 = P.b1 = 36; P.a2 = P.b2 = 92; P.ah = P.bh = "palm"; P.ar = P.br = 8; P.sho = 1; P.tilt = -10; P.brL = P.brR = 8; P.smile = 0.5; P.open = 0.12; } else return again(t - 1.05, P, O); return true; },
    oh(t, P, O) { if (t < 0.85) { P.brL = P.brR = 11; P.round = 1; P.open = 0.55; P.smile = 0; P.a1 = 30; P.a2 = 158; P.ah = "open"; P.b1 = 24; P.b2 = 26; P.lean = -4; P.nod = -5; P.sq = t < 0.14 ? 0.05 : 0; } else return again(t - 0.85, P, O); return true; },
    ask(t, P) { const e = t < 1.9; if (e) { P.a1 = 66; P.a2 = 92; P.ah = "palm"; P.lean = 3; P.tilt = -3; } P.brL = P.brR = e ? 4 : 0; P.smile = 1; if (t > 0.15 && t < 1.2) { P.gx = -0.8; P.gy = -0.35; P.turn = -0.7; } return t < 2; },
    wave(t, P, O) { if (t < 2.3) { P.a1 = 66; P.a2 = 158; P.ah = "open"; P.tilt = 5; P.lean = 2; P.brL = P.brR = 4; P.smile = 1; P.open = 0.5; } const w = env(t, 0.3, 2) * Math.sin((t - 0.3) * 11); O.a2 = 13 * w; O.ar = 9 * Math.sin((t - 0.42) * 11) * env(t, 0.3, 2); O.y = hop(t, 0.12, 0.3, 14); return t < 2.5; },
    giggle(t, P, O) { P.happy = t < 1.2 ? 1 : 0; P.smile = 1; P.open = 0.6; P.blush = 1; P.a1 = P.b1 = 22; P.a2 = P.b2 = -64; P.tilt = 4; P.sho = 0.5; O.y = env(t, 0, 1.1, 0.1) * Math.sin(t * 7) ** 2 * 6; return t < 1.4; },
    look(t, P) { P.turn = 0.8; P.gx = 0.8; if (t > 0.9) { P.turn = -0.8; P.gx = -0.85; } P.brL = P.brR = 3; return t < 1.9; },
    stretch(t, P) { if (t < 1.1) { P.a1 = P.b1 = 128; P.a2 = P.b2 = 176; P.ah = P.bh = "fist"; P.sq = 0.035; P.happy = 1; P.smile = 1; P.open = 0.25; P.tilt = -5; } return t < 1.5; },
  };
  const again = (t, P, O) => { P.smile = 1; P.brL = P.brR = 5; P.open = t > 0.1 && t < 0.7 ? 0.4 : 0.05; if (t < 1) { P.a1 = 60; P.a2 = 96; P.ah = "palm"; P.lean = 3; } P.nod = t > 0.15 && t < 0.35 ? 8 : t > 0.5 && t < 0.68 ? 6 : 0; if (t > 0.3 && t < 1) { P.gx = -0.75; P.gy = -0.3; P.turn = -0.6; } return t < 1.2; };
  const SETS = { yes: ["jump", "clap", "thumb", "pump"], oops: ["think", "shrug", "oh"], fidget: ["look", "stretch", "wave"] };

  function mount(host, who, o = {}) {
    const worn = now[who], C = { ...CH[who], ...WC[who][worn] }, cv = document.createElement("canvas"), g = cv.getContext("2d"); cv.className = "kgp-pup"; cv.setAttribute("aria-hidden", "true"); host.append(cv);
    const calm = matchMedia("(prefers-reduced-motion:reduce)").matches, other = { L: "R", R: "L" };
    let A, im, on = true, raf = 0, last = 0, T = rnd(0, 9), clip = null, t0 = 0, prev = "", stand = {}, nextStand = 0, nextFid = rnd(5, 9), blink = -1, nextBlink = rnd(0.6, 2), dart = [0, 0.05], nextDart = 0, tgt = null, tgtTill = 0, gest = null, gestT = 0, level = 0, drape = 0, drapeV = 0, hem = 0, hemV = 0, quietT = 0;
    const S = {}, V = {}, hand = { a: "rest", b: "rest" }, flip = { a: 1, b: 1 }; for (const k in SP) { S[k] = REST[k]; V[k] = 0; }
    let O = {}, zz = 1, slow = false, heavy = 0, skip = false, soft = 0;
    const start = (n) => { clip = n; t0 = T; prev = n; };
    const api = { el: cv,
      do(n) { if (SETS[n]) n = pick(SETS[n].filter((x) => x !== prev)); if (!CLIP[n] || !on) return; start(n); if (calm) { const P = { ...REST }; CLIP[n](n === "jump" || n === "big" ? 0.5 : 0.6, P, {}); Object.assign(S, P); hand.a = P.ah; hand.b = P.bh; O = {}; draw(); clearTimeout(api.c); api.c = setTimeout(() => { Object.assign(S, REST); hand.a = hand.b = "rest"; draw(); }, 1500); } },
      busy: () => !!clip,
      look(x, y, ms = 1400) { if (x == null) { tgtTill = 0; return; } tgt = [x, y]; tgtTill = T + ms / 1000; },
      dispose() { on = false; cancelAnimationFrame(raf); cv.remove(); } };

    function think(dt) {
      T += dt; const P = { ...REST, ...stand }; O = { y: 0, a2: 0, b2: 0, ar: 0, br: 0, wink: 0 };
      const v = o.voice ? clamp(o.voice()) : 0; level += (v - level) * (1 - Math.exp(-dt * (v > level ? 34 : 20))); soft += (level - soft) * (1 - Math.exp(-dt * 3.2)); if (v > 0.04) quietT = T;
      const talking = T - quietT < 0.28;
      if (clip) { if (!CLIP[clip](T - t0, P, O)) { clip = null; nextFid = T + rnd(5, 9); gestT = 0; } }
      else if (talking) { /* يتكلم بيديه: إشارة لكل جملة، وتعلو مع شدّة الصوت */
        if (T > gestT) { gest = pick([{ a1: 30, a2: 106, ah: "palm" }, { a1: 24, a2: 142, ah: "point", ar: 4 }, { a1: 26, a2: 84, ah: "palm", b1: 26, b2: 84, bh: "palm" }, {}]); gestT = T + rnd(1.3, 2.4); } Object.assign(P, gest); if (gest.a2) O.a2 = 13 * soft; if (gest.b2) O.b2 = 11 * soft;
        P.nod = soft * 4; P.brL = P.brR = 2 + soft * 3; P.tilt = 2.2 * Math.sin(T * 0.9); nextFid = T + rnd(5, 9);
      } else { if (T > nextStand) { stand = pick(STAND); nextStand = T + rnd(4, 8); } if (T > nextFid) { start(pick(SETS.fidget)); } }
      if (talking) { P.open = Math.max(clip ? P.open * 0.4 : 0, 0.06 + level * 0.82); P.round = 0.35 + 0.25 * Math.sin(T * 3.1); if (!clip) P.smile = 0.7; }
      /* النظر: إلى ما يلمسه الطفل، وإلا فقفزات عين صغيرة كالبشر */
      if (tgt && T < tgtTill) { const r = cv.getBoundingClientRect(), hx = r.left + r.width / 2, hy = r.top + r.height * 0.34, d = Math.max(90, Math.hypot(tgt[0] - hx, tgt[1] - hy)), f = o.flip ? -1 : 1; const gx = clamp(((tgt[0] - hx) / d) * 1.15, -1, 1) * f, gy = clamp(((tgt[1] - hy) / d) * 1.1, -1, 1); P.gx = gx; P.gy = gy; P.turn = gx * 0.9; P.nod += gy * 5; P.tilt += gx * 2.5; }
      else if (!clip) { if (T > nextDart) { dart = Math.random() < 0.6 ? [0, 0.05] : [rnd(-0.55, 0.55), rnd(-0.25, 0.25)]; nextDart = T + rnd(2.2, 5); } P.gx = dart[0]; P.gy = dart[1];  }
      if (T > nextBlink) { blink = T; nextBlink = T + (Math.random() < 0.18 ? 0.32 : rnd(1.8, 4.8)); }
      /* تنفّس وتمايل خفيف لا يتكرّر */
      if (!O.calm) { P.lean += 0.8 * Math.sin(T * 0.6); P.tilt += 0.8 * Math.sin(T * 0.45 + 2); P.a1 += 1.2 * Math.sin(T * 1.7); P.b1 += 1.2 * Math.sin(T * 1.7 + 0.6); }
      /* الذراع ترتفع وتنزل والمرفق مثني، فلا تمرّ مفرودة كالصليب */
      for (const k of ["a", "b"]) { const u = k + "1", f = k + "2"; if (P[u] > 110 && S[u] < 75) { P[f] = Math.max(P[f], 150); if (S[f] < 100) P[u] = 30; } else if (P[u] < 70 && S[u] > 62 && S[f] > 90) { P[f] = 152; P[k + "h"] = "fist"; } }
      if (C.up) for (const k of ["a", "b"]) if (P[k + "1"] > 100) { P[k + "1"] -= C.up; P[k + "2"] -= C.up; }
      for (const k in SP) { const [K, z] = SP[k]; const zc = O.calm ? Math.max(z, 1) : z; V[k] += ((P[k] - S[k]) * K - 2 * zc * Math.sqrt(K) * V[k]) * dt; S[k] += V[k] * dt; }
      for (const s of ["a", "b"]) { const w = P[s + "h"]; if (w !== hand[s]) { flip[s] -= dt * 12; if (flip[s] < 0.42) hand[s] = w; } else flip[s] = Math.min(1, flip[s] + dt * 8); }
      /* الغترة وذيل الثوب يتأخران عن الجسم ثم يلحقان */
      const pull = -V.tilt * 0.05 - V.lean * 0.16 - V.x * 0.03; drapeV += ((pull - drape) * 55 - 5.5 * drapeV) * dt; drape += drapeV * dt; hemV += ((-V.lean * 0.32 - V.x * 0.05 - hem) * 70 - 6 * hemV) * dt; hem += hemV * dt;
    }

    const part = (n) => { const [x, y, w, h, px, py, ox, oy] = A[n]; g.drawImage(im, x, y, w, h, ox, oy, w, h); };
    /* الرأس شرائح: الوجه كتلة واحدة، وما تحته ينثني تدريجيًّا */
    function head(br) {
      const [x, y, w, h, , , ox, oy] = A.head, [px, py] = C.head, th = S.tilt * D, dy = S.nod * 0.8 - br * 2.4, dx = S.turn * 3.5; const at = (k) => { g.translate(px + dx * (C.tail ? 1 - k * 0.5 : 1 - k), py + dy * (C.tail ? 1 - k * 0.3 : 1 - k)); g.rotate(C.tail ? th * (1 - k * (1 - C.tail)) + drape * D * k * 1.6 : th * (1 - k) + drape * D * Math.sin(k * 3.14) * 0.5); g.translate(-px, -py); };
      const r0 = Math.round(C.rigid - oy);
      const step = Math.max(3, 1.4 / zz); for (let r = r0; r < h; r += step) { const k = smooth((r - r0) / C.soft), n = Math.min(step * 3, h - r); /* كل صف تغطيه ثلاث شرائح بالتساوي، فلا تظهر نقاط على الحافة */ g.save(); at(k); g.drawImage(im, x, y + r, w, n, ox, oy + r, w, n); g.restore(); }
      g.save(); at(0); g.drawImage(im, x, y, w, r0 + 1, ox, oy, w, r0 + 1); face(); g.restore();
    }
    const curve = (p, w0, w1, w2, col) => { const [a, b, c] = p, L = [], R = []; for (let i = 0; i <= 12; i++) { const t = i / 12, q = 1 - t, x = q * q * a[0] + 2 * q * t * b[0] + t * t * c[0], y = q * q * a[1] + 2 * q * t * b[1] + t * t * c[1]; let dx = q * (b[0] - a[0]) + t * (c[0] - b[0]), dy = q * (b[1] - a[1]) + t * (c[1] - b[1]); const d = Math.hypot(dx, dy) || 1, w = q * q * w0 + 2 * q * t * w1 + t * t * w2; L.push([x - (dy / d) * w, y + (dx / d) * w]); R.unshift([x + (dy / d) * w, y - (dx / d) * w]); } g.beginPath(); L.concat(R).forEach((p2, i) => (i ? g.lineTo(p2[0], p2[1]) : g.moveTo(p2[0], p2[1]))); g.closePath(); g.fillStyle = col; g.fill(); };
    function face() {
      const fx = S.turn * 4.5, fy = S.nod * 0.35, hp = clamp(S.happy), bl = blink > 0 ? T - blink : 9, bk = bl < 0.07 ? bl / 0.07 : bl < 0.11 ? 1 : bl < 0.24 ? 1 - (bl - 0.11) / 0.13 : 0; g.lineCap = g.lineJoin = "round";
      if (S.blush > 0.02) for (const [x, y] of C.blush) { const r = g.createRadialGradient(x + fx, y, 0, x + fx, y, 19); r.addColorStop(0, `rgba(255,120,105,${0.42 * clamp(S.blush)})`); r.addColorStop(1, "rgba(255,120,105,0)"); g.fillStyle = r; g.fillRect(x + fx - 20, y - 20, 40, 40); }
      C.eye.forEach((e, i) => { const x = e.x + fx * (i ? 1.1 : 0.9), y = e.y + fy, shut = clamp(Math.max(bk, S.lid, i === (C.g === "L" ? 0 : 1) ? 0 : O.wink || 0)), wink = i !== (C.g === "L" ? 0 : 1) && O.wink > 0.6;
        g.save(); g.translate(x, y); const closed = shut > 0.86, joy = hp > 0.62 || wink;
        const lash = (ky) => { if (e.lash) { g.lineWidth = 2.6; for (const [a, b, c, d] of e.lash) { g.beginPath(); g.moveTo(a, b * ky + (1 - ky) * 6); g.quadraticCurveTo((a + c) / 2, (b + d) / 2 * ky + (1 - ky) * 7 + 2, c, d * ky + (1 - ky) * 3); g.stroke(); } } };
        g.strokeStyle = "#100d10";
        if (joy) { g.lineWidth = 4.4; g.beginPath(); g.moveTo(-e.rx, 5); g.quadraticCurveTo(0, -e.ry * 0.95, e.rx, 5); g.stroke(); lash(0.35); }
        else if (closed) { g.lineWidth = 3.8; g.beginPath(); g.moveTo(-e.rx, 2); g.quadraticCurveTo(0, e.ry * 0.62, e.rx, 2); g.stroke(); lash(0.1); }
        else { const top = mix(-e.ry, e.ry * 0.42, shut), low = mix(e.ry, e.ry * 0.2, hp), lid = () => { g.moveTo(-e.rx, 0); g.bezierCurveTo(-e.rx, top * 1.32, e.rx, top * 1.32, e.rx, 0); };
          g.beginPath(); lid(); g.bezierCurveTo(e.rx, low * 1.32, -e.rx, low * 1.32, -e.rx, 0); g.fillStyle = "#fff"; g.fill(); g.save(); g.clip();
          const qx = S.gx * (e.rx - e.px * 0.72), qy = S.gy * (e.ry - e.py) * 0.95 + 1.5, big = 1 + 0.05 * clamp(S.brL / 8, 0, 1); g.fillStyle = "#0b0a0d"; g.beginPath(); g.ellipse(qx, qy, e.px * big, e.py * big, 0, 0, 7); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.ellipse(qx - e.px * 0.34, qy - e.py * 0.44, e.px * 0.29, e.py * 0.27, 0, 0, 7); g.fill(); g.globalAlpha = 0.55; g.beginPath(); g.arc(qx + e.px * 0.36, qy + e.py * 0.45, e.px * 0.13, 0, 7); g.fill(); g.restore();
          g.lineWidth = 3.4; g.beginPath(); lid(); g.stroke(); lash(1 - shut * 0.7); }
        g.restore();
        const [a, b, c] = C.brow[i], up = -(i ? S.brR : S.brL) - hp * 3 + bk * 1.2; curve([[a[0] + fx, a[1] + up], [b[0] + fx, b[1] + up * 1.35], [c[0] + fx, c[1] + up]], i ? C.bw : 1.6, C.bw * 1.05, i ? 1.6 : C.bw, "#3c1f16"); });
      const [mx, my, mw, mr] = C.mouth, op = clamp(S.open, 0, 1.05), rd = clamp(S.round) * clamp(1 - hp), sm = clamp(S.smile, -0.4, 1.1), w = mw * (1 - 0.42 * rd - 0.07 * op); g.save(); g.translate(mx + fx * 1.15, my + fy + 2); g.rotate(mr);
      if (op < 0.09) { g.strokeStyle = "#3a1c14"; g.lineWidth = 3; g.beginPath(); g.moveTo(-w * 0.92, -sm * 1.5); g.quadraticCurveTo(0, sm * 13, w * 0.92, -sm * 1.5); g.stroke(); g.lineWidth = 2; g.beginPath(); g.moveTo(-w * 0.92 - 2, -sm * 1.5 + 2); g.lineTo(-w * 0.92 + 1.5, -sm * 1.5 - 2); g.moveTo(w * 0.92 - 1.5, -sm * 1.5 - 2); g.lineTo(w * 0.92 + 2, -sm * 1.5 + 2); g.stroke(); }
      else { const c = -sm * 3 * (1 - rd), up = mix(sm * 4.5, -op * 9, rd), lo = mix(sm * 9 + op * 29, 5 + op * 24, rd); g.beginPath(); g.moveTo(-w, c); g.bezierCurveTo(-w * 0.55, mix(c + 3, up, 0.8), w * 0.55, mix(c + 3, up, 0.8), w, c); g.bezierCurveTo(w * 0.86, lo * 0.72, w * 0.5, lo, 0, lo); g.bezierCurveTo(-w * 0.5, lo, -w * 0.86, lo * 0.72, -w, c); g.closePath(); g.fillStyle = "#511a16"; g.fill(); g.save(); g.clip();
        g.fillStyle = "#ef6f55"; g.beginPath(); g.ellipse(0, lo + 1, w * 0.62, Math.max(2, lo * 0.4), 0, 0, 7); g.fill(); if (rd < 0.6) { g.fillStyle = "#fff"; g.beginPath(); g.moveTo(-w * 0.86, c); g.quadraticCurveTo(0, up * 1.5, w * 0.86, c); g.lineTo(w * 0.72, c + 3 + op * 4); g.quadraticCurveTo(0, up * 1.4 + 4 + op * 8, -w * 0.72, c + 3 + op * 4); g.closePath(); g.fill(); } g.restore(); g.strokeStyle = "#2c1310"; g.lineWidth = 2.8; g.stroke(); }
      g.restore();
    }
    /* الكمّ: خط منحنٍ من الكتف إلى المرسغ له سُمك، فلا مفصل ظاهر ولا فراغ عند أي ثنية */
    function arm(s, pass) {
      const k = s === C.g ? "a" : "b", out = s === "L" ? -1 : 1, br = Math.sin(T * 2.1), sh = [C.sh[s][0], C.sh[s][1] - S.sho * 9 - br * 1.2], a1 = (S[k + "1"]) * D, a2 = (S[k + "2"] + (O[k + "2"] || 0)) * D, [l1, l2] = C.len;
      const e = [sh[0] + out * Math.sin(a1) * l1, sh[1] + Math.cos(a1) * l1], w = [e[0] + out * Math.sin(a2) * l2, e[1] + Math.cos(a2) * l2], c = [e[0] * 1.62 - (sh[0] + w[0]) * 0.31, e[1] * 1.62 - (sh[1] + w[1]) * 0.31], N = 18, Q = [];
      for (let i = 0; i <= N; i++) { const t = i / N, q = 1 - t, p = t * 3, j = Math.min(2, p | 0); let dx = q * (c[0] - sh[0]) + t * (w[0] - c[0]), dy = q * (c[1] - sh[1]) + t * (w[1] - c[1]); const d = Math.hypot(dx, dy) || 1; Q.push([q * q * sh[0] + 2 * q * t * c[0] + t * t * w[0], q * q * sh[1] + 2 * q * t * c[1] + t * t * w[1], mix(C.w[j], C.w[j + 1], p - j), dx / d, dy / d]); }
      const body = (from, add, col, ox = 0, oy = 0) => { g.fillStyle = col; g.beginPath(); for (let i = from; i <= N; i++) { const [x, y, r0, dx, dy] = Q[i], r = r0 + add; if (i < N) { g.moveTo(x + ox + r, y + oy); g.arc(x + ox, y + oy, r, 0, 7); } if (i > from) { const [X, Y, R0, DX, DY] = Q[i - 1], R = R0 + add; const P = [[X + DY * R, Y - DX * R], [x + dy * r, y - dx * r], [x - dy * r, y + dx * r], [X - DY * R, Y + DX * R]]; P.forEach((p, n) => (n ? g.lineTo(p[0] + ox, p[1] + oy) : g.moveTo(p[0] + ox, p[1] + oy))); g.closePath(); } } g.fill("nonzero"); };
      const end = Q[N], EA = Math.atan2(end[4], end[3]);
      if (pass === "under") { body(0, 1.7, C.ink); return; }
      const from = pass === "fore" ? 9 : 0;
      /* الكفّ أولًا، ثم الكمّ فوق المعصم */
      const h = A["h_" + hand[k]], [x, y, hw, hh, px, py, , , ang, side] = h, m = side === s ? 1 : -1; g.save(); g.translate(end[0], end[1]); g.rotate(EA + out * -(S[k + "r"] + (O[k + "r"] || 0)) * D); g.scale(0.98, m * 0.98 * clamp(flip[k], 0.42, 1)); g.rotate(-ang); g.drawImage(im, x, y, hw, hh, -px, -py, hw, hh); g.restore();
      g.save(); g.beginPath(); { const R = 400, [ex, ey, , dx, dy] = end; g.moveTo(ex + dy * R + dx * 2, ey - dx * R + dy * 2); g.lineTo(ex - dy * R + dx * 2, ey + dx * R + dy * 2); g.lineTo(ex - dy * R - dx * R, ey + dx * R - dy * R); g.lineTo(ex + dy * R - dx * R, ey - dx * R - dy * R); } if (S[k + "2"] < 120 && Math.abs(S[k + "1"] - S[k + "2"]) < 105) g.clip();
      body(Math.max(from, 4), 1.7, C.ink); body(from, 0, C.c); body(Math.max(from, 5), -0.2, C.s); body(from, -2.6, C.c, -2.2, -2.4); g.restore();
      g.save(); g.translate(end[0], end[1]); g.rotate(EA); const r = end[2]; g.fillStyle = C.c; g.strokeStyle = C.ink; g.lineWidth = 3.2; g.beginPath(); g.moveTo(-9, -r); g.lineTo(1, -r); g.quadraticCurveTo(7, 0, 1, r); g.lineTo(-9, r); g.closePath(); g.fill(); g.beginPath(); g.moveTo(-9, -r - 0.4); g.lineTo(1, -r - 0.4); g.quadraticCurveTo(7, 0, 1, r + 0.4); g.lineTo(-9, r + 0.4); g.stroke(); g.strokeStyle = C.s; g.lineWidth = 2; g.beginPath(); g.moveTo(-11, -r + 3); g.quadraticCurveTo(-5, 0, -11, r - 3); g.stroke(); g.restore();
    }
    function torso() { const [x, y, w, h, , , ox, oy] = A.torso; if (Math.abs(hem) < 0.25) return part("torso"); const step = Math.max(4, 1.6 / zz); for (let r = 0; r < h; r += step) { const k = clamp((r - 90) / (h - 90)), n = Math.min(step + 2 / zz, h - r); g.drawImage(im, x, y + r, w, n, ox + hem * k * k * 1.5, oy + r, w, n); } }
    function draw() {
      const q = Math.min(slow ? 1.5 : 2.25, window.devicePixelRatio || 1), cw = Math.max(1, Math.round(cv.clientWidth * q)); if (cw < 4) return; if (cv.width !== cw) { cv.width = cw; cv.height = Math.round((cw * H) / W); }
      const z = zz = cw / W, air = O.y || 0, br = Math.sin(T * 2.1); g.setTransform(z, 0, 0, z, 0, 0); g.clearRect(0, 0, W, H); if (o.flip) { g.translate(W, 0); g.scale(-1, 1); }
      g.fillStyle = `rgba(13,60,110,${0.2 * (1 - clamp(air / 190))})`; g.beginPath(); g.ellipse(W / 2 + S.x, GY + 1, 104 * (1 - air / 320), 13 * (1 - air / 320), 0, 0, 7); g.fill();
      /* الاستعداد للقفز بثني الركبتين (ينزل الجسم والقدمان ثابتتان) لا بتفلطح الجسم كله */
      const sq = S.sq < 0 ? S.sq * 0.34 : S.sq * 0.7, dip = 24 * Math.tanh(Math.max(0, -S.sq) * 6.5), st = 1 + sq + br * 0.0035; g.translate(W / 2 + S.x, GY - air); g.transform(1, 0, -Math.tan(S.lean * D), 1, 0, 0); g.scale(1 - sq * 0.6, st); g.translate(-C.base, -600);
      for (const p of C.order) { g.save(); if (p !== "feet") g.translate(0, dip);
        if (p === "head") head(br); else if (p === "torso") torso();
        else if (p === "feet") for (const [n, d] of [["footL", 1], ["footR", -1]]) { const f = A[n], a = clamp(air / 60) * d * 0.3; g.save(); g.translate(f[4] + f[6], f[5] + f[7] - 30); g.rotate(a); g.translate(-f[4] - f[6], -f[5] - f[7] + 30 + clamp(air / 60) * 9); part(n); g.restore(); }
        else if (p === "arms0") { arm(other[C.g], "under"); arm(C.g, "under"); }
        else if (p === "arms") { arm(other[C.g], "over"); arm(C.g, "over"); }
        else if (p === "fore" && O.front) arm(C.g, "fore"); g.restore(); }
    }
    function frame(t) { if (!on) return; if (!cv.isConnected) { on = false; return; } raf = requestAnimationFrame(frame); if (document.hidden) { last = 0; return; } const dt = last ? Math.min(0.1, (t - last) / 1000) : 1 / 60; last = t; /* الزمن كله يُقسم خطوات متساوية، فلا يبقى كسر يجعل الوجه يرتعش بين لقطة وأخرى */ const ns = Math.max(1, Math.ceil(dt * 120)); for (let i = 0; i < ns; i++) think(dt / ns); /* جهاز بطيء: دقة أقل ثم نصف الإطارات، والحركة تبقى في وقتها */ if (dt > 0.03) heavy++; else heavy = Math.max(0, heavy - 0.5); if (heavy > 45) slow = true; skip = slow && !skip; if (!skip) draw(); }
    api.ready = load(who, worn).then(([a, i, plain]) => { if (plain) Object.assign(C, CH[who]); /* تعذّر اللباس: الرسم المعروف كاملًا */ if (!on) return; A = a; im = i; if (calm) { O = {}; requestAnimationFrame(draw); addEventListener("resize", draw); return; } raf = requestAnimationFrame(frame); });
    /* للفحص الآلي: لقطة عند زمن محدد من حركة */
    api._at = (n, t) => { cancelAnimationFrame(raf); for (const k in SP) { S[k] = REST[k]; V[k] = 0; } hand.a = hand.b = "rest"; flip.a = flip.b = 1; stand = {}; nextStand = nextFid = 1e9; nextBlink = 1e9; blink = -1; nextDart = 1e9; dart = [0, 0.05]; clip = null; tgt = null; T = 0; level = soft = drape = drapeV = hem = hemV = 0; if (n) start(n); for (let i = 0; i < t * 120; i++) think(1 / 120); draw(); };
    return api;
  }
  return { mount, load, dress, paint };
})();
