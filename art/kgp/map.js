window.HiraKGMap=function(){let TXT={}
const X=t=>{const g=TXT[t]
return g?`<svg class="kgm-t" viewBox="0 ${-g.t} ${g.w} ${g.t+g.b}" style="aspect-ratio:${g.w}/${g.t+g.b};width:${g.w/1e3}em" role="img" aria-label="${t}"><path d="${g.d}"/></svg>`:t}
const FULL=[-8,10,560,520],NEAR=[264,55,264,245],pct=p=>`left:${(p[0]-NEAR[0])/NEAR[2]*100}%;top:${(p[1]-NEAR[1])/NEAR[3]*100}%`
const CSS=`.kgm{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(8px,calc(var(--sh)*.02),20px);width:100%;height:var(--sh)}\n.kgm-t{display:block;max-width:100%;overflow:visible}.kgm-t path{fill:currentColor}\n.kgm-f{position:relative;flex:none;width:min(100%,calc((var(--sh) - 100px)*1.0775));aspect-ratio:264/245;border:5px solid #fff;border-radius:30px;background:#BFE4FA;box-shadow:0 8px 0 #A5D0F3;container-type:inline-size}.kgm-f>svg{position:absolute;inset:0;width:100%;height:100%;border-radius:25px}\n.kgm-near{fill:#EDF3F7;stroke:#C9D8E3;stroke-width:.8}.kgm-land{fill:#86C98F;stroke:#fff;stroke-width:1.6;stroke-linejoin:round}.kgm-ln{fill:none;stroke:#0D4C8C;stroke-width:1.5;stroke-dasharray:3 3;opacity:.75}.kgm-dot{fill:#0D4C8C;stroke:#fff;stroke-width:1.1}.kgm-way{fill:none;stroke:#fff;stroke-width:2.2;stroke-dasharray:4 5;stroke-linecap:round}\n.kgm-e .kgm-t,.sea .kgm-t{max-width:none}.kgm-isl{fill:#4FA65C;stroke:#fff;stroke-width:.9}.kgm-f .sea{position:absolute;color:#1266BB;font-size:4.6cqw;transform:translate(-50%,-50%);opacity:.8}.kgm-f [data-z]{transition:opacity .5s}.kgm-f.far [data-z]{opacity:0;pointer-events:none}\n.kgp .kgm-e{position:absolute;width:17cqw;height:17cqw;margin:-8.5cqw 0 0 -8.5cqw;padding:0;border:0;border-radius:50%;background:none;transition:opacity .4s}.kgm-e i{position:absolute;inset:0;display:grid;place-items:center;border:max(3px,.9cqw) solid #fff;border-radius:50%;background:#1266BB;overflow:hidden;box-shadow:0 3px 0 #0D4C8C66;transition:transform .35s}.kgm-e i svg{width:46%;height:60%}.kgm-e img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .35s}\n.kgm-e b{position:absolute;left:50%;top:76%;transform:translateX(-50%);padding:.12em .5em .3em;border-radius:1em;background:#fff;color:#0B2F52;font-size:max(14px,3.7cqw);opacity:0;pointer-events:none;box-shadow:0 2px 0 #0D4C8C33;white-space:nowrap}.kgm-e.see img,.kgm-e.see b{opacity:1}.kgp[dir=ltr] .kgm-e b{white-space:normal;width:max-content;max-width:5.6em;line-height:1.08;text-align:center;font-size:max(12px,3.2cqw);padding:.15em .45em .25em}.kgp[dir=ltr] .kgm-e[data-e=uaq] b{transform:translateX(-60%)}.kgp[dir=ltr] .kgm-e[data-e=ajman] b{transform:translateX(-62%)}.kgp[dir=ltr] .kgm-e[data-e=rak] b{transform:translateX(-36%)}.kgm-e.off{opacity:.3}.kgm-e.go i,.kgm-e.tip i{animation:kgm-go .8s ease-in-out infinite alternate}@keyframes kgm-go{to{transform:scale(1.16);border-color:#FFE08A}}.kgm-e.ok i{border-color:#2F7D40}.kgm-e.star i{border-color:#2F7D40;transform:scale(1.18)}\n.kgm-p{position:absolute;width:17cqw;margin:-13cqw 0 0 -8.5cqw;z-index:5;pointer-events:none;transition:left .95s ease-in-out,top .95s ease-in-out,opacity .4s;filter:drop-shadow(0 5px 3px #0B2F5255)}.kgm-p.l{transform:scaleX(-1)}\n.kgm-q{display:flex;align-items:center;justify-content:center;gap:14px;min-height:84px;max-width:100%;padding:6px 20px 8px;border-radius:26px;background:#fffffff2;color:#0B2F52;font-weight:700;font-size:clamp(19px,calc(var(--sh)*.042),32px)}.kgm-q img{flex:none;width:72px;height:72px;border:3px solid #A5D0F3;border-radius:50%;object-fit:cover}.kgm-q span{min-width:0;flex:0 1 auto;display:grid}\n.kgm.wide{flex-direction:row;gap:22px}.kgm.wide .kgm-f{width:min(56%,calc((var(--sh) - 14px)*1.0775))}.kgm.wide .kgm-q{flex:0 1 auto;max-width:40%;flex-direction:column;padding:14px 20px 18px;font-size:clamp(17px,calc(var(--sh)*.055),34px)}.kgm.wide .kgm-q img{width:min(calc(var(--sh)*.36),210px);height:min(calc(var(--sh)*.36),210px)}\n.kgm-m{display:flex;flex-direction:column;align-items:center;gap:14px;background:#fff;border-radius:34px;box-shadow:0 8px 0 #A5D0F3;padding:18px 22px;max-width:100%;font-weight:700;font-size:clamp(20px,calc(var(--sh)*.045),32px);color:#0B2F52}.kgm-m span{display:flex;align-items:center;gap:12px}.kgm-m span img{height:min(calc(var(--sh)*.3),34vw);max-width:46%;object-fit:contain}.kgm-m span img.ph{aspect-ratio:1;border-radius:50%;object-fit:cover;border:4px solid #A5D0F3}.kgm-m small{color:#1266BB;font-size:.85em}.kgp .kgm-ok{min-height:64px;min-width:140px;border:4px solid #fff;border-radius:32px;background:#1266BB;box-shadow:0 6px 0 #0D4C8C;display:grid;place-items:center}.kgm-ok svg{width:36px;height:36px}\n@media(prefers-reduced-motion:reduce){.kgm *{animation:none!important;transition:none!important}}`
const css=()=>{if(document.getElementById("kgmCss"))return
const s=document.createElement("style")
s.id="kgmCss"
s.textContent=CSS
document.head.append(s)}
const ASK=`<svg viewBox="0 0 24 34" aria-hidden="true"><path d="M12 1a10 10 0 0 0-10 10c0 7 10 21 10 21s10-14 10-21A10 10 0 0 0 12 1Z" fill="#fff"/><circle cx="12" cy="11" r="4.2" fill="#1266BB"/></svg>`
function games(c){const{L,o,stage2,later,alive,tell,setLamps,good,act,show,guideWith,calm,shuffle,fx,burst,eye}=c
return{map(){const M=L.map,E=M.em,K=Object.keys(E),S=M.say,R=L.lv.r,C=L.lv.clue
setLamps(R.length+C.length)
const w=stage2(`<div class="kgm"><div class="kgm-f far" dir="ltr"><svg viewBox="${FULL.join(" ")}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="خريطة دولة الإمارات العربية المتحدة"><path class="kgm-near" d="${M.near}"/><path class="kgm-land" d="${M.land}"/>${M.isl.map(p=>`<circle class="kgm-isl" cx="${p[0]}" cy="${p[1]}" r="2.6"/>`).join("")}<g data-z><path class="kgm-way"/>${K.map(k=>`<path class="kgm-ln" d="${E[k].ln}"/><circle class="kgm-dot" cx="${E[k].xy[0]}" cy="${E[k].xy[1]}" r="3.1"/>`).join("")}</g></svg>\n        <span class="sea" data-z style="${pct([296,76])}">${X(S.gulf)}</span><span class="sea" data-z style="${pct([507,214])}">${X(S.oman)}</span>${K.map(k=>`<button type="button" class="kgm-e off" data-z data-e="${k}" aria-label="مكان على الخريطة" disabled style="${pct(E[k].at)}"><i>${ASK}<img alt="" src="${E[k].p}"></i><b>${X(E[k].n)}</b></button>`).join("")}<img class="kgm-p" data-z alt="" src="art/home/sky/plane.webp" style="${pct([290,262])}"></div><div class="kgm-q"></div></div>`)
c.setFit(()=>{const a=c.area()
w.classList.toggle("wide",a.w>a.h*1.2)})
const f=w.firstElementChild,svg=f.firstElementChild,q=w.lastElementChild,plane=f.querySelector(".kgm-p"),way=f.querySelector(".kgm-way"),B=Object.fromEntries(K.map(k=>[k,f.querySelector(`[data-e="${k}"]`)]))
let pos=[290,262],busy=true,pick=null
const text=(t,p)=>{q.innerHTML=(p?`<img alt="" src="${p}">`:"")+`<span>${X(t)}</span>`
tell(t)}
const fly=(k,then)=>{const to=E[k].at
plane.classList.toggle("l",to[0]<pos[0])
plane.style.cssText=pct(to)
pos=to
fx.pick()
later(then,calm()?200:980)}
const see=(k,on=true)=>{B[k].classList.toggle("see",on)
B[k].setAttribute("aria-label",on?E[k].n:"مكان على الخريطة")}
K.forEach(k=>B[k].onclick=()=>{if(!busy&&pick)pick(k)})
const open=(keys,dim)=>K.forEach(k=>{const on=keys.includes(k)
B[k].disabled=!on
B[k].classList.toggle("off",!on&&dim&&!B[k].classList.contains("see"))
B[k].classList.remove("go","tip")})
text(S.intro)
act("wave")
later(()=>{const t0=performance.now(),D=calm()?1:1500
f.classList.remove("far");(function z(t){if(!alive()||!w.isConnected)return
const u=Math.min(1,Math.max(0,(t-t0)/D)),e=u*u*(3-2*u)
svg.setAttribute("viewBox",FULL.map((a,i)=>(a+(NEAR[i]-a)*e).toFixed(2)).join(" "))
if(u<1)requestAnimationFrame(z)
else later(trip,300)})(t0)},calm()?900:2600)
function trip(){let n=0,d=""
text(S.trip)
const next=()=>{if(n===K.length){text(S.seven)
act("big")
burst(f)
return later(hide,2800)}const k=K[n]
open([k],true)
B[k].classList.remove("off")
B[k].classList.add("go")
busy=false
guideWith(()=>show(B[k]),n?6e3:1200)
pick=()=>{busy=true
c.noHelp()
B[k].classList.remove("go")
fly(k,()=>{d+=(d?"L":"M")+E[k].at.join(" ")
way.setAttribute("d",d)
see(k)
fx.place()
eye(B[k],700)
text(E[k].n,E[k].p)
n++
later(next,1e3)})}}
next()}function hide(){K.forEach(k=>see(k,false))
way.removeAttribute("d")
later(()=>ask(0),500)}function ask(i){if(i===R.length){K.forEach(k=>see(k))
return later(()=>clue(0),900)}const k=R[i][0],keys=R[i].length>1?R[i]:K.filter(x=>!B[x].classList.contains("see"))
round(k,keys,E[k].q,E[k].yes,E[k].p,()=>ask(i+1))}function clue(i){if(i===C.length)return choose()
const k=C[i]
round(k,K,M.clue[k][0],M.clue[k][1],null,()=>clue(i+1))}function round(k,keys,Q,yes,p,then){let tries=0
const start=()=>{open(keys,true)
text(Q,p)
act("ask")
busy=false
if(tries>1)B[k].classList.add("tip")
guideWith(first=>{if(!first)tries?show(B[k]):show(...keys.map(x=>B[x]))},0)}
pick=g=>{busy=true
c.noHelp()
const ok=g===k,known=B[g].classList.contains("see")
if(o.log)o.log({s:"map",want:k,got:g,ok,...tries?{aid:1}:{}})
fly(g,()=>{see(g)
if(ok){B[g].classList.remove("tip")
good(B[g])
burst(B[g])
text(yes,E[g].p)
return later(()=>{B[g].classList.remove("ok")
then()},2900)}tries++
act("oops")
fx.place()
text(E[g].here,E[g].p)
later(()=>{if(!known)see(g,false)
start()},2700)})}
start()}function choose(){open(K)
text(S.pick)
act("ask")
busy=false
guideWith(()=>show(...K.map(k=>B[k])),0)
pick=g=>{busy=true
c.noHelp()
fly(g,()=>{B[g].classList.add("star")
burst(B[g])
fx.good(3)
act("big")
text(E[g].n,E[g].p)
later(()=>home(g),2600)})}}function home(g){const m=stage2(`<div class="kgm"><div class="kgm-m"><small>${X(S.h)}</small><span><img alt="" src="art/icons-v13/map.webp"><img class="ph" alt="" src="${E[g].p}"></span>${X(S.home)}<button type="button" class="kgm-ok" aria-label="سأفعل"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 13l5 5L20 6"/></svg></button></div></div>`)
act("wave")
tell(S.home)
const b=m.querySelector("button")
guideWith(()=>show(b),2500)
b.onclick=()=>{b.onclick=null
c.noHelp()
burst(b)
act("big")
later(c.done,900)}}}}}const load=async(key,en,base="art/kgp/")=>{const r=await fetch(base+"map.json?v=3")
if(!r.ok)throw new Error(key)
const D=await r.json()
if(!D.lv[key])throw new Error(key)
TXT=D.txt
css()
if(en){const N=D.en
Object.assign(D.say,N.say)
D.clue=N.clue
Object.keys(D.em).forEach(k=>{const n=N.em[k]
Object.assign(D.em[k],{n,q:`Where is ${n}?`,here:`This is ${n}.`,yes:`Yes, this is ${n}.`})})}return{map:D,lv:D.lv[key],say:{map:D.say.trip},puz:Object.values(D.em).map(e=>({p:e.p,n:[e.n,e.n]}))}}
return{games,load}}()
