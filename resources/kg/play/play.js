const EN=D.en, U=(a,e)=>EN?e:a, STAFF=new URLSearchParams(location.search).has('staff');
const CHILD=(()=>{try{return !STAFF&&!!window.frameElement&&parent.document.documentElement.classList.contains('kc')}catch(e){return false}})(); // الطفل نفسه أمام الشاشة: مهمة واحدة، بلا تبويبات ولا أزرار المعلمة
const $=(h)=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstChild};
const TABS=[U('نشاطي','My activity'),U('بطاقاتي','My cards'),U('نشاط أصحاب الهمم','Adapted activity'),...(STAFF?[U('سجل الملاحظة (للمعلمة)','Teacher record')]:[])];
const mix=(a)=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
const m=document.getElementById('m');
let tab=0;
const ICON_SAY='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12"/></svg>';
const ICON_MIC='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/></svg>';
const KG=(()=>{try{return window.frameElement&&parent.hiraKg||null}catch(e){return null}})();
let kgClass=null;
const showSay=()=>document.querySelectorAll('.say').forEach(x=>{if(voices[x.dataset.say])x.hidden=false});
let voices={};try{voices=JSON.parse(localStorage.getItem('kgplay-voice')||'{}')}catch(e){}
function speaker(key){const b=$(`<button type="button" class="say" data-say="${key}" aria-label="${U('استمع','Listen')}" ${voices[key]?'':'hidden'}>${ICON_SAY}</button>`);b.onclick=e=>{e.stopPropagation();if(voices[key])new Audio(voices[key]).play()};return b}
function cell(el,key){const c=$('<div class="cell"></div>');c.append(el,speaker(key));return c}
let panel=null; const party=()=>document.getElementById('party');
function cheer(p){const l=[...p.querySelectorAll('.lamp')];if(l.length&&l.every(x=>x.classList.contains('on'))&&!p.dataset.done){p.dataset.done=1;setTimeout(()=>{party().hidden=false},700)}}
function section(title){const s=$(`<section class="box"><h2><span>${title}</span><img class="lamp" src="${D.lantern}" alt=""></h2></section>`);const p=panel;p.append(s);
  return [s,()=>{s.querySelector('.lamp').classList.add('on');cheer(p)}]}
function off(s){s.querySelector('.lamp').classList.remove('on');delete s.parentElement.dataset.done}
function choices(s,list,need,done){const g=$('<div class="grid"></div>');s.append(g);let n=0;
  list.forEach(w=>{const b=$(`<button class="pick">${w.img?`<img src="${w.img}" alt="">`:''}<span class="${w.img?'':'big'}">${w.t}</span>${EN&&w.e?`<small>${w.e}</small>`:''}</button>`);
    b.onclick=()=>{if(b.classList.contains('ok'))return;if(w.d){b.classList.add('ok');if(++n===need)done()}else{b.classList.remove('bad');void b.offsetWidth;b.classList.add('bad')}};g.append(cell(b,w.t))})}
