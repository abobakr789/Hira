/* Hiraa Universal Lesson Video Engine v2 (lesson-video-v2)
 * Single engine powering KG1–G12 across 3 themes, RTL/LTR, Bilingual captions,
 * MP3 audio-driven + self-clocked 60fps modes, 16 archetypes, interactive trace pad,
 * in-scene active tasks, quran_hadith_stage, WCAG 2.2 AA, and clean Web Audio foley.
 */
(function () {
  'use strict';

  const STAGE_W = 1920;
  const STAGE_H = 1080;
  const TASHKEEL_RE = /[\u064B-\u065F\u0670]/g;
  const VOCAB_PUNCT_RE = /[«»""''\u201c\u201d\u2018\u2019،؛؟!.,:\-—–\(\)\[\]/]+/g;
  const VOCAB_PREFIXES = ['وال', 'بال', 'فال', 'كال', 'لل', 'ال', 'و', 'ف', 'ب', 'ل', 'ك'];
  const SVG_SPEAKER = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';

  const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const pr = (t, a, d) => cl((t - a) / Math.max(0.01, d));
  const io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const sm = (x) => x * x * (3 - 2 * x);
  const out = (x) => 1 - Math.pow(1 - x, 3);
  const back = (x) => 1 + 1.9 * Math.pow(x - 1, 3) + 0.9 * Math.pow(x - 1, 2);
  const mix = (a, b, p) => a + (b - a) * p;
  const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const stripTashkeel = (s) => String(s == null ? '' : s).replace(TASHKEEL_RE, '');
  const normVocab = (s) => stripTashkeel(s).replace(VOCAB_PUNCT_RE, '').trim().toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي');

  function el(parent, tag, cls, css, html) {
    const n = document.createElement(tag || 'div');
    if (cls) n.className = cls;
    if (css) n.style.cssText = css;
    if (html != null) n.innerHTML = html;
    if (parent) parent.appendChild(n);
    return n;
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  }

  function ballisticHop(u, height) {
    if (u <= 0 || u >= 1) return { dy: 0, sx: 1, sy: 1, rot: 0, air: 0 };
    if (u < 0.14) {
      const k = sm(u / 0.14);
      return { dy: 0, sx: mix(1, 1.11, k), sy: mix(1, 0.89, k), rot: 0, air: 0 };
    }
    if (u < 0.82) {
      const v = (u - 0.14) / 0.68;
      const air = 4 * v * (1 - v);
      const s = Math.max(Math.max(0, 1 - v * 3.5), Math.max(0, (v - 0.72) / 0.28)) * 0.085;
      return { dy: -height * air, sx: 1 - s * 0.75, sy: 1 + s, rot: (v - 0.5) * -8, air };
    }
    const k = (u - 0.82) / 0.18;
    const sq = Math.sin(k * Math.PI) * (1 - k * 0.25);
    return { dy: 0, sx: 1 + 0.095 * sq, sy: 1 - 0.095 * sq, rot: 0, air: 0 };
  }

  function attachMotionClip(container, clipSrc, fallbackEl) {
    if (!clipSrc) return null;
    const v = document.createElement('video');
    v.src = clipSrc; v.muted = true; v.playsInline = true; v.loop = true; v.preload = 'auto';
    v.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:contain;opacity:0;pointer-events:none;transition:opacity .2s';
    v.addEventListener('canplay', () => { v.style.opacity = '1'; if (fallbackEl) fallbackEl.style.opacity = '0'; });
    v.addEventListener('error', () => v.remove());
    container.appendChild(v);
    return v;
  }

  class FoleyEngine {
    constructor() { this.ctx = null; this.enabled = true; }
    unlock() {
      if (!this.ctx && typeof (window.AudioContext || window.webkitAudioContext) === 'function') {
        const AC = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AC();
      }
      if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    }
    _noise(dur) {
      const len = Math.max(1, Math.floor(this.ctx.sampleRate * dur));
      const b = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const d = b.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      return b;
    }
    play(kind) {
      if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
      const now = this.ctx.currentTime;
      if (kind === 'flip' || kind === 'whoosh' || kind === 'stroke') {
        const dur = kind === 'stroke' ? 0.7 : kind === 'whoosh' ? 0.28 : 0.14;
        const src = this.ctx.createBufferSource(); src.buffer = this._noise(dur);
        const f = this.ctx.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 1.2;
        f.frequency.setValueAtTime(kind === 'stroke' ? 1850 : kind === 'flip' ? 1400 : 480, now);
        f.frequency.exponentialRampToValueAtTime(kind === 'stroke' ? 1600 : 2200, now + dur * 0.9);
        const g = this.ctx.createGain();
        g.gain.setValueAtTime(0.0001, now); g.gain.linearRampToValueAtTime(kind === 'stroke' ? 0.02 : 0.032, now + 0.03);
        g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
        src.connect(f).connect(g).connect(this.ctx.destination); src.start(now);
      } else {
        const freqs = kind === 'spark' ? [1240, 1660] : kind === 'lantern' ? [820, 1230] : kind === 'chime' ? [1040] : [500];
        freqs.forEach((fq, i) => {
          const o = this.ctx.createOscillator(); const g = this.ctx.createGain();
          o.type = 'sine'; const t0 = now + i * 0.05;
          o.frequency.setValueAtTime(fq, t0);
          if (kind === 'pop') o.frequency.exponentialRampToValueAtTime(760, t0 + 0.07);
          g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(0.03, t0 + 0.014);
          g.gain.exponentialRampToValueAtTime(0.0001, t0 + (kind === 'lantern' ? 0.55 : 0.28));
          o.connect(g).connect(this.ctx.destination); o.start(t0); o.stop(t0 + (kind === 'lantern' ? 0.6 : 0.32));
        });
      }
    }
  }

  function buildStorybookLayers(stage) {
    const sky = el(stage, 'div', 'hv-layer hv-sky', '',
      '<svg class="hv-sun-rig" viewBox="0 0 1920 1080" width="1920" height="1080" aria-hidden="true">' +
        '<defs>' +
          '<radialGradient id="hvSG" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#FFFDF0" stop-opacity="0.95"/><stop offset="30%" stop-color="#FFEBA8" stop-opacity="0.62"/><stop offset="70%" stop-color="#FFE6A8" stop-opacity="0.14"/><stop offset="100%" stop-color="#FFE6A8" stop-opacity="0"/></radialGradient>' +
          '<linearGradient id="hvRY" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFFBF0" stop-opacity="0.22"/><stop offset="100%" stop-color="#FFFBF0" stop-opacity="0"/></linearGradient>' +
        '</defs>' +
        '<circle cx="290" cy="215" r="340" fill="url(#hvSG)"/>' +
        '<g class="hv-sun-rays" transform="translate(290 215)">' +
          '<polygon points="-28,0 28,0 130,680 -130,680" fill="url(#hvRY)" transform="rotate(-18)"/>' +
          '<polygon points="-20,0 20,0 90,620 -90,620" fill="url(#hvRY)" transform="rotate(14)"/>' +
          '<polygon points="-24,0 24,0 110,640 -110,640" fill="url(#hvRY)" transform="rotate(42)"/>' +
        '</g>' +
        '<circle cx="290" cy="215" r="68" fill="#FFF9E0" opacity="0.94"/><circle cx="290" cy="215" r="54" fill="#FFECAE"/>' +
      '</svg>'
    );
    const cloudSvg = (w, o) =>
      `<svg viewBox="0 0 320 120" width="${w}" height="${Math.round(w * 0.375)}" style="opacity:${o}">` +
      '<path d="M52 94 H268 C294 94 310 77 310 58 C310 40 295 27 277 27 C272 27 267 28 263 30 C254 12 236 4 214 4 C194 4 176 14 166 30 C158 24 148 21 136 21 C111 21 90 36 85 57 C82 56 78 55 74 55 C52 55 34 69 34 86 C34 91 42 94 52 94 Z" fill="#E3F2FA"/>' +
      '<path d="M54 88 H264 C288 88 302 74 302 58 C302 42 288 31 271 31 C266 31 261 32 257 34 C249 17 232 9 212 9 C193 9 176 18 166 33 C158 27 148 24 137 24 C113 24 93 38 88 58 C84 57 80 56 76 56 C55 56 40 68 40 83 C40 87 46 88 54 88 Z" fill="#FFFFFF"/></svg>';
    const cloudsLayer = el(stage, 'div', 'hv-layer hv-clouds-v2');
    const clouds = [
      { x: 180, y: 78, w: 340, v: 5.2, o: 0.9 },
      { x: 920, y: 120, w: 280, v: 3.8, o: 0.8 },
      { x: 1520, y: 68, w: 360, v: 6.0, o: 0.88 }
    ].map((c) => ({ x: c.x, v: c.v, el: el(cloudsLayer, 'div', 'hv-cloud-svg', `left:0;top:${c.y}px`, cloudSvg(c.w, c.o)) }));
    const dunesLayer = el(stage, 'div', 'hv-layer hv-dunes', '',
      '<svg width="2120" height="1080" viewBox="0 0 2120 1080" style="position:absolute;left:-100px;top:0">' +
        '<path d="M0 780 C260 715 520 795 820 745 C1120 695 1380 785 1660 730 C1860 690 2010 735 2120 715 V1080 H0 Z" fill="#C4DFE8" opacity="0.88"/>' +
        '<path d="M0 835 C310 785 620 845 960 800 C1300 755 1620 845 2120 780 V1080 H0 Z" fill="#A6CFDA" opacity="0.72"/>' +
        '<g fill="#8FBDC8" opacity="0.48" transform="translate(1520 706) scale(0.9)"><path d="M0 95 Q6 48 16 14 Q20 12 22 15 Q14 52 10 95 Z"/><path d="M18 15 Q-18 -4 -44 18 Q-12 10 18 19 Z"/><path d="M18 15 Q-12 -22 -42 -12 Q-10 -8 18 16 Z"/><path d="M18 15 Q10 -28 38 -28 Q22 -8 18 16 Z"/><path d="M18 15 Q48 -14 70 10 Q40 6 18 19 Z"/></g>' +
        '<g fill="#9CC7D1" opacity="0.42" transform="translate(390 732) scale(0.75)"><path d="M0 95 Q8 50 16 14 Q20 12 22 15 Q14 52 10 95 Z"/><path d="M18 15 Q-18 -4 -44 18 Q-12 10 18 19 Z"/><path d="M18 15 Q14 -28 42 -24 Q24 -6 18 16 Z"/><path d="M18 15 Q48 -12 68 12 Q38 8 18 19 Z"/></g>' +
      '</svg>'
    );
    const hillsLayer = el(stage, 'div', 'hv-layer hv-hills-v2', '',
      '<svg width="2120" height="1080" viewBox="0 0 2120 1080" style="position:absolute;left:-100px;top:0">' +
        '<defs><linearGradient id="hvHF" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#B9E3A8"/><stop offset="100%" stop-color="#87C78B"/></linearGradient><linearGradient id="hvHM" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#87CA88"/><stop offset="100%" stop-color="#58A46B"/></linearGradient></defs>' +
        '<path d="M0 895 C380 818 760 912 1140 865 C1500 820 1840 835 2120 805 V1080 H0 Z" fill="url(#hvHF)"/>' +
        '<path d="M0 932 C460 882 880 968 1340 928 C1660 900 1900 922 2120 902 V1080 H0 Z" fill="url(#hvHM)"/>' +
      '</svg>'
    );
    const motesLayer = el(stage, 'div', 'hv-layer hv-motes');
    const motes = [];
    for (let i = 0; i < 10; i++) {
      motes.push({ el: el(motesLayer, 'span', 'hv-mote', `left:${160 + ((i * 173) % 1620)}px;top:${130 + ((i * 97) % 600)}px;width:${5 + (i % 3) * 3}px;height:${5 + (i % 3) * 3}px`), ph: i * 1.15, amp: 14 + (i % 4) * 6 });
    }
    const foreLayer = el(stage, 'div', 'hv-layer hv-fore', '',
      '<svg width="1920" height="1080" viewBox="0 0 1920 1080"><path d="M-20 1010 Q960 982 1940 1012 V1090 H-20 Z" fill="#4A945E" opacity="0.88"/></svg>'
    );
    const grain = el(stage, 'div', 'hv-layer hv-grain');
    const scrim = el(stage, 'div', 'hv-layer hv-bottom-scrim');
    return { sky, cloudsLayer, clouds, dunesLayer, hillsLayer, motes, foreLayer, grain, scrim };
  }

  class HiraaVideoV2 {
    constructor(opts) {
      this.stageWrap = opts.stageWrap;
      this.audio = opts.audio || null;
      this.mobileCapEl = opts.mobileCapEl || null;
      this.onStateChange = opts.onStateChange || function () {};
      this.sb = null;

      this.theme = opts.theme || 'kg_g4';
      this.mode = opts.mode || 'student';
      this.wcag = !!opts.wcag;
      this.showTashkeel = opts.showTashkeel !== false;
      this.showCaptions = opts.showCaptions !== false;
      this.showBilingual = opts.showBilingual !== false;
      this.showVocab = opts.showVocab !== false;
      this.sfxEnabled = opts.sfxEnabled !== false;
      this.playbackRate = 1;

      this.useAudio = false;
      this.playing = false;
      this.currentTime = 0;
      this.lastPerf = 0;
      this.rafId = null;

      this.firedSfx = new Set();
      this.firedPulses = new Set(); this.pulseOpen = false; this.pulsePoll = null; this.pulsePick = undefined;
      this.hsModalOpen = false;
      this.vocabOpen = false; this.vocabWasPlaying = false;
      this.qaAudio = typeof Audio !== 'undefined' ? new Audio() : null;
      this.activeSayId = null;
      if (this.qaAudio) {
        this.qaAudio.preload = 'none';
        this.qaAudio.addEventListener('ended', () => this.stopQaAudio());
        this.qaAudio.addEventListener('error', () => this.stopQaAudio());
      }
      this.taskTriggered = false; this.taskOpen = false; this.taskPicks = {}; this.taskRevealed = false;
      this.chTriggered = false; this.chOpen = false; this.answers = {};
      this.debateVote = null; this.debateReason = '';
      this.traceOpen = false;

      this.foley = new FoleyEngine();
      this.scenes = []; this.hooks = []; this.caps = []; this.curCap = -1;

      this._initStage();
      this._bindResize();
      if (this.audio) this._bindAudio();
    }

    _initStage() {
      this.stageWrap.querySelectorAll('.hv-stage, .hv-overlay').forEach((n) => n.remove());
      this.stage = el(null, 'div', 'hv-stage theme-' + this.theme);
      this.stageWrap.insertBefore(this.stage, this.stageWrap.firstChild);

      this.world = buildStorybookLayers(this.stage);
      this.bgGrid = el(this.stage, 'div', 'hv-layer hv-grid');
      this.bgAmbient = el(this.stage, 'div', 'hv-layer hv-ambient');
      this.accentBar = el(this.stage, 'div', 'hv-layer hv-accent-bar');

      this.camRig = el(this.stage, 'div', 'hv-layer hv-cam-rig');
      this.sceneRoot = el(this.camRig, 'div', 'hv-layer hv-scenes');

      this.hudEl = el(this.stage, 'div', 'hv-hud');
      this.logoEl = el(this.stage, 'div', 'hv-logo', '', '<img src="assets/shared/hiraa-lockup-light.svg" alt="حراء">');
      this.capEl = el(this.stage, 'div', 'hv-cap');
      this.endHost = el(this.stage, 'div', 'hv-layer hv-end-host');

      this.overlay = el(this.stageWrap, 'div', 'hv-overlay');
      this.overlay.hidden = true;
      this._bindDefTap(this.capEl);
      if (this.mobileCapEl && !this.mobileCapEl._hvDefBound) {
        this._bindDefTap(this.mobileCapEl);
        this.mobileCapEl._hvDefBound = true;
      }
    }

    _bindDefTap(node) {
      if (!node) return;
      const openFromTarget = (target, e) => {
        if (!this.showVocab || !this.sb || !Array.isArray(this.sb.glossary)) return;
        const hit = target && target.closest ? target.closest('[data-def]') : null;
        if (!hit) return;
        const id = hit.getAttribute('data-def');
        const entry = this.sb.glossary.find((g) => g.id === id);
        if (!entry) return;
        if (e) e.stopPropagation();
        this.openVocabCard(entry);
      };
      node.addEventListener('click', (e) => openFromTarget(e.target, e));
      node.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          if (e.target && e.target.closest && e.target.closest('[data-def]')) {
            e.preventDefault();
            openFromTarget(e.target, e);
          }
        }
      });
    }

    stopQaAudio() {
      if (this.qaAudio) {
        try { this.qaAudio.pause(); } catch (_) {}
      }
      this.activeSayId = null;
      if (this.overlay) {
        this.overlay.querySelectorAll('.is-speaking').forEach((n) => n.classList.remove('is-speaking'));
      }
    }

    playQaAudio(src, id) {
      if (!src || !this.qaAudio) return;
      if (this.activeSayId === id && !this.qaAudio.paused) {
        this.stopQaAudio();
        return;
      }
      this.stopQaAudio();
      if (this.playing) this.pause();
      this.foley.unlock();
      this.activeSayId = id;
      if (this.overlay) {
        this.overlay.querySelectorAll(`[data-say-id="${id}"]`).forEach((n) => n.classList.add('is-speaking'));
      }
      this.qaAudio.src = src;
      const p = this.qaAudio.play();
      if (p && p.catch) p.catch(() => this.stopQaAudio());
    }

    _matchGlossary(wordText) {
      const list = this.sb && this.sb.glossary;
      if (!Array.isArray(list) || !list.length) return null;
      const nw = normVocab(wordText);
      if (!nw) return null;
      for (let i = 0; i < list.length; i++) {
        const entry = list[i];
        const rawForms = (entry.forms || []).concat([entry.word || '']);
        for (let j = 0; j < rawForms.length; j++) {
          const nf = normVocab(rawForms[j]);
          if (!nf) continue;
          if (nw === nf) return entry;
          for (let k = 0; k < VOCAB_PREFIXES.length; k++) {
            const pfx = VOCAB_PREFIXES[k];
            if (nw.length > pfx.length + 1 && nw.startsWith(pfx) && nw.slice(pfx.length) === nf) return entry;
          }
        }
      }
      return null;
    }

    _bindResize() {
      const fit = () => {
        const r = this.stageWrap.getBoundingClientRect();
        if (!r.width || !r.height) return;
        this.stage.style.transform = `translate(-50%,-50%) scale(${Math.min(r.width / STAGE_W, r.height / STAGE_H)})`;
      };
      if (typeof ResizeObserver !== 'undefined') { this._ro = new ResizeObserver(fit); this._ro.observe(this.stageWrap); }
      window.addEventListener('resize', fit);
      requestAnimationFrame(fit);
    }

    _bindAudio() {
      const a = this.audio;
      a.addEventListener('play', () => { if (!this.useAudio) return; this.foley.unlock(); this.playing = true; this._startLoop(); this.onStateChange(this.getState()); });
      a.addEventListener('pause', () => { if (!this.useAudio) return; this.playing = false; this._stopLoop(); this.onStateChange(this.getState()); });
      a.addEventListener('ended', () => {
        if (!this.useAudio) return;
        this.playing = false;
        this._stopLoop();
        this.renderAt(this._engineEnd());
        if (this.mode === 'student' && this.hasFinale() && !this.chTriggered) {
          this.chTriggered = true;
          this.openChallenge();
          return;
        }
        this.onStateChange(this.getState());
      });
      a.addEventListener('loadedmetadata', () => this.onStateChange(this.getState()));
    }

    _off() { return (this.sb && this.sb.meta && typeof this.sb.meta.engineOffset === 'number') ? this.sb.meta.engineOffset : 0; }
    _dur() {
      if (this.useAudio && this.audio && isFinite(this.audio.duration) && this.audio.duration > 0) return this.audio.duration;
      return (this.sb && this.sb.meta && this.sb.meta.duration) || 90;
    }
    _engineEnd() { return this._off() + this._dur(); }
    _dir() { return (this.sb && this.sb.meta && this.sb.meta.dir === 'ltr') ? 'ltr' : 'rtl'; }
    text(s) { return (this._dir() === 'ltr' || this.showTashkeel) ? String(s == null ? '' : s) : stripTashkeel(s); }

    voiceLevel(engineT) {
      const env = this.sb && this.sb.voiceEnv;
      if (!env || !env.samples || !env.samples.length) return 0.25;
      const idx = Math.max(0, (engineT - this._off()) * (env.rate || 20));
      const i0 = Math.floor(idx), i1 = Math.min(env.samples.length - 1, i0 + 1);
      if (i0 >= env.samples.length) return 0;
      return mix(env.samples[i0], env.samples[i1], idx - i0) / 100;
    }

    hasFinale() {
      return !!(this.sb && (
        this.sb.challenges ||
        (this.sb.scenes || []).some((x) => x.activeTask) ||
        ((this.sb.pulsePolls || []).length > 0)
      ));
    }
    replayCurrentCaption() {
      if (!this.caps || !this.caps.length) { this.seek(0); this.play(); return; }
      const engT = this.currentTime + this._off();
      let idx = this.curCap >= 0 ? this.curCap : -1;
      if (idx < 0) {
        for (let i = 0; i < this.caps.length; i++) {
          if (this.caps[i].a <= engT + 0.05) idx = i;
        }
      }
      if (idx < 0) idx = 0;
      const target = Math.max(0, this.caps[idx].a - this._off());
      this.seek(target);
      this.play();
    }

    getState() {
      return {
        playing: this.playing, time: this.currentTime, duration: this._dur(),
        theme: this.theme, mode: this.mode, wcag: this.wcag,
        showTashkeel: this.showTashkeel, showCaptions: this.showCaptions,
        showBilingual: this.showBilingual, sfxEnabled: this.sfxEnabled,
        playbackRate: this.playbackRate, useAudio: this.useAudio,
        dir: this._dir(), bilingual: !!(this.sb && this.sb.meta && this.sb.meta.bilingual),
        hasEnSub: !!(this.sb && this._dir() !== 'ltr' && (this.sb.captions || []).some((c) => c && c.en)),
        showVocab: this.showVocab,
        hasGlossary: !!(this.sb && Array.isArray(this.sb.glossary) && this.sb.glossary.length > 0),
        hasTrace: !!(this.sb && (this.sb.scenes || []).some((x) => x.interactiveTrace)),
        hasTask: !!(this.sb && (this.sb.scenes || []).some((x) => x.activeTask)),
        hasChallenge: !!(this.sb && this.sb.challenges),
        hasFinale: this.hasFinale(),
        overlayOpen: this.taskOpen || this.chOpen || this.traceOpen || this.pulseOpen || this.hsModalOpen || this.vocabOpen
      };
    }

    loadLesson(sbObj, opts) {
      this.pause();
      this.sb = JSON.parse(JSON.stringify(sbObj));
      this.theme = (opts && opts.theme) || (this.sb.meta && this.sb.meta.theme) || 'kg_g4';
      this.firedSfx.clear(); this.firedPulses.clear(); this.taskTriggered = false; this.chTriggered = false;
      this.taskPicks = {}; this.taskRevealed = false; this.answers = {};
      this.debateVote = null; this.debateReason = '';
      this.stopQaAudio();
      this.closeOverlay(false);

      const af = this.sb.meta && this.sb.meta.audioFile;
      this.useAudio = !!(af && this.audio);
      if (this.useAudio) {
        if (!opts || !opts.keepAudioSrc) { this.audio.src = af; this.audio.load(); }
        this.audio.playbackRate = this.playbackRate;
      } else if (this.audio) {
        this.audio.removeAttribute('src');
      }

      this._rebuildDOM();
      this._syncClasses();
      this.currentTime = (opts && opts.preserveTime) ? cl(this.currentTime, 0, this._dur()) : 0;
      this.renderAt(this.currentTime + this._off());
      this.onStateChange(this.getState());
    }

    _syncClasses() {
      this.stage.className = 'hv-stage theme-' + this.theme + (this.wcag ? ' is-wcag' : '');
      this.stage.setAttribute('dir', this._dir());
      this.stageWrap.dataset.theme = this.theme;
      this.stageWrap.classList.toggle('hv-no-vocab', !this.showVocab);
      if (this.mobileCapEl) this.mobileCapEl.classList.toggle('hv-no-vocab', !this.showVocab);
      this._updateHud();
    }

    setTheme(t) { this.theme = ['kg_g4', 'g5_g8', 'g9_g12'].includes(t) ? t : 'kg_g4'; this._syncClasses(); this.renderAt(this.currentTime + this._off()); this.onStateChange(this.getState()); }
    setMode(m) { this.mode = m === 'classroom' ? 'classroom' : 'student'; this._updateHud(); if (this.taskOpen) this._renderTask(); if (this.chOpen) this._renderChallenge(); this.onStateChange(this.getState()); }
    setWcag(on) { this.wcag = !!on; this._syncClasses(); this.renderAt(this.currentTime + this._off()); this.onStateChange(this.getState()); }
    setTashkeel(on) { this.showTashkeel = !!on; this._rebuildDOM(); this.renderAt(this.currentTime + this._off()); if (this.taskOpen) this._renderTask(); if (this.chOpen) this._renderChallenge(); this.onStateChange(this.getState()); }
    setVocab(on) { this.showVocab = !!on; this._syncClasses(); this.onStateChange(this.getState()); }
    setCaptions(on) { this.showCaptions = !!on; this.capEl.style.display = on ? '' : 'none'; if (this.mobileCapEl) this.mobileCapEl.hidden = !on || this.curCap < 0; this.renderAt(this.currentTime + this._off()); this.onStateChange(this.getState()); }
    setBilingual(on) { this.showBilingual = !!on; this.curCap = -1; this.renderAt(this.currentTime + this._off()); this.onStateChange(this.getState()); }
    setSfxEnabled(on) { this.sfxEnabled = !!on; this.foley.enabled = !!on; if (on) this.foley.unlock(); this.onStateChange(this.getState()); }
    setPlaybackRate(r) { this.playbackRate = Number(r) || 1; if (this.useAudio && this.audio) this.audio.playbackRate = this.playbackRate; this.onStateChange(this.getState()); }

    play() {
      this.foley.unlock();
      this.stopQaAudio();
      this.closeOverlay(false);
      if (this.currentTime >= this._dur() - 0.1) this.seek(0);
      if (this.useAudio && this.audio) {
        const p = this.audio.play();
        if (p && p.catch) p.catch(() => {});
      } else {
        this.playing = true; this.lastPerf = performance.now(); this._startLoop(); this.onStateChange(this.getState());
      }
    }
    pause() {
      this.playing = false; this._stopLoop();
      if (this.useAudio && this.audio && !this.audio.paused) this.audio.pause();
      this.onStateChange(this.getState());
    }
    togglePlay() { if (this.playing) this.pause(); else this.play(); }

    seek(sec) {
      const target = cl(Number(sec) || 0, 0, this._dur());
      this.currentTime = target;
      const engT = target + this._off();
      this.firedSfx.clear();
      if (this.sb && this.sb.sfx) this.sb.sfx.forEach((c, i) => { if (c[0] <= engT) this.firedSfx.add(i); });
      const ms = (this.sb && this.sb.scenes || []).find((x) => x.activeTask);
      if (ms && target < ms.activeTask.triggerAt - 1) this.taskTriggered = false;
      ((this.sb && this.sb.pulsePolls) || []).forEach((pp) => { if (target < pp.at - 1) this.firedPulses.delete(pp.id); });
      if (target < this._dur() - 2) this.chTriggered = false;
      if (this.useAudio && this.audio) { try { this.audio.currentTime = target; } catch (e) {} }
      this.renderAt(engT);
      this.onStateChange(this.getState());
    }

    _startLoop() {
      if (this.rafId != null) return;
      const tick = (now) => {
        if (!this.playing) { this.rafId = null; return; }
        const prev = this.currentTime;
        if (this.useAudio && this.audio) {
          this.currentTime = this.audio.currentTime || 0;
        } else {
          const dt = Math.min(0.08, (now - this.lastPerf) / 1000) * this.playbackRate;
          this.lastPerf = now;
          this.currentTime = Math.min(this._dur(), this.currentTime + dt);
        }
        const prevEng = prev + this._off();
        const engT = this.currentTime + this._off();
        if (this.sfxEnabled && this.sb && this.sb.sfx && this.currentTime > prev && this.currentTime - prev < 0.6) {
          this.sb.sfx.forEach((c, i) => { if (c[0] > prevEng && c[0] <= engT && !this.firedSfx.has(i)) { this.firedSfx.add(i); this.foley.play(c[1]); } });
        }
        this.renderAt(engT);

        if (!this.useAudio && this.currentTime >= this._dur()) {
          this.pause();
          if (this.mode === 'student' && this.hasFinale() && !this.chTriggered) {
            this.chTriggered = true;
            this.openChallenge();
          }
          return;
        }
        this.onStateChange(this.getState());
        this.rafId = requestAnimationFrame(tick);
      };
      this.rafId = requestAnimationFrame(tick);
    }
    _stopLoop() { if (this.rafId != null) { cancelAnimationFrame(this.rafId); this.rafId = null; } }

    _updateHud() {
      if (!this.sb || !this.sb.meta) return;
      const m = this.sb.meta;
      const modeLbl = this._dir() === 'ltr'
        ? (this.mode === 'classroom' ? 'Classroom Mode' : 'Student Mode')
        : (this.mode === 'classroom' ? 'وضع الصف' : 'وضع الطالب');
      this.hudEl.innerHTML = `<span class="hv-hud-pill">${esc(m.subject)} · ${esc(m.grade)}</span><span class="hv-hud-pill hv-hud-sub">${esc(modeLbl)}</span>`;
    }

    _sampleCam(t) {
      if (this.wcag) return { zoom: 1, panX: 0, panY: 0 };
      const kfs = this.sb && this.sb.camera;
      if (!kfs || !kfs.length) return { zoom: 1, panX: 0, panY: 0 };
      if (t <= kfs[0][0]) return { zoom: kfs[0][1], panX: kfs[0][2], panY: kfs[0][3] };
      for (let i = 0; i < kfs.length - 1; i++) {
        const a = kfs[i], b = kfs[i + 1];
        if (t < b[0]) { const p = io((t - a[0]) / Math.max(0.01, b[0] - a[0])); return { zoom: mix(a[1], b[1], p), panX: mix(a[2], b[2], p), panY: mix(a[3], b[3], p) }; }
      }
      const l = kfs[kfs.length - 1]; return { zoom: l[1], panX: l[2], panY: l[3] };
    }

    _rebuildDOM() {
      this.sceneRoot.innerHTML = ''; this.endHost.innerHTML = '';
      this.scenes = []; this.hooks = []; this.caps = []; this.curCap = -1; this.capEl.innerHTML = '';
      if (this.mobileCapEl) { this.mobileCapEl.innerHTML = ''; this.mobileCapEl.hidden = true; }
      if (!this.sb) return;
      this._updateHud();

      (this.sb.captions || []).forEach((c) => {
        this.caps.push({
          a: c.a, b: c.b, en: c.en || '',
          html: (c.words || []).map((w) => {
            const g = this._matchGlossary(w[0]);
            if (g) return `<span class="w has-def" data-t="${w[1]}" data-def="${esc(g.id)}" role="button" tabindex="0">${esc(this.text(w[0]))}</span>`;
            return `<span class="w" data-t="${w[1]}">${esc(this.text(w[0]))}</span>`;
          }).join(' ')
        });
      });

      (this.sb.scenes || []).forEach((spec) => {
        const isFlow = ['editorial_hook', 'syntax_rhetoric_lab', 'compare_matrix', 'interactive_map_timeline', 'quran_hadith_stage', 'principle_synthesis', 'concept_story', 'vocab_cards'].includes(spec.type);
        const s = { a: spec.start, b: spec.end, first: !!spec.first, stay: spec.type === 'outro_celebration' || spec.type === 'principle_synthesis', el: el(this.sceneRoot, 'div', 'hv-scene ' + (isFlow ? 'hv-scene-flow ' : '') + 'hv-type-' + spec.type), actors: [] };
        this.scenes.push(s);
        const fn = this['_build_' + spec.type];
        if (typeof fn === 'function') fn.call(this, s, spec);
      });

      const endSpec = (this.sb.scenes || []).find((x) => x.endCardAt);
      if (endSpec) {
        const endAt = endSpec.endCardAt;
        const slate = el(this.endHost, 'div', 'hv-endcard', 'opacity:0;pointer-events:none',
          `<div class="hv-end-inner"><img src="assets/shared/hiraa-lockup-light.svg" alt="حراء"><div class="hv-end-line"></div><div class="hv-end-sub">${esc(this.sb.meta.subject + ' · ' + this.sb.meta.grade + ' · ' + this.sb.meta.titlePlain)}</div></div>`
        );
        this.hooks.push((t) => {
          this.hudEl.style.opacity = String(1 - pr(t, endAt - 0.6, 0.4));
          this.logoEl.style.opacity = String(1 - pr(t, endAt - 0.6, 0.4));
          slate.style.opacity = String(sm(pr(t, endAt - 0.15, 0.65)));
        });
      }
    }

    _addActor(s, html, x, y, opts) {
      const o = opts || {};
      const node = el(s.el, 'div', 'hv-ac ' + (o.cls || ''), `left:${x}px;top:${y}px;transform-origin:${o.origin || '50% 100%'}`, html);
      const a = { el: node, x, y, in: o.in != null ? o.in : s.a, out: o.out != null ? o.out : 1e9, from: o.from || 'pop', idle: o.idle || 'none', amp: o.amp != null ? o.amp : 1, d: o.d != null ? o.d : 0.5, ph: o.ph != null ? o.ph : x * 0.01, jump: o.jump || 0, fx: o.fx || null, wordSync: !!o.wordSync, poses: o.poses || null, isPresenter: !!o.isPresenter };
      s.actors.push(a); return a;
    }
    _addGrounded(s, x, y, h, poses, opts) {
      const imgs = poses.map((p) => `<img src="${esc(p[1])}" alt="" class="hv-pose-img" style="height:${(p[2] || 1) * h}px">`).join('');
      return this._addActor(s, `<div class="hv-contact-shadow" style="width:${Math.round(h * 0.44)}px;height:34px;bottom:-10px"></div><div class="hv-char-stack">${imgs}</div>`, x, y, Object.assign({ idle: 'breathe', from: 'up', cls: 'hv-char hv-char-grounded', poses }, opts));
    }
    _addPresenter(s, name, poses, opts) {
      const imgs = poses.map((p) => `<img src="${esc(p[1])}" alt="" class="hv-medallion-pose">`).join('');
      return this._addActor(s, `<div class="hv-medallion"><div class="hv-medallion-halo"></div><div class="hv-medallion-ring"><div class="hv-medallion-crop">${imgs}</div></div><div class="hv-medallion-pill"><span class="hv-eq"><i></i><i></i><i></i><i></i></span><span>${esc(name)}</span></div></div>`, 166, 976, Object.assign({ from: 'pop', d: 0.45, cls: 'hv-char', poses, isPresenter: true, origin: '50% 50%' }, opts));
    }
    _addTurnBar(s, a, b, x, y, label) {
      const bar = this._addActor(s, `<div class="hv-turn-bar"><span>${esc(this.text(label))}</span><div class="hv-turn-track"><i class="hv-turn-fill"></i></div></div>`, x, y, { in: a - 0.05, out: b - 0.25, d: 0.3 });
      const fill = bar.el.querySelector('.hv-turn-fill');
      this.hooks.push((t) => { fill.style.transform = `scaleX(${pr(t, a, Math.max(0.3, b - a - 0.25))})`; });
    }
    _qcardHTML(c) {
      const media = c.image ? `<img src="${esc(c.image)}" alt="" style="width:${c.imgWidth || 240}px;max-height:210px;object-fit:contain">` : `<div class="hv-pair-letters"><span class="hv-teal">${esc((c.letters || [])[0] || '')}</span><span>${esc((c.letters || [])[1] || '')}</span></div>`;
      return `<div class="hv-card hv-qcard-face"><div class="hv-num">${c.num}</div><div class="hv-qmedia">${media}</div><div class="hv-qtext">${(c.textLines || []).map((l) => esc(this.text(l))).join('<br>')}</div></div>`;
    }

    /* -------- Archetypes -------- */
    _build_story_hook(s, spec) {
      const G = 1004;
      if (spec.chars && spec.chars.right) this._addGrounded(s, 1615, G, 540, spec.chars.right.poses, { in: spec.start - 0.5 });
      if (spec.chars && spec.chars.left) this._addGrounded(s, 305, G, 520, spec.chars.left.poses, { in: spec.start - 0.5 });
      if (spec.heroImage) {
        const h = spec.heroImage;
        const sh = this._addActor(s, '<div class="hv-contact-shadow" style="width:260px;height:34px"></div>', 960, 910, { in: spec.start - 0.5, from: 'fade' });
        const rab = this._addActor(s, `<img src="${esc(h.src)}" alt="" class="hv-hero-cutout" style="width:${h.width || 480}px;display:block">`, 960, 900, {
          in: spec.start - 0.5, from: 'fade', idle: 'breathe',
          fx: (t) => {
            if (!h.hopStart || t <= spec.start + 0.05) return { x: 0, y: 0, s: 1 };
            const p = pr(t, h.hopStart, h.hopDuration || 1.9);
            if (p >= 1) return { x: 0, y: 0, s: 1 + 0.05 * Math.sin(Math.PI * pr(t, h.pulseAt || 8, 0.5)) };
            const hp = ballisticHop((p * 3) % 1, 124);
            return { x: -980 * (1 - io(p)), y: hp.dy, sx: hp.sx, sy: hp.sy, r: hp.rot };
          }
        });
        if (h.motionClip) attachMotionClip(rab.el, h.motionClip, rab.el.querySelector('img'));
        sh.fx = (t) => {
          if (!h.hopStart || t <= spec.start + 0.05) return { x: 0, s: 1, o: 0.85 };
          const p = pr(t, h.hopStart, h.hopDuration || 1.9);
          if (p >= 1) return { x: 0, s: 1, o: 0.85 };
          const hp = ballisticHop((p * 3) % 1, 124);
          return { x: -980 * (1 - io(p)), s: mix(1, 0.55, hp.air), o: mix(0.85, 0.3, hp.air) };
        };
      }
      if (spec.titleBanner) {
        this._addActor(s, `<div class="hv-card hv-speech">${esc(this.text(spec.titleBanner))}${spec.titleBannerEn ? `<div class="hv-speech-en">${esc(spec.titleBannerEn)}</div>` : ''}</div>`, 960, 315, { in: spec.start - 0.5 });
      } else if (spec.speech) {
        const wHtml = spec.speech.words.map((w) => `<span class="w" data-t="${w[1]}">${esc(this.text(w[0]))}</span>`).join(' ');
        this._addActor(s, `<div class="hv-card hv-speech">${wHtml}</div>`, 960, 315, { in: spec.speech.in, out: spec.speech.out, wordSync: true });
      }
      this._addActor(s, `<div class="hv-title-plate"><div class="hv-plate-kicker">${esc(this.sb.meta.subject + ' · ' + this.sb.meta.grade)}</div><div class="hv-plate-title">${esc(this.text(this.sb.meta.title))}</div></div>`, 960, 445, { in: spec.start, cls: 'hv-non-kg-note' });
      if (spec.mysteryAt != null) this._addActor(s, '<div class="hv-mystery-orb"><span>؟</span></div>', 960, 465, { in: spec.mysteryAt, idle: 'sway', cls: 'hv-kg-only' });
    }

    _build_challenge_cards(s, spec) {
      this._addActor(s, `<div class="hv-head">${esc(this.text(spec.heading))}</div>`, 990, 185, { in: spec.headingIn, from: 'down' });
      const cards = spec.cards || [];
      const qx = cards.length === 2 ? [1300, 740] : [1520, 1005, 490];
      cards.forEach((c, i) => {
        const act = this._addActor(s,
          `<div class="hv-flip-scene"><div class="hv-flip-inner"><div class="hv-flip-face hv-flip-back"><div class="hv-qb-studio"><svg class="hv-qb-pattern" viewBox="0 0 240 260"><circle cx="120" cy="130" r="96" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="2" stroke-dasharray="6 8"/></svg><span class="hv-qb-num">${c.num}</span><span class="hv-qb-kicker">سؤال التحدّي</span></div></div><div class="hv-flip-face hv-flip-front">${this._qcardHTML(c)}</div></div></div>`,
          qx[i], 820,
          { in: c.dealAt, from: 'up', d: 0.45, fx: (t) => { const fl = t >= cards[0].flipAt - 0.05; const foc = t >= c.flipAt - 0.1 && t < c.focusEnd + 0.25; return { y: foc ? -14 : 0, s: foc ? 1.045 : 1, o: !fl ? 1 : foc ? 1 : 0.78 }; } }
        );
        const inner = act.el.querySelector('.hv-flip-inner');
        const face = act.el.querySelector('.hv-qcard-face');
        this.hooks.push((t) => { inner.style.transform = `rotateY(${io(pr(t, c.flipAt, 0.62)) * 180}deg)`; face.classList.toggle('is-spotlight', t >= c.flipAt + 0.2 && t < c.focusEnd + 0.2); });
      });
      if (spec.prompt) this._addActor(s, `<div class="hv-card hv-sub-pill">${esc(this.text(spec.prompt))}</div>`, 1020, 960, { in: spec.promptIn || spec.start + 1 });
      if (spec.chars && spec.chars.left) this._addPresenter(s, 'سالم', spec.chars.left.poses, { in: spec.start + 0.2 });
    }

    _build_letter_trace(s, spec) {
      this._addActor(s, `<div class="hv-head">${esc(this.text(spec.heading))}</div>`, 960, 178, { in: spec.headingIn, from: 'down' });
      const ax = 980, at = 455, ah = 400;
      const cid = 'hv-ac-' + Math.random().toString(36).slice(2, 7);
      this._addActor(s,
        `<div class="hv-writing-board"><div class="hv-wb-top"><span class="hv-wb-dot"></span><span>من الأعلى للأسفل</span></div><div class="hv-wb-lines"><i class="hv-wl"><em>خط السقف</em></i><i class="hv-wl"><em>خط الوسط</em></i><i class="hv-wl hv-wl-base"><em>خط الأساس</em></i></div><svg class="hv-wb-arrow" width="60" height="390" viewBox="0 0 60 390"><circle cx="30" cy="24" r="10" fill="#0A7E86"/><line x1="30" y1="42" x2="30" y2="335" stroke="#0A7E86" stroke-width="5" stroke-dasharray="10 10"/><path d="M16 322 L30 344 L44 322" fill="none" stroke="#0A7E86" stroke-width="5" stroke-linecap="round"/></svg></div>`,
        ax, 905, { in: spec.start + 0.1, from: 'fade' }
      );
      const tr = this._addActor(s,
        `<svg width="120" height="${ah}" viewBox="0 0 120 ${ah}"><path d="M52 8C46 118 48 242 58 ${ah-34}C61 ${ah-10} 70 ${ah-8} 72 ${ah-34}C74 252 76 118 74 16C73 4 53 2 52 8Z" fill="none" stroke="#B7CEDE" stroke-width="5" stroke-dasharray="14 12"/><clipPath id="${cid}"><rect class="hv-cr" width="120" height="0"/></clipPath><path clip-path="url(#${cid})" d="M46 6C38 118 42 242 54 ${ah-24}C58 ${ah-2} 72 ${ah-2} 75 ${ah-24}C80 252 83 118 80 14C78 -2 48 -4 46 6Z" fill="#102A4C"/></svg>`,
        ax, at + ah, { in: spec.start + 0.2, from: 'fade' }
      );
      const cr = tr.el.querySelector('.hv-cr');
      this.hooks.push((t) => cr.setAttribute('height', String(ah * io(pr(t, spec.traceStart, spec.traceDuration)))));
      this._addActor(s, `<img src="${esc(spec.pencilImage)}" alt="" style="width:142px;display:block">`, 0, 0, { in: spec.traceStart - 0.25, out: spec.traceStart + spec.traceDuration + 0.35, from: 'fade', fx: (t) => ({ x: ax + 76, y: at + 12 + (ah - 14) * io(pr(t, spec.traceStart, spec.traceDuration)) }) });
      if (spec.soundPill) this._addActor(s, `<div class="hv-pill hv-big-glyph">${esc(spec.soundPill.text)}</div>`, ax + 215, 625, { in: spec.soundPill.in, out: spec.soundPill.out });
      this._addActor(s, `<img src="${esc(spec.birdImage)}" alt="" style="width:196px;display:block">`, 0, 0, { in: spec.birdFlyAt - 0.05, from: 'fade', d: 0.1, fx: (t) => { const p = io(pr(t, spec.birdFlyAt, spec.birdFlyDuration)); return { x: mix(360, ax - 10, p), y: mix(415, at + 18, p) - 120 * Math.sin(Math.PI * p), r: 8 * Math.sin(t * 16) * (1 - p) }; } });
      if (spec.hamzaBadge) this._addActor(s, `<div class="hv-hamza-card"><div class="hv-hc-meta">الجزء العلوي</div><div class="hv-hc-main"><strong>${esc(this.text(spec.hamzaBadge.label))}</strong><span>${esc(spec.hamzaBadge.glyph)}</span></div></div>`, 1565, 595, { in: spec.hamzaBadge.in });
      if (spec.interactiveTrace) {
        const btn = this._addActor(s, `<button type="button" class="hv-trace-cta">جرّب كتابة الحرف بيدك</button>`, ax, 975, { in: spec.start + 0.4 });
        btn.el.querySelector('button').onclick = (e) => { e.stopPropagation(); this.openTracePad(); };
      }
      if (spec.chars && spec.chars.left) this._addPresenter(s, 'سلامة', spec.chars.left.poses, { in: spec.start + 0.15 });
    }

    _build_vowel_triad(s, spec) {
      if (spec.heading) this._addActor(s, `<div class="hv-head">${esc(this.text(spec.heading))}</div>`, 960, 178, { in: spec.start + 0.1, from: 'down' });
      const cx = [1470, 960, 450], ct = 290, cols = ['#0A7E86', '#1B5E8A', '#102A4C'];
      spec.items.forEach((it, i) => {
        const tile = this._addActor(s, `<div class="hv-tile hv-vowel-tile"><i class="hv-card-accent" style="background:${cols[i % 3]}"></i><div class="hv-vowel-glyph" style="transform:translateY(${it.position === 'top' ? 28 : -32}px)"><span class="hv-ga">${esc(it.base)}</span><span class="hv-gb">${esc(it.glyph)}</span></div><div class="hv-vowel-name">${esc(this.text(it.name))}</div></div>`, cx[i], ct + 490, { in: spec.start + 0.12 + i * 0.1, fx: (t) => ({ y: t > it.sayAt - 0.12 && t < it.sayAt + 1.65 ? -14 : 0, s: t > it.sayAt - 0.12 && t < it.sayAt + 1.65 ? 1.07 : 1 }) });
        const gA = tile.el.querySelector('.hv-ga'), gB = tile.el.querySelector('.hv-gb'), card = tile.el.querySelector('.hv-tile');
        this.hooks.push((t) => { const p = pr(t, it.morphAt, 0.3); gA.style.opacity = String(1 - p); gB.style.opacity = String(p); card.classList.toggle('is-active', t > it.sayAt - 0.12 && t < it.sayAt + 1.65); });
        this._addTurnBar(s, it.turnStart, it.turnEnd, 960, 950, spec.turnLabel);
      });
      if (spec.repeatPill) this._addActor(s, `<div class="hv-ask">${esc(this.text(spec.repeatPill.text))}</div>`, 960, 950, { in: spec.repeatPill.in, out: spec.repeatPill.out });
    }

    _build_vocab_cards(s, spec) {
      const html = (spec.heading ? `<div class="hv-head hv-flow-head">${esc(this.text(spec.heading))}</div>` : '') +
        `<div class="hv-vocab-row">${(spec.items || []).map((it, i) =>
          `<button type="button" class="hv-vocab-card" data-idx="${i}" data-say="${it.sayAt || 0}" data-end="${it.activeEnd || 999}">` +
            `<div class="hv-vocab-pedestal"><img src="${esc(it.image)}" alt=""></div>` +
            `<div class="hv-vocab-word">${it.initial ? `<span class="hv-init-pill">${esc(it.initial)}</span><span>${esc(this.text(it.rest || ''))}</span>` : esc(this.text(it.word || ''))}</div>` +
            (it.en ? `<div class="hv-vocab-en">${esc(it.en)}</div>` : '') +
            (it.note ? `<div class="hv-vocab-note">${esc(this.text(it.note))}</div>` : '') +
          `</button>`
        ).join('')}</div>`;
      const wrap = el(s.el, 'div', '', 'width:100%;display:flex;flex-direction:column;align-items:center', html);
      const cards = wrap.querySelectorAll('.hv-vocab-card');
      cards.forEach((b) => {
        b.onclick = (e) => {
          e.stopPropagation();
          const targetAudio = Math.max(0, Number(b.dataset.say) - this._off());
          this.foley.unlock(); this.foley.play('pop');
          if (targetAudio > 0) this.seek(targetAudio);
        };
      });
      this.hooks.push((t) => {
        const anyIn = spec.items.some((it) => it.sayAt && t >= it.sayAt - 0.15 && t < (it.activeEnd || 999));
        cards.forEach((c) => {
          const sa = Number(c.dataset.say), ea = Number(c.dataset.end);
          const act = sa > 0 && t >= sa - 0.15 && t < ea;
          c.classList.toggle('is-active', act);
          c.style.opacity = anyIn && !act ? '0.62' : '1';
        });
      });
    }

    _build_concept_story(s, spec) {
      const wrap = el(s.el, 'div', '', 'width:100%;display:flex;flex-direction:column;align-items:center',
        `<div class="hv-head hv-flow-head">${esc(this.text(spec.heading))}</div>` +
        `<div class="cs-grid">${(spec.beats || []).map((b) =>
          `<div class="cs-beat" data-a="${b.at}" data-b="${b.end}"><img src="${esc(b.image)}" alt=""><h3>${esc(this.text(b.title))}</h3><p>${esc(this.text(b.desc))}</p></div>`
        ).join('')}</div>`
      );
      const beats = wrap.querySelectorAll('.cs-beat');
      this.hooks.push((t) => {
        beats.forEach((b) => {
          const a = Number(b.dataset.a), end = Number(b.dataset.b);
          const p = out(pr(t, a - 0.25, 0.5));
          b.style.opacity = String(Math.max(0.28, p));
          b.classList.toggle('is-active', t >= a - 0.1 && t < end);
        });
      });
    }

    _build_joining_rule(s, spec) {
      this._addActor(s, `<div class="hv-head">${esc(this.text(spec.heading))}</div>`, 1075, 185, { in: spec.headingIn, from: 'down' });
      const tb = 740;
      const tile = (g, w) => `<div class="hv-tile hv-join-tile" style="width:${w}px;height:335px"><div class="hv-join-glyph">${esc(g)}</div></div>`;
      this._addActor(s, tile(spec.beforeLetter, 300), 1600, tb, { in: spec.start + 0.2, out: spec.mergeAt, fx: (t) => ({ x: -150 * io(pr(t, spec.holdAt - 0.1, 0.7)) }) });
      this._addActor(s, tile(spec.alefLetter, 300), 1140, tb, { in: spec.start + 0.35, out: spec.mergeAt });
      this._addActor(s, tile(spec.joinedGlyph, 520), 1290, tb, { in: spec.mergeAt, d: 0.42 });
      this._addActor(s, `<div class="hv-pill">${esc(this.text(spec.holdLabel))}</div>`, 1290, 875, { in: spec.holdLabelAt });
      this._addActor(s, tile(spec.afterLetter, 300), 615, tb, { in: spec.start + 0.45, fx: (t) => { const p = pr(t, spec.noholdAt - 0.1, 1.3); return { x: p < 1 ? 175 * Math.sin(Math.PI * p) : 0 }; } });
      this._addActor(s, `<div class="hv-pill hv-pill-navy">${esc(this.text(spec.noholdLabel))}</div>`, 615, 875, { in: spec.noholdLabelAt });
      if (spec.chars && spec.chars.left) this._addPresenter(s, 'سالم', spec.chars.left.poses, { in: spec.start + 0.15 });
    }

    _build_word_breakdown(s, spec) {
      this._addActor(s, `<div class="hv-head">${esc(this.text(spec.heading))}</div>`, 960, 185, { in: spec.headingIn, from: 'down' });
      this._addActor(s, `<div class="hv-tile hv-door-card"><img src="${esc(spec.image)}" alt="" style="width:${spec.imgWidth}px;max-height:480px;object-fit:contain"></div>`, 480, 855, { in: spec.start + 0.15, from: 'up' });
      this._addActor(s, `<div class="hv-tile hv-word-card"><div class="hv-big-word"><span class="hv-wseg"><span class="hv-teal">${esc(spec.partConnected)}</span><i class="hv-join-bar"></i></span><span class="hv-wseg">${esc(spec.partSeparated)}<i class="hv-sep-bar"></i></span></div></div>`, 1310, 855, { in: spec.wordIn });
      this._addActor(s, `<div class="hv-pill">${esc(this.text(spec.connectedLabel))}</div>`, 1490, 985, { in: spec.connectedLabelAt });
      this._addActor(s, `<div class="hv-pill hv-pill-navy">${esc(this.text(spec.separatedLabel))}</div>`, 1090, 985, { in: spec.separatedLabelAt });
    }

    _build_challenge_review(s, spec) {
      this._addActor(s, `<div class="hv-head">${esc(this.text(spec.heading))}</div>`, 990, 185, { in: spec.headingIn, from: 'down' });
      const cards = spec.cards || [];
      const qx = cards.length === 2 ? [1300, 740] : [1520, 1005, 490];
      cards.forEach((c, i) => {
        const card = this._addActor(s, this._qcardHTML(c), qx[i], 820, { in: spec.start + 0.1 + i * 0.1, fx: (t) => ({ y: t > c.a - 0.15 && t < c.end - 0.25 ? -14 : 0, s: t > c.a - 0.15 && t < c.end - 0.25 ? 1.05 : 1 }) });
        const face = card.el.querySelector('.hv-qcard-face');
        this.hooks.push((t) => face.classList.toggle('is-spotlight', t > c.a - 0.15 && t < c.end - 0.25));
      });
      if (spec.finalPrompt) this._addActor(s, `<div class="hv-card hv-final-prompt"><img src="${esc(spec.finalPromptIcon || 'assets/shared/pencil.webp')}" alt="" style="width:70px"><span>${esc(this.text(spec.finalPrompt))}</span></div>`, 1020, 975, { in: spec.finalPromptAt || spec.start + 1 });
      if (spec.chars && spec.chars.left) this._addPresenter(s, 'سلامة', spec.chars.left.poses, { in: spec.start + 0.15 });
    }

    _build_outro_celebration(s, spec) {
      this._addActor(s, `<div class="hv-card hv-praise">${esc(this.text(spec.praise))}</div>`, 960, 455, { in: spec.praiseAt, d: 0.55 });
      for (let i = 0; i < (spec.lampCount || 3); i++) {
        this._addActor(s, `<div class="hv-lantern-wrap"><div class="hv-lantern-glow"></div><img src="${esc(spec.lampImage || 'assets/shared/lamp-done.webp')}" alt="" style="width:146px;display:block;position:relative"></div>`, 760 + i * 200, 755, { in: spec.praiseAt + 0.35 + i * 0.22, idle: 'sway', from: 'down' });
      }
      if (spec.mascotImage) {
        this._addActor(s, '<div class="hv-contact-shadow" style="width:180px;height:28px"></div>', 960, 1020, { in: spec.praiseAt + 0.2, from: 'fade' });
        this._addActor(s, `<img src="${esc(spec.mascotImage)}" alt="" class="hv-hero-cutout" style="width:228px;display:block">`, 960, 1012, { in: spec.praiseAt + 0.2, jump: 34, cls: 'hv-scenic' });
      }
      if (spec.chars && spec.chars.left) this._addGrounded(s, 360, 1004, 540, spec.chars.left.poses, { in: spec.praiseAt - 0.3 });
      if (spec.chars && spec.chars.right) this._addGrounded(s, 1560, 1004, 540, spec.chars.right.poses, { in: spec.praiseAt - 0.2 });
    }

    _attachBackdrop(s, spec) {
      const bd = spec && spec.backdrop;
      if (!bd || !bd.src) return;
      s.el.classList.add('has-backdrop');
      const scrimCls = bd.scrim === 'light' ? 'is-light' : bd.scrim === 'warm' ? 'is-warm' : '';
      const wrap = document.createElement('div');
      wrap.className = 'hv-bg-backdrop';
      wrap.innerHTML = `<img src="${esc(bd.src)}" alt="" class="hv-bg-backdrop-img"><div class="hv-bg-scrim ${scrimCls}"></div>`;
      s.el.insertBefore(wrap, s.el.firstChild);
      const img = wrap.querySelector('.hv-bg-backdrop-img');
      const dirSign = bd.pan === 'left' ? -1 : bd.pan === 'right' ? 1 : 0;
      const zFrom = bd.zoomFrom || 1.02;
      const zTo = bd.zoomTo || 1.10;
      this.hooks.push((t) => {
        if (this.wcag) { img.style.transform = 'none'; return; }
        const p = io(pr(t, spec.start, Math.max(1, spec.end - spec.start)));
        const z = mix(zFrom, zTo, p);
        const px = dirSign * mix(-20, 20, p);
        const py = mix(6, -8, p);
        img.style.transform = `translate(${px}px,${py}px) scale(${z})`;
      });
    }

    _attachHotspots(s, spec) {
      const hs = spec && spec.hotspots;
      if (!Array.isArray(hs) || !hs.length) return;
      const layer = el(s.el, 'div', 'hv-hotspots');
      const pop = el(layer, 'div', 'hv-hs-pop');
      pop.hidden = true;
      let resumedAfterPop = false;
      const closePop = () => {
        pop.hidden = true;
        if (resumedAfterPop) { resumedAfterPop = false; this.play(); }
      };
      const pins = hs.map((h) => {
        const b = el(layer, 'button', 'hv-hs', `left:${h.x}%;top:${h.y}%`,
          `<i class="hv-hs-dot"></i><span class="hv-hs-lbl">${esc(this.text(h.label || h.title || ''))}</span>`
        );
        b.type = 'button';
        b.onclick = (e) => {
          e.stopPropagation();
          this.foley.unlock(); this.foley.play('pop');
          b.classList.add('is-visited');
          const wasPlaying = this.playing;
          if (this.stageWrap.clientWidth < 680 && !document.fullscreenElement) {
            this.openHotspotModal(h, wasPlaying);
            return;
          }
          if (wasPlaying) { this.pause(); resumedAfterPop = true; }
          const popLeft = Math.min(72, Math.max(14, Number(h.x) || 50));
          const popTop = Number(h.y) > 58 ? Math.max(14, Number(h.y) - 24) : Math.min(68, Number(h.y) + 12);
          pop.style.left = popLeft + '%';
          pop.style.top = popTop + '%';
          pop.style.transform = 'translateX(-50%)';
          pop.innerHTML = `<div class="hv-hs-pop-top"><strong>${esc(this.text(h.title || h.label || ''))}</strong><button type="button" class="hv-hs-close" aria-label="إغلاق">×</button></div><p>${esc(this.text(h.detail || ''))}</p>`;
          pop.hidden = false;
          pop.querySelector('.hv-hs-close').onclick = (ev) => { ev.stopPropagation(); closePop(); };
        };
        return { el: b, at: h.at != null ? h.at : spec.start, end: h.end != null ? h.end : spec.end };
      });
      this.hooks.push((t) => {
        pins.forEach((pin) => {
          const on = t >= pin.at - 0.15 && t < pin.end;
          pin.el.style.opacity = on ? '1' : '0';
          pin.el.style.pointerEvents = on ? 'auto' : 'none';
        });
        if (t < spec.start - 0.2 || t > spec.end + 0.2) pop.hidden = true;
      });
    }

    _build_story_scene(s, spec) {
      const frame = el(s.el, 'div', 'hv-story-frame', '',
        `<img src="${esc(spec.image)}" alt="" class="hv-story-img">` +
        `<div class="hv-story-vignette"></div>` +
        (spec.heading ? `<div class="hv-story-topcard">${esc(this.text(spec.heading))}</div>` : '') +
        (spec.badge ? `<div class="hv-story-badge">${esc(this.text(spec.badge))}</div>` : '')
      );
      const img = frame.querySelector('.hv-story-img');
      if (spec.motionClip) {
        attachMotionClip(frame, spec.motionClip, img);
      }
      const dirSign = spec.pan === 'left' ? -1 : spec.pan === 'right' ? 1 : 0;
      const zFrom = spec.zoomFrom || 1.02;
      const zTo = spec.zoomTo || 1.11;
      this.hooks.push((t) => {
        if (this.wcag) { img.style.transform = 'none'; return; }
        const p = io(pr(t, spec.start, Math.max(1, spec.end - spec.start)));
        const z = mix(zFrom, zTo, p);
        const px = dirSign * mix(-22, 22, p);
        const py = mix(6, -10, p);
        img.style.transform = `translate(${px}px,${py}px) scale(${z})`;
      });
      if (spec.presenter) {
        this._addPresenter(s, spec.presenter.name || 'سلامة', spec.presenter.poses, { in: spec.start + 0.2 });
      }
      this._attachHotspots(s, spec);
    }

    _build_cinema_story(s, spec) {
      const stage = el(s.el, 'div', 'hv-cinema-stage');
      const shots = (spec.shots || []).map((sh) => {
        const box = el(stage, 'div', 'hv-cshot', 'opacity:0');
        const img = document.createElement('img');
        img.src = sh.image; img.alt = ''; img.className = 'hv-cshot-img';
        box.appendChild(img);
        let vid = null;
        if (sh.clip) {
          vid = document.createElement('video');
          vid.src = sh.clip; vid.muted = true; vid.playsInline = true; vid.loop = true; vid.preload = 'auto';
          vid.setAttribute('muted', ''); vid.setAttribute('playsinline', '');
          vid.className = 'hv-cshot-vid';
          vid.style.opacity = '0';
          vid.addEventListener('canplay', () => { if (!this.wcag) vid.style.opacity = '1'; });
          vid.addEventListener('error', () => { vid.remove(); vid = null; });
          box.appendChild(vid);
        }
        return { spec: sh, el: box, img, getVid: () => vid };
      });
      el(stage, 'div', 'hv-story-vignette');
      const spkEl = el(stage, 'div', 'hv-spk-pill', 'opacity:0', '<span class="hv-eq"><i></i><i></i><i></i><i></i></span><span class="hv-spk-name"></span>');
      const spkName = spkEl.querySelector('.hv-spk-name');
      const spkBars = spkEl.querySelectorAll('.hv-eq i');
      const callEl = el(stage, 'div', 'hv-cshot-callout', 'opacity:0');
      this.hooks.push((t) => {
        const vl = this.voiceLevel(t);
        let activeShot = null;
        shots.forEach((sh) => {
          const a = sh.spec.start, b = sh.spec.end;
          const fadeIn = sh.spec.first ? 1 : sm(pr(t, a - 0.18, 0.36));
          const fadeOut = sh.spec.last ? 1 : (1 - sm(pr(t, b - 0.18, 0.36)));
          const op = cl(fadeIn * fadeOut);
          sh.el.style.opacity = String(op);
          sh.el.style.visibility = op > 0.01 ? '' : 'hidden';
          const isAct = t >= a - 0.18 && t < b + 0.1;
          if (isAct) activeShot = sh.spec;
          const v = sh.getVid();
          if (v) {
            if (isAct && this.playing && !this.wcag) {
              v.playbackRate = this.playbackRate || 1;
              if (v.paused) v.play().catch(() => {});
            } else if (!v.paused) {
              v.pause();
            }
          }
          if (!this.wcag && op > 0.01) {
            const p = io(pr(t, a, Math.max(0.8, b - a)));
            const z = mix(sh.spec.zoomFrom || 1.02, sh.spec.zoomTo || 1.09, p);
            const dir = sh.spec.pan === 'left' ? -1 : sh.spec.pan === 'right' ? 1 : 0;
            const px = dir * mix(-18, 18, p);
            const py = mix(4, -6, p);
            sh.img.style.transform = `translate(${px}px,${py}px) scale(${z})`;
          } else if (this.wcag) {
            sh.img.style.transform = 'none';
          }
        });
        if (activeShot && activeShot.speaker) {
          spkEl.style.opacity = '1';
          spkEl.classList.toggle('is-boy', activeShot.speakerRole === 'rashid');
          spkEl.classList.toggle('is-elder', activeShot.speakerRole !== 'rashid');
          spkName.textContent = this.text(activeShot.speaker);
          spkBars.forEach((bi, idx) => { bi.style.transform = `scaleY(${Math.max(0.2, Math.min(1, vl * 1.25 * (0.55 + 0.45 * Math.sin(t * (13 + idx * 2) + idx))))})`; });
        } else {
          spkEl.style.opacity = '0';
        }
        if (activeShot && activeShot.callout) {
          callEl.textContent = this.text(activeShot.callout);
          callEl.style.opacity = '1';
        } else {
          callEl.style.opacity = '0';
        }
      });
      this._attachHotspots(s, spec);
    }

    _build_editorial_hook(s, spec) {
      this._attachBackdrop(s, spec);
      if (spec.art && spec.art.src) {
        const wrap = el(s.el, 'div', 'hv-hook-split', '',
          `<div class="hv-hook-copy">` +
            `<div class="eh-kicker">${esc(this.text(spec.kicker))}</div>` +
            `<h2 class="eh-headline">${esc(this.text(spec.headline))}</h2>` +
            `<div class="eh-subline">${esc(this.text(spec.subline))}</div>` +
            (spec.chips ? `<div class="qh-vocab-row" style="justify-content:flex-start">${spec.chips.map((c) => `<span class="eh-tag eh-tag-teal">${esc(this.text(c))}</span>`).join('')}</div>` : '') +
          `</div>` +
          `<div class="hv-inline-art hv-hook-art"><img src="${esc(spec.art.src)}" alt=""></div>`
        );
        const img = wrap.querySelector('.hv-inline-art img');
        if (spec.art.motionClip) attachMotionClip(wrap.querySelector('.hv-inline-art'), spec.art.motionClip, img);
        this.hooks.push((t) => {
          if (this.wcag) { img.style.transform = 'none'; return; }
          const p = io(pr(t, spec.start, Math.max(1, spec.end - spec.start)));
          img.style.transform = `scale(${mix(1.01, 1.09, p)}) translateX(${mix(-10, 10, p)}px)`;
        });
        this._attachHotspots(s, spec);
        return;
      }
      if (spec.backdrop && !spec.leftCard) {
        const glass = el(s.el, 'div', 'eh-hero-glass', '',
          `<div class="eh-kicker">${esc(this.text(spec.kicker))}</div>` +
          `<h2 class="eh-headline">${esc(this.text(spec.headline))}</h2>` +
          `<div class="eh-subline">${esc(this.text(spec.subline))}</div>` +
          (spec.chips ? `<div class="qh-vocab-row" style="justify-content:center">${spec.chips.map((c) => `<span class="eh-tag eh-tag-teal">${esc(this.text(c))}</span>`).join('')}</div>` : '')
        );
        this.hooks.push((t) => {
          const p = out(pr(t, spec.start + 0.15, 0.7));
          glass.style.opacity = String(p);
          glass.style.transform = `translateY(${(1 - p) * 22}px)`;
        });
        this._attachHotspots(s, spec);
        return;
      }
      const wrap = el(s.el, 'div', 'eh-wrap', '',
        `<div class="eh-kicker">${esc(this.text(spec.kicker))}</div>` +
        `<h2 class="eh-headline">${esc(this.text(spec.headline))}</h2>` +
        `<div class="eh-subline">${esc(this.text(spec.subline))}</div>` +
        `<div class="eh-grid">` +
          `<div class="eh-card"><div class="eh-card-title">${esc(this.text(spec.leftCard.title))}</div><ul class="eh-list">${spec.leftCard.items.map((x) => `<li>${esc(this.text(x))}</li>`).join('')}</ul><span class="eh-tag">${esc(this.text(spec.leftCard.tag))}</span></div>` +
          `<div class="eh-vs">${this._dir() === 'ltr' ? 'VS' : 'مقابل'}</div>` +
          `<div class="eh-card"><div class="eh-card-title">${esc(this.text(spec.rightCard.title))}</div><ul class="eh-list">${spec.rightCard.items.map((x) => `<li>${esc(this.text(x))}</li>`).join('')}</ul><span class="eh-tag eh-tag-teal">${esc(this.text(spec.rightCard.tag))}</span></div>` +
        `</div>`
      );
      const cards = wrap.querySelectorAll('.eh-card');
      this.hooks.push((t) => cards.forEach((c, i) => { const p = out(pr(t, spec.start + 1.0 + i * 1.4, 0.6)); c.style.opacity = String(p); c.style.transform = `translateY(${(1 - p) * 24}px)`; }));
      this._attachHotspots(s, spec);
    }

    _build_syntax_rhetoric_lab(s, spec) {
      this._attachBackdrop(s, spec);
      const wrap = el(s.el, 'div', 'lx-wrap', '',
        `<div class="hv-head hv-flow-head">${esc(this.text(spec.heading))}</div>` +
        `<div class="lx-stage">` +
          `<svg class="lx-arcs" viewBox="0 0 1400 300" aria-hidden="true"><path class="lx-ar" d="M700 62 C700 150 1050 105 1050 218" fill="none" stroke="#2CC0C9" stroke-width="5" stroke-dasharray="560" stroke-dashoffset="560"/><path class="lx-al" d="M700 62 C700 150 350 105 350 218" fill="none" stroke="#2CC0C9" stroke-width="5" stroke-dasharray="560" stroke-dashoffset="560"/></svg>` +
          `<button type="button" class="lx-root" data-note="${esc(this.text(spec.root.note || ''))}"><span class="lx-root-label">${esc(this.text(spec.root.label))}</span><strong class="lx-root-letters">${esc(spec.root.letters)}</strong></button>` +
          `<div class="lx-branches">${spec.branches.map((b) => `<button type="button" class="lx-branch" data-at="${b.revealAt}" data-ha="${b.highlightAt != null ? b.highlightAt : ''}" data-he="${b.highlightEnd != null ? b.highlightEnd : ''}" data-note="${esc(this.text(b.note || ''))}"><span class="lx-src">${esc(this.text(b.source))}</span><strong class="lx-word">${esc(this.text(b.word))}</strong><span class="lx-ex">${esc(this.text(b.example))}</span></button>`).join('')}</div>` +
          `<div class="lx-synth"><span>${esc(this.text(spec.synthesis.parts[0]))}</span><em class="lx-op">+</em><span>${esc(this.text(spec.synthesis.parts[1]))}</span><em class="lx-op">=</em><strong class="lx-res">${esc(this.text(spec.synthesis.result))}</strong></div>` +
          `<div class="lx-note-bar">${esc(this.text(spec.hint || ''))}</div>` +
        `</div>`
      );
      const ar = wrap.querySelector('.lx-ar'), al = wrap.querySelector('.lx-al'), bs = wrap.querySelectorAll('.lx-branch'), sy = wrap.querySelector('.lx-synth'), nb = wrap.querySelector('.lx-note-bar');
      wrap.querySelectorAll('.lx-root, .lx-branch').forEach((b) => { b.onclick = (e) => { e.stopPropagation(); if (b.dataset.note) { nb.textContent = b.dataset.note; nb.classList.add('is-active'); this.foley.unlock(); this.foley.play('pop'); } }; });
      this.hooks.push((t) => {
        ar.setAttribute('stroke-dashoffset', String(560 * (1 - out(pr(t, spec.start + 1.4, 0.85)))));
        al.setAttribute('stroke-dashoffset', String(560 * (1 - out(pr(t, spec.start + 3.2, 0.85)))));
        let anySpot = false;
        bs.forEach((b) => {
          const p = out(pr(t, Number(b.dataset.at), 0.55));
          b.style.opacity = String(p);
          b.style.transform = `translateY(${(1 - p) * 20}px)`;
          const ha = b.dataset.ha !== '' ? Number(b.dataset.ha) : null;
          const he = b.dataset.he !== '' ? Number(b.dataset.he) : null;
          const isS = ha != null && he != null && t >= ha && t < he;
          if (isS) anySpot = true;
          b.classList.toggle('is-spot', isS);
        });
        bs.forEach((b) => b.classList.toggle('is-dim', anySpot && !b.classList.contains('is-spot')));
        sy.style.opacity = String(out(pr(t, spec.synthesis.revealAt, 0.6)));
        const sha = spec.synthesis.highlightAt, she = spec.synthesis.highlightEnd;
        sy.classList.toggle('is-spot', sha != null && she != null && t >= sha && t < she);
      });
      this._attachHotspots(s, spec);
    }

    _build_compare_matrix(s, spec) {
      this._attachBackdrop(s, spec);
      const wrap = el(s.el, 'div', 'mx-wrap', '',
        `<div class="hv-head hv-flow-head">${esc(this.text(spec.heading))}</div>` +
        `<div class="mx-table"><div class="mx-row mx-head">${spec.columns.map((c) => `<div>${esc(this.text(c))}</div>`).join('')}</div>` +
        spec.rows.map((r) => `<div class="mx-row mx-body" data-at="${r.revealAt}" data-ha="${r.highlightAt != null ? r.highlightAt : ''}" data-he="${r.highlightEnd != null ? r.highlightEnd : ''}" style="--row-accent:${r.accent || '#0A7E86'}"><div class="mx-name"><i class="mx-dot"></i><span>${esc(this.text(r.name))}</span></div><div>${esc(this.text(r.who))}</div><div>${esc(this.text(r.effect))}</div></div>`).join('') +
        `</div>`
      );
      const rows = wrap.querySelectorAll('.mx-body');
      this.hooks.push((t) => {
        let anySpot = false;
        rows.forEach((r) => {
          const p = out(pr(t, Number(r.dataset.at), 0.5));
          r.style.opacity = String(p);
          r.style.transform = `translateX(${(1 - p) * 22}px)`;
          const ha = r.dataset.ha !== '' ? Number(r.dataset.ha) : null;
          const he = r.dataset.he !== '' ? Number(r.dataset.he) : null;
          const isS = ha != null && he != null && t >= ha && t < he;
          if (isS) anySpot = true;
          r.classList.toggle('is-spot', isS);
        });
        rows.forEach((r) => r.classList.toggle('is-dim', anySpot && !r.classList.contains('is-spot')));
      });
      this._attachHotspots(s, spec);
    }

    _build_interactive_map_timeline(s, spec) {
      this._attachBackdrop(s, spec);
      const hasMap = Array.isArray(spec.hubs) && spec.hubs.length > 0;
      const mapHtml = hasMap
        ? `<div class="mp-map-card"><svg viewBox="0 0 880 390" class="mp-svg"><path d="M90 340 L160 280 L255 268 L345 256 L455 246 L555 208 L645 148 L725 118 L790 155 L750 280 L675 342 L90 342 Z" fill="rgba(44,192,201,0.12)" stroke="rgba(44,192,201,0.52)" stroke-width="3"/><path d="M675 248 Q560 218 440 268" fill="none" stroke="#2CC0C9" stroke-width="3.5" stroke-dasharray="10 8"/><path d="M440 268 Q330 170 230 118" fill="none" stroke="#2CC0C9" stroke-width="3.5" stroke-dasharray="10 8"/>${spec.hubs.map((h) => `<g class="mp-hub" data-hub="${h.id}" transform="translate(${h.x} ${h.y})"><circle class="mp-ring" r="24" fill="none" stroke="#2CC0C9" stroke-width="2.5" opacity="0.5"/><circle r="10" fill="#2CC0C9" stroke="#fff" stroke-width="3"/><text y="-32" text-anchor="middle" class="mp-label">${esc(h.name)}</text></g>`).join('')}</svg></div>`
        : '';
      const wrap = el(s.el, 'div', 'mp-wrap', '',
        `<div class="hv-head hv-flow-head">${esc(this.text(spec.heading))}</div>` +
        `<div class="mp-main ${hasMap ? '' : 'is-journey'}">${mapHtml}<div class="mp-callout"><span class="mp-yr"></span><h3 class="mp-ctitle"></h3><p class="mp-cdesc"></p><span class="mp-hint">${esc(this.text(spec.hint || ''))}</span></div></div>` +
        `<div class="mp-timeline"><div class="mp-tl-line"></div>${spec.milestones.map((m, i) => `<button type="button" class="mp-node" data-idx="${i}"><i class="mp-ndot"></i><strong>${esc(m.year)}</strong><span>${esc(this.text(m.title))}</span></button>`).join('')}</div>`
      );
      const yr = wrap.querySelector('.mp-yr'), ti = wrap.querySelector('.mp-ctitle'), ds = wrap.querySelector('.mp-cdesc');
      const nodes = wrap.querySelectorAll('.mp-node'), hubs = wrap.querySelectorAll('.mp-hub');
      nodes.forEach((b) => { b.onclick = (e) => { e.stopPropagation(); this.foley.unlock(); this.foley.play('pop'); this.seek(spec.milestones[Number(b.dataset.idx)].at - this._off() + 0.3); }; });
      this.hooks.push((t) => {
        let act = 0; spec.milestones.forEach((m, i) => { if (t >= m.at - 0.1) act = i; });
        const cur = spec.milestones[act];
        yr.textContent = cur.year; ti.textContent = this.text(cur.title); ds.textContent = this.text(cur.detail);
        nodes.forEach((n, i) => n.classList.toggle('is-active', i === act));
        hubs.forEach((h) => h.classList.toggle('is-active', h.dataset.hub === cur.hub));
      });
      this._attachHotspots(s, spec);
    }

    _build_quran_hadith_stage(s, spec) {
      this._attachBackdrop(s, spec);
      const wrap = el(s.el, 'div', 'qh-wrap', '',
        `<div class="hv-head hv-flow-head">${esc(this.text(spec.heading))}</div>` +
        `<div class="qh-card">` +
          `<div class="qh-meta"><span>${esc(spec.kind || 'آية كريمة')}</span>${spec.humanRecitationSlot ? `<span class="qh-slot">موضع تلاوة بشرية معتمدة</span>` : ''}</div>` +
          `<div class="qh-verse">${esc(spec.text)}</div>` +
          `<div class="qh-ref">${esc(spec.reference || '')}</div>` +
        `</div>` +
        (spec.vocab && spec.vocab.length ? `<div class="qh-vocab-row">${spec.vocab.map((v) => `<button type="button" class="qh-chip" data-m="${esc(v.meaning)}">${esc(v.word)}</button>`).join('')}</div><div class="qh-meaning">انقر على أي مفردة أعلاه لعرض معناها.</div>` : '') +
        (spec.guidance && spec.guidance.length ? `<div class="qh-guides">${spec.guidance.map((g) => `<div class="qh-guide">${esc(this.text(g))}</div>`).join('')}</div>` : '')
      );
      const chips = wrap.querySelectorAll('.qh-chip');
      const mEl = wrap.querySelector('.qh-meaning');
      chips.forEach((c) => {
        c.onclick = (e) => {
          e.stopPropagation();
          chips.forEach((x) => x.classList.remove('is-active'));
          c.classList.add('is-active');
          if (mEl) mEl.textContent = c.textContent + ': ' + c.dataset.m;
          this.foley.unlock(); this.foley.play('pop');
        };
      });
    }

    _build_principle_synthesis(s, spec) {
      this._attachBackdrop(s, spec);
      const wrap = el(s.el, 'div', 'ps-wrap', '',
        `<blockquote class="ps-quote">${esc(this.text(spec.quote))}</blockquote>` +
        `<div class="ps-pillars">${spec.pillars.map((p) => `<div class="ps-pillar" data-at="${p.at}" data-ha="${p.highlightAt != null ? p.highlightAt : ''}" data-he="${p.highlightEnd != null ? p.highlightEnd : ''}"><span class="ps-pnum">${esc(p.num)}</span><h3>${esc(this.text(p.title))}</h3><p>${esc(this.text(p.desc))}</p></div>`).join('')}</div>`
      );
      const ps = wrap.querySelectorAll('.ps-pillar');
      this.hooks.push((t) => ps.forEach((p) => {
        const v = out(pr(t, Number(p.dataset.at), 0.55));
        p.style.opacity = String(v);
        p.style.transform = `translateY(${(1 - v) * 24}px)`;
        const ha = p.dataset.ha !== '' ? Number(p.dataset.ha) : null;
        const he = p.dataset.he !== '' ? Number(p.dataset.he) : null;
        p.classList.toggle('is-spot', ha != null && he != null && t >= ha && t < he);
      }));
      this._attachHotspots(s, spec);
    }

    /* -------- Overlays -------- */
    _syncOverlayClass() {
      const any = this.taskOpen || this.chOpen || this.traceOpen || this.pulseOpen || this.hsModalOpen || this.vocabOpen;
      if (this.stageWrap) this.stageWrap.classList.toggle('is-overlay-open', any);
    }

    closeOverlay(resume) {
      this.stopQaAudio();
      this.taskOpen = false; this.chOpen = false; this.traceOpen = false; this.pulseOpen = false; this.hsModalOpen = false; this.vocabOpen = false;
      this.overlay.hidden = true; this.overlay.innerHTML = '';
      this._syncOverlayClass();
      if (resume) this.play();
      this.onStateChange(this.getState());
    }

    openVocabCard(entry) {
      if (!entry) return;
      const isEn = this._dir() === 'ltr';
      if (!this.vocabOpen) this.vocabWasPlaying = this.playing;
      this.stopQaAudio();
      this.pause();
      this.vocabOpen = true;
      this.overlay.hidden = false;
      this._syncOverlayClass();
      const sayId = 'v_' + entry.id;
      const sayBtn = entry.audioFile
        ? `<button type="button" class="hv-say-btn" data-say-src="${esc(entry.audioFile)}" data-say-id="${esc(sayId)}" aria-label="${isEn ? 'Listen' : 'استمع للكلمة'}" title="${isEn ? 'Listen' : 'استمع للكلمة'}">${SVG_SPEAKER}</button>`
        : '';
      const sylHtml = entry.syllables ? `<span class="hv-vocab-syl">${esc(entry.syllables)}</span>` : '';
      const cueHtml = entry.simple ? `<div class="hv-vocab-cue">${isEn ? 'Simple cue: ' : 'بمعنى قريب: '}${esc(entry.simple)}</div>` : '';
      const enHtml = (!isEn && entry.en) ? `<div class="hv-vocab-en">${esc(entry.en)}</div>` : '';
      this.overlay.innerHTML =
        `<div class="hv-dialog hv-vocab-dialog" dir="${this._dir()}">` +
          `<div class="hv-vocab-top"><div><span class="hv-pulse-badge">${isEn ? 'Word Helper' : 'بطاقة الكلمة'}</span><div class="hv-vocab-word">${esc(this.text(entry.word))}</div>${sylHtml}</div>${sayBtn}</div>` +
          `<p class="hv-vocab-mean">${esc(this.text(entry.meaning || ''))}</p>` +
          cueHtml + enHtml +
          `<div class="hv-dfoot">` +
            (entry.audioFile ? `<button type="button" class="hv-btn hv-btn-ghost" data-a="listen">${isEn ? 'Listen' : 'استمع للنطق'}</button>` : '<span></span>') +
            `<button type="button" class="hv-btn hv-btn-primary" data-a="go">${isEn ? 'Continue' : 'متابعة الدرس'}</button>` +
          `</div>` +
        `</div>`;
      const sb = this.overlay.querySelector('[data-say-src]');
      if (sb) sb.onclick = () => this.playQaAudio(sb.dataset.saySrc, sb.dataset.sayId);
      const lb = this.overlay.querySelector('[data-a="listen"]');
      if (lb && entry.audioFile) lb.onclick = () => this.playQaAudio(entry.audioFile, sayId);
      this.overlay.querySelector('[data-a="go"]').onclick = () => this.closeOverlay(this.vocabWasPlaying);
      if (entry.audioFile) this.playQaAudio(entry.audioFile, sayId);
      this.onStateChange(this.getState());
    }

    openHotspotModal(h, resumeOnClose) {
      if (!h) return;
      this.pause(); this.hsModalOpen = true;
      this.overlay.hidden = false; this._syncOverlayClass();
      this.overlay.innerHTML =
        `<div class="hv-dialog hv-pulse-dialog" dir="${this._dir()}">` +
          `<div class="hv-dtop"><div><span class="hv-pulse-badge">${esc(this.text(h.label || (this._dir() === 'ltr' ? 'Insight' : 'بطاقة تفاعلية')))}</span><h3>${esc(this.text(h.title || h.label || ''))}</h3></div></div>` +
          `<p style="font-size:15px;line-height:1.75;color:#102A4C;margin-bottom:14px">${esc(this.text(h.detail || ''))}</p>` +
          `<div class="hv-dfoot"><span></span><button type="button" class="hv-btn hv-btn-primary" data-a="go">${this._dir() === 'ltr' ? 'Continue' : 'متابعة الدرس'}</button></div>` +
        `</div>`;
      this.overlay.querySelector('[data-a="go"]').onclick = () => this.closeOverlay(!!resumeOnClose);
      this.onStateChange(this.getState());
    }

    openPulsePoll(poll) {
      if (!poll) return;
      this.pause(); this.pulseOpen = true; this.pulsePoll = poll; this.pulsePick = undefined;
      this.overlay.hidden = false; this._syncOverlayClass(); this._renderPulsePoll(); this.onStateChange(this.getState());
    }
    _renderPulsePoll() {
      const p = this.pulsePoll;
      if (!p) return;
      const done = this.pulsePick !== undefined;
      const ok = done && this.pulsePick === p.correct;
      this.overlay.innerHTML =
        `<div class="hv-dialog hv-pulse-dialog" dir="${this._dir()}">` +
          `<div class="hv-dtop"><div><span class="hv-pulse-badge">${esc(p.title || (this._dir() === 'ltr' ? 'Quick Pulse Check' : 'توقّف تفاعلي سريع'))}</span><h3>${esc(this.text(p.question))}</h3></div></div>` +
          `<div class="tk-cats" style="margin-bottom:12px">${(p.options || []).map((o, i) => `<button type="button" class="tk-cat ${done ? (i === p.correct ? 'is-correct' : i === this.pulsePick ? 'is-wrong' : '') : ''}" data-po="${i}" ${done ? 'disabled' : ''}>${esc(this.text(o))}</button>`).join('')}</div>` +
          (done ? `<div class="tk-why ${ok ? 'is-ok' : 'is-bad'}">${esc(this.text(p.explain || ''))}</div>` : '') +
          `<div class="hv-dfoot">${!done ? `<button type="button" class="hv-btn hv-btn-ghost" data-a="skip">${this._dir() === 'ltr' ? 'Skip' : 'تخطّي الآن'}</button>` : '<span></span>'}<button type="button" class="hv-btn hv-btn-primary" data-a="go">${this._dir() === 'ltr' ? 'Continue Lesson' : 'متابعة الدرس'}</button></div>` +
        `</div>`;
      this.overlay.querySelectorAll('[data-po]').forEach((b) => {
        b.onclick = () => {
          this.pulsePick = Number(b.dataset.po);
          this.foley.play(this.pulsePick === p.correct ? 'spark' : 'pop');
          this._renderPulsePoll();
        };
      });
      const sk = this.overlay.querySelector('[data-a="skip"]'); if (sk) sk.onclick = () => this.closeOverlay(true);
      this.overlay.querySelector('[data-a="go"]').onclick = () => this.closeOverlay(true);
    }

    openTracePad() {
      this.pause(); this.traceOpen = true; this.overlay.hidden = false; this._syncOverlayClass();
      this.overlay.innerHTML =
        `<div class="hv-dialog"><div class="hv-dtop"><div><h3>تدرّب على كتابة حرف الألف</h3><p>اسحب بإصبعك أو بالماوس من النقطة العلوية نزولًا إلى خط الأساس</p></div><span class="hv-score">تفاعل يدوي</span></div>` +
        `<div class="trace-pad-wrap"><canvas class="trace-canvas" id="hvTraceCanvas" width="460" height="360"></canvas><div class="trace-status" id="hvTraceStatus">ابدأ من النقطة الخضراء في الأعلى.</div></div>` +
        `<div class="hv-dfoot"><button type="button" class="hv-btn hv-btn-ghost" data-a="clr">مسح وإعادة</button><button type="button" class="hv-btn hv-btn-primary" data-a="go">إغلاق والمتابعة</button></div></div>`;
      const cv = this.overlay.querySelector('#hvTraceCanvas'), st = this.overlay.querySelector('#hvTraceStatus');
      const ctx = cv.getContext('2d');
      const drawGuide = () => {
        ctx.clearRect(0, 0, cv.width, cv.height);
        // 3 calligraphic lines
        [70, 180, 290].forEach((y, i) => { ctx.beginPath(); ctx.setLineDash(i === 2 ? [] : [8, 8]); ctx.strokeStyle = i === 2 ? '#0A7E86' : '#C5D5E2'; ctx.lineWidth = i === 2 ? 4 : 2; ctx.moveTo(30, y); ctx.lineTo(430, y); ctx.stroke(); });
        ctx.setLineDash([10, 10]); ctx.strokeStyle = '#9BB8CC'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(230, 74); ctx.lineTo(230, 286); ctx.stroke();
        ctx.setLineDash([]); ctx.fillStyle = '#0A7E86'; ctx.beginPath(); ctx.arc(230, 74, 11, 0, Math.PI * 2); ctx.fill();
      };
      drawGuide();
      let drawing = false, pts = [];
      const pos = (e) => { const r = cv.getBoundingClientRect(); const sx = cv.width / r.width, sy = cv.height / r.height; return { x: (e.clientX - r.left) * sx, y: (e.clientY - r.top) * sy }; };
      cv.onpointerdown = (e) => { drawing = true; pts = [pos(e)]; cv.setPointerCapture(e.pointerId); ctx.beginPath(); ctx.strokeStyle = '#102A4C'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.moveTo(pts[0].x, pts[0].y); };
      cv.onpointermove = (e) => { if (!drawing) return; const p = pos(e); pts.push(p); ctx.lineTo(p.x, p.y); ctx.stroke(); };
      cv.onpointerup = () => {
        if (!drawing) return; drawing = false;
        if (pts.length < 4) return;
        const startY = pts[0].y, endY = pts[pts.length - 1].y;
        const avgX = pts.reduce((a, p) => a + Math.abs(p.x - 230), 0) / pts.length;
        if (endY - startY > 140 && avgX < 55) {
          st.className = 'trace-status is-ok'; st.textContent = 'أحسنت! كتبت الألف مستقيمًا من الأعلى إلى الأساس.'; this.foley.play('spark');
        } else if (endY < startY - 40) {
          st.className = 'trace-status is-warn'; st.textContent = 'جرّب أن تبدأ من الأعلى وتنزل إلى الأسفل.'; this.foley.play('pop');
        } else {
          st.className = 'trace-status is-warn'; st.textContent = 'اقتربت! امدّد الخط مستقيمًا حتى خط الأساس.'; this.foley.play('pop');
        }
      };
      this.overlay.querySelector('[data-a="clr"]').onclick = () => { drawGuide(); st.className = 'trace-status'; st.textContent = 'ابدأ من النقطة الخضراء في الأعلى.'; };
      this.overlay.querySelector('[data-a="go"]').onclick = () => this.closeOverlay(true);
      this.onStateChange(this.getState());
    }

    openTask() {
      this.openChallenge();
    }
    _renderTask() {
      const task = (this.sb.scenes || []).find((x) => x.activeTask).activeTask;
      const isCls = this.mode === 'classroom'; let okC = 0;
      const items = task.items.map((it) => {
        const ch = this.taskRevealed ? it.answer : this.taskPicks[it.id];
        const done = ch !== undefined, ok = done && ch === it.answer; if (ok) okC++;
        return `<div class="tk-item"><div class="tk-text">${esc(this.text(it.text))}</div><div class="tk-cats">${task.categories.map((c) => `<button type="button" class="tk-cat ${done ? (c.id === it.answer ? 'is-correct' : c.id === ch ? 'is-wrong' : '') : ''}" data-i="${it.id}" data-c="${c.id}" ${!isCls && done ? 'disabled' : ''}>${esc(c.label)}</button>`).join('')}</div>${done ? `<div class="tk-why ${ok ? 'is-ok' : 'is-bad'}">${esc(this.text(it.why))}</div>` : ''}</div>`;
      }).join('');
      this.overlay.innerHTML = `<div class="hv-dialog" dir="${this._dir()}"><div class="hv-dtop"><div><h3>${esc(this.text(task.title))}</h3><p>${esc(this.text(task.prompt))}</p></div><span class="hv-score">${isCls ? (this._dir() === 'ltr' ? 'Classroom' : 'وضع الصف') : okC + '/' + task.items.length}</span></div><div class="tk-list">${items}</div><div class="hv-dfoot">${isCls ? `<button type="button" class="hv-btn hv-btn-ghost" data-a="rev">${this.taskRevealed ? 'إخفاء' : 'اكشف الإجابات'}</button>` : `<button type="button" class="hv-btn hv-btn-ghost" data-a="rst">${this._dir() === 'ltr' ? 'Reset' : 'إعادة'}</button>`}<button type="button" class="hv-btn hv-btn-primary" data-a="go">${this._dir() === 'ltr' ? 'Continue' : 'متابعة'}</button></div></div>`;
      this.overlay.querySelectorAll('.tk-cat').forEach((b) => { b.onclick = () => { this.taskPicks[b.dataset.i] = b.dataset.c; const it = task.items.find((x) => x.id === b.dataset.i); this.foley.play(it.answer === b.dataset.c ? 'spark' : 'pop'); this._renderTask(); }; });
      const rv = this.overlay.querySelector('[data-a="rev"]'); if (rv) rv.onclick = () => { this.taskRevealed = !this.taskRevealed; this._renderTask(); };
      const rs = this.overlay.querySelector('[data-a="rst"]'); if (rs) rs.onclick = () => { this.taskPicks = {}; this.taskRevealed = false; this._renderTask(); };
      this.overlay.querySelector('[data-a="go"]').onclick = () => this.closeOverlay(true);
    }

    openChallenge() {
      if (!this.sb || !this.hasFinale()) return;
      this.pause(); this.chOpen = true; this.overlay.hidden = false; this._syncOverlayClass(); this._renderChallenge(); this.onStateChange(this.getState());
    }
    _renderChallenge() {
      const isEn = this._dir() === 'ltr';
      const isCls = this.mode === 'classroom';
      const ch = (this.sb && this.sb.challenges) || null;
      const chQuestions = ((ch && ch.questions) || []).slice();
      const allQs = chQuestions.slice();
      if (!chQuestions.length) {
        ((this.sb && this.sb.pulsePolls) || []).forEach((pp) => {
          allQs.push({
            id: 'pp_' + pp.id,
            prompt: pp.question,
            options: pp.options || [],
            correct: pp.correct,
            explanation: pp.explain || '',
            reviewAt: Math.max(0, (pp.at || 0) - 4)
          });
        });
      }

      const taskScene = ((this.sb && this.sb.scenes) || []).find((x) => x.activeTask);
      const task = taskScene ? taskScene.activeTask : null;
      let okC = 0;
      const qHtml = allQs.map((q, i) => {
        const pk = this.taskRevealed ? q.correct : this.answers[q.id];
        const done = pk !== undefined, ok = done && pk === q.correct;
        if (ok) okC++;
        const revBtn = (!ok && !this.taskRevealed && q.reviewAt != null)
          ? `<button type="button" class="hv-rev-btn" data-rev="${q.reviewAt}">${isEn ? 'Review' : 'راجع'} (${formatTime(q.reviewAt)})</button>`
          : '';
        const qSay = q.audioFile
          ? `<button type="button" class="hv-say-btn" data-say-src="${esc(q.audioFile)}" data-say-id="q_${esc(q.id)}" aria-label="${isEn ? 'Listen to question' : 'استمع للسؤال'}" title="${isEn ? 'Listen to question' : 'استمع للسؤال'}">${SVG_SPEAKER}</button>`
          : '';
        return `<div class="tk-item"><div class="tk-head"><div class="tk-text">${i + 1}. ${esc(this.text(q.prompt))}</div>${qSay}</div><div class="tk-cats">${(q.options || []).map((o, oi) => `<button type="button" class="tk-cat ${done ? (oi === q.correct ? 'is-correct' : oi === pk ? 'is-wrong' : '') : ''}" data-q="${esc(q.id)}" data-o="${oi}" ${!isCls && done ? 'disabled' : ''}>${esc(this.text(o))}</button>`).join('')}</div>${done ? `<div class="tk-why ${ok ? 'is-ok' : 'is-bad'}" style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap"><span>${esc(this.text(q.explanation || ''))}</span>${revBtn}</div>` : ''}</div>`;
      }).join('');

      let taskHtml = '';
      if (task && Array.isArray(task.items) && task.items.length) {
        const itemsHtml = task.items.map((it) => {
          const picked = this.taskRevealed ? it.answer : this.taskPicks[it.id];
          const done = picked !== undefined, ok = done && picked === it.answer;
          if (ok) okC++;
          const tSay = it.audioFile
            ? `<button type="button" class="hv-say-btn" data-say-src="${esc(it.audioFile)}" data-say-id="t_${esc(it.id)}" aria-label="${isEn ? 'Listen' : 'استمع للعبارة'}" title="${isEn ? 'Listen' : 'استمع للعبارة'}">${SVG_SPEAKER}</button>`
            : '';
          return `<div class="tk-item"><div class="tk-head"><div class="tk-text">${esc(this.text(it.text))}</div>${tSay}</div><div class="tk-cats">${(task.categories || []).map((c) => `<button type="button" class="tk-cat ${done ? (c.id === it.answer ? 'is-correct' : c.id === picked ? 'is-wrong' : '') : ''}" data-i="${esc(it.id)}" data-c="${esc(c.id)}" ${!isCls && done ? 'disabled' : ''}>${esc(this.text(c.label))}</button>`).join('')}</div>${done ? `<div class="tk-why ${ok ? 'is-ok' : 'is-bad'}">${esc(this.text(it.why || ''))}</div>` : ''}</div>`;
        }).join('');
        taskHtml = `<div class="hv-sec-hd"><h4>${esc(this.text(task.title || (isEn ? 'Classification Activity' : 'نشاط التصنيف')))}</h4>${task.prompt ? `<p>${esc(this.text(task.prompt))}</p>` : ''}</div>${itemsHtml}`;
      }

      const deb = (ch && ch.debate)
        ? `<div class="db-box"><h4>${esc(this.text(ch.debate.title))}</h4>` +
          `<div class="db-sides">` +
            `<button type="button" class="db-side-btn ${this.debateVote === 'A' ? 'is-picked' : ''}" data-vote="A"><strong>${this.debateVote === 'A' ? (isEn ? 'Selected' : 'تم اختيار هذا الرأي') : (isEn ? 'Choose Position A' : 'اختر هذا الموقف')}</strong>${esc(this.text(ch.debate.sideA))}</button>` +
            `<button type="button" class="db-side-btn ${this.debateVote === 'B' ? 'is-picked' : ''}" data-vote="B"><strong>${this.debateVote === 'B' ? (isEn ? 'Selected' : 'تم اختيار هذا الرأي') : (isEn ? 'Choose Position B' : 'اختر هذا الموقف')}</strong>${esc(this.text(ch.debate.sideB))}</button>` +
          `</div>` +
          `<p>${esc(this.text(ch.debate.prompt))}</p>` +
          `<input type="text" class="db-reason-inp" maxlength="160" value="${esc(this.debateReason || '')}" placeholder="${isEn ? 'Write your evidence in one line (optional)...' : 'اكتب دليلك في سطر واحد (اختياري)...'}">` +
          (this.debateVote ? `<div class="db-voted">${isEn ? 'Your position was recorded (' + (this.debateVote === 'A' ? 'Position A' : 'Position B') + ').' : 'تم تسجيل موقفك في المناظرة (' + (this.debateVote === 'A' ? 'الموقف الأول' : 'الموقف الثاني') + ').'}</div>` : '') +
          `</div>`
        : '';

      const totalItems = allQs.length + (task && Array.isArray(task.items) ? task.items.length : 0);
      const title = (ch && ch.title) || (isEn ? 'End-of-Lesson Review' : 'اختبر فهمك للدرس');
      const rawSub = (ch && ch.subtitle) || '';
      const hasCountWord = /الثلاثة|السؤالين|two|three/i.test(rawSub);
      const subtitle = (task && (!rawSub || hasCountWord))
        ? (isEn ? 'Complete the quick check and activity.' : 'أجب عن الأسئلة ثم أكمل النشاط التفاعلي.')
        : (rawSub || (isEn ? 'Answer these quick questions after watching the video.' : 'أجب عن الأسئلة والنشاط بعد مشاهدة الدرس كاملًا.'));
      const scoreLbl = isCls ? (isEn ? 'Classroom' : 'وضع الصف') : `${okC}/${totalItems}`;

      this.overlay.innerHTML =
        `<div class="hv-dialog" dir="${this._dir()}">` +
          `<div class="hv-dtop"><div><h3>${esc(this.text(title))}</h3><p>${esc(this.text(subtitle))}</p></div><span class="hv-score">${esc(scoreLbl)}</span></div>` +
          `<div class="tk-list">${qHtml}${taskHtml}${deb}</div>` +
          `<div class="hv-dfoot">` +
            `<div class="hv-dfoot-grp">` +
              `<button type="button" class="hv-btn hv-btn-ghost" data-a="replay">${isEn ? 'Replay' : 'إعادة المشاهدة'}</button>` +
              `<button type="button" class="hv-btn hv-btn-ghost" data-a="rst">${isEn ? 'Retry' : 'إعادة المحاولة'}</button>` +
              (isCls ? `<button type="button" class="hv-btn hv-btn-ghost" data-a="rev">${this.taskRevealed ? (isEn ? 'Hide' : 'إخفاء') : (isEn ? 'Reveal' : 'اكشف الإجابات')}</button>` : '') +
            `</div>` +
            `<button type="button" class="hv-btn hv-btn-primary" data-a="go">${isEn ? 'Done' : 'إغلاق'}</button>` +
          `</div>` +
        `</div>`;

      this.overlay.querySelectorAll('[data-say-src]').forEach((b) => {
        b.onclick = (e) => { e.stopPropagation(); this.playQaAudio(b.dataset.saySrc, b.dataset.sayId); };
      });
      this.overlay.querySelectorAll('[data-q]').forEach((b) => {
        b.onclick = () => {
          const q = allQs.find((x) => String(x.id) === b.dataset.q);
          if (!q) return;
          this.answers[q.id] = Number(b.dataset.o);
          this.foley.play(q.correct === Number(b.dataset.o) ? 'spark' : 'pop');
          this._renderChallenge();
        };
      });
      this.overlay.querySelectorAll('[data-i][data-c]').forEach((b) => {
        b.onclick = () => {
          if (!task) return;
          const it = task.items.find((x) => String(x.id) === b.dataset.i);
          if (!it) return;
          this.taskPicks[it.id] = b.dataset.c;
          this.foley.play(it.answer === b.dataset.c ? 'spark' : 'pop');
          this._renderChallenge();
        };
      });
      this.overlay.querySelectorAll('[data-vote]').forEach((b) => {
        b.onclick = () => { this.debateVote = b.dataset.vote; this.foley.play('spark'); this._renderChallenge(); };
      });
      const dinp = this.overlay.querySelector('.db-reason-inp');
      if (dinp) dinp.oninput = (e) => { this.debateReason = e.target.value; };
      this.overlay.querySelectorAll('[data-rev]').forEach((b) => {
        b.onclick = () => { const tgt = Number(b.dataset.rev) || 0; this.closeOverlay(false); this.seek(tgt); this.play(); };
      });
      this.overlay.querySelector('[data-a="replay"]').onclick = () => { this.closeOverlay(false); this.seek(0); this.play(); };
      this.overlay.querySelector('[data-a="rst"]').onclick = () => { this.answers = {}; this.taskPicks = {}; this.taskRevealed = false; this.debateVote = null; this.debateReason = ''; this._renderChallenge(); };
      const revAll = this.overlay.querySelector('[data-a="rev"]');
      if (revAll) revAll.onclick = () => { this.taskRevealed = !this.taskRevealed; this._renderChallenge(); };
      this.overlay.querySelector('[data-a="go"]').onclick = () => this.closeOverlay(false);
    }

    renderAt(t) {
      const vl = this.voiceLevel(t);
      const cam = this._sampleCam(t);
      this.camRig.style.transform = `translate(${cam.panX}px,${cam.panY}px) scale(${cam.zoom})`;
      if (this.theme === 'kg_g4') {
        this.world.cloudsLayer.style.transform = `translate(${cam.panX * 0.16}px,${cam.panY * 0.12}px)`;
        this.world.dunesLayer.style.transform = `translate(${cam.panX * 0.3}px,${cam.panY * 0.22}px)`;
        this.world.hillsLayer.style.transform = `translate(${cam.panX * 0.55}px,${cam.panY * 0.38}px)`;
        this.world.clouds.forEach((c) => { c.el.style.transform = `translateX(${((c.x + t * c.v + 500) % 2700) - 500}px)`; });
        const rays = this.world.sky.querySelector('.hv-sun-rays');
        if (rays && !this.wcag) rays.setAttribute('transform', `translate(290 215) rotate(${Math.sin(t * 0.18) * 5})`);
        this.world.motes.forEach((m) => { m.el.style.transform = `translate(${Math.sin(t * 0.45 + m.ph) * m.amp}px,${Math.cos(t * 0.35 + m.ph) * m.amp}px)`; m.el.style.opacity = String(0.28 + 0.35 * (0.5 + 0.5 * Math.sin(t + m.ph))); });
      }
      this.scenes.forEach((s) => {
        const iP = s.first ? 1 : io(pr(t, s.a - 0.3, this.wcag ? 0.2 : 0.65));
        const oP = s.stay ? 0 : io(pr(t, s.b - 0.35, this.wcag ? 0.2 : 0.5));
        const vis = (s.first || t > s.a - 0.32) && (s.stay || oP < 1);
        s.el.style.visibility = vis ? '' : 'hidden';
        if (!vis) return;
        s.el.style.opacity = String(iP * (1 - oP));
        s.el.style.transform = this.wcag ? 'none' : `scale(${mix(0.985, 1, iP)})`;
        s.actors.forEach((a) => {
          const p = pr(t, a.in, a.d), q = pr(t, a.out, 0.3), on = (p > 0 || a.in <= s.a) && q < 1;
          a.el.style.visibility = on ? '' : 'hidden'; if (!on) return;
          const P = a.in <= s.a - 0.3 ? 1 : p;
          let x = 0, y = 0, sx = 1, sy = 1, r = 0, op = 1;
          if (a.from === 'pop') { sx = sy = mix(0.35, 1, back(P)); op = cl(P * 3.5); }
          else if (a.from === 'up') { y = (1 - out(P)) * 90; op = cl(P * 2.8); }
          else if (a.from === 'down') { y = -(1 - back(P)) * 120; op = cl(P * 2.8); }
          else op = sm(P);
          op *= 1 - q;
          if (a.idle === 'breathe') { sy *= 1 + 0.008 * Math.sin(t * 2 + a.ph); }
          else if (a.idle === 'sway') { r += 1.8 * Math.sin(t * 1.45 + a.ph); }
          if (a.poses) {
            const imgs = a.el.querySelectorAll(a.isPresenter ? '.hv-medallion-pose' : '.hv-pose-img');
            let k = 0; a.poses.forEach((z, pi) => { if (t >= z[0]) k = pi; });
            const cf = k > 0 ? sm(pr(t, a.poses[k][0], 0.28)) : 1;
            imgs.forEach((im, pi) => { im.style.opacity = String(pi === k ? cf : (pi === k - 1 && cf < 1 ? 1 - cf : 0)); im.style.visibility = (pi === k || (pi === k - 1 && cf < 1)) ? '' : 'hidden'; });
            y -= vl * (a.isPresenter ? 5 : 7);
            if (a.isPresenter) {
              const halo = a.el.querySelector('.hv-medallion-halo'); if (halo) { halo.style.transform = `scale(${1 + vl * 0.2})`; halo.style.opacity = String(0.18 + vl * 0.6); }
              a.el.querySelectorAll('.hv-eq i').forEach((bi, idx) => { bi.style.transform = `scaleY(${Math.max(0.18, Math.min(1, vl * 1.25 * (0.55 + 0.45 * Math.sin(t * (13 + idx * 2) + idx))))})`; });
            }
          }
          if (a.jump) { const u = ((t - a.in) * 0.9 + a.ph) % 1; const h = ballisticHop(u < 0 ? u + 1 : u, a.jump); y += h.dy; sx *= h.sx; sy *= h.sy; }
          if (a.fx) { const z = a.fx(t) || {}; x += z.x || 0; y += z.y || 0; r += z.r || 0; sx *= (z.s || 1) * (z.sx || 1); sy *= (z.s || 1) * (z.sy || 1); if (z.o !== undefined) op *= z.o; }
          a.el.style.opacity = String(op);
          a.el.style.transform = `translate(-50%,-100%) translate(${x}px,${y}px) rotate(${r}deg) scale(${sx},${sy})`;
          if (a.wordSync) a.el.querySelectorAll('.w').forEach((w, wi, L) => { const st = Number(w.dataset.t), nx = wi + 1 < L.length ? Number(L[wi + 1].dataset.t) : st + 0.8; w.classList.toggle('on', t >= st - 0.03 && t < Math.min(nx, st + 1.3)); });
        });
      });
      this.hooks.forEach((fn) => fn(t));

      if (!this.showCaptions) {
        this.capEl.style.visibility = 'hidden';
        if (this.mobileCapEl) this.mobileCapEl.hidden = true;
        return;
      }
      const ci = this.caps.findIndex((c) => t >= c.a - 0.25 && t < c.b);
      if (ci !== this.curCap) {
        this.curCap = ci;
        if (ci < 0) {
          this.capEl.innerHTML = '';
          if (this.mobileCapEl) { this.mobileCapEl.innerHTML = ''; this.mobileCapEl.hidden = true; }
        } else {
          const enHtml = (this.showBilingual && this.caps[ci].en) ? `<span class="hv-cap-en">${esc(this.caps[ci].en)}</span>` : '';
          this.capEl.innerHTML = '<b>' + this.caps[ci].html + enHtml + '</b>';
          if (this.mobileCapEl) {
            this.mobileCapEl.innerHTML = '<div class="hv-mob-cap-in">' + this.caps[ci].html + enHtml + '</div>';
            this.mobileCapEl.hidden = false;
          }
        }
      }
      this.capEl.style.visibility = ci < 0 ? 'hidden' : '';
      if (ci >= 0) {
        const c = this.caps[ci];
        this.capEl.style.opacity = String(out(pr(t, c.a - 0.25, 0.25)) * (1 - pr(t, c.b - 0.25, 0.25)));
        this.capEl.style.transform = `translate(-50%,-50%)`;
        const syncWords = (root) => {
          root.querySelectorAll('.w').forEach((w, wi, L) => {
            const st = Number(w.dataset.t), nx = wi + 1 < L.length ? Number(L[wi + 1].dataset.t) : st + 0.8;
            w.classList.toggle('on', t >= st - 0.03 && t < nx + 0.05);
          });
        };
        syncWords(this.capEl);
        if (this.mobileCapEl && !this.mobileCapEl.hidden) syncWords(this.mobileCapEl);
      }
    }
  }

  window.HiraaVideoV2 = HiraaVideoV2;
  window.HiraaFormatTime = formatTime;
})();
