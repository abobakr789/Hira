window.HiraKGSurah=function(){const CSS=`@font-face{font-family:"KgsMushaf";src:url("art/fonts/uthmanic-hafs.woff2") format("woff2");font-display:swap}\n.kgs{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(8px,calc(var(--sh)*.02),18px);width:100%;height:var(--sh);color:#0B2F52}.kgs *{box-sizing:border-box}\n.kgs-m{width:min(100%,760px);display:flex;flex-direction:column;align-items:center;background:#fff;border:3px solid #80BDF0;outline:5px solid #D3E9FB;outline-offset:-11px;border-radius:26px;padding:16px 22px 14px;min-height:0;flex:0 1 auto;box-shadow:0 7px 0 #A5D0F3}\n.kgs-m h3{margin:0;font-size:clamp(17px,calc(var(--sh)*.032),26px);line-height:1.6;color:#1266BB;font-weight:800}.kgs-q{font-family:"KgsMushaf",serif;font-weight:400;line-height:1.95;text-align:center;direction:rtl;margin:0;font-size:var(--f,30px)}.kgs-m .bs{font-size:calc(var(--f,30px)*.86);line-height:1.8}\n.kgs-tx{overflow:hidden;width:100%;max-height:var(--mh)}.kgs-tx span{border-radius:12px;padding:0 .12em;transition:background .3s;-webkit-box-decoration-break:clone;box-decoration-break:clone}.kgs-tx span.on,.kgs-tx .bs.on{background:#D6EEFF}.kgs-tx span.new{background:#DFF3E2}.kgs-tx i{font-style:normal;color:#0F5E44;white-space:nowrap}\n.kgp .kgs-put{width:100%;min-height:58px;margin-top:6px;border:3px dashed #80BDF0;border-radius:18px;background:#F3FAFF;color:#4B6785;font:700 clamp(16px,calc(var(--sh)*.03),22px)/1.5 inherit;font-family:inherit;padding:4px 12px 9px}.kgp .kgs-put.go{border:3px solid #1266BB;background:#1266BB;color:#fff;animation:kgp-tip .8s ease-in-out infinite}\n.kgs-c{width:min(100%,760px);display:grid;gap:10px}.kgp .kgs-a{position:relative;display:flex;align-items:center;gap:12px;width:100%;min-height:64px;padding:6px 14px 8px;border:4px solid #fff;border-radius:22px;background:#fff;box-shadow:0 6px 0 #A5D0F3;color:#0B2F52;text-align:center}.kgs-a .kgs-q{flex:1;min-width:0;line-height:1.75}.kgs-a>svg{flex:none;width:40px;height:40px;padding:8px;border-radius:50%;background:#1266BB}.kgs-a.sel{border-color:#1266BB;background:#EAF6FF}.kgs-a.play>svg{background:#2F7D40}.kgs-a.tip{animation:kgp-tip .8s ease-in-out infinite}\n.kgs-b{display:flex;flex-wrap:wrap;justify-content:center;gap:12px}.kgs-b{flex:none}.kgp .kgs-go{display:flex;align-items:center;gap:10px;min-height:60px;padding:4px clamp(14px,5vw,26px) 9px;border:4px solid #fff;border-radius:32px;background:#1266BB;color:#fff;font-weight:800;font-size:clamp(18px,calc(var(--sh)*.034),25px);font-family:inherit;box-shadow:0 6px 0 #0D4C8C}.kgp .kgs-go.w{background:#fff;color:#0D4C8C;box-shadow:0 6px 0 #A5D0F3}.kgs-go svg{width:26px;height:26px}\n.kgs-tx [hidden]{display:none}.kgs-off{margin:0;padding:6px 16px 10px;border-radius:16px;background:#FFF3D6;font-weight:700;font-size:17px;text-align:center}\n.kgs.tiny .kgs-m{padding:12px 16px 10px;outline-offset:-9px}.kgs.tiny .kgs-c{gap:7px}.kgs.tiny .kgs-m h3{font-size:15px;line-height:1.4}.kgp .kgs.tiny .kgs-put{min-height:46px;margin-top:2px}.kgp .kgs.tiny .kgs-a{min-height:52px;padding:2px 10px 4px;box-shadow:0 4px 0 #A5D0F3}.kgs.tiny .bs:not(:only-child):has(+ p > span){display:none}.kgs.tiny:not(:has(.kgs-c)) .bs{display:block!important}.kgs.wide{flex-direction:row;gap:20px}.kgs.wide .kgs-m{flex:1 1 52%}.kgs.wide .kgs-c,.kgs.wide .kgs-b{flex:1 1 44%}.kgs.wide .kgs-b{flex-direction:column;align-items:center}\n@media(prefers-reduced-motion:reduce){.kgs *{animation:none!important;transition:none!important}}`
const css=()=>{if(document.getElementById("kgsCss"))return
const s=document.createElement("style")
s.id="kgsCss"
s.textContent=CSS
document.head.append(s)}
const PLAY='<svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M7 4v16l13-8Z"/></svg>',EAR='<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.500V5.500L7.500 9.500Z" fill="#fff"/><path d="M15.500 9a4.500 4.500 0 0 1 0 6M18.500 6.500a8 8 0 0 1 0 11"/></svg>',OK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 13l5 5L20 6"/></svg>'
const num=n=>String(n).replace(/\d/g,d=>String.fromCharCode(1632+ +d)),mt=t=>t.replace(/\u08F1/g,"ٞ").replace(/\u0640/g,"")
function games(c){const{L,o,stage2,later,alive,tell,setLamps,light,act,show,guideWith,shuffle,eye,hush}=c,T=(a,e)=>o.en?e:a
return{surah(){const S=L.surah,A=S.ay,N=A.length,fat=S.n===1
setLamps(N)
let done=0
const au=new Audio
au.preload="auto"
let tok=0,w=null,ready=null
const get=()=>ready||(ready=fetch(S.url).then(x=>{if(!x.ok)throw 0
return x.blob()}).then(b=>{au.src=URL.createObjectURL(b)
return new Promise((y,no)=>{au.onloadedmetadata=y
au.onerror=no})}).catch(e=>{ready=null
throw e}))
get().catch(()=>{})
const mark=i=>{if(!w)return
w.querySelectorAll(".kgs-tx .on").forEach(e=>e.classList.remove("on"))
const e=i==null?null:w.querySelector(`.kgs-tx [data-i="${i}"]`)
if(e)e.classList.add("on")}
const quiet=()=>{tok++
au.pause()
mark(null)
if(w)w.querySelectorAll(".play").forEach(e=>e.classList.remove("play"))}
const recite=(a,b,end,from)=>{quiet()
hush()
const me=++tok,t0=from!=null?from:S.st[a],t1=b+1<N?S.st[b+1]:S.end
let cur=-9
const fail=()=>{if(me!==tok||!w)return
if(!w.querySelector(".kgs-off")){const p=document.createElement("p")
p.className="kgs-off"
p.textContent=T("لم تصل التلاوة. تحقّق من الإنترنت.","The recitation did not load. Check the internet.")
w.append(p)}if(end)end(true)}
const go=()=>{if(me!==tok)return
au.currentTime=t0
au.play().then(()=>{const off=w&&w.querySelector(".kgs-off")
if(off)off.remove();(function tick(){if(me!==tok)return
if(!alive()||!w||!w.isConnected)return quiet()
const t=au.currentTime
if(t>=t1-.03||au.ended){quiet()
if(end)end()
return}let i=-1
for(let k=0;k<N;k++)if(t>=S.st[k]-.02)i=k
if(t<t0-.3)i=cur
if(i!==cur){cur=i
mark(i)}requestAnimationFrame(tick)})()}).catch(fail)}
get().then(go,fail)}
const ayah=(i,cls)=>`<span data-i="${i}" class="${cls||""}">${mt(A[i])} <i>${num(i+1)}</i></span> `,bs=fat?"":`<p class="kgs-q bs" data-i="-1">${mt("بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ")}</p>`
const head=`<h3>${T("سُورَةُ "+S.ar,"Surah "+S.name)}</h3>`
const fit=()=>{if(!w||!w.isConnected)return
const a=c.area(),wide=a.w>a.h*1.3
w.classList.toggle("wide",wide)
w.classList.toggle("tiny",a.h<430)
const m=w.querySelector(".kgs-tx")
if(!m)return
let f=Math.min(44,Math.max(24,a.h*.055))
const card=m.parentElement
w.querySelectorAll(".kgs-a .kgs-q").forEach(e=>e.style.setProperty("--f",Math.max(19,Math.min(30,a.h*.042))+"px"))
m.style.setProperty("--mh","none")
const side=wide?0:[...w.children].filter(e=>e!==card).reduce((n,e)=>n+e.offsetHeight+18,0),room=a.h-side-(card.offsetHeight-m.offsetHeight)-12
const V=[...m.querySelectorAll("span")],F=f
V.forEach(e=>e.hidden=false)
for(let h=0;;h++){for(f=F;f>(w.querySelector(".kgs-c")?20:17);f-=.5){m.style.setProperty("--f",f+"px")
if(m.scrollHeight<=room)break}if(m.scrollHeight<=room||!w.querySelector(".kgs-c")||h>=V.length-1)break
V[h].hidden=true}}
const build=html=>{w=stage2(`<div class="kgs" dir="rtl">${html}</div>`)
c.setFit(fit)
if(document.fonts)document.fonts.load('30px "KgsMushaf"',"ٱللَّهُ").then(fit).catch(()=>{})
return w}
function listen(last){build(`<div class="kgs-m">${head}<div class="kgs-tx">${bs}<p class="kgs-q">${A.map((x,i)=>ayah(i)).join("")}</p></div></div><div class="kgs-b"><button type="button" class="kgs-go ${last?"w":""}" data-p>${last?PLAY.replace(/#fff/g,"#0D4C8C"):PLAY}${T("أَسْتَمِعُ","Listen")}</button><button type="button" class="kgs-go ${last?"":"w"}" data-n>${last?OK+T("تَمَّ","Done"):T("أُرَتِّبُ السّورَةَ","Put it in order")}</button></div>`)
const p=w.querySelector("[data-p]"),n=w.querySelector("[data-n]")
tell(last?"أَحْسَنْتَ، اكْتَمَلَتِ السّورَةُ.":"نَسْتَمِعُ إِلى السّورَةِ، ثُمَّ نُرَتِّبُ آياتِها.")
act(last?"big":"ear")
p.onclick=()=>{c.noHelp()
recite(0,N-1,()=>show(n),0)}
n.onclick=()=>{quiet()
c.noHelp()
last?home():ask()}
guideWith(()=>show(au.paused?p:n),1800)}function ask(){if(done===N)return listen(true)
const i=done,key=k=>A[k].replace(/[^\u0621-\u064A\u0671]/g,"")
let tries=0,sel=null,busy=false
const later2=shuffle(A.map((x,k)=>k).filter(k=>k>i&&key(k)!==key(i))).slice(0,2),O=shuffle([i,...later2])
build(`<div class="kgs-m">${head}<div class="kgs-tx">${bs}<p class="kgs-q">${A.slice(0,i).map((x,k)=>ayah(k)).join("")}</p></div><button type="button" class="kgs-put" dir="auto" disabled>${i?T("ما الْآيَةُ التّالِيَةُ؟","Which ayah comes next?"):T("ما أَوَّلُ آيَةٍ؟","Which ayah comes first?")}</button></div><div class="kgs-c">${O.map(k=>`<button type="button" class="kgs-a" data-k="${k}">${EAR}<p class="kgs-q">${mt(A[k])}</p></button>`).join("")}</div>`)
const put=w.querySelector(".kgs-put"),B=[...w.querySelectorAll(".kgs-a")],right=B.find(b=>+b.dataset.k===i)
act("ask")
tell(i?"ما الْآيَةُ التّالِيَةُ؟ اِلْمِسِ الْآيَةَ لِتَسْمَعَها.":"ما أَوَّلُ آيَةٍ؟ اِلْمِسِ الْآيَةَ لِتَسْمَعَها.")
guideWith(first=>{if(!first&&!sel)show(...tries?[right]:B)},0)
B.forEach(b=>b.onclick=()=>{if(busy)return
c.noHelp()
sel=b
B.forEach(x=>x.classList.toggle("sel",x===b))
put.disabled=false
put.classList.add("go")
put.textContent=T("أَضَعُها هُنا","Place it here")
const k=+b.dataset.k
recite(k,k,()=>{})
b.classList.add("play")})
put.onclick=()=>{if(!sel||busy)return
const k=+sel.dataset.k,ok=k===i
busy=true
quiet()
if(o.log)o.log({s:"surah",want:i+1,got:k+1,ok,...tries?{aid:1}:{}})
if(ok){done++
light(put)
act("big")
const p=w.querySelector(".kgs-tx p:last-child")
p.insertAdjacentHTML("beforeend",ayah(i,"new"))
sel.style.visibility="hidden"
put.classList.remove("go")
put.disabled=true
put.textContent=T("أَحْسَنْتَ","Well done")
fit()
return later(ask,1500)}tries++
act("ask")
const was=sel
sel=null
was.classList.remove("sel")
put.classList.remove("go")
put.disabled=true
put.textContent=T("أَسْتَمِعُ مَرَّةً أُخْرى","Listen again")
recite(Math.max(0,i-1),i,()=>{if(!w||!w.isConnected)return
busy=false
put.textContent=i?T("ما الْآيَةُ التّالِيَةُ؟","Which ayah comes next?"):T("ما أَوَّلُ آيَةٍ؟","Which ayah comes first?")
if(tries>1)right.classList.add("tip")},i?null:0)}}function home(){w=null
const m=stage2(`<div class="kgs" dir="${o.en?"ltr":"rtl"}"><div class="kgs-m" style="gap:12px;padding:24px"><h3>${T("مُهِمَّتي الْيَوْمَ","My mission today")}</h3><img alt="" src="art/icons-v13/family.webp" style="height:min(calc(var(--sh)*.3),200px)"><p style="margin:0;font-weight:700;font-size:clamp(20px,calc(var(--sh)*.042),30px);text-align:center;line-height:1.7">${T("أُسَمِّعُ السّورَةَ لِأَهْلي.","I recite the surah to my family.")}</p><button type="button" class="kgs-go" aria-label="${T("سأفعل","I will")}">${OK}</button></div></div>`)
act("wave")
tell("أُسَمِّعُ السّورَةَ لِأَهْلي.")
const b=m.querySelector("button")
guideWith(()=>show(b),2500)
b.onclick=()=>{b.onclick=null
c.noHelp()
act("big")
later(c.done,700)}}listen()}}}const load=async n=>{const j=async u=>{const r=await fetch(u)
if(!r.ok)throw new Error(u)
return r.json()}
const[ay,TM]=await Promise.all([j(`art/quran/ar/${n}.json`),j("art/tilawa/timings.json")])
css()
const st=TM.st[n-1]
if(st.length!==ay.length)throw new Error("timing "+n)
return{surah:{n:+n,ay,st:st.map(x=>x/100),end:TM.end[n-1]/100,url:TM.ov&&TM.ov[n]||TM.url+n+".mp3",ar:TM.names[n-1][0],name:TM.names[n-1][1]},say:{surah:"نَسْتَمِعُ إِلى السّورَةِ، ثُمَّ نُرَتِّبُ آياتِها."},puz:[["open-book","كِتابٌ","Book"],["mosque","مَسْجِدٌ","Mosque"],["crescent","هِلالٌ","Crescent"]].map(x=>({p:`art/icons-v13/${x[0]}.webp`,n:[x[1],x[2]]}))}}
return{games,load}}()