// guided tracing: each stroke from its start and in order, then the dots
const NS='http://www.w3.org/2000/svg';
const sample=d=>{const p=document.createElementNS(NS,'path');p.setAttribute('d',d);const L=p.getTotalLength(),n=Math.max(2,Math.ceil(L/32));return Array.from({length:n+1},(_,i)=>{const q=p.getPointAtLength(L*i/n);return[q.x,q.y]})};
const near=(a,b,r)=>Math.hypot(a[0]-b[0],a[1]-b[1])<r;
function trace(s,done,G=D){const STROKES=G.strokes.map(sample),PARTS=[...STROKES,...G.dots.map(d=>[d])],ALL=PARTS.flat();const start=U('ابْدَأْ مِنَ الدّائِرَةِ الْخَضْراءِ، وَاتْبَعِ الْأَسْهُمَ.','Start at the green circle and follow the arrows.');
  const hint=$(`<p class="note">${start}</p>`);s.append(hint);
  const p=$('<div class="pad"><canvas width="600" height="600"></canvas><canvas width="600" height="600"></canvas></div>');s.append(p);
  const [bg,fg]=p.querySelectorAll('canvas'),b=bg.getContext('2d'),f=fg.getContext('2d');
  let down=false,last=null,won=false,part=0,next=0,off_=0,all=0;
  function guide(){b.clearRect(0,0,600,600);b.lineCap=b.lineJoin='round';
    G.strokes.forEach(d=>{const path=new Path2D(d);b.strokeStyle='#D3D9E1';b.lineWidth=70;b.setLineDash([]);b.stroke(path);b.strokeStyle='#64748b';b.lineWidth=5;b.setLineDash([2,18]);b.stroke(path)});b.setLineDash([]);
    G.dots.forEach(([x,y])=>{b.fillStyle='#D3D9E1';b.beginPath();b.arc(x,y,30,0,7);b.fill()});
    if(part>=PARTS.length)return;const pts=PARTS[part];
    if(part<STROKES.length)[.3,.6,.9].forEach(t=>{const i=Math.min(pts.length-2,Math.floor(t*(pts.length-1))),[x,y]=pts[i],[nx,ny]=pts[i+1];b.save();b.translate(x,y);b.rotate(Math.atan2(ny-y,nx-x));b.fillStyle='#14294A';b.beginPath();b.moveTo(16,0);b.lineTo(-10,-13);b.lineTo(-10,13);b.fill();b.restore()});
    const [x,y]=pts[0];b.fillStyle='#5E9B1F';b.beginPath();b.arc(x,y,27,0,7);b.fill();b.fillStyle='#fff';b.font='32px T';b.textAlign='center';b.textBaseline='middle';b.fillText(part+1,x,y)}
  guide();document.fonts.ready.then(guide);
  const at=e=>{const r=fg.getBoundingClientRect();return[(e.clientX-r.left)*600/r.width,(e.clientY-r.top)*600/r.height]};
  const step=c=>{all++;if(!ALL.some(q=>near(c,q,70)))off_++;if(part<STROKES.length){const pts=STROKES[part];while(next<pts.length&&near(c,pts[next],48))next++}};
  const line=(a,c)=>{f.strokeStyle='#0A7E86';f.lineWidth=40;f.lineCap='round';f.beginPath();f.moveTo(...a);f.lineTo(...c);f.stroke();
    const n=Math.ceil(Math.hypot(c[0]-a[0],c[1]-a[1])/10)||1;for(let i=1;i<=n;i++)step([a[0]+(c[0]-a[0])*i/n,a[1]+(c[1]-a[1])*i/n])};
  const clear=()=>{f.clearRect(0,0,600,600);part=0;next=0;off_=0;all=0;guide()};
  fg.onpointerdown=e=>{down=true;fg.setPointerCapture(e.pointerId);last=at(e);if(part>=STROKES.length&&part<PARTS.length&&near(last,PARTS[part][0],55)){part++;next=0;guide()}line(last,last)};
  fg.onpointermove=e=>{if(!down)return;const c=at(e);line(last,c);last=c};
  fg.onpointerup=fg.onpointercancel=()=>{down=false;if(won)return;
    if(part<STROKES.length){if(next===STROKES[part].length){part++;next=0;guide()}else next=0}
    if(part===PARTS.length&&off_<all*.25){won=true;hint.textContent=U(`أَحْسَنْتَ! كَتَبْتَ ${G.name}.`,`Well done! You wrote ${G.name}.`);done()}};
  const r=$(`<div class="row"><button class="btn">${U('امسح وأعد','Clear')}</button></div>`);r.firstChild.onclick=()=>{clear();won=false;hint.textContent=start;off(s)};s.append(r)}
