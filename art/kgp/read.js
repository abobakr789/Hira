window.HiraKGRead=function(){let TXT={}
const X=t=>{const g=TXT[t]
return g?`<svg class="kgr-t" viewBox="0 ${-g.t} ${g.w} ${g.t+g.b}" style="aspect-ratio:${g.w}/${g.t+g.b};width:${g.w/1e3}em" role="img" aria-label="${t.replace(/\u200d/g,"")}"><path d="${g.d}"/></svg>`:t}
const CSS=`.kgr{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(10px,calc(var(--sh)*.03),26px);width:100%;height:var(--sh);color:#0B2F52}.kgr-t{display:block;max-width:100%;overflow:visible}.kgr-t path{fill:currentColor}\n.kgr-p{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;background:#fff;border-radius:34px;box-shadow:0 8px 0 #A5D0F3;padding:14px 26px 18px;max-width:100%;min-width:min(78%,360px)}.kgr-p img{height:calc(var(--sh)*.26);max-width:100%;object-fit:contain}.kgr-w{display:grid;place-items:center;min-height:1.75em;font-size:clamp(46px,calc(var(--sh)*.13),92px);color:#0D4C8C;max-width:100%}.kgr-w.done{color:#2F7D40}.kgr-w .hole{display:flex;gap:10px;align-items:center}.kgr-w .hole i{width:.34em;height:.1em;border-radius:1em;background:#A5D0F3}\n.kgr-c{display:flex;justify-content:center;gap:clamp(7px,2vw,24px);width:100%}.kgp .kgr-b{flex:0 1 170px;min-width:0;min-height:max(84px,calc(var(--sh)*.2));display:grid;place-items:center;padding:8px 4px 14px;background:#fff;border:4px solid #fff;border-radius:28px;box-shadow:0 7px 0 #A5D0F3;color:#0B2F52;font-size:clamp(32px,min(calc(var(--sh)*.09),9.5vw),68px);transition:opacity .3s,transform .3s}.kgr-b.gone{opacity:0;pointer-events:none;transform:scale(.6)}.kgr-b.no{animation:kgr-no .35s 2}@keyframes kgr-no{25%{transform:translateX(-7px)}75%{transform:translateX(7px)}}.kgr-b.tip{animation:kgp-tip .7s ease-in-out infinite}.kgp .kgr-b.pic{height:calc(var(--sh)*.27)}.kgr-b.pic img{width:100%;height:100%;object-fit:contain;min-height:0}.kgr-b.yes{border-color:#2F7D40;background:#E8F7EA}\n.kgr-s{font-size:clamp(28px,calc(var(--sh)*.066),58px);line-height:1;padding:26px 28px 30px}.kgr-g{display:flex;justify-content:center;gap:clamp(10px,3vw,26px);animation:kgp-pop .4s}.kgr-g img{height:clamp(64px,calc(var(--sh)*.15),130px);max-width:28vw;object-fit:contain}.kgr-g:empty{display:none}.kgr-m{display:flex;align-items:center;justify-content:center;gap:16px;flex-wrap:wrap}.kgp .kgr-l{position:relative;width:clamp(104px,calc(var(--sh)*.24),170px);aspect-ratio:1;border:5px solid #fff;border-radius:50%;background:#1266BB;box-shadow:0 7px 0 #0D4C8C,0 0 0 calc(var(--v,0)*34px) #FFE08A99;display:grid;place-items:center;transition:box-shadow .08s}.kgr-l img{height:66%;filter:none}.kgr-l.on{background:#0D4C8C}.kgr-l .off,.kgr-l.on .mic{display:none}.kgr-l.on .off{display:block}.kgr-l svg{width:52%;height:52%}\n.kgp .kgr-k{display:flex;align-items:center;gap:10px;min-height:62px;padding:6px 24px 12px;border:4px solid #fff;border-radius:32px;background:#fff;color:#0D4C8C;box-shadow:0 6px 0 #A5D0F3;font-size:clamp(20px,calc(var(--sh)*.04),28px)}.kgp .kgr-k.go{background:#1266BB;color:#fff;box-shadow:0 6px 0 #0D4C8C}.kgr-k svg.ic{width:28px;height:28px;flex:none}.kgr-h{min-height:1.9em;font-size:clamp(18px,calc(var(--sh)*.036),27px);color:#0B2F52;background:#fffffff0;border-radius:20px;padding:6px 18px 10px;display:grid;place-items:center;max-width:100%}\n.kgr.wide{flex-direction:row;gap:26px}.kgr.wide .kgr-p{flex:1 1 46%;min-width:0}.kgr.wide .kgr-r{flex:1 1 50%}.kgr-r{display:flex;flex-direction:column;align-items:center;gap:14px;width:100%;min-width:0}.kgr.wide .kgr-p img{height:calc(var(--sh)*.4)}.kgr.wide .kgr-w{font-size:clamp(40px,calc(var(--sh)*.2),100px)}\n.kgr-e img{height:calc(var(--sh)*.28)}\n@media(prefers-reduced-motion:reduce){.kgr *{animation:none!important;transition:none!important}}`
const css=()=>{if(document.getElementById("kgrCss"))return
const s=document.createElement("style")
s.id="kgrCss"
s.textContent=CSS
document.head.append(s)}
const sv=d=>`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`,PLAY=sv('<path d="M8 5v14l11-7Z" fill="currentColor"/>'),AG=sv('<path d="M4 12a8 8 0 1 0 2.600-5.900M4 4v5h5"/>'),OK=sv('<path d="M4 13l5 5L20 6"/>'),MIC='<svg class="mic" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><rect x="8.500" y="2.500" width="7" height="12" rx="3.500" fill="#fff"/><path d="M5 11.500a7 7 0 0 0 14 0M12 18.500v3"/></svg><svg class="off" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="3" fill="#fff"/></svg>'
function games(c){const{L,o,stage2,swap,later,alive,tell,setLamps,light,good,act,show,guideWith,shuffle,fx,burst,eye,calm,hush}=c
const wide=w=>c.setFit(()=>{const a=c.area()
w.classList.toggle("wide",a.w>a.h*1.35)})
const home=()=>{const S=L.read.say,w=stage2(`<div class="kgr"><div class="kgr-p kgr-e" style="gap:14px"><small style="font-size:22px;color:#1266BB">${X(S.h)}</small><img alt="" src="art/icons-v13/family.webp"><span style="font-size:clamp(20px,calc(var(--sh)*.045),32px)">${X(S.home)}</span><button type="button" class="kgr-k go" aria-label="سأفعل">${OK}</button></div></div>`),b=w.querySelector("button")
act("wave")
tell(S.home)
guideWith(()=>show(b),2500)
b.onclick=()=>{b.onclick=null
c.noHelp()
burst(b)
act("big")
later(c.done,800)}}
return{mk(){const W=L.read.w,A=L.words
setLamps(A.length)
let i=0;(function next(){if(i===A.length)return c.done()
const word=A[i],g=W[word],N=g.c.length
let k=0,slips=0,busy=false
const other=i?A.flatMap(x=>W[x].t.slice(0,1).map((t,j)=>[t,W[x].c[j]])).filter(([,s])=>!g.c.includes(s)):[],T=g.t.map((t,j)=>({t,s:g.c[j]}))
if(other.length){const x=shuffle(other)[0]
T.push({t:x[0],s:x[1],x:1})}let O=shuffle(T)
if(N>1&&O.slice(0,N).every((x,j)=>x===T[j]))O=O.slice(1).concat(O[0])
const w=stage2(`<div class="kgr"><div class="kgr-p"><img alt="" src="${g.p}"><div class="kgr-w"></div></div><div class="kgr-r"><div class="kgr-c">${O.map(x=>`<button type="button" class="kgr-b" data-s="${x.s}">${X(x.t)}</button>`).join("")}</div></div></div>`)
wide(w)
const box=w.querySelector(".kgr-w"),B=[...w.querySelectorAll(".kgr-b")],right=()=>B.find(b=>b.dataset.s===g.c[k]&&!b.classList.contains("gone")),draw=()=>{box.innerHTML=k?X(g.g[k-1]):`<span class="hole">${"<i></i>".repeat(N)}</span>`}
draw()
act("ask")
tell(word)
guideWith(first=>{if(!first)show(slips>1?right():w.querySelector("img"))},0)
B.forEach(b=>b.onclick=()=>{if(busy)return
c.noHelp()
const ok=b.dataset.s===g.c[k]
if(o.log)o.log({s:"mk",want:g.c[k],got:b.dataset.s,ok,...slips?{aid:1}:{}})
if(!ok){slips++
act("oops")
fx.place()
b.classList.remove("no")
void b.offsetWidth
b.classList.add("no")
if(slips>1)right().classList.add("tip")
return}B.forEach(x=>x.classList.remove("tip"))
b.classList.add("gone")
fx.pick()
k++
draw()
if(k<N){slips=0
return guideWith(first=>{if(!first)show(slips>1?right():box)},0)}busy=true
box.classList.add("done")
good(box)
burst(box)
tell(word,"",c.praise(1))
i++
later(()=>swap(next),2600)})})()},rd(){const W=L.read.w,A=shuffle(L.words),all=Object.keys(W)
setLamps(A.length)
let i=0;(function next(){if(i===A.length)return home()
const word=A[i],first=word[0],near=shuffle(L.words.filter(x=>x!==word)).concat(shuffle(all.filter(x=>x!==word&&x[0]===first&&!L.words.includes(x)))),O=shuffle([word,...new Set(near)].slice(0,3))
let slips=0,busy=false
const w=stage2(`<div class="kgr"><div class="kgr-p"><div class="kgr-w">${X(word)}</div></div><div class="kgr-r"><div class="kgr-c">${O.map(x=>`<button type="button" class="kgr-b pic" data-s="${x}" aria-label="صورة"><img alt="" src="${W[x].p}"></button>`).join("")}</div></div></div>`)
wide(w)
const B=[...w.querySelectorAll(".kgr-b")],right=B.find(b=>b.dataset.s===word),box=w.querySelector(".kgr-w")
act("ask")
tell(L.read.say.rd)
guideWith(f=>{if(!f)show(slips?right:box)},0)
B.forEach(b=>b.onclick=()=>{if(busy)return
c.noHelp()
const ok=b===right
if(o.log)o.log({s:"rd",want:word,got:b.dataset.s,ok,...slips?{aid:1}:{}})
if(!ok){slips++
act("oops")
fx.place()
tell(b.dataset.s)
b.classList.add("no")
busy=true
const h=document.createElement("span")
h.className="kgr-cap"
h.style.cssText="position:absolute;inset:auto 4px 6px;display:grid;place-items:center;font-size:clamp(18px,calc(var(--sh)*.036),26px);background:#fffffff0;border-radius:12px;padding:0 4px 6px"
h.innerHTML=X(b.dataset.s)
b.style.position="relative"
b.append(h)
return later(()=>{b.style.opacity=.4
b.disabled=true
busy=false
if(slips>1)right.classList.add("tip")},1500)}busy=true
right.classList.remove("tip")
b.classList.add("yes")
box.classList.add("done")
good(b)
burst(b)
tell(word,"",c.praise(1))
i++
later(()=>swap(next),2400)})})()},vo(){const S=L.read.say,A=L.lines
setLamps(A.length)
let i=0,st=null,ctx=null,url="",closed=false
const can=!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder)
const bare=t=>t.replace(/[\u064b-\u0652\u0670.!؟،:]/g,""),W={}
Object.keys(L.read.w).forEach(x=>W[bare(x)]=L.read.w[x].p)
const pics=s=>[...new Set(bare(s).split(/\s+/).map(x=>W[x]||W[x.replace(/^و?(ال)?/,"")]).filter(Boolean))].slice(0,3).map(p=>`<img alt="" src="${p}">`).join("")
const free=()=>{if(url)URL.revokeObjectURL(url)
url=""},off=()=>{if(closed)return
closed=true
if(st)st.getTracks().forEach(t=>t.stop())
st=null
if(ctx)ctx.close().catch(()=>{})
ctx=null
free()}
const watch=setInterval(()=>{if(!alive()||closed){off()
clearInterval(watch)}},500);(function next(){free()
if(i===A.length){off()
return home()}const line=A[i],model=c.rec(line)
const w=stage2(`<div class="kgr"><div class="kgr-p kgr-s">${X(line)}</div><div class="kgr-r"><div class="kgr-g"></div><div class="kgr-h"></div><div class="kgr-m"></div></div></div>`)
wide(w)
const h=w.querySelector(".kgr-h"),m=w.querySelector(".kgr-m"),hint=t=>{h.innerHTML=X(t)}
const fwd=b=>{b.onclick=null
c.noHelp()
hush()
if(au)au.pause()
light(b)
act("big")
i++
later(()=>swap(next),700)}
let au=null
const plain=()=>{hint(S.nomic)
tell(S.nomic)
m.innerHTML=`<button type="button" class="kgr-k go">${X(S.next)}${OK}</button>`
const b=m.firstElementChild
b.onclick=()=>fwd(b)
guideWith(f=>{if(!f)show(b)},0)}
const ready=()=>{w.querySelector(".kgr-g").innerHTML=""
hint(S.vo)
m.innerHTML=`<button type="button" class="kgr-l" aria-label="${S.vo}">${MIC}</button>`
const b=m.firstElementChild
tell(S.vo)
act("ask")
guideWith(f=>{if(!f)show(b)},0)
b.onclick=()=>rec(b)}
const rec=async b=>{b.onclick=null
c.noHelp()
hush()
try{if(!st)st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}})}catch(e){return w.isConnected&&plain()}if(closed||!alive()||!w.isConnected){closed=false
return off()}let mr
try{mr=new MediaRecorder(st)}catch(e){return plain()}const D=[]
mr.ondataavailable=e=>e.data&&e.data.size&&D.push(e.data)
let on=true,t0=Date.now()
try{ctx=ctx||new(window.AudioContext||window.webkitAudioContext)
ctx.resume&&ctx.resume()
const an=ctx.createAnalyser()
an.fftSize=512
ctx.createMediaStreamSource(st).connect(an)
const d=new Uint8Array(an.fftSize);(function lv(){if(!on||!w.isConnected)return
an.getByteTimeDomainData(d)
let s=0
for(const x of d)s+=(x-128)*(x-128)
b.style.setProperty("--v",Math.min(1,Math.sqrt(s/d.length)/22).toFixed(2))
requestAnimationFrame(lv)})()}catch(e){}const end=()=>{if(!on)return
on=false
b.style.setProperty("--v",0)
try{mr.stop()}catch(e){}}
mr.onstop=()=>{if(!w.isConnected||!alive())return
free()
url=URL.createObjectURL(new Blob(D,{type:mr.mimeType||"audio/webm"}))
after()}
mr.start()
b.classList.add("on")
act("ear")
hint(S.stop)
b.onclick=()=>{if(Date.now()-t0>500)end()}
later(end,14e3)}
const after=()=>{w.querySelector(".kgr-g").innerHTML=pics(line)
hint(S.hear)
m.innerHTML=`<button type="button" class="kgr-k" data-m>${PLAY}${X(S.mine)}</button>${model?`<button type="button" class="kgr-k" data-s aria-label="استمع إلى القراءة"><img alt="" src="art/salem/think.webp" style="height:44px">${PLAY}</button>`:""}<button type="button" class="kgr-k" data-a>${AG}${X(S.again)}</button><button type="button" class="kgr-k go" data-n>${X(S.next)}${OK}</button>`
const q=s=>m.querySelector(s),mine=()=>{hush()
if(au)au.pause()
au=new Audio(url)
au.play().catch(()=>{})
act("ear")}
q("[data-m]").onclick=mine
if(model)q("[data-s]").onclick=()=>{if(au)au.pause()
tell(line)}
q("[data-a]").onclick=()=>{if(au)au.pause()
ready()}
q("[data-n]").onclick=e=>fwd(e.currentTarget)
mine()
if(o.log)o.log({s:"vo",want:i+1,got:i+1,ok:true})
guideWith(f=>{if(!f)show(q("[data-n]"))},0)}
can?ready():plain()})()}}}const load=async key=>{const r=await fetch("art/kgp/read.json?v=1")
if(!r.ok)throw new Error(key)
const D=await r.json()
TXT=D.txt
css()
const words=D.mk[key],lines=D.vo[key]
if(!words&&!lines)throw new Error(key)
return{read:D,words,lines,say:{mk:D.say.mk,rd:D.say.rd,vo:D.say.vo},puz:(words||Object.keys(D.w).slice(0,8)).map(x=>({p:D.w[x].p,n:[x,x]}))}}
return{games,load}}()
