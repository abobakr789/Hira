window.HiraOral=function(){const $=h=>{const t=document.createElement("template")
t.innerHTML=h.trim()
return t.content.firstChild}
const css=`\n.ho{direction:rtl;display:flex;flex-direction:column;align-items:center;gap:.7em;width:100%;font-family:inherit;color:#14294A;user-select:none;-webkit-user-select:none}\n.ho *{box-sizing:border-box}.ho button,.ho input{font:inherit;color:inherit}\n.ho .ho-row{display:flex;flex-direction:row;flex-wrap:wrap;justify-content:center;align-items:center;gap:.8em}\n.ho-c{width:7.6em;min-height:8.4em;background:#fff;border:.14em solid #14294A22;border-radius:1em;padding:.5em;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.2em;cursor:pointer;position:relative;transition:transform .15s}\n.ho-c img{width:5em;height:5em;object-fit:contain;pointer-events:none}.ho-c b,.ho-t{font-weight:700;line-height:1.7;text-align:center}.ho small{display:block;font-size:.58em;direction:ltr;color:#475569;line-height:1.3;font-weight:400}\n.ho-c.ok{border-color:#1F8A4C;background:#E7F7EC}.ho-c.no{animation:ho-sh .45s}.ho-c.on{border-color:#1D5B8A}.ho-c .hid{visibility:hidden}.ho-c.open .hid{visibility:visible;animation:ho-pop .4s}\n.ho-c .wv{position:absolute;inset:0;display:grid;place-items:center}.ho-c.open .wv{display:none}.ho-c .n{position:absolute;top:.2em;inset-inline-start:.3em;width:1.7em;height:1.7em;border-radius:50%;background:#1F8A4C;color:#fff;text-align:center;line-height:1.7em}\n.ho-spk{width:3.6em;height:3.6em;border-radius:50%;border:.14em solid #14294A;background:#F2C14E;display:grid;place-items:center;padding:0;cursor:pointer}.ho-spk svg,.wv svg{width:2em;height:2em}.wv svg{width:3.4em;height:3.4em}.playing svg{animation:ho-pulse .45s ease-in-out infinite alternate}\n.ho-b{background:#fff;border:.12em solid #14294A;border-radius:.6em;padding:.15em .9em;cursor:pointer;line-height:1.7}.ho-b.p{background:#14294A;color:#fff}\n.ho-in{border:.12em dashed var(--ho,#5B45C2);border-radius:.5em;background:#fff;padding:.1em .6em;width:11em;text-align:center;line-height:1.7;user-select:text;-webkit-user-select:text}\n.ho-nm{background:#fff;border:.2em solid var(--ho,#5B45C2);border-radius:.4em;min-width:5em;padding:0 .5em;font-size:3.6em;line-height:1.7;text-align:center;font-weight:700;min-height:1.8em}\n.ho .ho-l{min-width:2.4em;height:2.6em;font-size:1.7em;font-weight:700;background:#fff;border:.1em solid #14294A;border-radius:.4em;cursor:pointer;line-height:1.5}.ho-l.ok{opacity:.25}\n.ho-svg{width:100%;max-width:30em;background:#fff;border-radius:1em;touch-action:none;display:block}.ho-pad{position:relative;width:100%;max-width:30em}.ho-pad canvas{width:100%;display:block;background:#fff;border-radius:1em;touch-action:none}\n.ho .ho-w{font-size:2em;font-weight:700;line-height:1.8;padding:0 .25em;border-radius:.25em;border:.06em solid transparent;background:#fff;cursor:pointer}.ho-w.ok{background:#FFE58A}.ho-w.no{animation:ho-sh .45s}\n.ho-bk{position:relative;width:26em;max-width:100%;aspect-ratio:26/16;perspective:80em}.ho-pg{position:absolute;top:0;bottom:0;width:50%;background:#FFFDF6;border:.12em solid #2B2A26;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.4em;cursor:pointer;padding:.5em;backface-visibility:hidden}\n.ho-pg img{width:7em;height:7em;object-fit:contain;pointer-events:none}.ho-pg b{font-size:1.25em;line-height:1.7;text-align:center}.ho-pg.r{right:0;border-radius:0 .6em .6em 0;border-left-width:.06em}.ho-pg.l{left:0;border-radius:.6em 0 0 .6em;border-right-width:.06em}\n.ho-leaf{position:absolute;top:0;bottom:0;left:0;width:50%;transform-origin:right center;transform-style:preserve-3d;transition:transform .9s ease-in-out;z-index:3}.ho-leaf .ho-pg{width:100%;left:0;right:auto}.ho-leaf .bk{transform:rotateY(180deg);border-radius:0 .6em .6em 0}\n.ho-bk .cv{position:absolute;left:0;width:50%;top:0;bottom:0;padding:0;border:0;background:none;cursor:pointer}.ho-bk .cv img{width:100%;height:100%;object-fit:contain}\n.ho-pg.go::after{content:"";position:absolute;left:.4em;bottom:.4em;width:1.3em;height:1.3em;border:solid #D92D20;border-width:0 0 .22em .22em;transform:rotate(45deg) scale(.7);animation:ho-pulse .6s infinite alternate}\n.ho .ho-sg{display:flex;flex-direction:row;align-items:center;gap:.6em;width:100%;max-width:26em;background:#fff;border:.1em solid #14294A22;border-radius:.8em;padding:.1em .8em;cursor:pointer}.ho-sg img{width:2.4em;height:2.4em;object-fit:contain}.ho-sg b{font-weight:700;font-size:1.15em;line-height:1.9}.ho-sg i{font-style:normal;border-radius:.25em;padding:0 .12em}.ho-sg i.on{background:#FFD867}.ho-sg.ok{border-color:#1F8A4C}.ho-sg small{margin-inline-start:auto}\n.ho em{font-style:normal;color:#D92D20}\n.ho-end{animation:ho-jump .6s 3}\n@keyframes ho-sh{20%,60%{transform:translateX(.4em)}40%,80%{transform:translateX(-.4em)}}@keyframes ho-pop{from{transform:scale(.4);opacity:0}}@keyframes ho-pulse{to{transform:scale(1.18)}}@keyframes ho-jump{50%{transform:translateY(-1em)}}\n@media(max-width:560px){.ho-c{width:6.2em;min-height:7em}.ho-c img{width:4em;height:4em}.ho .ho-w{font-size:1.6em}.ho-nm{font-size:2.6em}.ho-pg img{width:4.6em;height:4.6em}.ho-pg b{font-size:1em}}\n@media(prefers-reduced-motion:reduce){.ho *{animation:none!important}}`
const SPK='<svg viewBox="0 0 48 48" fill="none" stroke="#2B2A26" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 19h7l10-9v28l-10-9H8z" fill="#fff"/><path d="M31 17q5 7 0 14M36 12q9 12 0 24"/></svg>'
const NUM=["واحِدٌ","اثْنانِ","ثَلاثَةٌ","أَرْبَعَةٌ","خَمْسَةٌ","سِتَّةٌ","سَبْعَةٌ","ثَمانِيَةٌ","تِسْعَةٌ","عَشَرَةٌ"]
const mix=a=>{a=a.slice()
for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a}
let au=null
const shake=b=>{b.classList.remove("no")
void b.offsetWidth
b.classList.add("no")}
function mount(host,c,o){if(!document.getElementById("ho-css")){const s=document.createElement("style")
s.id="ho-css"
s.textContent=css
document.head.append(s)}const U=(a,e)=>o.en?e:a,up=o.up,lab=n=>`${n[0]}${o.en?`<small>${n[1]}</small>`:""}`,src=p=>o.pic(p)
const ok=()=>o.ok&&o.ok(),bad=b=>{shake(b)
o.bad&&o.bad()},soft=()=>o.tick&&o.tick()
const box=$('<div class="ho"></div>')
box._c=c
host.append(box);["click","pointerdown","pointerup","touchstart","touchend"].forEach(e=>box.addEventListener(e,x=>x.stopPropagation()))
const play=(s,b)=>{try{if(au)au.pause()
document.querySelectorAll(".playing").forEach(x=>x.classList.remove("playing"))
au=new Audio(up+"art/kgp/sfx/"+s+".mp3")
b.classList.add("playing")
au.onended=au.onpause=()=>b.classList.remove("playing")
au.play().catch(()=>b.classList.remove("playing"))}catch(e){}}
const row=()=>{const r=$('<div class="ho-row"></div>')
box.append(r)
return r}
const card=(p,n,tag)=>$(`<button type="button" class="ho-c"><img src="${src(p)}" alt="">${n?`<b>${lab(n)}</b>`:""}</button>`)
const ask=(fn,now)=>{const r=row(),i=$(`<input class="ho-in" maxlength="16" autocomplete="off" aria-label="${U("اسم الطفل","Child's name")}" placeholder="${U("اسم الطفل","Name in Arabic")}">`),b=$(`<button type="button" class="ho-b p">${U("اعرضيه","Show")}</button>`)
r.append(i,b)
const go=()=>{const v=i.value.replace(/[^\u0621-\u064A\u064B-\u0652\u0671 ]/g,"").replace(/\s+/g," ").trim()
if(!v){i.value=""
return shake(i)}i.value=v
i.blur()
fn(v)}
b.onclick=go;["keydown","keyup","keypress"].forEach(e=>i.addEventListener(e,x=>{x.stopPropagation()
if(e==="keydown"&&x.key==="Enter")go()}))
if(now){i.value=now}}
const tr=(z,v,one)=>{z.innerHTML='<div class="ho-pad"><canvas width="1200" height="420"></canvas></div>'
const cv=z.querySelector("canvas"),g=cv.getContext("2d")
let last=null,n=0
const base=()=>{g.clearRect(0,0,1200,420)
let f=260,m
const F=getComputedStyle(box).fontFamily
g.textAlign="center"
g.textBaseline="middle"
g.direction="rtl"
do{g.font=`700 ${f}px ${F}`
f-=12
m=g.measureText(v)}while((m.width>1080||m.actualBoundingBoxAscent+m.actualBoundingBoxDescent>390)&&f>60)
g.fillStyle="#D3D9E1"
g.fillText(v,600,210+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2)}
document.fonts.ready.then(base)
const at=e=>{const r=cv.getBoundingClientRect()
return[(e.clientX-r.left)*1200/r.width,(e.clientY-r.top)*420/r.height]}
cv.onpointerdown=e=>{try{cv.setPointerCapture(e.pointerId)}catch(z){}last=at(e)}
cv.onpointermove=e=>{if(!last)return
const p=at(e)
g.strokeStyle="#0A7E86"
g.lineWidth=16
g.lineCap="round"
g.beginPath()
g.moveTo(...last)
g.lineTo(...p)
g.stroke()
n+=Math.hypot(p[0]-last[0],p[1]-last[1])
last=p}
cv.onpointerup=cv.onpointercancel=()=>{last=null}
const r=$(`<div class="ho-row"><button type="button" class="ho-b">${U("أَمْسَحُ","Clear")}</button><button type="button" class="ho-b p">${U(one?"الْمُعَلِّمَةُ: كَتَبَها ✓":"الْمُعَلِّمَةُ: كَتَبَ اسْمَهُ ✓","Teacher: done ✓")}</button></div>`)
r.children[0].onclick=()=>{n=0
base()}
r.children[1].onclick=e=>n>300?ok():bad(e.currentTarget)
z.append(r)}
const K={trace(){const z=$('<div class="ho"></div>')
box.append(z)
tr(z,c.v,1)},clap(){box.append($(`<img src="${src(c.img)}" alt="" style="height:4.8em">`))
const w=$(`<div class="ho-t" style="font-size:1.8em;line-height:1.35">${lab(c.w)}</div>`),r=$('<div class="ho-row" style="min-height:4.6em"></div>'),b=$(`<button type="button" class="ho-b p" style="font-size:1.3em">${U("أُصَفِّقُ","Clap")}</button>`)
box.append(w,r,b)
let i=0
b.onclick=()=>{if(i>=c.parts.length){r.innerHTML=""
i=0}r.append($(`<span class="ho-l" style="display:inline-block;text-align:center;padding:0 .4em;border-color:var(--ho,#5B45C2);animation:ho-pop .35s">${c.parts[i]}</span>`))
if(++i===c.parts.length)ok()
else soft()}},join(){box.append($(`<img src="${src(c.img)}" alt="" style="height:6em">`))
const n=$('<div class="ho-nm" style="font-size:2.6em"></div>'),r=row()
box.insertBefore(n,r)
if(o.en)box.append($(`<small style="font-size:.9em">${c.w[1]}</small>`))
let i=0,m=mix(c.parts)
for(let k=0;k<9&&m.join()===c.parts.join();k++)m=mix(c.parts)
m.forEach(x=>{const b=$(`<button type="button" class="ho-l" style="padding:0 .5em">${x}</button>`)
b.onclick=()=>{if(b.classList.contains("ok"))return
if(x===c.parts[i]){i++
b.classList.add("ok")
n.textContent=c.parts.slice(0,i).join(c.gap||" ")
if(i===c.parts.length){n.textContent=c.w[0]
ok()}else soft()}else bad(b)}
r.append(b)})},bins(){const n=$('<div class="ho-nm" style="font-size:3em"></div>'),r=row(),d=$('<div class="ho-t" style="font-size:.9em;opacity:.7"></div>')
box.insertBefore(n,r)
box.append(d)
let i=0
const L=mix(c.i),draw=()=>{n.innerHTML=`<span>${L[i][0]}</span>`
d.textContent=`${i+1} / ${L.length}`}
c.b.forEach((x,k)=>{const b=$(`<button type="button" class="ho-c" style="min-height:4em;width:8em"><b style="font-size:1.2em">${lab(x)}</b></button>`)
b.onclick=()=>{if(i>=L.length)return
if(k===L[i][1]){b.classList.remove("ok")
void b.offsetWidth
b.classList.add("ok")
setTimeout(()=>i<L.length&&b.classList.remove("ok"),500)
if(++i===L.length){ok()
d.textContent="✓"}else{soft()
draw()}}else bad(b)}
r.append(b)})
draw()},maker(){const S=c.s.map(()=>({p:[],a:null})),sl=row(),pal=$('<div class="ho-row" style="gap:.35em"></div>'),bar=$('<div class="ho-row" style="gap:.6em"></div>'),msg=$('<p class="ho-t" style="margin:0;font-size:.75em"></p>')
let on=0,rec=null,won=false,au2=null
box.append(pal,bar,msg)
const mic=$('<button type="button" class="ho-b p"></button>'),hear=$(`<button type="button" class="ho-b">${U("اِسْمَعْ","Listen")}</button>`),del=$(`<button type="button" class="ho-b">${U("اِمْسَحِ الْمَشْهَدَ","Clear scene")}</button>`)
bar.append(mic,hear,del)
const draw=()=>{sl.innerHTML=""
S.forEach((s,i)=>{const b=$(`<button type="button" class="ho-c${i===on?" on":""}" style="width:8.6em;min-height:5.6em;padding:.35em;justify-content:space-between"><span style="display:flex;gap:.2em;height:3.2em;align-items:center">${s.p.map(p=>`<img src="${src(p)}" alt="" style="width:${s.p.length>2?2.4:3}em;height:3em">`).join("")}</span><b>${lab(c.s[i])}${s.a?" ♪":""}</b></button>`)
b.onclick=()=>{if(rec)return
on=i
soft()
draw()}
sl.append(b)})
mic.innerHTML=rec?U("أَوْقِفِ التَّسْجيلَ","Stop"):U("سَجِّلْ صَوْتَكَ","Record")
mic.style.background=rec?"#D92D20":""
hear.style.visibility=S[on].a&&!rec?"":"hidden"}
c.p.forEach(([p,n])=>{const b=$(`<button type="button" class="ho-c" style="width:3.5em;min-height:3.5em;padding:.25em" aria-label="${o.en?n[1]:n[0]}"><img src="${src(p)}" alt="" style="width:2.8em;height:2.8em"></button>`)
b.onclick=()=>{if(rec)return
const s=S[on]
if(s.p.includes(p))s.p=s.p.filter(x=>x!==p)
else if(s.p.length<3)s.p.push(p)
else return bad(b)
soft()
draw()
if(!won&&S.every(x=>x.p.length)){won=true
ok()}}
pal.append(b)})
mic.onclick=async()=>{if(rec){rec.stop()
return}msg.textContent=""
try{const st=await navigator.mediaDevices.getUserMedia({audio:true}),ch=[],i=on
rec=new MediaRecorder(st)
rec.ondataavailable=e=>ch.push(e.data)
const tm=setTimeout(()=>rec&&rec.stop(),4e4)
rec.onstop=()=>{clearTimeout(tm)
st.getTracks().forEach(t=>t.stop())
if(S[i].a)URL.revokeObjectURL(S[i].a)
S[i].a=URL.createObjectURL(new Blob(ch,{type:rec.mimeType}))
rec=null
draw()}
rec.start()
draw()}catch(e){rec=null
msg.innerHTML=U("الْميكْروفونُ غَيْرُ مُتاحٍ هُنا. اِحْكِ الْمَشْهَدَ بِصَوْتِكَ.","No microphone here. Tell the scene aloud.")
draw()}}
hear.onclick=()=>{if(au2)au2.pause()
au2=new Audio(S[on].a)
au2.play().catch(()=>{})}
del.onclick=()=>{if(rec)return
if(S[on].a)URL.revokeObjectURL(S[on].a)
S[on]={p:[],a:null}
soft()
draw()}
draw()},sounds(){const r=row()
let n=0
c.c.forEach(([s,p,a,e])=>{const b=$(`<button type="button" class="ho-c" aria-label="${U("صوت","Sound")}"><img class="hid" src="${src(p)}" alt=""><b class="hid">${lab([a,e])}</b><span class="wv">${SPK}</span></button>`)
let h=0
b.onclick=()=>{if(h&&!b.classList.contains("open")){b.classList.add("open")
soft()
if(++n===c.c.length)ok()}else{h=1}play(s,b)
b.classList.add("on")}
r.append(b)})},snd(){if(c.pic)box.append($(`<div class="ho-t" style="font-size:1.5em"><img src="${src(c.pic)}" alt="" style="height:3.4em;display:block;margin:auto">${lab(c.pt)}</div>`))
const b=!c.s?$("<i></i>"):$(`<button type="button" class="ho-spk" aria-label="${U("استمع","Listen")}">${SPK}</button>`)
if(c.s){b.onclick=()=>play(c.s,b)
box.append(b)}const r=row()
let won=false
mix(c.o).forEach(([p,n,y])=>{const t=card(p,n)
t.onclick=()=>{if(won)return
if(y){won=true
t.classList.add("ok")
if(c.s)play(c.s,b)
ok()}else bad(t)}
r.append(t)})},text(){if(c.img)box.append($(`<img src="${src(c.img)}" alt="" style="height:9em">`))
const r=row()
let won=false
mix(c.o).forEach(([t,y])=>{const b=$(`<button type="button" class="ho-c" style="min-height:4.6em"><b style="font-size:2em">${t}</b></button>`)
b.onclick=()=>{if(won)return
if(y){won=true
b.classList.add("ok")
ok()}else bad(b)}
r.append(b)})},list(){const r=row()
r.append($(`<img src="${src(c.img)}" alt="" style="height:15em">`))
const col=$('<div style="display:flex;flex-direction:column;gap:.6em"></div>')
r.append(col)
c.li.forEach((n,i)=>{const b=$(`<button type="button" class="ho-c" style="width:17em;min-height:4em;flex-direction:row;justify-content:flex-start;gap:.7em"><span class="n" style="position:static;flex:none">${i+1}</span><b class="hid" style="text-align:start">${lab(n)}</b></button>`)
b.onclick=()=>{b.classList.add("open")
soft()}
col.append(b)})},dice(){const A=c.set||[["icons-v15/raised-hand","اِرْفَعْ يَدَكَ","Raise your hand"],["icons-v13/chair","اِجْلِسْ","Sit down"],["icons-v14/walking","اِمْشِ","Walk"],["icons-v13/ear","اِلْمِسْ أُذُنَكَ","Touch your ear"],["icons-v15/nose","اِلْمِسْ أَنْفَكَ","Touch your nose"],["icons-v13/quiet","اُسْكُتْ","Be quiet"],["icons-v13/eye","أَغْمِضْ عَيْنَيْكَ","Close your eyes"],["icons-v15/fist","أَغْلِقْ يَدَكَ","Make a fist"]]
const r=$('<div class="ho-row" style="min-height:9.5em"></div>'),b=$(`<button type="button" class="ho-b p" style="font-size:1.3em">${c.btn?U(...c.btn):U(c.n===1?"أَمْرٌ جَديدٌ":"أَمْرانِ جَديدانِ",c.n===1?"New action":"Two new actions")}</button>`)
box.append(r,b)
let was=""
b.onclick=()=>{let q
do{const k=2*(Math.random()*(A.length>>1)|0)
q=c.or?A.slice(k,k+2):mix(A).slice(0,c.n)}while(q.map(x=>x[0]+x[1]).join()===was||q.some((x,j)=>j&&x[1]==="اِمْشِ"&&q[j-1][1]==="اِجْلِسْ"))
was=q.map(x=>x[0]+x[1]).join()
soft()
r.innerHTML=""
q.forEach((x,i)=>{if(i)r.append($(`<b class="ho-t">${c.or?U("أَمْ","أَمْ<small>or</small>"):c.set?"+":U("ثُمَّ","ثُمَّ<small>then</small>")}</b>`))
const t=card(x[0],[x[1],x[2]])
t.style.animation=`ho-pop .4s ${i*.5}s both`
r.append(t)})}
b.click()},steps(){box.append($(`<p class="ho-t" style="margin:0;font-size:1.5em">${lab(c.t)}</p>`))
const r=row()
let i=0
mix(c.a.map((x,k)=>[...x,k])).forEach(([p,n,k])=>{const b=card(p,n)
b.onclick=()=>{if(b.classList.contains("ok")||i>=(c.n||2))return
if(k===i){i++
b.classList.add("ok")
b.append($(`<span class="n">${i}</span>`))
if(i===(c.n||2))ok()
else soft()}else bad(b)}
r.append(b)})},track(){box.append($(`<img src="${src(c.img)}" alt="" style="height:8em">`))
const r=$('<div class="ho-row" style="gap:.3em;background:#fff;border-radius:1em;padding:.4em 1em"></div>')
box.append(r)
if(o.en)box.append($(`<small style="font-size:.9em">${c.t[1]}</small>`))
const W=c.t[0].split(" ")
let i=0
W.forEach((w,k)=>{const b=$(`<button type="button" class="ho-w">${w}</button>`)
b.onclick=()=>{if(k<i)return
if(k===i){b.classList.add("ok")
if(++i===W.length)ok()
else soft()}else bad(b)}
r.append(b)})},book(){const P=c.p,bk=$('<div class="ho-bk"></div>')
box.append(bk)
let k=-1,busy=false
const last=Math.ceil((P.length-1)/2)-1
const pg=(i,s)=>{const x=P[i]
return $(`<div class="ho-pg ${s}" role="button" tabindex="0">${x?`<img src="${src(x[0])}" alt=""><b>${x[1]}</b>`:""}</div>`)}
const draw=()=>{bk.innerHTML=""
if(k<0){const b=$(`<button type="button" class="cv" style="left:25%" aria-label="${U("افتح الكتاب","Open the book")}"><img src="${src(P[0][0])}" alt=""></button>`)
b.onclick=()=>{k=0
soft()
draw()}
bk.append(b)
return}const r=pg(1+2*k,"r"),l=pg(2+2*k,"l")
if(k<last){l.classList.add("go")
l.onclick=()=>turn()}r.onclick=()=>{if(busy)return
k--
soft()
draw()}
bk.append(r,l)
if(k===last)ok()}
const turn=()=>{if(busy)return
busy=true
const r=pg(1+2*k,"r"),l=pg(4+2*k,"l"),f=pg(2+2*k,"l"),b=pg(3+2*k,"bk"),leaf=$('<div class="ho-leaf"></div>')
leaf.append(b,f)
bk.innerHTML=""
bk.append(r,l,leaf)
void leaf.offsetWidth
leaf.style.transform="rotateY(180deg)"
soft()
setTimeout(()=>{busy=false
k++
draw()},950)}
draw()},predict(){box.style.gap=".3em"
const s=row()
s.style.minHeight="3.9em"
c.imgs.forEach(p=>s.append($(`<img src="${src(p)}" alt="" style="height:3.6em">`)))
const t=$(`<p class="ho-t" style="margin:0;font-size:1.1em;line-height:1.4">${lab(c.t)}</p>`)
box.append(t)
const r=row(),go=$(`<button type="button" class="ho-b p" style="visibility:hidden">${U("ماذا حَدَثَ؟","What happened?")}</button>`)
box.append(go)
mix(c.o).forEach(([p,n])=>{const b=card(p,n),g=b.querySelector("img")
b.style.minHeight="7em"
if(g)g.style.width=g.style.height="3.9em"
b.onclick=()=>{r.querySelectorAll(".ho-c").forEach(x=>x.classList.remove("on"))
b.classList.add("on")
soft()
go.style.visibility=""}
r.append(b)})
go.onclick=()=>{s.innerHTML=""
c.r[0].forEach(p=>s.append($(`<img src="${src(p)}" alt="" style="height:3.9em;animation:ho-pop .5s">`)))
t.innerHTML=lab(c.r[1])
r.querySelectorAll(".ho-c:not(.on)").forEach(x=>{x.style.opacity=.35})
go.style.visibility="hidden"
ok()}},song(){let n=0,tm=0
const done=new Set
c.l.forEach(([a,e,p],i)=>{const b=$(`<button type="button" class="ho-sg"><img src="${src(p)}" alt=""><b>${a.split(" ").map(w=>`<i>${w}</i>`).join(" ")}</b>${o.en?`<small>${e}</small>`:""}</button>`)
b.onclick=()=>{clearInterval(tm)
box.querySelectorAll(".ho-sg i").forEach(x=>x.classList.remove("on"))
const W=[...b.querySelectorAll("i")]
let k=0
const st=()=>{W.forEach((x,j)=>x.classList.toggle("on",j===k))
if(k<W.length)soft()
else{clearInterval(tm)
b.classList.add("ok")
if(!done.has(i)){done.add(i)
if(++n===c.l.length)ok()}}k++}
st()
tm=setInterval(st,620)}
box.append(b)})},count(){const r=$(`<div class="ho-row" style="max-width:${c.n>5?26:30}em"></div>`),w=$('<div class="ho-nm" style="font-size:2em;border-width:.12em">؟</div>')
box.append(r,w)
let i=0
for(let k=0;k<c.n;k++){const b=$(`<button type="button" class="ho-c" style="width:4.4em;min-height:4.4em;padding:.2em"><img src="${src(c.img)}" alt="" style="width:3.4em;height:3.4em"></button>`)
b.onclick=()=>{if(b.classList.contains("ok"))return
b.classList.add("ok")
b.append($(`<span class="n">${++i}</span>`))
w.textContent=NUM[i-1]
if(i===c.n)ok()
else soft()}
r.append(b)}},nums(){const r=$('<div class="ho-row" style="max-width:24em"></div>'),w=$('<div class="ho-nm" style="font-size:2em;border-width:.12em">؟</div>')
box.append(r,w)
let i=0
const W=Array.from({length:c.n},(_,k)=>c.d?c.n-k:k+1)
mix(W).forEach(x=>{const b=$(`<button type="button" class="ho-c" style="width:3.8em;min-height:3.8em;padding:0"><b style="font:700 2em/1.4 Alexandria,system-ui,-apple-system,sans-serif">${x}</b></button>`)
b.onclick=()=>{if(b.classList.contains("ok"))return
if(x===W[i]){i++
b.classList.add("ok")
w.textContent=NUM[x-1]
if(i===c.n){if(c.end){w.innerHTML=`<img src="${src(c.end)}" alt="" style="height:1.7em;vertical-align:middle">`
w.classList.add("ho-end")}ok()}else soft()}else bad(b)}
r.append(b)})},line(){const[w,h]=c.vb,s=$(`<svg class="ho-svg" viewBox="0 0 ${w} ${h}" aria-label="${U("تتبع الخط","Trace the line")}"><path d="${c.d}" fill="none" stroke="#DDE3EA" stroke-width="58" stroke-linecap="round" stroke-linejoin="round"/><path d="${c.d}" fill="none" stroke="#64748b" stroke-width="5" stroke-dasharray="3 20" stroke-linecap="round"/><path class="pr" d="${c.d}" fill="none" stroke="#0A7E86" stroke-width="34" stroke-linecap="round" stroke-linejoin="round"/><image class="en" width="110" height="110"/><circle class="st" r="66" fill="#5E9B1F33" stroke="#5E9B1F" stroke-width="5"/><image class="mv" width="110" height="110"/></svg>`)
box.append(s)
const pr=s.querySelector(".pr"),mv=s.querySelector(".mv"),en=s.querySelector(".en"),st=s.querySelector(".st"),L=pr.getTotalLength(),at=x=>pr.getPointAtLength(x),put=(e,q,dx=0,dy=0)=>{e.setAttribute("x",q.x-55+dx)
e.setAttribute("y",q.y-55+dy)}
mv.setAttribute("href",src(c.start))
en.setAttribute("href",src(c.end))
const E=at(L)
{const B=at(Math.max(0,L-30)),n=Math.hypot(E.x-B.x,E.y-B.y)||1
put(en,E,(E.x-B.x)/n*95,(E.y-B.y)/n*95)}let d=0,down=false,won=false
const paint=()=>{pr.style.strokeDasharray=`${d} ${L+99}`
pr.style.opacity=d?1:0
const q=at(d)
put(mv,q)
st.setAttribute("cx",q.x)
st.setAttribute("cy",q.y)}
const pos=e=>{const r=s.getBoundingClientRect()
return[(e.clientX-r.left)*w/r.width,(e.clientY-r.top)*h/r.height]}
const step=(x,y)=>{for(let g=0;g<60;g++){let be=d,bd=1e9
for(let e=d;e<=Math.min(L,d+90);e+=6){const q=at(e),z=Math.hypot(q.x-x,q.y-y)
if(z<bd-.01){bd=z
be=e}}if(bd>85||be<=d)break
d=be}if(d>=L-30&&!won){d=L
won=true
en.classList.add("ho-end")
st.style.display="none"
ok()}paint()}
s.addEventListener("pointerdown",e=>{if(won)return
const[x,y]=pos(e),q=at(d)
if(Math.hypot(q.x-x,q.y-y)<110){down=true
try{s.setPointerCapture(e.pointerId)}catch(z){}}})
s.addEventListener("pointermove",e=>{if(down&&!won)step(...pos(e))});["pointerup","pointercancel"].forEach(e=>s.addEventListener(e,()=>{down=false}))
const b=$(`<button type="button" class="ho-b">${U("مِنْ جَديدٍ","Again")}</button>`)
b.onclick=()=>{d=0
won=false
st.style.display=""
paint()}
box.append(b)
paint()},name(){const z=$('<div class="ho" style="min-height:8em;justify-content:center"></div>')
const say=$(`<p class="ho-t" style="margin:0;opacity:.7">${c.two?U("اُكْتُبي اسْمَ الطِّفْلِ وَاسْمَ أَبيهِ.","Type the child's name and father's name in Arabic."):U("اُكْتُبي اسْمَ الطِّفْلِ أَوَّلًا.","Type the child's name in Arabic first.")}</p>`)
z.append(say)
const M={card(v){z.innerHTML=`<b class="ho-t" style="font-size:1.4em">${c.pre?lab(c.pre):U("أَنا اسْمي","أَنا اسْمي<small>My name is</small>")}</b><div class="ho-nm">${v}</div>`
ok()},find(v){const p=x=>x.replace(/[\u064B-\u0652]/g,"")
z.innerHTML=""
const r=$('<div class="ho-row"></div>')
z.append(r)
let won=false
mix([v,...mix(["سالم","سلامة","نورة","راشد","مريم","خالد"].filter(x=>p(x)!==p(v))).slice(0,2)]).forEach(x=>{const b=$(`<button type="button" class="ho-c" style="min-height:4.6em;width:auto;min-width:7.6em"><b style="font-size:2em">${x}</b></button>`)
b.onclick=()=>{if(won)return
if(x===v){won=true
b.classList.add("ok")
ok()}else bad(b)}
r.append(b)})},build(v){const T=v.replace(/[\u064B-\u0652]/g,""),A=[...T]
z.innerHTML=""
const n=$('<div class="ho-nm"></div>'),r=$('<div class="ho-row"></div>')
z.append(n,r)
let i=0
let m=mix(A)
for(let k=0;k<9&&m.join()===A.join();k++)m=mix(A)
const sp=()=>{while(A[i]===" ")i++}
m.filter(x=>x!==" ").forEach(x=>{const b=$(`<button type="button" class="ho-l">${x}</button>`)
b.onclick=()=>{if(b.classList.contains("ok"))return
sp()
if(x===A[i]){i++
b.classList.add("ok")
n.textContent=T.slice(0,i)
if(i>=A.length){n.textContent=v
ok()}else soft()}else bad(b)}
r.append(b)})},trace(v){tr(z,v)}}
ask(v=>{window.__hoName=v
M[c.m](v)},window.__hoName)
box.append(z)
if(window.__hoName)M[c.m](window.__hoName)}}
K[c.k]()}return{mount,reset(h){h.innerHTML=""}}}()