const views=[
 ()=>{let [s,done]=section(U('أَتَتَبَّعُ الْحَرْفَ بِإِصْبَعي','I trace the letter with my finger'));trace(s,done);
      [s,done]=section(U(`أَلْمِسُ ما يَبْدَأُ بِحَرْفِ «${D.ch}»`,`I tap what starts with ${D.ch}`));const W=mix(D.words);choices(s,W,W.filter(w=>w.d).length,done);
      const [s3,done3]=section(U(`أَقولُ كَلِمَةً جَديدَةً تَبْدَأُ بِحَرْفِ «${D.ch}»`,`I say a new word that starts with ${D.ch}`));
      const r=$(`<div class="row"><button class="btn">${CHILD?U('قُلْتُها ✓','I said it ✓'):U('المعلمة: سمعتُ كلمةً صحيحة ✓','Teacher: I heard a correct word ✓')}</button></div>`),c=$('<p class="note" style="text-align:center"></p>');let n=0;
      r.firstChild.onclick=()=>{c.textContent=U('عدد الكلمات: ','Words: ')+(++n);done3()};s3.append(r,c)},
 ()=>{const [s,done]=section(U('أَقْلِبُ الْبِطاقَةَ','I flip the card'));const g=$('<div class="grid"></div>');s.append(g);const seen=new Set();
      const cards=[...D.sounds.map(c=>({a:c,b:[...c][0],k:c})),...D.words.filter(w=>w.d||w.l).map(w=>({a:`<img src="${w.img}" alt="">`,b:w.t,k:w.t}))];
      cards.forEach((c,i)=>{const e=$(`<button class="flip"><div><span>${c.a}</span><span class="big">${c.b}</span></div></button>`);
        e.onclick=()=>{e.classList.toggle('on');seen.add(i);if(seen.size===cards.length)done()};g.append(cell(e,c.k))});
      const [s2,done2]=section(U(`كَلِماتي الْبَصَرِيَّةُ: ${D.sightTitle}`,`My sight words: ${D.sightTitle}`));const h=$('<div class="grid"></div>');s2.append(h);const k=new Set();
      D.sight.forEach(w=>{const b=$(`<button class="pick">${w}</button>`);b.onclick=()=>{b.classList.add('ok');k.add(w);if(voices[w])new Audio(voices[w]).play();if(k.size===D.sight.length)done2()};h.append(cell(b,w))})},
 ()=>{const d=D.words.filter(w=>w.d),n=D.words.filter(w=>!w.d);
      for(let i=0;i<Math.min(3,d.length,n.length);i++){const [s,done]=section(U(`أَيُّها يَبْدَأُ بِحَرْفِ «${D.ch}»؟`,`Which one starts with ${D.ch}?`));choices(s,mix([d[i],n[i]]),1,done)}
      panel.append($(`<p class="note">${U('للمعلمة: اقرئي السؤال والاختيارين ببطء، وتُقبل الإشارة أو النظر.','Teacher: read slowly. Pointing or looking counts as an answer.')}</p>`))},
 ()=>{const s=$(`<section class="box"><h2>${U('مَنْ أُلاحِظُ؟','Who am I observing?')}</h2><div></div></section>`),box=s.lastChild;panel.append(s);
      const L=[U('يحتاج مساعدة','needs help'),U('يؤدي مع تذكير','with a reminder'),U('يؤدي وحده','on their own')],SYM=['○','◐','●'];
      const key=`<p class="note">○ ${L[0]} · ◐ ${L[1]} · ● ${L[2]}</p>`;
      // rows of ○◐● for one child; set(i,j) is told of every tap
      const rows=(at,get,set)=>D.sc.forEach((c,i)=>{const r=$(`<div class="crit"><span>${c}</span><div class="lv"></div></div>`),paint=()=>[...r.lastChild.children].forEach((y,n)=>y.setAttribute('aria-pressed',n===get(i)));
        SYM.forEach((sym,j)=>{const b=$(`<button type="button" title="${L[j]}" aria-label="${L[j]}">${sym}</button>`);b.onclick=()=>set(i,j,paint);r.lastChild.append(b)});paint();at.append(r)});
      const help=(sum,kids)=>{const h=kids.filter(k=>k.lv.includes(0)).map(k=>k.n);sum.textContent=h.length?U('يحتاج مساعدة: ','Needs help: ')+h.join(U('، ',', ')):''};
      function local(why){box.innerHTML='';const KEY='kgplay-record-'+D.code;let kids=[];try{kids=JSON.parse(localStorage.getItem(KEY)||'[]')}catch(e){}
        const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(kids))}catch(e){}};
        const f=$(`<form class="row"><input placeholder="${U('اسم الطفل','Child name')}" aria-label="${U('اسم الطفل','Child name')}"><button class="btn">${U('أضيفي','Add')}</button></form>`),list=$('<div></div>'),sum=$('<p class="note" role="status"></p>');box.append(f,list,sum);
        const draw=()=>{list.innerHTML='';kids.forEach((k,x)=>{const d=$('<div class="kid"><b></b></div>');d.firstChild.textContent=k.n;rows(d,i=>k.lv[i],(i,j,paint)=>{k.lv[i]=j;save();paint();help(sum,kids)});
          const del=$(`<button type="button" class="btn">${U('حذف','Remove')}</button>`);del.onclick=()=>{if(confirm(U('حذف سجل ','Remove ')+k.n+U('؟','?'))){kids.splice(x,1);save();draw()}};d.append(del);list.append(d)});help(sum,kids)};
        f.onsubmit=e=>{e.preventDefault();const v=f.firstChild.value.trim();if(!v)return;f.reset();kids.push({n:v,lv:[]});save();draw()};draw();
        box.append($(key),$(`<p class="note">${why} ${U('السجل محفوظ في هذا الجهاز فقط.','The record is kept on this device only.')}</p>`))}
      async function linked(){box.innerHTML=`<p class="note">${U('جارٍ التحميل…','Loading…')}</p>`;let cls;
        try{cls=await KG.classes()}catch(e){box.innerHTML='';const b=$(`<button type="button" class="btn">${U('تعذّر تحميل الفصل. حاولي مرة أخرى','Could not load the class. Try again')}</button>`);b.onclick=linked;box.append(b);return}
        if(!cls.length){local(U('لا يوجد فصل روضة مرتبط بحسابك لهذا المسار.','No KG class of this track is linked to your account.'));return}
        kgClass=kgClass||cls[0].id;box.innerHTML='';
        const pick=$(`<div class="row"></div>`),list=$('<div></div>'),sum=$('<p class="note" role="status"></p>'),st=$('<p class="note" role="status"></p>');
        if(cls.length>1){const sel=$(`<select class="btn" aria-label="${U('الفصل','Class')}"></select>`);cls.forEach(c=>{const o=document.createElement('option');o.value=c.id;o.textContent=c.name;o.selected=c.id===kgClass;sel.append(o)});sel.onchange=()=>{kgClass=sel.value;linked();loadVoices()};pick.append(sel)}
        else{const b=document.createElement('b');b.textContent=cls[0].name;pick.append(b)}
        box.append(pick,st,list,sum,$(key),$(`<p class="note">${U('يُحفظ تلقائيًا، ويراه من يدير الفصل فقط. لمسة ثانية على الدائرة تمسحها.','Saved automatically; only the staff who manage this class see it. Tap a circle again to clear it.')}</p>`));
        const here=kgClass;let kids;try{kids=(await KG.roster(here)).map(k=>({id:k.id,n:k.n,lv:D.sc.map((_,i)=>k.marks[i]?k.marks[i]-1:null)}))}catch(e){st.textContent=U('تعذّر تحميل أسماء الفصل.','Could not load the class list.');return}
        if(here!==kgClass)return;
        if(!kids.length){st.textContent=U('لا أطفال في هذا الفصل بعد.','No children in this class yet.');return}
        const waiting={};
        kids.forEach(k=>{const d=$('<details class="kid"><summary><b></b><i></i></summary></details>');d.querySelector('b').textContent=k.n;const head=()=>d.querySelector('i').textContent=k.lv.map(v=>v===null?'–':SYM[v]).join(' ');head();
          rows(d,i=>k.lv[i],(i,j,paint)=>{k.lv[i]=k.lv[i]===j?null:j;paint();head();help(sum,kids);st.textContent=U('جارٍ الحفظ…','Saving…');
            // one save at a time for each child, always with the latest marks
            const send=async()=>{try{do{k.dirty=false;await KG.mark(here,k.id,k.lv.map(v=>v===null?null:v+1))}while(k.dirty);delete waiting[k.id]}catch(e){waiting[k.id]=k.n}k.busy=false;
              const bad=Object.values(waiting);st.textContent=bad.length?U('لم يُحفظ: ','Not saved: ')+bad.join(U('، ',', '))+U('. المسي الدائرة مرة أخرى بعد عودة الاتصال.','. Tap again when you are back online.'):U('حُفظ','Saved');st.classList.toggle('err',!!bad.length)};
            k.dirty=true;if(!k.busy){k.busy=true;send()}});list.append(d)});help(sum,kids)}
      KG?linked():local('');voiceBox()}];
