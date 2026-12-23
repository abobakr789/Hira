window.HiraKG=function(){const V="1"
let DATA,VOICE={},run=0,audio=null,said=""
const load=()=>DATA||(DATA=Promise.all([fetch("art/kgp/data.json?v="+V).then(r=>{if(!r.ok)throw 0
return r.json()}),fetch("art/kgp/voice/index.json?v="+V).then(r=>r.ok?r.json():{}).catch(()=>({}))]).then(([d,v])=>{VOICE=v||{}
return d}).catch(e=>{DATA=null
throw e}))
const keyOf=code=>{const m=/^KG([12])-(N|NN)-T\d-L(\d+)/.exec(code||"")
return m?m[1]+"-"+m[3].padStart(2,"0"):null}
const snd=k=>{try{window.HiraArcade.sound.p(k)}catch(e){}}
function stop(){try{if(audio)audio.pause()
audio=null
speechSynthesis.cancel()}catch(e){}}function say(t,en){said=t
stop()
const tts=()=>{try{const u=new SpeechSynthesisUtterance(t)
u.lang=en?"en-GB":"ar-SA"
u.rate=.8
speechSynthesis.speak(u)}catch(e){}}
if(VOICE[t]){audio=new Audio("art/kgp/voice/"+VOICE[t])
audio.play().catch(tts)}else tts()}const svg=(b,v)=>`<svg viewBox="0 0 ${v||"48 48"}" fill="none" stroke="#2B2A26" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${b}</svg>`
const lamp=svg('<path d="M15 2v5"/><path d="M8 13q7-9 14 0z" fill="#1F6F68"/><path class="kg-g" d="M8 13h14l3 11-5 10H10L5 24z"/><path d="M10 34h10v4H10z" fill="#1F6F68"/>',"30 40")
const star=svg('<path d="m24 5 5.5 12 13 1.500-9.700 8.800 2.700 13L24 33.700 12.500 40.300l2.700-13L5.500 18.500l13-1.500z" fill="#F2C14E"/>')
const ICON={listen:svg('<path d="M14 20a10 10 0 1 1 20 0c0 8-8 9-8 15a6 6 0 0 1-11 3" fill="#F4CFA3"/><path d="M20 21a4 5 0 0 1 8 0"/><path d="M39 12q4 7 0 14"/>'),story:svg('<rect x="3" y="12" width="12" height="17" rx="3" fill="#A8C686"/><rect x="18" y="12" width="12" height="17" rx="3" fill="#F2C14E"/><rect x="33" y="12" width="12" height="17" rx="3" fill="#D9925B"/><path d="M38 38H10m4-4-4 4 4 4"/>'),pairs:svg('<rect x="5" y="10" width="17" height="27" rx="4" fill="#1F6F68"/><rect x="26" y="10" width="17" height="27" rx="4" fill="#fff"/><circle cx="34.500" cy="23.500" r="5" fill="#F2C14E"/>'),hear:svg('<path d="M8 19h7l10-9v28l-10-9H8z" fill="#fff"/><path d="M31 17q5 7 0 14M36 12q9 12 0 24"/>'),home:svg('<path d="M7 23 24 8l17 15"/><path d="M12 21v19h24V21" fill="#F7E3B5"/><path d="M21 40V29h6v11"/>'),again:svg('<path d="M38 24a14 14 0 1 1-5-10.700" stroke-width="4"/><path d="M34 5v9h-9" stroke-width="4"/>')}
const NAMES={listen:["اِسْمَعْ وَالْمِسْ","Listen and tap"],story:["اِسْمَعِ الْحِكايَةَ ثُمَّ رَتِّبْها","Listen to the story, then put it in order"],pairs:["اِبْحَثْ عَنِ الْمُتَشابِهَيْنِ","Find the two the same"]}
const SHORT={listen:["اِسْمَعْ وَالْمِسْ","Listen and tap"],story:["رَتِّبِ الْحِكايَةَ","The story"],pairs:["المُتَشابِهانِ","Find the pair"]}
const CSS=`\n.kgp{font-family:Qomra,sans-serif;color:#2B2A26;text-align:center;background:linear-gradient(#FFF9EC,#FBF0D8);border:3px solid #2B2A26;border-radius:28px;padding:14px;margin:0 0 16px;position:relative;overflow:hidden}\n.kgp button{font-family:Qomra,sans-serif;color:#2B2A26;cursor:pointer;-webkit-tap-highlight-color:transparent}\n.arc-menu:has(.kgp) .arc-card:disabled{display:none}\n.kgp svg{display:block}.kgp-menu{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:14px}\n.kgp-pick{background:#fff;border:3px solid #2B2A26;border-radius:24px;padding:14px 8px 10px;box-shadow:0 6px 0 #2B2A26;transition:transform .12s}\n.kgp-pick:active{transform:translateY(5px);box-shadow:0 1px 0 #2B2A26}.kgp-pick svg{width:96px;height:96px;margin:0 auto}.kgp-pick b{display:block;font-weight:800;font-size:1.25rem;margin-top:6px}\n.kgp-pick.listen{background:#E3F2EF}.kgp-pick.story{background:#FDF0C9}.kgp-pick.pairs{background:#FBE3D6}\n.kgp-bar{display:flex;align-items:center;justify-content:space-between;gap:8px}\n.kgp-round{width:68px;height:68px;flex:none;border-radius:50%;border:3px solid #2B2A26;background:#F2C14E;display:grid;place-items:center;padding:0;box-shadow:0 4px 0 #2B2A26}.kgp-round.w{background:#fff}.kgp-round svg{width:40px;height:40px}\n.kgp-lamps{display:flex;gap:6px;flex-wrap:wrap;justify-content:center}.kgp-lamps i{width:28px;height:37px}.kgp-lamps .kg-g{fill:#fff;transition:fill .3s}.kgp-lamps .lit{animation:kgp-pop .6s}.kgp-lamps .lit .kg-g{fill:#F2C14E}\n.kgp-grid{display:grid;gap:14px;margin:18px auto 0;max-width:640px;grid-template-columns:repeat(3,1fr)}.kgp-grid.two{grid-template-columns:1fr 1fr;max-width:460px}\n.kgp .kgp-tile{aspect-ratio:1;min-width:0;background:#fff;border:3px solid #2B2A26;border-radius:26px;display:flex;align-items:center;justify-content:center;gap:4px;padding:8px;position:relative;box-shadow:0 6px 0 #2B2A26;animation:kgp-in .35s both;transition:transform .12s,opacity .3s}\n.kgp-tile:active{transform:translateY(4px)}.kgp-tile img{max-width:100%;max-height:100%;min-width:0;min-height:0;flex:1 1 0;width:0;height:100%;object-fit:contain;pointer-events:none}\n.kgp .kgp-tile.ok{background:#DCEFD8;border-color:#2F7D40;animation:kgp-pop .6s}.kgp .kgp-tile.no{animation:kgp-shake .45s}\n.kgp-num{position:absolute;top:6px;inset-inline-start:6px;width:40px;height:40px;border-radius:50%;background:#1F6F68;color:#fff;font:800 24px/40px Qomra,sans-serif;font-variant-numeric:lining-nums}\n.kgp-back{position:absolute;inset:8px;border-radius:18px;background:#1F6F68;display:flex;align-items:center;justify-content:center}.kgp-back i{width:45%;aspect-ratio:3/4}\n.kgp-flip{animation:kgp-flip .3s}\n.kgp-guide{display:block;height:150px;margin:14px auto 0;object-fit:contain}\n.kgp-spark{position:absolute;width:26px;height:26px;left:50%;top:50%;margin:-13px;pointer-events:none;animation:kgp-spark .8s ease-out forwards}\n.kgp-end .kgp-guide{height:230px;animation:kgp-jump .9s ease-in-out 3}\n.kgp-stars{display:flex;justify-content:center;gap:8px}.kgp-stars i{width:64px;height:64px;animation:kgp-in .5s both}\n.kgp-acts{display:flex;justify-content:center;gap:28px;margin:14px 0 6px}\n@media(max-width:520px){.kgp{padding:10px}.kgp-menu{grid-template-columns:repeat(3,1fr);gap:8px}.kgp-pick{border-radius:18px;padding:10px 3px 8px}.kgp-pick svg{width:64px;height:64px}.kgp-pick b{font-size:.95rem}.kgp-grid{gap:9px}.kgp .kgp-tile{border-radius:18px;padding:5px}.kgp-round{width:58px;height:58px}.kgp-lamps i{width:22px;height:29px}.kgp-guide{height:120px}}\n@keyframes kgp-in{from{transform:scale(.5);opacity:0}}@keyframes kgp-pop{45%{transform:scale(1.12)}}\n@keyframes kgp-shake{20%,60%{transform:translateX(9px) rotate(2deg)}40%,80%{transform:translateX(-9px) rotate(-2deg)}}\n@keyframes kgp-flip{from{transform:rotateY(90deg)}}@keyframes kgp-jump{50%{transform:translateY(-16px)}}\n@keyframes kgp-spark{to{transform:translate(var(--x),var(--y)) rotate(200deg) scale(.3);opacity:0}}\n@media(prefers-reduced-motion:reduce){.kgp *{animation:none!important;transition:none!important}}`
const shuffle=a=>{a=a.slice()
for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a}
const imgs=p=>[].concat(p).map(s=>`<img alt="" src="${s}">`).join("")
function open(o,L,game){const root=o.root,k=o.en?1:0,mine=++run
const T=(a,b)=>o.en?b:a
const alive=()=>mine===run&&root.querySelector(".kgp-game")===box
const later=(f,ms)=>setTimeout(()=>{if(alive())f()},ms)
const tell=t=>say(t,o.en)
const buddy=Math.random()<.5?"salem":"salama",face=p=>`art/${buddy}/${p}.webp`
root.innerHTML=`<div class="kgp kgp-game" dir="${o.en?"ltr":"rtl"}"><div class="kgp-bar"><button type="button" class="kgp-round w" data-home aria-label="${T("رجوع","Back")}">${ICON.home}</button><div class="kgp-lamps"></div><button type="button" class="kgp-round" data-hear aria-label="${T("أعد الصوت","Say it again")}">${ICON.hear}</button></div><div class="kgp-stage"></div><img class="kgp-guide" alt="" src="${face("listen")}"></div>`
const box=root.querySelector(".kgp-game"),stage=box.querySelector(".kgp-stage"),lamps=box.querySelector(".kgp-lamps"),guide=box.querySelector(".kgp-guide")
box.querySelector("[data-home]").onclick=()=>{run++
stop()
snd("tick")
o.back()}
box.querySelector("[data-hear]").onclick=()=>tell(said)
let lit=0,total=0,slips=0
const setLamps=n=>{total=n
lamps.innerHTML=`<i>${lamp}</i>`.repeat(n)}
const light=()=>{const e=lamps.children[lit++]
if(e)e.className="lit"}
let mood
const act=p=>{guide.src=face(p)
clearTimeout(mood)
if(p!=="listen")mood=setTimeout(()=>{guide.src=face("listen")},1600)}
const spark=b=>{for(let i=0;i<6;i++){const s=document.createElement("i")
s.className="kgp-spark"
s.innerHTML=star
const a=i/6*6.283
s.style.setProperty("--x",Math.cos(a)*80+"px")
s.style.setProperty("--y",Math.sin(a)*80+"px")
b.append(s)
setTimeout(()=>s.remove(),850)}}
const good=b=>{b.classList.add("ok")
spark(b)
snd("ok")
light()
act("cheer")}
const bad=b=>{slips++
b.classList.remove("no")
void b.offsetWidth
b.classList.add("no")
snd("no")
act("think")}
const grid=two=>{stage.innerHTML=`<div class="kgp-grid${two?" two":""}"></div>`
return stage.firstChild}
const tile=(g,html,fn,i)=>{const b=document.createElement("button")
b.type="button"
b.className="kgp-tile"
b.style.animationDelay=i*.08+"s"
b.innerHTML=html
b.onclick=()=>fn(b)
g.append(b)
return b}
function done(){const stars=slips===0?3:slips<=2?2:1
stage.innerHTML=`<div class="kgp-end"><div class="kgp-stars">${[0,1,2].slice(0,stars).map(i=>`<i style="animation-delay:${i*.35}s">${star}</i>`).join("")}</div><img class="kgp-guide" alt="" src="${face("great")}"><div class="kgp-acts"><button type="button" class="kgp-round" data-again aria-label="${T("مرّة أخرى","Again")}">${ICON.again}</button><button type="button" class="kgp-round w" data-menu aria-label="${T("لعبة أخرى","Another game")}">${ICON.home}</button></div><p class="arc-pts" aria-live="polite"></p></div>`
guide.remove()
lamps.querySelectorAll("i").forEach(e=>e.className="lit")
snd("win")
tell(T("رائِعٌ! أَنْهَيْتَ اللُّعْبَةَ.","Excellent! You finished."))
stage.querySelector("[data-again]").onclick=()=>{snd("tick")
open(o,L,game)}
stage.querySelector("[data-menu]").onclick=()=>{run++
stop()
snd("tick")
o.back()}
const pts=stage.querySelector(".arc-pts"),max=total,score=Math.max(0,Math.round(total-slips))
if(o.onFinish)Promise.resolve(o.onFinish("kg-"+game,score,max,[])).then(h=>{pts.innerHTML=h||""}).catch(()=>{})}const G={listen(){const R=shuffle(L.listen).slice(0,5)
setLamps(R.length)
let i=0;(function next(){if(i===R.length)return done()
const r=R[i],g=grid(r.o.length===2)
let busy=false
shuffle(r.o).forEach((x,n)=>tile(g,imgs(x.p),b=>{if(busy)return
if(x.ok){busy=true
good(b)
tell(x.n[k])
i++
later(next,1900)}else{bad(b)
tell(x.n[k])
later(()=>{if(!busy)tell(r.q[k])},1500)}},n))
tell(r.q[k])})()},story(){const P=L.story
setLamps(P.length)
const g=grid(false),shown=P.map(x=>tile(g,imgs(x.p),()=>{},0))
shown.forEach(b=>{b.style.animation="none"
b.style.opacity=0})
P.forEach((x,i)=>later(()=>{shown[i].style.opacity=1
shown[i].classList.add("kgp-flip")
shown[i].style.animation=""
tell(x.n[k])},i*3e3+200))
later(()=>{const g2=grid(false)
let at=0,m=shuffle(P.map((x,i)=>i))
if(m.every((v,i)=>v===i))m.reverse()
m.forEach((i,n)=>tile(g2,imgs(P[i].p),b=>{if(b.classList.contains("ok"))return
if(i!==at){bad(b)
tell(T("حاوِلْ مَرَّةً أُخْرى","Try again"))
return}at++
good(b)
b.insertAdjacentHTML("beforeend",`<span class="kgp-num">${at}</span>`)
tell(P[i].n[k])
if(at===P.length)later(done,2800)},n))
tell(T("ماذا حَدَثَ أَوَّلًا؟ ثُمَّ ماذا؟","What happened first? Then next?"))},P.length*3e3+500)},pairs(){const C=shuffle(L.pairs).slice(0,3)
setLamps(C.length)
let first=null,found=0,busy=false
const g=grid(false),back=`<span class="kgp-back"><i>${lamp.replace('class="kg-g"','fill="#F2C14E"')}</i></span>`
const flip=(b,html)=>{b.style.animation="none"
b.classList.remove("kgp-flip")
b.innerHTML=html
void b.offsetWidth
b.style.animation=""
b.style.animationDelay="0s"
b.classList.add("kgp-flip")}
shuffle(C.concat(C)).forEach((c,n)=>tile(g,back,b=>{if(busy||b.classList.contains("ok")||first&&first.b===b)return
flip(b,imgs(c.p))
snd("flip")
tell(c.n[k])
if(!first){first={b,c}
return}const a=first
first=null
if(a.c===c){a.b.classList.add("ok")
good(b)
if(++found===C.length)later(done,1800)}else{busy=true
slips+=.25
later(()=>{flip(a.b,back)
flip(b,back)
busy=false},1400)}},n))
tell(T("اِبْحَثْ عَنِ الْمُتَشابِهَيْنِ","Find the two the same"))}}
tell(NAMES[game][k])
later(()=>{slips=0
G[game]()},game==="story"?2800:1600)
box.scrollIntoView({block:"start",behavior:"smooth"})}async function strip(host,o){const key=keyOf(o.code)
if(!key)return
let d
try{d=await load()}catch(e){return}const L=d[key]
if(!L||!host.isConnected)return
if(!document.getElementById("kgpCss")){const s=document.createElement("style")
s.id="kgpCss"
s.textContent=CSS
document.head.append(s)}const games=["listen","story","pairs"].filter(g=>L[g]&&L[g].length)
if(!games.length)return
const k=o.en?1:0
host.innerHTML=`<div class="kgp" dir="${o.en?"ltr":"rtl"}"><div class="kgp-menu">${games.map(g=>`<button type="button" class="kgp-pick ${g}" data-kg="${g}">${ICON[g]}<b>${SHORT[g][k]}</b></button>`).join("")}</div></div>`
host.querySelectorAll("[data-kg]").forEach(b=>b.onclick=()=>{snd("tick")
open(o,L,b.dataset.kg)})}window.addEventListener("hashchange",()=>{run++
stop()})
return{strip,keyOf}}()