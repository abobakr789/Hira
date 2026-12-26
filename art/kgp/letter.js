window.HiraKGLetter=function(){let TXT={}
const X=t=>{const g=TXT[t]
return g?`<svg class="kgl-t" viewBox="0 ${-g.t} ${g.w} ${g.t+g.b}" style="height:${(g.t+g.b)/1e3}em;width:${g.w/1e3}em" role="img" aria-label="${t}"><path d="${g.d}"/></svg>`:t}
const plain=t=>t.replace(/[\u064b-\u0652\u0670]/g,"")
const NAME={lsee:"أَتَعَرَّفُ",lfind:"أُمَيِّزُ",ltwo:"",lword:"",lwrite:"أَكْتُبُ"},ORDER=Object.keys(NAME)
const CSS=`\n.kgl-t,.kgp svg.kgl-t{display:inline-block;vertical-align:middle;overflow:visible;max-width:100%}.kgl-t path{fill:currentColor}.kgl-cap .kgl-t{margin:5px 0 1px}.kgp-word .kgl-t{margin:3px 0 1px}.kgl-pad.cv>svg{transition:opacity .7s}.kgl-cl{position:absolute;width:92%;background:none;border:0;padding:0;transition:transform .7s ease-in,opacity .7s}.kgp .kgl-cl img{width:100%;display:block;filter:drop-shadow(0 0 1px #5FA9DE) drop-shadow(0 6px 8px #0D4C8C66)}.kgl-cl.gone{opacity:0;pointer-events:none}\n.kgl-cap{align-self:center;max-width:94%;margin:8px auto 0;background:#fffd;border-radius:16px;padding:3px 18px 6px;font-weight:700;font-size:clamp(16px,2.3vmin,24px);line-height:1.7;z-index:3}\n.kgl-face{position:relative;display:block;height:100%;aspect-ratio:146/260}.kgl-face>b,.kgl-fly>b{position:absolute;left:11%;right:11%;top:45%;height:38%;display:grid;place-items:center;border-radius:36%;background:radial-gradient(#fffdf0 45%,#fff8d8d0 75%,#fff0);font-weight:800;line-height:1;color:#0B2F52;pointer-events:none}\n.kgl-face>b{font-size:clamp(34px,calc(var(--t,180px)*.32),92px);animation:kgp-in .4s both}\n.kgl-g{font-size:.74em}.kgp-tile.ok,.kgp-tile.lit{z-index:3}\n.kgl-sky{position:relative;width:100%;height:var(--sh);overflow:hidden;-webkit-mask:linear-gradient(#0000,#000 6%,#000 94%,#0000);mask:linear-gradient(#0000,#000 6%,#000 94%,#0000)}\n.kgp .kgl-fly{position:absolute;left:0;top:0;width:var(--s);height:calc(var(--s)*1.78);background:none;border:0;padding:0;will-change:transform;touch-action:manipulation}.kgl-fly>b{font-size:calc(var(--s)*.5)}.kgl-fly>i{display:block;width:100%;height:100%}.kgl-fly.no>i{animation:kgp-shake .45s}.kgl-fly.tip>i{animation:kgp-tip .7s ease-in-out infinite}\n.kgl-pad{position:relative;margin:0 auto;background:#fff;border-radius:34px;box-shadow:0 8px 0 #A5D0F3}.kgl-pad>svg{width:100%;height:100%;overflow:visible}\n.kgl-hole{position:absolute;width:17%;aspect-ratio:1;transform:translate(-50%,-50%);border:4px dashed #1266BB;border-radius:50%;background:#DDF1FF}.kgl-hole.ok{border-color:#0000;background:#0B2F52;animation:kgp-pop .5s}.kgl-hole.over{background:#BCE2FF}\n.kgl-tray{display:flex;justify-content:center;gap:34px;margin-top:20px}.kgp .kgl-dot{width:68px;height:68px;border-radius:50%;background:#0B2F52;border:5px solid #fff;padding:0;box-shadow:0 6px 0 #A5D0F3;touch-action:none;cursor:grab;position:relative;z-index:4}.kgl-dot.gone{visibility:hidden}.kgl-dot.home{transition:transform .3s}\n.kgl-two{display:flex;flex-direction:column;align-items:center;gap:clamp(10px,calc(var(--sh)*.05),34px)}.kgp .kgl-q{width:min(230px,calc(var(--sh)*.36));aspect-ratio:1;min-height:0;grid-template:minmax(0,1fr)/minmax(0,1fr);background:#fff;border:4px solid #fff;border-radius:50%;padding:22px;display:grid;place-items:center;box-shadow:0 7px 0 #A5D0F3;animation:kgp-in .4s both}.kgl-q img,.kgl-q svg{width:100%;height:100%;object-fit:contain;min-width:0;min-height:0}\n.kgl-pair.n3{gap:clamp(6px,calc(var(--sw)*.03),50px)}.kgl-pair.n3 .kgl-pick{max-width:calc((var(--sw) - 16px)/3);height:auto;width:min(calc(var(--sh)*.28),213px);aspect-ratio:146/260}.kgl-pair.n3 .kgl-pick>b{font-size:min(calc(var(--sh)*.17),calc(var(--sw)*.17),128px)}.kgl-pair{display:flex;gap:clamp(16px,calc(var(--sw)*.07),90px)}.kgp .kgl-pick{position:relative;height:calc(var(--sh)*.5);max-height:380px;max-width:42vw;aspect-ratio:146/260;background:none;border:0;padding:0}.kgl-pick>b{position:absolute;left:11%;right:11%;top:45%;height:38%;display:grid;place-items:center;font-weight:800;line-height:1;font-size:min(calc(var(--sh)*.17),128px);border-radius:36%;background:radial-gradient(#fffdf0 45%,#fff8d8d0 75%,#fff0)}\n.kgl-pick.ok .kgp-lm img{opacity:0}.kgl-pick.ok .kgp-lm .n{opacity:1;filter:drop-shadow(0 0 12px #FFE58A)}.kgl-pick.no{animation:kgp-shake .45s}.kgl-pick.tip{animation:kgp-tip .7s ease-in-out infinite}\n.kgl-n{position:absolute;bottom:-6px;left:50%;transform:translateX(-50%);display:flex;gap:6px;background:#fff;border-radius:16px;padding:7px 12px}.kgl-n i{width:14px;height:14px;border-radius:50%;background:#0B2F52;animation:kgp-in .4s both}\n.kgl-w{display:flex;align-items:center;justify-content:center;gap:clamp(10px,3vw,44px);background:#fff;border-radius:34px;box-shadow:0 8px 0 #A5D0F3;padding:10px clamp(12px,3vw,40px);width:fit-content;max-width:100%;margin:0 auto;height:calc(var(--sh)*.5);animation:kgp-in .4s both}.kgl-w>img{height:64%;max-width:30%;object-fit:contain}.kgl-w>svg{height:92%;min-width:0;max-width:calc(var(--sw)*.62);flex:0 1 auto;overflow:visible}\n.kgl-w path{fill:#0B2F52;transition:fill .3s}.kgl-w rect{fill:#0000;cursor:pointer}.kgl-w g{outline:0}.kgl-w g:focus-visible rect{stroke:#1266BB;stroke-width:14}.kgl-w g.ok path{fill:#E4670A}.kgl-w g.no path{fill:#9DB4C8}.kgl-w g.tip path{fill:#E4670A;animation:kgl-bl .7s infinite alternate}\n.kgl-pos{display:flex;justify-content:center;gap:clamp(8px,2vw,28px);margin-top:clamp(12px,calc(var(--sh)*.06),36px);height:calc(var(--sh)*.34)}.kgl-pos>div{height:100%;aspect-ratio:1/1.12;max-width:calc((var(--sw) - 24px)/3);background:#ffffffc9;border-radius:24px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:8px 8px 10px;font-weight:800;font-size:clamp(28px,calc(var(--sh)*.13),76px);line-height:1.25}.kgl-pos .kgp-lm{height:54%;width:auto;aspect-ratio:146/260}.kgl-pos em{display:flex;gap:4px}.kgl-pos em i{width:clamp(12px,calc(var(--sh)*.035),24px);aspect-ratio:1;border-radius:5px;background:#C4DBEC}.kgl-pos em .on{background:#E4670A}.kgl-pos .f{display:none;animation:kgp-in .4s both;color:#E4670A}.kgl-pos .on2 .f{display:block}.kgl-pos .on2 .kgp-lm{display:none}\n@keyframes kgl-bl{to{opacity:.35}}\n.kgl-pad.wr{touch-action:none;cursor:crosshair}.kgl-pad .bg{stroke:#D7E9F7;stroke-width:62}.kgl-pad .gd{stroke:#6E93B3;stroke-width:5;stroke-dasharray:3 20}.kgl-pad .ink{stroke:#1266BB;stroke-width:46}.kgl-pad :is(.bg,.gd,.ink){fill:none;stroke-linecap:round;stroke-linejoin:round}.kgl-pad .st{fill:#2F9E52;stroke:#fff;stroke-width:7;animation:kgl-bl .6s infinite alternate}.kgl-pad .dt{fill:#D7E9F7;stroke:#6E93B3;stroke-width:5;stroke-dasharray:3 14;stroke-linecap:round}.kgl-pad .dt.now{fill:#9BE0AE;stroke:#2F9E52;animation:kgl-bl .6s infinite alternate}.kgl-pad .dt.ok{fill:#1266BB;stroke:none;animation:none}\n@media(max-width:560px) and (orientation:portrait){.kgl-w{flex-direction:column;gap:4px;height:calc(var(--sh)*.56);width:100%}.kgl-w>img{height:32%;max-width:none}.kgl-w>svg{height:62%;max-width:100%}.kgl-pos{height:calc(var(--sh)*.3)}}\n@media(max-width:700px){.kgl-cap{padding:2px 12px 4px}.kgl-n i{width:10px;height:10px}}\n@media(max-height:480px){.kgl-w{height:calc(var(--sh)*.62)}.kgl-w>svg{height:98%;max-width:calc(var(--sw)*.7)}.kgl-w>img{height:50%}.kgl-pos{height:calc(var(--sh)*.28);margin-top:10px}.kgl-cap{position:absolute;top:8px;font-size:14px;max-width:31%;margin:0;padding:1px 10px 3px;left:76px;top:14px}}`
function games(c){const D=c.L.letter
if(!D)return{}
const{L,o,stage,stage2,swap,later,tell,setLamps,light,good,bad,word,shuffle,fx,imgs,lamp,act,show,guideWith,calm}=c,sh=()=>c.area().h,sw=()=>c.area().w
const call=x=>`حَرْفُ «${x}»`,heard=x=>c.rec(`صَوْتُ «${x}»`)?`صَوْتُ «${x}»`:call(x)
const gl=t=>/[سشصض]/.test(t)?`<span class="kgl-g">${t}</span>`:t
const note=(s,want,got,aid)=>o.log&&o.log({s,want,got,ok:want===got,...aid?{aid:1}:{}})
let cap
const ask=(t,alt,tail)=>{if(!cap){cap=document.createElement("div")
cap.className="kgl-cap"
stage.before(cap)}cap.innerHTML=X(t)
c.layout()
if(!c.rec(t))c.missing.add(t)
act("ask")
const x=c.rec(t)?t:alt
if(x)tell(x,"",c.rec(t)?tail:"")
return x}
function hunt(ok,levels,rounds,skill,text,end){let i=0,lv=0
const N=3;(function next(){if(i===rounds)return end()
const r={ok,no:levels[lv]}
let left=N,miss=0,live=true,aid=false
const sea=stage2('<div class="kgl-sky"></div>'),X=shuffle([...Array(N)].map((_,n)=>({t:r.ok[n%r.ok.length],ok:1})).concat(shuffle([...r.no,...r.no]).slice(0,5).map(t=>({t}))))
let W,H,s,lanes,rows
const B=X.map((x,n)=>{const b=document.createElement("button")
b.type="button"
b.className="kgl-fly"
b.dataset.l=x.t
b._ok=!!x.ok
b.setAttribute("aria-label",x.t)
b.innerHTML=`<i>${lamp}</i><b>${gl(x.t)}</b>`
sea.append(b)
b.onclick=()=>{if(!live||b._gone)return
note(skill,D.l,x.ok?D.l:x.t.replace(/ـ/g,""),aid)
if(!x.ok){bad(b)
setTimeout(()=>b.classList.remove("no"),600)
const nm=call(x.t.replace(/ـ/g,""))
tell(nm)
if(++miss>=2){aid=true
B.forEach(z=>z._ok&&z.classList.add("tip"))}later(()=>live&&tell(call(D.l)),1800)
return}b._gone=true
b.classList.add("lit")
fx.pop()
c.burst(b)
tell(call(D.l))
if(!calm())b.animate([{opacity:1},{opacity:0}],{duration:350,fill:"forwards"})
setTimeout(()=>b.style.visibility="hidden",calm()?0:340)
if(--left===0){live=false
c.noHelp()
good(b)
i++
if(miss<2)lv=Math.min(levels.length-1,lv+(miss||aid?1:2))
later(()=>swap(next),1700)}else{fx.good(N-left)
act("yes")}}
return b})
c.setFit(()=>{W=sea.clientWidth
H=sea.clientHeight
const wide=W>H*1.25
lanes=wide?4:3
rows=Math.ceil(8/lanes)
s=Math.min(W/lanes*.74,H/(wide?1.6:2.3)/1.78,190)
sea.style.setProperty("--s",s+"px")})
let t0=0,y=H*.55
const step=t=>{if(!c.alive()||!sea.isConnected)return
const d=t0?Math.min(.05,(t-t0)/1e3):0
t0=t
const h=s*1.78,span=Math.max(H+h*1.1,rows*h*1.14)
if(!calm()&&live)y-=d*H*.075
B.forEach((b,n)=>{if(b._gone)return
const l=n%lanes,q=n/lanes|0
let v
if(calm()){b.style.setProperty("--s",Math.min(s,H/rows/1.9)+"px")
v=q*H/rows}else{v=y+q*(span/rows)+l%2*h*.32
v=((v+h)%span+span)%span-h}b.style.transform=`translate(${(l+.5)*(W/lanes)-s/2+(calm()?0:Math.sin(t/900+n*2)*W*.012)}px,${v}px)`})
if(!calm())requestAnimationFrame(step)}
requestAnimationFrame(step)
ask(text,call(D.l),call(D.l))
guideWith(first=>{if(!first){aid=true
tell(call(D.l))
B.forEach(z=>z._ok&&!z._gone&&z.classList.add("tip"))}},0)})()}const[BX,BY,BW,BH]=D.box,VB=D.box.join(" "),pct=([x,y])=>`left:${(x-BX)/BW*100}%;top:${(y-BY)/BH*100}%`,sayW=w=>c.rec(w)?w:(c.missing.add(w),call(D.l))
const BODY=D.strokes.map(d=>`<path d="${d}" fill="none" stroke="#0B2F52" stroke-width="56" stroke-linecap="round" stroke-linejoin="round"/>`).join("")
const frame=(el,sub,k)=>c.setFit(()=>{const w=Math.min(sw()*.95,(sh()-sub)*BW/BH,k)
el.style.width=w+"px"
el.style.height=w*BH/BW+"px"})
return{lsee(){const W=D.see
setLamps(W.length+1)
let n=0,busy=false
const g=c.grid(W.length,60)
ask("اِلْمِسِ الْقِنْديلَ لِتَرى الْحَرْفَ","اِسْمَعْ وَالْمِسْ")
const all=W.map((x,i)=>c.tile(g,`<span class="kgl-face"><i class="kgl-l">${lamp}</i></span>`,b=>{if(busy||b.classList.contains("ok")){if(!busy)tell(x.w)
return}busy=true
c.noHelp()
b.classList.add("lit")
fx.lamp()
b.firstChild.insertAdjacentHTML("beforeend",`<b>${gl(D.l)}</b>`)
tell(call(D.l))
act("yes")
later(()=>{b.innerHTML=imgs(x.p)
word(b,X(x.w)," under")
good(b)
tell(x.w)
later(()=>{busy=false
if(++n===W.length)swap(D.dots.length?dots:clouds)
else guideWith(()=>show(all.find(z=>!z.classList.contains("ok"))))},1500)},1900)},i))
all.forEach(b=>(b.style.setProperty("--t","200px"),b.querySelector(".kgl-l").style.cssText="display:block;height:100%"))
guideWith(()=>show(all.find(z=>!z.classList.contains("ok"))),1500)
function dots(){const q=D.dots,w=stage2(`<div><div class="kgl-pad"><svg viewBox="${VB}">${BODY}</svg>${q.map(z=>`<span class="kgl-hole" style="${pct(z)};width:${68/BW*100}%"></span>`).join("")}</div><div class="kgl-tray">${q.map(()=>'<button type="button" class="kgl-dot" aria-label="نقطة"></button>').join("")}</div></div>`),pad=w.firstChild,H=[...w.querySelectorAll(".kgl-hole")],P=[...w.querySelectorAll(".kgl-dot")]
let left=q.length
frame(pad,124,760)
const put=(el,j)=>{if(j<0||H[j].classList.contains("ok"))return false
el.classList.add("gone")
H[j].classList.add("ok")
fx.place()
if(--left){act("yes")
return true}c.noHelp()
good(pad)
later(()=>tell(call(D.l),"",c.praise(1)),300)
later(c.done,3200)
return true}
P.forEach(el=>c.drag(el,{can:()=>!el.classList.contains("gone"),over:(e,paint)=>{let j=-1,m0=90
if(e)H.forEach((h,m)=>{const q=h.getBoundingClientRect(),d=Math.hypot(e.clientX-q.left-q.width/2,e.clientY-q.top-q.height/2)
if(d<m0&&!h.classList.contains("ok")){m0=d
j=m}})
H.forEach((h,m)=>h.classList.toggle("over",!!paint&&m===j))
return j},drop:j=>put(el,j),tap:()=>put(el,H.findIndex(h=>!h.classList.contains("ok")))}))
ask("ضَعِ النِّقاطَ في مَكانِها",call(D.l))
guideWith(()=>show(P.find(e=>!e.classList.contains("gone")),H.find(h=>!h.classList.contains("ok"))),1300)}function clouds(){const w=stage2(`<div class="kgl-pad cv"><svg viewBox="${VB}" style="opacity:.05">${BODY}</svg>${[[-6,2],[14,32],[-4,62]].map(([x,y])=>`<button type="button" class="kgl-cl" style="left:${x}%;top:${y}%" aria-label="غيمة"><img alt="" src="art/home/sky/cloud.webp"></button>`).join("")}</div>`),C=[...w.querySelectorAll(".kgl-cl")]
let left=C.length
frame(w,20,620)
C.forEach((b,i)=>b.onclick=()=>{if(b.classList.contains("gone"))return
b.classList.add("gone")
w.firstChild.style.opacity=[1,.5,.22][left-1]
b.style.transform=`translateX(${i%2?"":"-"}90%)`
fx.whoosh()
if(--left)return act("yes")
c.noHelp()
later(()=>{good(w)
tell(call(D.l),"",c.praise(1))},600)
later(c.done,3500)})
ask("اِلْمِسِ الْغُيومَ لِتَرى الْحَرْفَ",call(D.l))
guideWith(()=>show(C.find(b=>!b.classList.contains("gone"))),1300)}},lfind(){setLamps(3)
hunt([D.l],D.find,3,"find","اِبْحَثْ عَنْ هذا الْحَرْفِ",c.done)},ltwo(){const Q=[D.l,D.twin,D.third],pool=D.two.map(shuffle),pick=j=>{const x=pool[j].shift()
pool[j].push(x)
return{j,...x}}
const R=shuffle([0,1]).map(j=>({j,n:2})).concat(shuffle([0,0,1,1]).map(j=>({j,n:3})),shuffle([0,0,1,1,2]).map(j=>({...pick(j),n:3})))
let asked=false,back=0
const T=R.length
setLamps(T);(function next(){const r=R.shift()
if(!r)return c.done()
let busy=false,first=true
const w=stage2(`<div class="kgl-two"><button type="button" class="kgl-q" aria-label="أعد الصوت">${r.p?imgs(r.p):c.ICON.hear}</button><div class="kgl-pair n${r.n}">${Q.slice(0,r.n).map(l=>`<button type="button" class="kgl-pick" aria-label="${l}">${lamp}<b>${gl(l)}</b></button>`).join("")}</div></div>`),P=[...w.querySelectorAll(".kgl-pick")],sound=()=>tell(r.w||heard(Q[r.j]))
w.querySelector(".kgl-q").onclick=sound
if(!r.p){ask("اِسْمَعِ الْحَرْفَ ثُمَّ اخْتَرْ قِنْديلَهُ",heard(Q[r.j]),heard(Q[r.j]))
if(R.length!==T-1)sound()}else if(!asked){asked=true
ask("بِأَيِّ حَرْفٍ تَبْدَأُ؟")
later(()=>!busy&&sound(),2e3)}else sound()
P.forEach((b,j)=>b.onclick=()=>{if(busy)return
if(first)note(r.p?"first":"hear",Q[r.j],Q[j],r.back)
if(j!==r.j){if(first&&!r.back&&back<2){back++
R.splice(Math.min(2,R.length),0,r.p?{...pick(r.j),n:r.n,back:1}:{j:r.j,n:r.n,back:1})}first=false
bad(b)
if(D.tip)P.forEach((z,m)=>z.querySelector(".kgl-n")||z.insertAdjacentHTML("beforeend",`<span class="kgl-n">${"<i></i>".repeat(D.tip[m])}</span>`))
tell(heard(Q[j]))
later(()=>{if(busy)return
P[r.j].classList.add("tip")
sound()},1900)
return}busy=true
c.noHelp()
good(b,!r.back)
tell(r.w||heard(Q[j]),"",c.praise())
later(()=>swap(next),2300)})
guideWith(f=>{if(!f)sound()
show(...P)},R.length===T-1?1600:0)})()},lword(){const[A,M,Z]=D.words.map(shuffle),first=A.shift(),R0=[A.shift(),M.shift(),M.shift(),Z.shift(),Z.shift()].filter(Boolean),more=shuffle([...A,...M,...Z])
while(R0.length<5&&more.length)R0.push(more.pop())
const R=[first].concat(shuffle(R0))
setLamps(R.length+2)
let i=0;(function next(){const r=R[i]
if(!r)return hunt(D.forms,D.shapes,2,"shape","اِجْمَعْ أَشْكالَ الْحَرْفِ",c.done)
let aid=i===0
let busy=false,first=true,miss=0
const[x,y,w0,h0]=r.vb
const w=stage2(`<div><div class="kgl-w"><img alt="" src="${r.p}"><svg viewBox="${r.vb.join(" ")}" style="aspect-ratio:${w0}/${h0}" role="group" aria-label="${r.w}">${r.g.map((g,n)=>`<g data-n="${n}" tabindex="0" role="button" aria-label="${g.c}"><path d="${g.d}"/><rect x="${g.x[0]}" y="${y}" width="${g.x[1]-g.x[0]}" height="${h0}"/></g>`).join("")}</svg></div><div class="kgl-pos">${[0,1,2].map(p=>`<div>${lamp}<span class="f"></span><em>${[0,1,2].map(m=>`<i class="${m===p?"on":""}"></i>`).join("")}</em></div>`).join("")}</div></div>`)
const pr=r.at?"ادذروأإآؤ".includes(r.g[r.at-1].c):true,nx=r.at<r.g.length-1,form=(pr?"":"ـ")+D.l+(nx&&D.join?"ـ":""),box=w.querySelectorAll(".kgl-pos>div")[r.pos]
box.querySelector(".f").textContent=form
const G=[...w.querySelectorAll("g")],me=G[r.at],tap=(g,n)=>{if(busy)return
if(first)note("word",D.l,r.g[n].c,aid)
first=false
if(g!==me){g.classList.remove("no")
bad(g)
later(()=>g.classList.remove("no"),900)
if(++miss>=2)me.classList.add("tip")
later(()=>!busy&&tell(call(D.l)),700)
return}busy=true
c.noHelp()
me.classList.remove("tip")
fx.place()
good(me)
tell(sayW(r.w),"",c.praise())
later(()=>{box.classList.add("on2")
fx.lamp()},600)
i++
later(()=>swap(next),3e3)}
const edge=e=>{const q=me.getBoundingClientRect()
return e.clientX>q.left-10&&e.clientX<q.right+10}
G.forEach((g,n)=>{g.onclick=e=>edge(e)?tap(me,r.at):tap(g,n)
g.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault()
tap(g,n)}}})
ask("أَيْنَ الْحَرْفُ في الْكَلِمَةِ؟",sayW(r.w),sayW(r.w))
later(()=>!busy&&tell(call(D.l)),1700)
guideWith(f=>{if(!f){aid=true
tell(call(D.l))
me.classList.add("tip")}else show(me)},i===0?2600:0)})()},lwrite(){const T=3
setLamps(T)
let i=0;(function next(){if(i===T)return c.done()
const NS="http://www.w3.org/2000/svg",w=stage2(`<div class="kgl-pad wr"><svg viewBox="${VB}">${D.strokes.map(d=>`<path class="bg" d="${d}"/>${i?"":`<path class="gd" d="${d}"/>`}`).join("")}${D.strokes.map(d=>`<path class="ink" d="${d}"/>`).join("")}${D.dots.map(([x,y])=>`<circle class="dt" cx="${x}" cy="${y}" r="27"/>`).join("")}<circle class="st" r="24"/><image href="art/home/sky/plane.webp" width="96" height="51"/></svg></div>`),sv=w.firstChild,INK=[...sv.querySelectorAll(".ink")],st=sv.querySelector(".st"),pl=sv.querySelector("image"),dt=[...sv.querySelectorAll(".dt")],M=120
frame(w,16,860)
INK.forEach(e=>e.style.opacity=0)
let k=0,ink,len,pt,at=0,down=false,all=0,off=0,drawn=false,over=false
const stroke=()=>{ink=INK[k]
len=ink.getTotalLength()
pt=[...Array(M+1)].map((_,n)=>ink.getPointAtLength(len*n/M))
at=0
ink.style.strokeDasharray=len}
stroke()
const paint=()=>{ink.style.strokeDashoffset=len*(1-at/M)
ink.style.opacity=at?1:0
const p=pt[at],q=pt[Math.min(M,at+2)],z=pt[Math.max(0,at-2)]
st.setAttribute("cx",p.x)
st.setAttribute("cy",p.y)
const a=Math.atan2(q.y-z.y,q.x-z.x)*180/Math.PI
pl.setAttribute("transform",`translate(${p.x} ${p.y}) rotate(${a+22}) translate(-60 -58)`)}
const xy=e=>{const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(sv.getScreenCTM().inverse())
return p},near=(p,q,r)=>Math.hypot(p.x-q.x,p.y-q.y)<r
const move=p=>{if(drawn)return
all++
if(!pt.some(q=>near(p,q,58)))off++
let g=false
for(let n=Math.min(M,at+9);n>at;n--)if(near(p,pt[n],46)){at=n
g=true
break}if(g)paint()
if(at>=M-1){at=M
paint()
if(++k<INK.length){fx.place()
down=false
stroke()
paint()
lead(300)
return}drawn=true
down=false
st.remove()
pl.remove()
fx.place()
act("yes")
if(!dt.length)return finish()
dt.forEach(d=>d.classList.add("now"))
hintDots()}}
const finish=()=>{over=true
c.noHelp()
const ok=off/Math.max(1,all)<.15
note("write",D.l,ok?D.l:"~",i===0)
good(w)
tell(call(D.l),"",c.praise(1))
i++
later(()=>swap(next),2700)}
const hintDots=()=>guideWith(()=>show(dt.find(d=>!d.classList.contains("ok"))),900)
w.onpointerdown=e=>{if(over)return
e.preventDefault()
const p=xy(e)
if(drawn){const d=dt.find((d,n)=>!d.classList.contains("ok")&&near(p,{x:D.dots[n][0],y:D.dots[n][1]},44))
if(!d)return
d.setAttribute("class","dt ok")
fx.pop()
if(dt.every(z=>z.classList.contains("ok")))finish()
return}down=true
c.noHelp()
try{w.setPointerCapture(e.pointerId)}catch(e2){}move(p)}
w.onpointermove=e=>{if(!down)return;(e.getCoalescedEvents&&e.getCoalescedEvents().length?e.getCoalescedEvents():[e]).forEach(z=>move(xy(z)))}
w.onpointerup=w.onpointercancel=()=>{if(down)lead(0)
down=false}
paint()
if(i===0)ask("تَتَبَّعِ الْحَرْفَ بِإِصْبَعِكَ",call(D.l))
else tell(call(D.l))
const box=()=>[0,.25,.5,.75,1].map(f=>pt[Math.round(at+(M-at)*f)]).map(p=>{const q=document.createElementNS(NS,"circle")
q.setAttribute("cx",p.x)
q.setAttribute("cy",p.y)
q.setAttribute("r",1)
q.setAttribute("fill","none")
sv.append(q)
return q})
const lead=ms=>guideWith(()=>{const q=box()
show(...q)
setTimeout(()=>q.forEach(z=>z.remove()),50)},ms)
lead(1300)})()}}}const KEY=(pid,l)=>`hiraa.kgl2.${pid}.${l}`
const SK=D=>[["find",`يميّز ${D.plain} وسط الحروف`,"lfind",6],["hear",`يفرّق بين ${D.l} و${D.twin} بالسمع`,"ltwo",5],["first","يعرف الحرف الأول من الكلمة","ltwo",4],["word",`يحدّد مكان ${D.plain} في الكلمة`,"lword",4],["shape",`يعرف أشكال ${D.plain} المتصلة`,"lword",4],["write",`يكتب ${D.plain} على مسارها`,"lwrite",2]]
function skills(D,log,games){return SK(D).filter(x=>games.includes(x[2])).map(([s,t,game,min])=>{const Z=log.filter(x=>x.s===s),A=Z.filter(x=>!x.aid),ok=A.filter(x=>x.ok).length,r=A.length?ok/A.length:0,M={},two=s==="hear"||s==="first"
A.forEach(x=>{if(x.ok||x.got==="~")return
const k=two?[x.want,x.got].sort().join(" و"):x.got
M[k]=(M[k]||0)+1})
const top=Object.entries(M).sort((a,b)=>b[1]-a[1])[0]
const st=A.length<min?0:r>=.8?3:r>=.6?2:1,times=top&&(top[1]===2?"مرتين":top[1]+(top[1]<11?" مرات":" مرة"))
return{s,t,game,n:A.length,ok,st,any:Z.length>0,aid:Z.length-A.length,why:st===3||!st?"":top&&top[1]>1?(two?`يخلط بين ${top[0]}`:`يختار «${top[0]}» بدل «${D.l}»`)+` (${times})`:s==="write"?"يخرج إصبعه عن مسار الحرف":""}})}const SKG={lfind:["find"],ltwo:["hear","first"],lword:["word","shape"],lwrite:["write"]}
const toRow=S=>({lv:S.lv,card:!!S.card,done:S.done,stations:Object.fromEntries(Object.keys(SKG).map(g=>[g,S.log.filter(x=>SKG[g].includes(x.s))]).filter(([,L])=>L.length).map(([g,L])=>[g,{t:(S.t||{})[g]||1,log:L.map(x=>[x.s,x.want,x.got,x.aid?1:0])}]))})
const toLog=st=>Object.values(st||{}).flatMap(x=>x.log||[]).map(([s,want,got,aid])=>({s,want,got,ok:want===got,...aid?{aid:1}:{}}))
function merge(S,r){S.t=S.t||{}
S.done=[...new Set([...S.done,...r.done||[]])]
S.card=S.card||!!r.card
Object.entries(r.stations||{}).forEach(([g,x])=>{if(!SKG[g]||x.t<=(S.t[g]||(S.log.some(z=>SKG[g].includes(z.s))?1:0)))return
S.t[g]=x.t
S.log=S.log.filter(z=>!SKG[g].includes(z.s)).concat(toLog({g:x}))})
return S}const rowOf=(pid,l)=>{try{return JSON.parse(localStorage.getItem(KEY(pid,l)))}catch(e){return null}}
const linked={},wait={}
async function sync(pid,take){const f=window.HiraKGLetterStore
if(!f)return
const p={}
ABC.forEach(l=>{const S=rowOf(pid,l)
if(S&&S.done)p[l]=toRow(S)})
const r=await f(pid,p).catch(()=>null)
if(!r)return
linked[pid]=1
if(take)Object.entries(r).forEach(([l,x])=>{try{localStorage.setItem(KEY(pid,l),JSON.stringify(merge(rowOf(pid,l)||{log:[],done:[],card:false,lv:x.lv},x)))}catch(e){}})}const push=pid=>{clearTimeout(wait[pid])
wait[pid]=setTimeout(()=>sync(pid),900)}
const LV={a:{t:"الروضة الأولى",g:["lsee","lfind","lwrite"]},b:{t:"الروضة الثانية والصف الأول",g:ORDER,rest:3}}
const ABC=[..."أبتثجحخدذرزسشصضطظعغفقكلمنهوي"]
async function journey(host,{base="art/kgp/",pid,level,letters,back}){pid=pid||"guest"
const V="?v=1",get=async f=>{const r=await fetch(base+f+V)
if(!r.ok)throw new Error(f)
return r.json()},CUR=`hiraa.kgl.cur.${pid}`
let ALL;[ALL,TXT]=await Promise.all([get("letters.json"),get("letter-txt.json")])
let cur="ت"
try{cur=localStorage.getItem(CUR)||cur}catch(e){}await Promise.race([sync(pid,true),new Promise(z=>setTimeout(z,1500))])
const got=l=>{try{return!!(JSON.parse(localStorage.getItem(KEY(pid,l)))||{}).card}catch(e){return false}}
const mine=(letters||[]).filter(l=>ALL[l])
if(mine.length)cur=mine.find(l=>!got(l))||mine[0]
if(!ALL[cur])cur=Object.keys(ALL)[0]
if(!document.getElementById("kglCss")){const st=document.createElement("style")
st.id="kglCss"
st.textContent=CSS
document.head.append(st)
const k=document.createElement("link")
k.rel="stylesheet"
k.href=base+"letter.css"+V
await new Promise(z=>{k.onload=k.onerror=z
document.head.append(k)})}HiraKGL.css()
host.classList.add("kgl-root")
host.dir="rtl"
host.lang="ar"
const open=async l=>{try{localStorage.setItem(CUR,l)}catch(e){}const D=await get(`letter-${ALL[l]}.json`)
Object.assign(TXT,D.txt)
if(host.isConnected)one(host,D,{pid,level,ALL,got,open,back})}
await open(cur)
return true}function one(host,D,{pid,level,ALL,got,open,back}){const label={...NAME,ltwo:`${D.l} أَمْ ${D.twin}؟`,lword:"في الْكَلِمَةِ"},still=()=>matchMedia("(prefers-reduced-motion:reduce)").matches
const zero=lv=>({log:[],done:[],card:false,lv}),load=()=>{try{return JSON.parse(localStorage.getItem(KEY(pid,D.l)))}catch(e){return null}}
let S=load()||zero(level||"b"),demo=false
if(level&&!S.pick)S.lv=level
const save=()=>{try{localStorage.setItem(KEY(pid,D.l),JSON.stringify(S))}catch(e){}}
const L={letter:D,say:{lsee:`حَرْفُ «${D.l}»`,lfind:`حَرْفُ «${D.l}»`,ltwo:"اِسْمَعْ وَالْمِسْ",lword:`حَرْفُ «${D.l}»`,lwrite:`حَرْفُ «${D.l}»`},puz:D.see.concat(...D.words).map(x=>({p:x.p,n:[x.w,x.w]}))}
const G=()=>LV[S.lv].g
const go=g=>{demo=false
const A=G(),i=A.indexOf(g),rest=LV[S.lv].rest||99,q=A.slice(i+1,i<rest?rest:A.length),seen=new Set
HiraKGL.play({code:D.code,journey:1,pid,root:document.body,back:draw,log:x=>{const gm=Object.keys(SKG).find(k=>SKG[k].includes(x.s))
if(!seen.has(gm)){seen.add(gm)
S.log=S.log.filter(z=>!SKG[gm].includes(z.s))}S.log.push(x);(S.t=S.t||{})[gm]=Date.now()
save()},onFinish:async k=>{const c=k.slice(3)
if(!S.done.includes(c))S.done.push(c)
save()
push(pid)
return""}},L,g,q)}
const E=(s,str)=>[...str].map(c=>({s,ok:c==="1",want:c==="x"?D.twin:D.l,got:c==="1"?D.l:c==="x"?D.l:c==="~"?"~":c,...c==="+"?{ok:true,aid:1}:{}}))
const EX=[...E("find","111111111"),...E("hear","11"+D.twin+"1x1"),...E("first","11x"+D.twin+"+1"),...E("word","+11111"),...E("shape","1111ث1"),...E("write","+1~")]
function report(){const R=skills(D,demo?EX:S.log,G()),W=["لم يُقَس بعد","يحتاج دعمًا","يتدرّب","أتقن"]
host.querySelector(".kgl-rep").innerHTML=`<div class="hd"><h2>تقرير المعلم: مهارات حرف ${D.plain}</h2><button type="button" data-ex>${demo?"نتائج هذا الجهاز":"اعرض مثالًا"}</button></div>${demo?'<p class="ex">هذا مثال ببيانات مصنوعة، وليس نتيجة طالب.</p>':""}<ul>${R.map(r=>`<li class="s${r.st}"><b>${r.t}</b><span class="c">${r.n?`${r.ok} من ${r.n}`:""}</span><span class="b">${!r.st&&r.any?"القياس لم يكتمل":W[r.st]}</span><span class="n">${[r.why,r.aid?`بمساعدة: ${r.aid}`:""].filter(Boolean).join("، ")}</span>${r.st&&r.st<3||!r.st&&r.any?`<button type="button" data-g="${r.game}">يعيد «${plain(label[r.game])}»</button>`:""}</li>`).join("")}</ul><p class="how">يُحسب ما أجابه الطفل وحده من أول محاولة. النموذج والتلميح والأسئلة المُعادة لا تدخل في النسبة، وتظهر تحت «بمساعدة». «أتقن» من 80%، و«يتدرّب» من 60%.${S.log.length&&!demo&&!linked[pid]?' <button type="button" data-clr>امسح النتائج</button>':""}</p>`
host.querySelector("[data-ex]").onclick=()=>{demo=!demo
report()}
const x=host.querySelector("[data-clr]")
if(x)x.onclick=()=>{S=zero(S.lv)
save()
draw()}
host.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>go(b.dataset.g))}const girl=D.who==="salama",wn=(+(/L0*(\d+)$/.exec(D.code||"")||[0,0])[1]>>1)%3,wd=wn?`art/wear/salama${wn}/`:"art/salama/",still0=girl?wd+"pose-walk.webp":"art/home/journey/walk-0.webp",glad=girl?wd+"pose-cheer.webp":"art/home/journey/salem-cheer.webp"
function card(board){const d=document.createElement("dialog")
d.className="kgl-dlg"
host.append(d)
const one2=()=>{d.innerHTML=`<div class="cd"><b class="L">${D.l}</b><div class="W">${D.see.map(x=>`<span><img alt="" src="${x.p}">${X(x.w)}</span>`).join("")}</div>${S.lv==="b"?`<div class="F">${[...new Set([D.l,...D.forms])].map(f=>`<i>${f}</i>`).join("")}</div>`:""}</div><h2>${X(`بِطاقَةُ حَرْفِ ${D.name}ِ`)}</h2><p><button type="button" class="go" data-b>لوحة حروفي</button><button type="button" class="go w" data-x>رجوع</button></p>`
wire()}
const all=()=>{d.innerHTML=`<h2>${X("لَوْحَةُ حُروفي")}</h2><div class="bd">${ABC.map(l=>ALL[l]?`<button type="button" class="${got(l)?"on":"rdy"}" data-l="${l}" aria-label="حرف ${l}">${l}</button>`:`<span>${l}</span>`).join("")}</div><p class="nt">المضاء كسبت بطاقته، والأبيض رحلته جاهزة.</p><p><button type="button" class="go w" data-x>رجوع</button></p>`
wire()
d.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>{if(b.dataset.l===D.l&&S.card)return one2()
d.close()
if(b.dataset.l!==D.l)open(b.dataset.l)})}
const wire=()=>{const f=(q,h)=>{const e=d.querySelector(q)
if(e)e.onclick=h}
f("[data-b]",all)
f("[data-x]",()=>d.close())}
d.onclose=()=>d.remove();(board?all:one2)()
d.showModal()
d.scrollTop=0}function stepGirl(cv,im,p){const g=cv.getContext("2d"),W=326,H=597,{sin,cos,PI}=Math,bob=-5*Math.abs(sin(2*PI*p)),sway=9*cos(2*PI*p),hem=[[0,0],[1,0],[1,.8],[.812,.853],[.76,.859],[.7,.874],[.64,.893],[.58,.916],[.41,.934],[.25,.916],[.12,.875],[.06,.84],[0,.84]]
if(cv.width!==W){cv.width=W
cv.height=H}g.clearRect(0,0,W,H)
if(!im.naturalWidth)return
const foot=(u,far)=>{u=(u%1+1)%1
const st=u<.6,t=st?u/.6:(u-.6)/.4,e=t*t*(3-2*t),x=st?62-118*t:-56+118*e,up=st?0:30*sin(PI*t),rot=st?t<.15?-.3*(1-t/.15):t>.72?.55*(t-.72)/.28:0:.55*(1-e)-.3*e+.12*sin(PI*t),ax=150+x+(far?8:0),ay=556-up-(rot>0?rot*14:0)
g.strokeStyle="#14141c"
g.lineCap="round"
g.lineWidth=27
g.beginPath()
g.moveTo(152+x*.55,500+bob)
g.lineTo(ax,ay-14)
g.stroke()
g.strokeStyle=far?"#e8b389":"#fbc59b"
g.lineWidth=21
g.stroke()
g.save()
g.translate(ax,ay)
g.rotate(rot+.47)
g.beginPath()
g.moveTo(-22,-7)
g.lineTo(-6,2)
g.lineTo(6,-17)
g.lineTo(20,-25)
g.lineTo(38,-36)
g.lineTo(90,-36)
g.lineTo(90,66)
g.lineTo(-22,66)
g.closePath()
g.clip()
g.drawImage(im,-233,-546)
if(far){g.globalCompositeOperation="source-atop"
g.fillStyle="#0b2f5222"
g.fillRect(-40,-60,160,160)}g.restore()}
foot(p+.5,true)
foot(p,false)
g.save()
g.beginPath()
for(let i=0;i<hem.length;i++){const y=hem[i][1]*H,k=Math.max(0,(hem[i][1]-.5)/.43)
g.lineTo(hem[i][0]*W+sway*k*k,y+bob)}g.closePath()
g.clip()
g.drawImage(im,0,0,W,299,0,bob,W,299)
for(let y=298;y<562;y+=3){const k=(y/H-.5)/.43
g.drawImage(im,0,y,W,4,sway*k*Math.abs(k),y+bob,W,4)}g.restore()}function finale(hub){S.card=true
save()
push(pid)
const end=()=>{if(hub.isConnected){draw()
card()}},pa=hub.querySelector(".rd path"),len=pa.getTotalLength(),old=hub.querySelector(".who")
if(still())return end()
if(old)old.remove()
const gi=girl&&Object.assign(new Image,{src:still0}),m=document.createElement(girl?"canvas":"img")
m.className="walker"
if(girl)m.setAttribute("aria-hidden","true")
else m.alt=""
hub.append(m);[...Array(8)].forEach((_,i)=>(new Image).src=`art/home/journey/walk-${i}.webp`)
hub.querySelector(".go").disabled=true
let t0=0
const step=t=>{if(!hub.isConnected)return
t0=t0||t
const f=Math.min(1,(t-t0)/6500),p=pa.getPointAtLength(len*f),q=pa.getPointAtLength(Math.min(len,len*f+6)),fr=(t/95|0)%8,u=`art/home/journey/walk-${fr}.webp`
if(girl)stepGirl(m,gi,t/820)
else if(!m.src.endsWith(u))m.src=u
m.style.transform=`translate(${p.x}px,${p.y}px) translate(-50%,-92%) scaleX(${q.x<p.x-.4?-1:1})`
if(f<1)requestAnimationFrame(step)
else setTimeout(end,500)}
setTimeout(()=>{hub.scrollIntoView({block:"start"})
requestAnimationFrame(step)},500)}function draw(){const A=G(),nx=A.find(g=>!S.done.includes(g)),at=nx||A[A.length-1],n=A.filter(g=>S.done.includes(g)).length,rest=nx&&n===LV[S.lv].rest
host.innerHTML=`<section class="kgl-hub ${S.lv}"><img class="sk" alt="" src="art/kgp/sky/ar.webp"><img class="cl" alt="" src="art/home/sky/cloud.webp"><svg class="rd" aria-hidden="true"><path/></svg>${back?`<button type="button" class="bk" aria-label="رجوع إلى الألعاب"><svg viewBox="0 0 24 24" fill="none" stroke="#1266BB" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>`:""}<header><h1>${X(`رِحْلَةُ حَرْفِ ${D.name}ِ`)}</h1><div class="lv" role="group" aria-label="المستوى">${Object.entries(LV).map(([k,v])=>`<button type="button" data-lv="${k}" aria-pressed="${k===S.lv}">${v.t}</button>`).join("")}</div><button type="button" class="go">${!nx?"العب من جديد":n?"أكمل الرحلة":"ابدأ الرحلة"}</button><button type="button" class="go w" data-card>لوحة حروفي</button>${rest?"<p>أحسنت! وقت استراحة، ونكمل في يوم آخر.</p>":""}</header>${A.map((g,i)=>`<button type="button" class="stn p${i} ${S.done.includes(g)?"lit":""} ${g===at?"at":""}" data-s="${g}"><i>${HiraKGL.lamp}</i><b>${X(label[g])}</b>${g===at?`<img class="who${nx?" fl":""}" alt="" src="${nx?still0:glad}">`:""}</button>`).join("")}</section><section class="kgl-rep"></section>`
const hub=host.firstChild,road=()=>{const h=hub.getBoundingClientRect(),P=[...hub.querySelectorAll(".stn i")].map(e=>{const r=e.getBoundingClientRect()
return[r.left+r.width/2-h.left,r.bottom-h.top-6]})
let d=`M${P[0]}`
for(let i=1;i<P.length;i++){const[a,b]=P[i-1],[x,y]=P[i],m=Math.abs(x-a)>Math.abs(y-b)?[`${(a+x)/2} ${b}`,`${(a+x)/2} ${y}`]:[`${a} ${(b+y)/2}`,`${x} ${(b+y)/2}`]
d+=`C${m[0]} ${m[1]} ${x} ${y}`}hub.querySelector(".rd path").setAttribute("d",d)}
road()
new ResizeObserver(road).observe(hub)
hub.querySelector(".go").onclick=()=>{if(!nx){S.done=S.done.filter(g=>!A.includes(g))
save()}go(nx||A[0])}
hub.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>go(b.dataset.s))
hub.querySelectorAll("[data-lv]").forEach(b=>b.onclick=()=>{S.lv=b.dataset.lv
S.pick=1
save()
draw()})
const bk=hub.querySelector(".bk")
if(bk)bk.onclick=back
const cb=hub.querySelector("[data-card]")
if(cb)cb.onclick=()=>card(true)
report()
if(!nx&&!S.card)finale(hub)}draw()
HiraKGL.warm(D.who,[D.l,D.twin,D.third].flatMap(x=>[`حَرْفُ «${x}»`,`صَوْتُ «${x}»`]).concat(D.see.concat(...D.two,...D.words).map(x=>x.w)))}return{games,journey,skills,toLog,LV}}()