if(!STAFF)views.pop();
const VKEYS=()=>[...new Set([...D.sounds,...D.words.map(w=>w.t),...D.sight])];
async function loadVoices(){if(!KG)return;try{Object.assign(voices,await KG.voices(VKEYS(),STAFF?kgClass:null));showSay()}catch(e){}}
function voiceBox(){const s=$(`<section class="box"><h2>${U('صَوْتُ الْمُعَلِّمَةِ','Teacher voice')}</h2><p class="note">${U('سجّلي كل صوت وكلمة مرة واحدة، فيظهر زر السماعة عندها للطفل'+(KG?'.':' على هذا الجهاز.'),'Record each sound and word once. A speaker button then appears for the child'+(KG?'.':' on this device.'))}</p></section>`);panel.append(s);
  let rec=null;const msg=$('<p class="note" role="status"></p>');
  VKEYS().forEach(key=>{const r=$(`<div class="voice"><b>${key}</b><button type="button" class="btn rec">${ICON_MIC}<span>${U('سجّلي','Record')}</span></button></div>`);const b=r.lastChild;r.append(speaker(key));r.lastChild.style.position='static';
    b.onclick=async()=>{if(rec){if(rec.btn===b)rec.m.stop();return}
      try{const st=await navigator.mediaDevices.getUserMedia({audio:true}),m=new MediaRecorder(st),parts=[];rec={m,btn:b};
        m.ondataavailable=e=>parts.push(e.data);
        m.onstop=()=>{st.getTracks().forEach(t=>t.stop());rec=null;b.classList.remove('on');b.lastChild.textContent=U('أعيدي','Again');
          const blob=new Blob(parts,{type:m.mimeType});
          if(KG&&kgClass){voices[key]=URL.createObjectURL(blob);showSay();msg.classList.remove('err');msg.textContent=U('جارٍ الحفظ…','Saving…');
            KG.saveVoice(kgClass,key,blob).then(()=>msg.textContent=U(`حُفظ «${key}» لأطفال الفصل.`,`Saved ${key} for the class.`),()=>{msg.classList.add('err');msg.textContent=U(`لم يُحفظ «${key}». أعيدي التسجيل.`,`${key} was not saved. Record it again.`)});return}
          const fr=new FileReader();fr.onload=()=>{let mine={};try{mine=JSON.parse(localStorage.getItem('kgplay-voice')||'{}')}catch(e){}voices[key]=mine[key]=fr.result;try{localStorage.setItem('kgplay-voice',JSON.stringify(mine))}catch(e){}showSay()};fr.readAsDataURL(blob)};
        m.start();b.classList.add('on');b.lastChild.textContent=U('إيقاف','Stop');msg.textContent='';setTimeout(()=>{if(m.state==='recording')m.stop()},5000)
      }catch(e){rec=null;msg.textContent=U('لم يُسمح بالميكروفون. اسمحي باستعماله ثم أعيدي.','The microphone is blocked. Allow it and try again.')}};s.append(r)});s.append(msg)}
