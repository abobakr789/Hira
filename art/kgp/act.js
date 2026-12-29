window.HiraKGAct=function(){let TXT={},BR={}
const X=t=>{const g=TXT[t]
return g?`<svg class="kga-t" viewBox="0 ${-g.t} ${g.w} ${g.t+g.b}" style="aspect-ratio:${g.w}/${g.t+g.b};width:${g.w/1e3}em" role="img" aria-label="${t}"><path d="${g.d}"/></svg>`:t}
const Y=t=>BR[t]?BR[t].map(X).join(""):X(t)
const CSS=`.kga{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(8px,calc(var(--sh)*.03),24px);width:100%;height:var(--sh)}\n.kga-t{display:block;max-width:100%;overflow:visible}.kga-t path{fill:currentColor}\n.kga-s{position:relative;display:grid;grid-template:minmax(0,1fr)/minmax(0,1fr);place-items:center;height:calc(var(--sh)*.44);aspect-ratio:1.25;max-width:100%;background:#fff;border-radius:34px;box-shadow:0 8px 0 #A5D0F3;transition:background .6s}.kga-s>img{height:80%;width:62%;object-fit:contain;margin-inline-start:22%;transition:transform .5s,filter .5s}\n.kga-s.sad>img{transform:translateY(5%) scale(.9) rotate(-3deg);filter:saturate(.45)}.kga-s.glad{background:#E8F7EA}.kga-s.glad>img{animation:kga-hop .5s ease-in-out 4 alternate;filter:none}@keyframes kga-hop{to{transform:translateY(-9%) scale(1.05)}}\n.kga-n{position:absolute;inset-inline-start:5%;top:7%;width:34%;aspect-ratio:1.12;display:grid;place-items:center;background:#DDF1FF;border:4px solid #A5D0F3;border-radius:50%;animation:kga-bob 2.4s ease-in-out infinite}.kga-n img{width:58%;height:58%;object-fit:contain}.kga-n:before,.kga-n:after{content:"";position:absolute;background:#A5D0F3;border-radius:50%;width:16%;aspect-ratio:1;inset-inline-end:2%;bottom:-8%}.kga-n:after{width:9%;inset-inline-end:-12%;bottom:-22%}@keyframes kga-bob{50%{transform:translateY(-5px)}}\n.kga-s.want>img{transform:translateY(4%) scale(.93) rotate(-2deg);filter:saturate(.7)}.kga-s.solo>img{margin:0}.kga-n.near{top:auto;bottom:6%;background:none;border:0;animation:none;width:27%}.kga-n.near img{width:100%;height:100%}.kga-n.near:before,.kga-n.near:after{display:none}.kga-n.off{opacity:0;transform:scale(.3);transition:.5s;animation:none}\n.kga-q{min-height:2.7em;max-width:100%;display:grid;justify-items:center;align-content:center;gap:2px;color:#0B2F52;background:#fffffff0;border-radius:22px;padding:6px 20px 8px;font-weight:700;font-size:clamp(19px,calc(var(--sh)*.045),32px)}.kga-q>*+*{color:#1266BB}\n.kga-c{display:flex;justify-content:center;gap:clamp(10px,3vw,34px);width:100%}.kgp .kga-b{flex:0 1 230px;min-width:0;height:calc(var(--sh)*.33);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;background:#fff;border:4px solid #fff;border-radius:28px;box-shadow:0 7px 0 #A5D0F3;padding:10px 8px;color:#0B2F52;font-weight:700;font-size:clamp(17px,calc(var(--sh)*.036),25px);transition:opacity .4s,transform .3s}.kga-b>span{display:grid;justify-items:center;min-height:2.5em;align-content:center;max-width:100%}.kga-b img{flex:1 1 0;min-height:0;width:100%;object-fit:contain}\n.kga-b.done{opacity:.38}.kga-b.pick{border-color:#1266BB}.kga-b.yes{border-color:#2F7D40;background:#E8F7EA}.kga-b.tip{animation:kgp-tip .7s ease-in-out infinite}\n.kgp .kga-w{overflow:hidden;touch-action:none;cursor:ew-resize;user-select:none;-webkit-user-select:none;direction:ltr}.kga-w>span{position:absolute;inset:0;display:grid;grid-template:minmax(0,1fr)/minmax(0,1fr);place-items:center;background:#FFF6E6}.kga-w>span.n{background:#EAF6FF}.kga-w>span img{width:100%;height:100%;object-fit:contain;pointer-events:none;padding:9%}.kga-w>span img[src*="/then/"]{padding:0;object-fit:cover}.kga-w>span img[src*="/ss/"]{padding:3%}.kga-w .o img{filter:sepia(.55)}.kga-w>b{position:absolute;top:5%;padding:.1em .6em .35em;border-radius:1em;background:#fff;color:#0B2F52;font-size:clamp(17px,calc(var(--sh)*.036),26px);transition:opacity .3s;box-shadow:0 2px 0 #0D4C8C33}.kga-w .po{right:5%}.kga-w .pn{left:5%;background:#1266BB;color:#fff}.kga-w .hd{position:absolute;top:0;bottom:0;width:0;border-left:4px solid #fff}.kga-w .hd svg{position:absolute;top:50%;left:-34px;width:64px;height:64px;padding:12px;margin-top:-32px;border-radius:50%;background:#fff;box-shadow:0 3px 8px #0B2F5255}.kga-w.glad{animation:none}.kga.flat .kga-w{height:calc(var(--sh)*.72)}\n.kga-s>img[src*="/then/"]{border-radius:20px;object-fit:cover;width:86%;height:84%}.kga-b img[src*="/then/"],.kga-b img[src*="/ss/"]{border-radius:14px}.kga-b img[src*="/then/"]{object-fit:cover}\n.kga-cup svg{height:88%;max-width:90%}.kga-pour{touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}.kga-pour img{pointer-events:none}.kga-pour.pick img{transform:rotate(-14deg)}\n.kga-o{display:flex;flex-direction:column;width:min(100%,620px);max-height:calc(var(--sh)*.44);background:#fff;border-radius:28px;box-shadow:0 8px 0 #A5D0F3;padding:12px 14px;color:#0B2F52;font-weight:700;font-size:clamp(17px,calc(var(--sh)*.034),24px)}.kga-o ol{list-style:none;margin:0;padding:0;overflow-y:auto;min-height:0;display:grid;gap:7px;scrollbar-width:thin}.kga-o li{display:flex;align-items:center;gap:10px;padding:4px 10px 6px;border-radius:16px;background:#EAF6FF}.kga-o li.new{background:#E8F7EA}.kga-o li b{flex:none;width:1.75em;height:1.75em;display:grid;place-items:center;border-radius:50%;background:#1266BB;color:#fff;font-size:.85em}.kga-o li span,.kga-e span{display:grid;gap:3px;min-width:0}.kga-o p{margin:8px 0 0;flex:none;min-height:2.4em;border:3px dashed #80BDF0;border-radius:18px;background:#F3FAFF;display:grid;place-items:center;padding:4px 10px 8px;color:#1266BB}.kga-o ol:empty+p{margin:0}.kga-c.col{flex-direction:column;align-items:center;gap:10px}.kgp .kga-e{width:min(100%,620px);min-height:max(56px,calc(var(--sh)*.115));display:grid;align-items:center;justify-items:start;padding:6px 18px 10px;background:#fff;border:4px solid #fff;border-radius:24px;box-shadow:0 6px 0 #A5D0F3;color:#0B2F52;font-weight:700;font-size:clamp(17px,calc(var(--sh)*.036),25px);transition:opacity .3s}.kga-e.done{opacity:.4}.kga-e.no{animation:kga-no .3s 2}@keyframes kga-no{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}.kga-e.yes{border-color:#2F7D40;background:#E8F7EA}.kga-e.tip{animation:kgp-tip .7s ease-in-out infinite}.kga.wide .kga-o{max-height:calc(var(--sh)*.9);font-size:clamp(16px,calc(var(--sh)*.04),32px);flex:1 1 50%}.kgp .kga.wide .kga-e{font-size:clamp(16px,calc(var(--sh)*.042),33px)}.kga.fin .kga-o{max-height:calc(var(--sh)*.86)}.kga.fin .kga-o p{border-style:solid;border-color:#2F7D40;color:#0B2F52;background:#E8F7EA}\n.kgp[dir=ltr] .kga-q{font-size:clamp(16px,calc(var(--sh)*.036),27px);line-height:1.25;text-align:center;padding:9px 18px 10px;min-height:2.9em}.kgp[dir=ltr] .kga-b{font-size:clamp(13.5px,calc(var(--sh)*.026),21px);line-height:1.18;height:calc(var(--sh)*.375);gap:7px;padding:9px 6px;text-align:center}.kgp[dir=ltr] .kga-b>span{min-height:0}.kgp[dir=ltr] .kga:not(.wide) .kga-s{height:calc(var(--sh)*.41)}.kgp[dir=ltr] .kga.wide .kga-b{font-size:clamp(12.5px,calc(var(--sh)*.034),23px);height:min(calc(var(--sh)*.7),calc(var(--sw)*.27))}.kgp[dir=ltr] .kga.wide .kga-q{font-size:clamp(14px,calc(var(--sh)*.05),27px)}\n.kga-f{position:fixed;z-index:60;pointer-events:none;object-fit:contain}\n.kga-m{display:flex;flex-direction:column;align-items:center;gap:14px;background:#fff;border-radius:34px;box-shadow:0 8px 0 #A5D0F3;padding:18px 22px;max-width:100%;font-weight:700;font-size:clamp(20px,calc(var(--sh)*.045),32px);color:#0B2F52}.kga-m span{display:flex;align-items:center;justify-content:center;gap:12px}.kga-m span img{height:min(calc(var(--sh)*.3),36vw);max-width:44%;object-fit:contain}.kga-m small{color:#1266BB;font-size:.85em}.kgp .kga-go{min-height:64px;min-width:140px;border:4px solid #fff;border-radius:32px;background:#1266BB;box-shadow:0 6px 0 #0D4C8C;display:grid;place-items:center}.kga-go svg{width:36px;height:36px}\n.kga.wide{flex-direction:row;gap:18px}.kga.wide .kga-l{flex:0 1 44%;min-width:0}.kga.wide .kga-c{flex:1 1 50%}.kga-l{display:grid;justify-items:center;gap:clamp(6px,calc(var(--sh)*.03),24px);max-width:100%}.kga.wide .kga-s{height:min(calc(var(--sh)*.62),calc(var(--sw)*.33))}.kga.wide .kga-b{padding:10px 6px}.kga.wide .kga-b{height:min(calc(var(--sh)*.68),calc(var(--sw)*.27))}.kgp .kga.wide .kga-b{flex-shrink:1}.kga.wide .kga-q{font-size:clamp(15px,calc(var(--sh)*.062),30px)}\n@media(prefers-reduced-motion:reduce){.kga *{animation:none!important}}`
const css=()=>{if(document.getElementById("kgaCss"))return
const s=document.createElement("style")
s.id="kgaCss"
s.textContent=CSS
document.head.append(s)}
function games(c){const{L,o,stage2,swap,later,tell,setLamps,good,act,show,guideWith,calm,shuffle,fx,burst,eye}=c
return{do(){const R=L.acts,Q=L.ask,imgs=p=>`<img alt="" src="${p}">`
setLamps(R.length)
let i=0
const wide=w=>c.setFit(()=>{const a=c.area()
w.classList.toggle("wide",a.w>a.h*1.45)})
const fly=(b,to,then)=>{const im=b.querySelector("img"),a=im.getBoundingClientRect(),z=to.getBoundingClientRect()
if(calm())return later(then,300)
const f=im.cloneNode()
f.className="kga-f"
f.style.cssText=`left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`
b.closest(".kgp-dlg,body").append(f)
f.animate([{transform:"none"},{transform:`translate(${(z.left+z.width/2-a.left-a.width/2)*.5}px,${(z.top+z.height/2-a.top-a.height/2)*.5-60}px) scale(.9)`,offset:.5},{transform:`translate(${z.left+z.width/2-a.left-a.width/2}px,${z.top+z.height/2-a.top-a.height/2}px) scale(.45)`,opacity:.2}],{duration:800,easing:"ease-in-out",fill:"forwards"})
setTimeout(()=>f.remove(),820)
later(then,780)};(function next(){if(i===R.length)return home()
const r=R[i]
if(r.slide)return slide(r,()=>{i++
swap(next)})
if(r.order)return order(r,()=>{i++
swap(next)})
if(r.pour)return pour(r,()=>{i++
swap(next)})
let busy=true,tries=0
const w=stage2(`<div class="kga"><div class="kga-l"><div class="kga-s ${r.need?r.near?"":"want":"solo"}">${r.need?`<span class="kga-n${r.near?" near":""}">${imgs(r.need)}</span>`:""}${imgs(r.who)}</div><div class="kga-q"></div></div><div class="kga-c">${shuffle(r.do.map((x,n)=>n)).map(n=>`<button type="button" class="kga-b" data-n="${n}">${imgs(r.do[n].p)}<span aria-label="${r.do[n].t}">${Y(r.do[n].t)}</span></button>`).join("")}</div></div>`)
wide(w)
const sc=w.querySelector(".kga-s"),an=sc.lastElementChild,q=w.querySelector(".kga-q"),B=[...w.querySelectorAll(".kga-b")],yes=B.find(b=>r.do[b.dataset.n].ok),text=(...t)=>{q.innerHTML=L.en?t.map(x=>`<span>${x}</span>`).join(""):t.map(X).join("")}
const open=()=>{busy=false
act("ask")
if(r.own){text(r.t)
tell(r.t)}else{text(r.t,Q)
tell(r.t,"",Q)}eye(sc,1200)}
open()
guideWith(first=>{if(first)return
if(tries>1)yes.classList.add("tip")
else show(...B.filter(b=>!b.classList.contains("done")))},0)
B.forEach(b=>b.onclick=()=>{if(busy||b.classList.contains("done"))return
const x=r.do[b.dataset.n]
busy=true
c.noHelp()
b.classList.add("pick")
if(o.log)o.log({s:"act",want:r.id,got:x.ok?r.id:String(b.dataset.n),ok:!!x.ok,...tries?{aid:1}:{}})
tell(x.t)
fly(b,an,()=>{b.classList.remove("pick")
if(x.ok){sc.classList.remove("sad","want")
sc.classList.add("glad")
const nd=w.querySelector(".kga-n")
if(nd)nd.classList.add("off")
if(r.glad)an.src=r.glad
b.classList.add("yes")
good(sc)
burst(sc)
text(x.then)
tell(x.then,"",c.praise(1))
i++
later(()=>swap(next),4200)
return}tries++
sc.classList.add("sad")
act("oops")
fx.place()
text(x.then)
tell(x.then)
b.classList.add("done")
later(()=>{sc.classList.remove("sad")
open()
if(tries>1)yes.classList.add("tip")
guideWith(()=>show(yes),0)},3400)})})})()
function slide(r,then){const w=stage2(`<div class="kga"><div class="kga-l"><div class="kga-s kga-w" role="button" tabindex="0" aria-label="${r.t}"><span class="o">${imgs(r.slide)}</span><span class="n">${imgs(r.new)}</span><b class="po">${X(L.en?"Then":"قَديمًا")}</b><b class="pn">${X(L.en?"Now":r.tag||"الْآنَ")}</b><i class="hd"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M19 13 8 24l11 11M29 13l11 11-11 11" fill="none" stroke="#1266BB" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg></i></div><div class="kga-q"></div></div></div>`)
c.setFit(()=>{const a=c.area()
w.classList.toggle("flat",a.w>a.h*1.45)})
const sc=w.querySelector(".kga-s"),nw=w.querySelector(".n"),hd=w.querySelector(".hd"),pn=w.querySelector(".pn"),po=w.querySelector(".po"),q=w.querySelector(".kga-q")
let v=0,on=false,end=false,sx=0,moved=false
const text=t=>{q.innerHTML=X(t)
tell(t)},draw=()=>{nw.style.clipPath=`inset(0 0 0 ${100-v*100}%)`
hd.style.left=100-v*100+"%"
pn.style.opacity=v>.55?1:0
po.style.opacity=v<.6?1:0}
const finish=()=>{if(end)return
end=true
c.noHelp()
const a=v,t0=performance.now(),D=calm()?1:700;(function z(t){if(!w.isConnected)return
const u=Math.min(1,Math.max(0,(t-t0)/D))
v=a+(1-a)*u
draw()
if(u<1)return requestAnimationFrame(z)
hd.style.opacity=0
sc.classList.add("glad")
good(sc)
text(r.then)
later(then,3600)})(t0)}
const pos=e=>{const b=sc.getBoundingClientRect()
return Math.max(0,Math.min(1,(b.right-e.clientX)/b.width))}
sc.onpointerdown=e=>{if(end)return
e.preventDefault()
on=true
moved=false
sx=e.clientX
c.noHelp()
try{sc.setPointerCapture(e.pointerId)}catch(x){}fx.pick()}
sc.onpointermove=e=>{if(!on||end)return
if(Math.abs(e.clientX-sx)>8)moved=true
if(moved){v=Math.max(v,pos(e))
draw()
if(v>.82){on=false
finish()}}}
sc.onpointerup=sc.onpointercancel=e=>{if(!on)return
on=false
if(!moved||v>.55)finish()}
sc.onkeydown=e=>{if(e.key==="Enter"||e.key===" "||e.key==="ArrowLeft"){e.preventDefault()
finish()}}
draw()
act("ask")
text(r.t)
eye(sc,1200)
guideWith(()=>show(hd),1500)}function order(r,then){const E=r.order,w=stage2(`<div class="kga"><div class="kga-o"><ol tabindex="-1"></ol><p></p></div><div class="kga-c col"></div></div>`)
wide(w)
const ol=w.querySelector("ol"),p=w.querySelector("p"),box=w.querySelector(".kga-c")
let k=0
const say=t=>{p.innerHTML=X(t)
tell(t)};(function step(){if(k===E.length){box.remove()
w.classList.remove("wide")
w.classList.add("fin")
ol.scrollTop=0
ol.querySelectorAll(".new").forEach(e=>e.classList.remove("new"))
say(r.then)
good(p)
burst(p)
later(()=>ol.scrollTo({top:1e5,behavior:calm()?"auto":"smooth"}),2400)
return later(then,6e3)}let busy=false,tries=0
const rest=shuffle(E.map((x,n)=>n).slice(k+1)).slice(0,2)
say(k?r.next:r.t)
act("ask")
box.innerHTML=shuffle([k,...rest]).map(n=>`<button type="button" class="kga-e" data-n="${n}"><span aria-label="${E[n]}">${Y(E[n])}</span></button>`).join("")
const B=[...box.children],yes=B.find(b=>+b.dataset.n===k)
guideWith(f=>{if(!f)tries?show(yes):show(...B)},0)
B.forEach(b=>b.onclick=()=>{if(busy||b.classList.contains("done"))return
busy=true
c.noHelp()
const ok=b===yes
if(o.log)o.log({s:"act",want:r.id+"."+(k+1),got:r.id+"."+(+b.dataset.n+1),ok,...tries?{aid:1}:{}})
if(ok){b.classList.add("yes")
fx.good&&fx.good(1)
act("yes")
return later(()=>{ol.querySelectorAll(".new").forEach(e=>e.classList.remove("new"))
ol.insertAdjacentHTML("beforeend",`<li class="new"><b>${k+1}</b><span>${Y(E[k])}</span></li>`)
ol.scrollTop=1e5
k++
step()},650)}tries++
b.classList.add("no","done")
act("oops")
fx.place()
say(r.back)
later(()=>{busy=false
say(k?r.next:r.t)
if(tries>1)yes.classList.add("tip")},1900)})})()}function pour(r,then){const w=stage2(`<div class="kga"><div class="kga-l"><div class="kga-s kga-cup"><svg viewBox="0 0 200 170" aria-hidden="true"><defs><clipPath id="kgaCup"><path d="M27 34C30 92 56 140 82 142H118C144 140 170 92 173 34Z"/></clipPath></defs><path d="M76 142H124L130 158H70Z" fill="#fff" stroke="#0D4C8C" stroke-width="5" stroke-linejoin="round"/><path class="jet" d="M100 0V142" stroke="#B07A35" stroke-width="8" stroke-linecap="round" opacity="0"/><path d="M27 34C30 92 56 140 82 142H118C144 140 170 92 173 34Z" fill="#fff"/><g clip-path="url(#kgaCup)"><path d="M20 52H180" stroke="#A5D0F3" stroke-width="9"/><path class="jet" d="M100 30V142" stroke="#B07A35" stroke-width="8" opacity="0"/><rect class="cof" x="20" y="142" width="160" height="0" fill="#B07A35"/><path d="M20 106H180" stroke="#1266BB" stroke-width="4" stroke-dasharray="9 7"/></g><path d="M27 34C30 92 56 140 82 142H118C144 140 170 92 173 34Z" fill="none" stroke="#0D4C8C" stroke-width="5" stroke-linejoin="round"/></svg></div><div class="kga-q"></div></div><div class="kga-c"><button type="button" class="kga-b kga-pour">${imgs(r.pour)}<span aria-label="${r.hold}">${Y(r.hold)}</span></button></div></div>`)
wide(w)
const sc=w.querySelector(".kga-s"),cof=w.querySelector(".cof"),jet=w.querySelectorAll(".jet"),q=w.querySelector(".kga-q"),b=w.querySelector("button")
let v=0,on=false,end=false,tries=0,last=0,raf=0
const text=t=>{q.innerHTML=X(t)
tell(t)},draw=()=>{cof.setAttribute("height",108*v)
cof.setAttribute("y",142-108*v)},ask=()=>{text(r.t)
guideWith(first=>{if(!first)show(b)},0)}
const judge=()=>{if(on||end||!w.isConnected)return
if(v<.24){if(v>0)text(r.less)
return}end=true
c.noHelp()
if(v<=.47){if(o.log)o.log({s:"act",want:r.id,got:r.id,ok:true,...tries?{aid:1}:{}})
sc.classList.add("glad")
b.classList.add("yes")
good(sc)
burst(sc)
text(r.then)
return later(then,3600)}tries++
if(o.log)o.log({s:"act",want:r.id,got:"over",ok:false})
act("oops")
fx.place()
text(r.over)
later(()=>{v=0
draw()
end=false
ask()},3400)}
const step=t=>{if(!on||!w.isConnected)return
const d=Math.min(.05,(t-last)/1e3)
last=t
v=Math.min(1,v+d*(tries>1?.14:.26))
draw()
if(v>=1||tries>1&&v>=.36)return stop()
raf=requestAnimationFrame(step)}
const stop=()=>{if(!on)return
on=false
b.classList.remove("pick")
jet.forEach(x=>x.setAttribute("opacity",0))
cancelAnimationFrame(raf)
later(judge,900)}
const start=()=>{if(on||end)return
on=true
c.noHelp()
b.classList.add("pick")
jet.forEach(x=>x.setAttribute("opacity",1))
fx.pick()
v+=.05
draw()
last=performance.now()
raf=requestAnimationFrame(step)}
b.onpointerdown=e=>{e.preventDefault()
try{b.setPointerCapture(e.pointerId)}catch(x){}start()}
b.onpointerup=b.onpointercancel=b.onlostpointercapture=stop
b.oncontextmenu=e=>e.preventDefault()
b.onkeydown=e=>{if((e.key===" "||e.key==="Enter")&&!e.repeat){e.preventDefault()
start()}}
b.onkeyup=stop
b.onblur=stop
act("ask")
ask()}function home(){const m=L.home
if(!m)return c.done()
const w=stage2(`<div class="kga"><div class="kga-m"><small>${X(m.h)}</small><span>${m.p.map(imgs).join("")}</span>${X(m.t)}<button type="button" class="kga-go" aria-label="سأفعل"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 13l5 5L20 6"/></svg></button></div></div>`)
act("wave")
tell(m.t)
const b=w.querySelector("button")
guideWith(()=>show(b),2500)
b.onclick=()=>{b.onclick=null
c.noHelp()
burst(b)
act("big")
later(c.done,900)}}}}}const load=async(key,en,base="art/kgp/")=>{const r=await fetch(`${base}act-${key}${en?"-en":""}.json?v=3`)
if(!r.ok)throw new Error(key)
const D=await r.json()
TXT=D.txt
BR=D.br||{}
D.acts.forEach(a=>a.glad&&((new Image).src=a.glad))
css()
return{en:!!D.en,acts:D.acts,ask:D.ask,home:D.home,say:{do:D.ask},puz:D.acts.filter(a=>a.do.length).map(a=>a.do.find(x=>x.ok)).map(x=>({p:x.p,n:[x.t,x.t]}))}}
return{games,load}}()