// review lesson: the same tabs, over the unit's four letters
if(D.letters){const L=D.letters;
  views[0]=()=>{let [s,done]=section(U('أَتَتَبَّعُ الْحُروفَ بِإِصْبَعي','I trace the letters with my finger'));
    const bar=$('<div class="row" style="margin:0 0 8px"></div>'),box=$('<div></div>'),got=new Set(),traced=done;s.append(bar,box);
    const open=i=>{[...bar.children].forEach((b,n)=>b.setAttribute('aria-pressed',n===i));box.innerHTML='';
      trace(box,()=>{got.add(i);bar.children[i].classList.add('got');if(got.size===L.length)traced()},L[i])};
    L.forEach((x,i)=>{const b=$(`<button type="button" class="btn let">${x.ch}</button>`);b.onclick=()=>open(i);bar.append(b)});open(0);
    [s,done]=section(U('بِأَيِّ حَرْفٍ تَبْدَأُ الْكَلِمَةُ؟','Which letter does the word start with?'));const sorted=done,W=mix(D.words);let n=0;
    W.forEach(w=>{const r=$(`<div class="sort"><img src="${w.img}" alt=""><b>${w.t}${EN?`<small>${w.e}</small>`:''}</b><div></div></div>`);
      L.forEach(x=>{const b=$(`<button type="button" class="btn let">${x.ch}</button>`);
        b.onclick=()=>{if(r.dataset.ok)return;if(x.ch===w.l){r.dataset.ok=1;r.classList.add('ok');b.classList.add('got');if(++n===W.length)sorted()}else{b.classList.remove('bad');void b.offsetWidth;b.classList.add('bad')}};r.lastChild.append(b)});
      r.prepend(speaker(w.t));s.append(r)});
    const [s3,done3]=section(U('أَقولُ كَلِمَةً جَديدَةً لِكُلِّ صَوْتٍ','I say a new word for each sound'));s3.append($(`<p class="note">${U('المعلمة: المسي الحرف حين تسمعين كلمة صحيحة.','Teacher: tap the letter when you hear a correct word.')}</p>`));
    const row=$('<div class="row"></div>'),said=new Set();s3.append(row);
    L.forEach(x=>{const b=$(`<button type="button" class="btn let">${x.ch}</button>`);b.onclick=()=>{b.classList.add('got');said.add(x.ch);if(said.size===L.length)done3()};row.append(b)})};
  views[2]=()=>{L.forEach((x,i)=>{const [s,done]=section(U(`أَيُّها يَبْدَأُ بِحَرْفِ «${x.ch}»؟`,`Which one starts with ${x.ch}?`));
      const yes=D.words.find(w=>w.l===x.ch),no=D.words.find(w=>w.l===L[(i+1)%L.length].ch);
      choices(s,mix([{...yes,d:true},{...no,d:false}]),1,done)});
    panel.append($(`<p class="note">${U('للمعلمة: اقرئي السؤال والاختيارين ببطء، وتُقبل الإشارة أو النظر.','Teacher: read slowly. Pointing or looking counts as an answer.')}</p>`))};
}
// KG2 lessons: the activity is a list of small tasks (D.secs), made from the lesson's own deck data
if(D.secs){const DIR=D.ltr?'ltr':'rtl', imgs=x=>(x.imgs||[x.img]).filter(Boolean).map(p=>`<img src="${p}" alt="">`).join('');
  const ar=t=>`<span dir="${DIR}">${t}</span>`, small=e=>EN&&e?`<small>${e}</small>`:'', shake=b=>{b.classList.remove('bad');void b.offsetWidth;b.classList.add('bad')};
  // one round at a time; the next one opens after a right answer
  const rounds=(s,list,draw,done)=>{const c=$('<p class="note" role="status"></p>'),box=$('<div></div>');s.append(c,box);let i=0;
    const go=()=>{c.textContent=list.length>1?`${Math.min(i+1,list.length)} ${U('من','of')} ${list.length}`:'';box.innerHTML='';draw(box,list[i],()=>{if(++i===list.length){done();return}setTimeout(go,900)})};go()};
  const KIND={
    pick:(s,x,done)=>rounds(s,x.rounds,(box,r,ok)=>{box.append($(`<p class="ask">${r.q}</p>`));if(r.pic)box.append($(`<img class="askpic" src="${r.pic}" alt="">`));
      const g=$(`<div class="grid${r.opts.length===3&&r.opts.every(o=>o.big)?' g3':''}"></div>`);box.append(g);let won=false;
      mix(r.opts).forEach(o=>{const b=$(`<button type="button" class="pick">${o.img?`<img src="${o.img}" alt="">`:''}${o.t?`<span class="${o.big?'big':''}" dir="${DIR}">${o.t}</span>`:''}${small(o.e)}</button>`);
        b.onclick=()=>{if(won)return;if(o.ok){won=true;b.classList.add('ok');ok()}else shake(b)};g.append(cell(b,o.v||''))})},done),
    sort:(s,x,done)=>{if(CHILD)return rounds(s,mix(x.items),(box,w,ok)=>{const c=$(`<div class="one">${w.img?`<img src="${w.img}" alt="">`:''}<b dir="${DIR}">${w.t}${small(w.e)}</b></div>`);c.append(speaker(w.v||''));box.append(c);
        const g=$('<div class="bins"></div>');let won=false;x.bins.forEach((t,i)=>{const b=$(`<button type="button" class="pick">${t}</button>`);b.onclick=()=>{if(won)return;if(i===w.b){won=true;b.classList.add('ok');ok()}else shake(b)};g.append(b)});box.append(g)},done);
      let n=0;mix(x.items).forEach(w=>{const r=$(`<div class="sort">${w.img?`<img src="${w.img}" alt="">`:''}<b dir="${DIR}">${w.t}${small(w.e)}</b><div></div></div>`);
      x.bins.forEach((t,i)=>{const b=$(`<button type="button" class="btn let bin">${t}</button>`);b.onclick=()=>{if(r.dataset.ok)return;if(i===w.b){r.dataset.ok=1;r.classList.add('ok');b.classList.add('got');if(++n===x.items.length)done()}else shake(b)};r.lastChild.append(b)});
      r.prepend(speaker(w.v||''));s.append(r)})},
    // tiles tapped in reading order; equal tiles are interchangeable
    build:(s,x,done)=>rounds(s,x.words,(box,w,ok)=>{if(w.img)box.append($(`<img class="askpic" src="${w.img}" alt="">`));if(EN&&w.e)box.append($(`<p class="ask">${w.e}</p>`));
      const line=$(`<div class="built" dir="${DIR}"></div>`),row=$(`<div class="row" dir="${DIR}"></div>`);box.append(line,row);let i=0;
      let t=mix(w.parts);for(let k=0;k<9&&t.join()===w.parts.join();k++)t=mix(w.parts);
      t.forEach(p=>{const b=$(`<button type="button" class="btn let part">${p}</button>`);b.onclick=()=>{if(b.classList.contains('got'))return;
        if(p===w.parts[i]){b.classList.add('got');i++;line.textContent=w.parts.slice(0,i).join(w.gap||' ');if(i===w.parts.length){line.textContent=w.t;line.classList.add('ok');ok()}}else shake(b)};row.append(b)})},done),
    // listening, line tracing, name, book: oral.js
    oral:(s,x,done)=>{const h=$('<div class="oral"></div>');s.append(h);HiraOral.mount(h,x.c,{en:EN,up:'../../../',pic:p=>'../../../'+(/^(oral|ss)\//.test(p)||/^(boy|girl|family|yes|no|hand-)/.test(p)?'resources/kg/art/':'art/')+p+'.webp',ok:done})},
    clap:(s,x,done)=>rounds(s,x.words,(box,w,ok)=>{if(w.img)box.append($(`<img class="askpic" src="${w.img}" alt="">`));const line=$(`<div class="built" dir="${DIR}">${w.t}</div>`);box.append(line);if(EN&&w.e)box.append($(`<p class="ask">${w.e}</p>`));
      const r=$(`<div class="row"><button type="button" class="btn let">${U('أُصَفِّقُ','Clap')}</button></div>`);let i=0;box.append(r);
      r.firstChild.onclick=()=>{if(i>=w.parts.length)return;i++;line.innerHTML=w.parts.slice(0,i).map(p=>`<i>${p}</i>`).join('');if(i===w.parts.length){line.classList.add('ok');ok()}}},done),
    read:(s,x,done)=>{let n=0;s.append($(`<p class="note">${x.hint||U('المعلمة: المسي ✓ حين يقرأ الطفل الجملة.','Teacher: tap ✓ when the child has read the sentence.')}</p>`));
      x.lines.forEach(l=>{const r=$(`<div class="sort">${imgs(l)}<b dir="${DIR}">${l.t}${small(l.e)}</b><div><button type="button" class="btn let" aria-label="${U('أجاد','Done')}">✓</button></div></div>`);
        r.querySelector('button').onclick=e=>{if(r.dataset.ok)return;r.dataset.ok=1;r.classList.add('ok');e.target.classList.add('got');if(++n===x.lines.length)done()};s.append(r)})},
    recite:(s,x,done)=>{let n=0;s.append($(`<p class="note">${x.hint}</p>`));x.parts.forEach(p=>{const r=$(`<div class="sort aya"><b dir="rtl" lang="ar"><span class="${x.q?'q':''}">${p.t}</span>${p.n?` <i>﴿${p.n}﴾</i>`:''}${p.e?`<small>${p.e}</small>`:''}</b><div><button type="button" class="btn let" aria-label="${U('أجاد','Done')}">✓</button></div></div>`);
        r.querySelector('button').onclick=e=>{if(r.dataset.ok)return;r.dataset.ok=1;r.classList.add('ok');e.target.classList.add('got');if(++n===x.parts.length)done()};s.append(r)});if(x.src)s.append($(`<p class="note">${x.src}</p>`))},
    order:(s,x,done)=>{let i=0;mix(x.panels.map((p,k)=>({...p,k}))).forEach(p=>{const r=$(`<button type="button" class="sort scene">${p.imgs?imgs(p):`<img src="${p.who}" alt=""><img src="${p.img}" alt="">`}<b dir="${DIR}">${p.t}${small(p.e)}</b><span class="num"></span></button>`);
        r.onclick=()=>{if(r.dataset.ok)return;if(p.k===i){r.dataset.ok=1;r.classList.add('ok');r.querySelector('.num').textContent=++i;if(i===x.panels.length)done()}else shake(r)};s.append(r)})},
    say:(s,x,done)=>{if(CHILD&&!x.show)s.append($('<img class="talk" src="../../../art/salama/pose-raise.webp" alt="">'));if(x.show)s.append($(`<div class="built" dir="${DIR}">${x.show.map(t=>`<i>${t}</i>`).join('')}</div>`));
      const r=$(`<div class="row"><button type="button" class="btn">${CHILD?U('قُلْتُها ✓','I said it ✓'):U('المعلمة: أجاب الطفل ✓','Teacher: the child did it ✓')}</button></div>`),c=$('<p class="note" style="text-align:center"></p>');let n=0;
      r.firstChild.onclick=()=>{c.textContent=U('عدد المرات: ','Times: ')+(++n);done()};s.append(r,c)}};
  const play=list=>()=>list.forEach(x=>{const [s,done]=section(x.title);KIND[x.k](s,x,done)});
  views[0]=play(D.secs);
  const flips=(title,W)=>{const [s,done]=section(title),g=$('<div class="grid"></div>'),seen=new Set();s.append(g);
    W.forEach((w,i)=>{const e=$(`<button type="button" class="flip"><div><span><img src="${w.img}" alt=""></span><span>${ar(w.t)}${small(w.e)}</span></div></button>`);e.onclick=()=>{e.classList.toggle('on');seen.add(i);if(seen.size===W.length)done()};g.append(cell(e,w.t))});};
  views[1]=()=>{flips(U('أَقْلِبُ الْبِطاقَةَ','I flip the card'),D.words);if(D.mean)flips(D.mean.title,D.mean.words);
    [[D.saysTitle||U('أَقْرَأُ وَأَلْمِسُ','I read, then tap'),D.sounds],[U(`كَلِماتي الْبَصَرِيَّةُ: ${D.sightTitle}`,`My sight words: ${D.sightTitle}`),D.sight]].forEach(([t,L])=>{if(!L.length)return;const [s2,d2]=section(t),h=$('<div class="grid"></div>'),k=new Set();s2.append(h);
      L.forEach(w=>{const b=$(`<button type="button" class="pick" dir="${DIR}">${D.arab&&D.arab[w]?`<span class="arab" dir="rtl" lang="ar">${D.arab[w]}</span>`:''}${w}</button>`);b.onclick=()=>{b.classList.add('ok');k.add(w);if(voices[w])new Audio(voices[w]).play();if(k.size===L.length)d2()};h.append(cell(b,w))})})};
  views[2]=()=>{D.ada.forEach(r=>{const [s,done]=section(r.q);KIND.pick(s,{rounds:[{...r,q:''}]},done)});
    panel.append($(`<p class="note">${U('للمعلمة: اقرئي السؤال والاختيارين ببطء، وتُقبل الإشارة أو النظر.','Teacher: read slowly. Pointing or looking counts as an answer.')}</p>`))};
}
const panels=views.map(v=>{panel=$('<div hidden></div>');m.append(panel);v();return panel});
// صف قناديل في الأعلى (واحد لكل مهمة)، ومهمة واحدة ظاهرة، وسهمان كبيران
function steps(p){const B=[...p.querySelectorAll(':scope>.box')];if(B.length<2)return;let at=0;
  const bar=$('<div class="lamps"></div>'),nav=$(`<div class="go"><button type="button" class="bk" aria-label="${U('السابق','Back')}"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z"/></svg></button><button type="button" class="nx" aria-label="${U('التالي','Next')}"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z"/></svg></button></div>`);
  B.forEach((x,i)=>{const b=$(`<button type="button" aria-label="${i+1}"><img src="../../../art/home/journey/lamp-off.webp" alt=""></button>`);b.onclick=()=>go(i);bar.append(b);
    new MutationObserver(()=>{paint();if(i===at&&x.querySelector('.lamp').classList.contains('on'))nav.classList.add('ok')}).observe(x.querySelector('.lamp'),{attributes:true,attributeFilter:['class']})});
  const paint=()=>[...bar.children].forEach((b,i)=>{const on=B[i].querySelector('.lamp').classList.contains('on');b.firstChild.src=`../../../art/home/journey/lamp-${on?'done':i===at?'on':'off'}.webp`;b.toggleAttribute('aria-current',i===at)});
  const go=i=>{at=Math.max(0,Math.min(B.length-1,i));B.forEach((x,k)=>x.hidden=k!==at);nav.classList.toggle('ok',B[at].querySelector('.lamp').classList.contains('on'));nav.firstChild.style.visibility=at?'':'hidden';nav.lastChild.style.visibility=at<B.length-1?'':'hidden';paint()};
  p.prepend(bar);p.append(nav);go(0)}
// الطفل: النشاط ثم البطاقات طريق واحد متصل
function kidPath(){panels[0].append(...panels[1].children);steps(panels[0])}
if(CHILD){document.body.classList.add('kid1');kidPath()}
function show(){panels.forEach((p,i)=>p.hidden=i!==tab);[...document.getElementById('nav').children].forEach((b,i)=>b.setAttribute('aria-selected',i===tab))}
if(!CHILD)TABS.forEach((t,i)=>{const b=$(`<button role="tab">${t}</button>`);b.onclick=()=>{tab=i;show()};document.getElementById('nav').append(b)});
document.querySelector('#party button').onclick=()=>party().hidden=true;
// next child: reset the three child tabs only; the teacher's record and recordings stay
document.getElementById('again').onclick=()=>{panels.slice(0,3).forEach((p,i)=>{p.innerHTML='';delete p.dataset.done;panel=p;views[i]()});if(CHILD)kidPath();tab=0;show();scrollTo(0,0)};
show();
loadVoices();

let lastY=300;addEventListener('pointerdown',e=>lastY=e.pageY,true);
if(window.frameElement){document.body.classList.add('in');const fit=()=>{frameElement.style.height=Math.ceil(document.body.getBoundingClientRect().height)+'px'};new ResizeObserver(fit).observe(document.body);fit();
  const p=party();p.style.position='absolute';p.style.bottom='auto';p.style.height='440px';new MutationObserver(()=>{p.style.top=Math.max(0,lastY-260)+'px'}).observe(p,{attributes:true,attributeFilter:['hidden']})}
