(()=>{const CSS=`\n.hmk{max-width:860px;margin:0 auto}.hmk .btn{min-height:44px}.hmk .row-actions{display:flex;flex-wrap:wrap;gap:10px}.hmk .dn-card h1{font-size:1.5rem;line-height:1.5;margin:0 0 8px}.hmk .dn-card h2,.hmk-sum h2{font-size:1.25rem;line-height:1.6}\n@media(min-width:701px){.hmk-bk{display:none}}\n.hmk-i{display:grid;grid-template-columns:auto minmax(0,1fr);gap:6px 14px;background:var(--paper,#fff);border:1px solid var(--line,#dde2e0);border-radius:16px;padding:16px 18px;margin:0 0 12px}\n.hmk-ic{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:#E3ECF4;color:#3B5068;grid-row:1/span 2}.hmk-ic svg{width:22px;height:22px}\n.hmk-i.ok .hmk-ic{background:#DDF1E3;color:#1B6433}.hmk-i.warn .hmk-ic{background:#FFEBC9;color:#7A4A00}.hmk-i.fix .hmk-ic{background:#FBDDD6;color:#98250F}\n.hmk-h{display:flex;flex-wrap:wrap;gap:4px 12px;align-items:center;justify-content:space-between}.hmk-h h2{font-size:1.1rem;margin:0;line-height:1.6}\n.hmk-st{font-weight:700;border-radius:99px;padding:2px 14px;background:#E3ECF4;color:#3B5068;font-size:.95rem}\n.ok>.hmk-b .hmk-st{background:#DDF1E3;color:#1B6433}.warn>.hmk-b .hmk-st{background:#FFEBC9;color:#7A4A00}.fix>.hmk-b .hmk-st{background:#FBDDD6;color:#98250F}\n.hmk-b{grid-column:2;grid-row:1/span 2;min-width:0}.hmk-b p{margin:6px 0 0;line-height:1.85}.hmk-b .row-actions{margin-top:10px}\n.hmk-fixes{margin:8px 0 0;padding-inline-start:22px;line-height:1.9}\n.hmk-m{height:18px;border-radius:9px;background:#DCE7F0;overflow:hidden;margin:12px 0 4px;direction:ltr}.hmk-m i{display:block;height:100%;width:0;background:#1266BB}.hmk-m.hit i{background:#1B7A3D}\n.hmk-sum{background:var(--paper,#fff);border:2px solid #1266BB;border-radius:18px;padding:18px 20px;margin-top:22px}.hmk-sum h2{margin:0 0 6px}.hmk-sum pre{font:inherit;white-space:pre-wrap;overflow-wrap:anywhere;margin:10px 0;padding:14px 16px;border-radius:12px;background:#EFF7FE;color:#13294B;line-height:1.9}\n.hmk-ban{background:#0B3A66;color:#fff;border-radius:14px;padding:12px 18px;margin:0 0 16px;font-weight:700;line-height:1.8;text-align:center}\n.hmk-src{margin:0 0 14px;line-height:1.9}.hmk-l{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));gap:12px;margin:18px 0;padding:0;list-style:none}.hmk-l li{background:#EFF7FE;color:#13294B;border-radius:14px;padding:14px 16px;line-height:1.8}.hmk-l b{display:block}\n.hmk-end{text-align:center}.hmk-end .row-actions{justify-content:center}.hmk-end .hmk-l{text-align:start}.hmk-big{width:72px;height:72px;margin:0 auto 10px;border-radius:50%;display:grid;place-items:center;background:#DDF1E3;color:#1B6433}.hmk-big svg{width:40px;height:40px}\nhtml[data-theme="dark"] .hmk-sum pre,html[data-theme="dark"] .hmk-l li{background:#16293C;color:#E6EEF6}\n@media(max-width:560px){.hmk-i{padding:14px;gap:6px 10px}.hmk-ic{width:32px;height:32px}.hmk-b .btn,.hmk-sum .btn,.hmk-end .btn{width:100%;justify-content:center}}`
const sv=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`
const IC={ok:sv('<path d="M5 12.500l4.500 4.500L19 7.500"/>'),warn:sv('<path d="M12 6v7.500M12 17.500v.1"/>'),fix:sv('<path d="M7 7l10 10M17 7L7 17"/>'),wait:sv('<circle cx="12" cy="12" r="7"/><path d="M12 8.500V12l2.500 1.500"/>')}
const A=f=>"art/maeyar/kit/"+f+".mp3"
let clean=null
const stop=()=>{if(clean){const f=clean
clean=null
f()}}
window.addEventListener("hashchange",stop)
window.addEventListener("pagehide",stop)
function head(c,k,h1,p){const{en,X}=c
return`<section class="page-head bench-hero slim no-tr" dir="${X("rtl","ltr")}" lang="${X("ar","en")}"><div class="wrap"><div class="crumbs"><a href="${c.exit}">${X("معيار حراء","Hiraa Benchmark")}</a></div><h1>${h1}</h1><p>${p}</p>\n      <div class="bh-actions"><a class="btn btn-ghost btn-small hmk-bk" href="${c.exit}">${X("رجوع","Back")}</a> <a class="btn btn-ghost btn-small" id="mkLang" href="#/${k}?lang=${en?"ar":"en"}" lang="${en?"ar":"en"}">${X("English version","النسخة العربية")}</a> <a class="btn btn-ghost btn-small" href="#/${k==="maeyar-check"?"maeyar-try":"maeyar-check"}?lang=${en?"en":"ar"}">${k==="maeyar-check"?X("جرّب أسئلة تدريبية","Try practice questions"):X("افحص جهازك","Check your device")}</a></div></div></section>`}function device(){const u=navigator.userAgent,m=r=>+((u.match(r)||[])[1]||0)
const ipad=/iPad/.test(u)||/Macintosh/.test(u)&&navigator.maxTouchPoints>1,ios=ipad||/iPhone|iPod/.test(u)
const os=ipad?"iPadOS":ios?"iOS":/Android/.test(u)?"Android":/CrOS/.test(u)?"ChromeOS":/Windows/.test(u)?"Windows":/Mac OS X/.test(u)?"macOS":/Linux/.test(u)?"Linux":""
const B=[["Edge",/Edg(?:e|A|iOS)?\/(\d+)/,100],["Samsung Internet",/SamsungBrowser\/(\d+)/,18],["Firefox",/(?:Firefox|FxiOS)\/(\d+)/,100],["Chrome",/(?:Chrome|CriOS)\/(\d+)/,100],["Safari",/Version\/(\d+)[\d.]* .*Safari/,15]],b=B.find(x=>x[1].test(u))
return{os,name:b?b[0]:"",ver:b?m(b[1]):0,old:!!b&&m(b[1])<b[2],inApp:/FBAN|FBAV|Instagram|WhatsApp|Line\/|; wv\)/.test(u)||ios&&!/Safari\//.test(u)}}function check(c){const{X,h,main,toast}=c,D=device(),S={},K=["browser","net","screen","sound","mic"]
const N={browser:X("المتصفح والنظام","Browser and system"),net:X("الاتصال بالمنصة","Connection to the platform"),screen:X("الشاشة","Screen"),sound:X("الصوت","Sound"),mic:X("الميكروفون","Microphone")}
const ST={ok:X("جاهز","Ready"),warn:X("تنبيه","Warning"),fix:X("يحتاج إصلاحًا","Needs fixing"),wait:X("لم يُفحص بعد","Not checked yet"),run:X("يُفحص الآن","Checking")}
K.forEach(k=>S[k]={s:"wait",t:"",f:[]})
S.sound.t=X("ضع السمّاعة التي سيستعملها الطالب، ثم شغّل المقطع.","Plug in the headset the student will use, then play the clip.")
S.mic.t=X("يلزم للتلاوة والتحدث والقراءة الجهرية. التسجيل يبقى في هذا الجهاز، ولا يُرفع ولا يُحفظ.","Needed for recitation, speaking and reading aloud. The recording stays on this device. It is not uploaded or saved.")
let au=null,ms=null,raf=0,ac=null,url=null,dead=false
const quiet=()=>{if(au){au.onended=au.onerror=null
au.pause()
au=null}},micOff=()=>{cancelAnimationFrame(raf)
if(ms)ms.getTracks().forEach(t=>t.stop())
ms=null
if(ac)ac.close().catch(()=>{})
ac=null}
const set=(k,s,t,f)=>{if(dead)return
S[k]={s,t,f:f||[]}
card(k)
sum()}
clean=()=>{dead=true
quiet()
micOff()
if(url)URL.revokeObjectURL(url)
window.removeEventListener("resize",onSize)}
const extra={sound:()=>`<div class="row-actions"><button type="button" class="btn btn-dawn btn-small" id="mkPlay">${X("شغّل المقطع","Play the clip")}</button></div><div id="mkAsk" hidden><p><b>${X("هل سمعت الصوت بوضوح؟","Did you hear the sound clearly?")}</b> ${X("الجملة هي: «دخلت سلامة الحديقة».","The sentence is: “Salama goes into the park.”")}</p><div class="row-actions"><button type="button" class="btn btn-ghost btn-small" id="mkYes">${X("نعم، بوضوح","Yes, clearly")}</button> <button type="button" class="btn btn-ghost btn-small" id="mkNo">${X("لا","No")}</button></div></div>`,mic:()=>`<div id="mkLive" hidden><div class="hmk-m" id="mkMeter" role="meter" aria-label="${X("مستوى الصوت","Sound level")}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i></div><p class="muted small" id="mkSay" role="status"></p></div><div class="row-actions"><button type="button" class="btn btn-dawn btn-small" id="mkMic">${X("ابدأ فحص الميكروفون","Start the microphone check")}</button> <button type="button" class="btn btn-ghost btn-small" id="mkRec" hidden>${X("سجّل 3 ثوانٍ","Record 3 seconds")}</button></div><audio id="mkBack" controls hidden style="width:100%;margin-top:10px"></audio>`}
const body=k=>{const z=S[k]
return`<div class="hmk-h"><h2>${N[k]}</h2><span class="hmk-st">${ST[z.s]}</span></div><p class="hmk-t">${z.t}</p>${z.f.length?`<ul class="hmk-fixes">${z.f.map(x=>`<li>${x}</li>`).join("")}</ul>`:""}`}
const icon=s=>IC[s==="run"?"wait":s]
const card=k=>{const el=document.getElementById("hmk-"+k)
if(!el)return
el.className="hmk-i "+S[k].s
el.querySelector(".hmk-ic").innerHTML=icon(S[k].s)
el.querySelector(".hmk-x").innerHTML=body(k)}
const total=()=>{const v=K.map(k=>S[k].s)
return v.includes("fix")?"fix":v.includes("wait")||v.includes("run")?"wait":v.includes("warn")?"warn":"ok"}
const ltr=t=>"⁦"+t+"⁩",plain=t=>t.replace(/<[^>]+>/g,"")
const text=()=>{const d=new Date,p=n=>String(n).padStart(2,"0"),T={ok:X("جاهز للاختبار","Ready for the test"),warn:X("جاهز، مع تنبيه","Ready, with a warning"),fix:X("يحتاج إصلاحًا قبل الاختبار","Needs fixing before the test"),wait:X("لم يكتمل الفحص","Check not finished")}
return[X("نتيجة فحص الجهاز · معيار حراء","Device check result · Hiraa Benchmark"),`${X("التاريخ","Date")}: ${ltr(`${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`)}`,`${X("الجهاز","Device")}: ${ltr([D.os,D.name&&`${D.name} ${D.ver}`,`${innerWidth}×${innerHeight}`].filter(Boolean).join(" · "))}`,`${X("الخلاصة","Overall")}: ${T[total()]}`,"",...K.flatMap(k=>[`${N[k]}: ${ST[S[k].s]}${S[k].n?` (${ltr(S[k].n)})`:""}`,...S[k].s==="fix"||S[k].s==="warn"?S[k].f.map(x=>"- "+plain(x)):[]])].join("\n")}
const sum=()=>{const el=document.getElementById("mkText")
if(el)el.textContent=text()}
h(`<div id="mkRoot">${head(c,"maeyar-check",X("فحص جاهزية الجهاز","Device readiness check"),X("افحص كل جهاز سيستعمله الطلاب قبل يوم الاختبار. يستغرق الفحص نحو دقيقتين، ولا يحتاج إلى حساب.","Check every device students will use before test day. It takes about two minutes and needs no account."))}\n      <section class="section no-tr" style="padding-top:24px" dir="${X("rtl","ltr")}" lang="${X("ar","en")}"><div class="wrap"><div class="hmk">\n      ${K.map(k=>`<article class="hmk-i" id="hmk-${k}"><span class="hmk-ic"></span><div class="hmk-b"><div class="hmk-x" aria-live="polite"></div>${extra[k]?extra[k]():""}</div></article>`).join("")}\n      <p class="muted small">${X("يفحص هذا كله الجهاز وموقع حراء. أما خادم الاختبار فتفحصه الجلسة التدريبية التي يفتحها فريق حراء لمدرستك قبل الموعد.","This checks the device and the Hiraa website. The test server itself is checked in the practice session the Hiraa team opens for your school before the date.")}</p>\n      <div class="hmk-sum"><h2>${X("نتيجة فحص الجهاز","Device check result")}</h2><p class="muted">${X("انسخها وأرسلها إلى فريق التقنية في مدرستك.","Copy it and send it to your school’s IT team.")}</p><pre id="mkText"></pre>\n        <div class="row-actions"><button type="button" class="btn btn-dawn" id="mkCopy">${X("انسخ النتيجة","Copy the result")}</button> <button type="button" class="btn btn-ghost" id="mkAgain">${X("أعد الفحص","Check again")}</button> <a class="btn btn-ghost" href="${c.exit}">${X("رجوع","Back")}</a></div></div>\n      </div></div></section></div>`)
K.forEach(card)
sum()
const $=id=>document.getElementById(id)
const browser=()=>{const f=[]
let s="ok",ls=false
try{localStorage.setItem("hira-mk","1")
ls=localStorage.getItem("hira-mk")==="1"
localStorage.removeItem("hira-mk")}catch(e){}const mp3=!!document.createElement("audio").canPlayType("audio/mpeg"),rec=!!(window.MediaRecorder&&navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)
if(D.old){s="warn"
f.push(X("المتصفح قديم. حدّثه إلى آخر إصدار.","This browser is old. Update it to the latest version."))}if(!D.name){s="warn"
f.push(X("لم نتعرّف على المتصفح. استعمل Chrome أو Edge أو Safari.","We could not identify this browser. Use Chrome, Edge or Safari."))}if(D.inApp){s="warn"
f.push(X("الصفحة مفتوحة داخل تطبيق. افتحها في Chrome أو Safari.","The page is open inside an app. Open it in Chrome or Safari."))}if(!rec){s="fix"
f.push(X("لا يدعم التسجيل الصوتي. حدّث المتصفح، أو استعمل Chrome أو Edge أو Safari.","It does not support audio recording. Update the browser, or use Chrome, Edge or Safari."))}if(!mp3){s="fix"
f.push(X("لا يشغّل ملفات الصوت. استعمل متصفحًا آخر.","It cannot play audio files. Use another browser."))}if(!ls){s="fix"
f.push(X("الحفظ على الجهاز مغلق. أوقف التصفح الخاص، واسمح للموقع بحفظ البيانات.","Saving on the device is blocked. Turn off private browsing and allow the site to store data."))}const n=[D.name&&`${D.name} ${D.ver}`,D.os].filter(Boolean).join(" · ")
set("browser",s,`<bdi dir="ltr">${n||"?"}</bdi>. ${s==="ok"?X("الصوت والتسجيل والحفظ على الجهاز تعمل.","Audio, recording and saving on the device all work."):""}`,f)}
const net=async()=>{set("net","run",X("نقيس سرعة استجابة الموقع…","Measuring how fast the site responds…"))
const T=[]
let bad=0
for(let i=0;i<5&&!dead;i++){const t0=performance.now(),ab=new AbortController,tm=setTimeout(()=>ab.abort(),8e3)
try{const r=await fetch(`${A("check-ar")}?t=${Date.now()}${i}`,{method:"HEAD",cache:"no-store",signal:ab.signal})
if(!r.ok)throw 0
if(i)T.push(performance.now()-t0)}catch(e){bad++}clearTimeout(tm)
if(bad>1)break}if(dead)return
T.sort((a,b)=>a-b)
const m=T.length?Math.round(T[Math.floor(T.length/2)]):null,lan=X("جرّب شبكة أخرى، أو اقترب من نقطة الاتصال، ثم أعد الفحص.","Try another network or move closer to the access point, then check again.")
if(bad>1||m==null)set("net","fix",X("لم يصل الجهاز إلى موقع حراء.","The device could not reach the Hiraa website."),[X("تأكد من اتصال الجهاز بالإنترنت.","Make sure the device is online."),X("اطلب من فريق التقنية السماح بالموقع hiraa.ae في جدار الحماية.","Ask the IT team to allow hiraa.ae in the firewall.")])
else set("net",bad||m>1e3?"warn":"ok",`${X("زمن الاستجابة","Response time")}: <bdi dir="ltr">${m} ms</bdi>. ${bad?X("انقطع الاتصال مرة أثناء الفحص.","The connection dropped once during the check."):m>1e3?X("الاتصال بطيء.","The connection is slow."):X("الاتصال مناسب.","The connection is fine.")}`,bad||m>1e3?[lan]:[])
if(m!=null){S.net.n=m+" ms"
sum()}}
const screen=()=>{const w=innerWidth,hh=innerHeight,sm=Math.min(w,hh),sz=`<bdi dir="ltr">${w} × ${hh}</bdi>`,land=w>hh
if(w<340)set("screen","warn",sz,[X("الشاشة ضيقة. صغّر تكبير الصفحة، أو استعمل جهازًا أكبر.","The screen is narrow. Reduce the page zoom or use a larger device.")])
else if(sm<600&&land&&hh<480)set("screen","warn",sz,[X("أدر الهاتف ليصير طوليًّا، أو كبّر نافذة المتصفح.","Turn the phone upright, or make the browser window taller.")])
else set("screen","ok",`${sz}. ${sm<600?X("الاختبار يعمل على الهاتف. والحاسوب أو الآيباد أوضح للنصوص الطويلة.","The test works on a phone. A computer or iPad is clearer for long texts."):X("المقاس مناسب.","The size is suitable.")}`)}
let st=0
const onSize=()=>{clearTimeout(st)
st=setTimeout(()=>{if(!dead)screen()},250)}
window.addEventListener("resize",onSize)
$("mkPlay").onclick=()=>{quiet()
au=new Audio(A(X("check-ar","check-en")))
$("mkPlay").disabled=true
const end=()=>{au=null
if(!$("mkPlay"))return
$("mkPlay").disabled=false
$("mkPlay").textContent=X("أعد التشغيل","Play again")}
au.onended=()=>{end()
if($("mkAsk"))$("mkAsk").hidden=false}
au.onerror=()=>{end()
set("sound","fix",X("تعذّر تشغيل المقطع.","The clip could not be played."),[X("حدّث الصفحة وحاول مرة أخرى، أو استعمل متصفحًا آخر.","Refresh the page and try again, or use another browser.")])}
au.play().catch(()=>au&&au.onerror&&au.onerror())}
$("mkYes").onclick=()=>set("sound","ok",X("الصوت مسموع بوضوح.","The sound is clear."))
$("mkNo").onclick=()=>set("sound","fix",X("الصوت غير مسموع أو غير واضح.","The sound is missing or unclear."),[X("ارفع صوت الجهاز، وألغِ الوضع الصامت.","Turn the volume up and switch off silent mode."),X("افصل السمّاعة ثم أعد وصلها، أو جرّب سمّاعة أخرى.","Unplug the headset and plug it in again, or try another one."),X("اختر السمّاعة من إعدادات الصوت في الجهاز.","Choose the headset in the device’s sound settings.")])
$("mkMic").onclick=async()=>{const L=$("mkMic")
if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){set("mic","fix",X("لا يتيح هذا المتصفح الميكروفون.","This browser does not offer a microphone."),[X("استعمل Chrome أو Edge أو Safari.","Use Chrome, Edge or Safari.")])
return}micOff()
L.disabled=true
set("mic","run",X("اسمح للموقع باستعمال الميكروفون حين يسألك المتصفح.","Allow the site to use the microphone when the browser asks."))
try{const g=await navigator.mediaDevices.getUserMedia({audio:true})
if(dead){g.getTracks().forEach(t=>t.stop())
return}ms=g}catch(e){L.disabled=false
const no=/NotFound|DevicesNotFound|Overconstrained/.test(e.name),busy=/NotReadable|TrackStart/.test(e.name)
set("mic","fix",no?X("لا يوجد ميكروفون في الجهاز.","No microphone was found."):busy?X("يستعمل الميكروفونَ برنامجٌ آخر.","Another program is using the microphone."):X("لم يُسمح باستعمال الميكروفون.","Microphone access was not allowed."),no?[X("صِل سمّاعة فيها ميكروفون، ثم أعد الفحص.","Connect a headset with a microphone, then check again.")]:busy?[X("أغلق برامج الاجتماعات والتسجيل، ثم أعد الفحص.","Close meeting and recording apps, then check again.")]:[X("افتح إعدادات الموقع من شريط العنوان، واسمح بالميكروفون، ثم حدّث الصفحة.","Open the site settings from the address bar, allow the microphone, then refresh the page."),X("إن كان الإذن مقفلًا من المدرسة فاطلب فتحه من فريق التقنية.","If the school has locked this permission, ask the IT team to open it.")])
return}ac=new(window.AudioContext||window.webkitAudioContext)
if(ac.state==="suspended")ac.resume().catch(()=>{})
const an=ac.createAnalyser()
an.fftSize=1024
ac.createMediaStreamSource(ms).connect(an)
const buf=new Uint8Array(an.fftSize)
let hit=0
$("mkLive").hidden=false
$("mkRec").hidden=false
$("mkSay").textContent=X("تكلّم بصوتك المعتاد. يتحرك الشريط مع صوتك.","Speak in your normal voice. The bar moves with your voice.")
set("mic","run",X("نستمع إلى صوتك الآن.","Listening to your voice now."))
const meter=$("mkMeter"),bar=meter.firstElementChild,t0=Date.now()
let quietSaid=false
const loop=()=>{if(dead||!ms)return
an.getByteTimeDomainData(buf)
let q=0
for(let i=0;i<buf.length;i++){const v=(buf[i]-128)/128
q+=v*v}const r=Math.sqrt(q/buf.length),p=Math.min(100,Math.round(r*420))
bar.style.width=p+"%"
meter.classList.toggle("hit",p>12)
meter.setAttribute("aria-valuenow",p)
if(p>12)hit++
if(hit===12)set("mic","ok",X("الميكروفون يلتقط صوتك. سجّل 3 ثوانٍ لتسمعه.","The microphone picks up your voice. Record 3 seconds to hear it."))
else if(hit<12&&!quietSaid&&Date.now()-t0>9e3){quietSaid=true
set("mic","warn",X("لم نلتقط صوتًا واضحًا.","We did not pick up a clear sound."),[X("قرّب الميكروفون من فمك، وتأكد أنه غير مكتوم.","Move the microphone closer and make sure it is not muted."),X("اختر الميكروفون الصحيح من إعدادات الصوت.","Choose the right microphone in the sound settings.")])}raf=requestAnimationFrame(loop)}
loop()}
$("mkRec").onclick=()=>{if(!ms||!window.MediaRecorder)return
const B=$("mkRec"),M=$("mkSay"),back=$("mkBack"),parts=[]
let R
try{R=new MediaRecorder(ms)}catch(e){M.textContent=X("تعذّر التسجيل في هذا المتصفح.","Recording failed in this browser.")
return}B.disabled=true
let n=3
M.textContent=X(`يُسجَّل الآن… ${n}`,`Recording… ${n}`)
const iv=setInterval(()=>{n--
if(n>0)M.textContent=X(`يُسجَّل الآن… ${n}`,`Recording… ${n}`)},1e3)
R.ondataavailable=e=>{if(e.data&&e.data.size)parts.push(e.data)}
R.onstop=()=>{clearInterval(iv)
if(dead)return
micOff()
if(url)URL.revokeObjectURL(url)
url=URL.createObjectURL(new Blob(parts,{type:R.mimeType||"audio/webm"}))
back.src=url
back.hidden=false
back.play().catch(()=>{})
$("mkMeter").firstElementChild.style.width="0"
B.disabled=false
B.hidden=true
$("mkMic").disabled=false
$("mkMic").textContent=X("أعد فحص الميكروفون","Check the microphone again")
M.textContent=X("هذا تسجيلك من هذا الجهاز وحده، ويُحذف حين تغادر الصفحة.","This recording is only on this device. It is deleted when you leave the page.")
if(S.mic.s==="run")set("mic","warn",X("سُجّل الصوت، لكنه منخفض.","The recording worked, but the sound is low."),[X("قرّب الميكروفون من فمك، ثم أعد الفحص.","Move the microphone closer, then check again.")])}
R.start()
setTimeout(()=>{if(R.state!=="inactive")R.stop()},3e3)}
$("mkCopy").onclick=async()=>{const t=text()
let ok=false
try{await navigator.clipboard.writeText(t)
ok=true}catch(e){const a=document.createElement("textarea")
a.value=t
a.style.cssText="position:fixed;opacity:0"
document.body.appendChild(a)
a.select()
try{ok=document.execCommand("copy")}catch(e2){}a.remove()}toast(ok?X("نُسخت نتيجة الفحص","Result copied"):X("تعذّر النسخ. حدّد النص وانسخه.","Could not copy. Select the text and copy it."))}
const auto=()=>{browser()
screen()
net()}
$("mkAgain").onclick=()=>{stop()
check(c)
window.scrollTo(0,0)}
auto()}const KB=["ءأإآاؤئةهىي","بتثجحخدذرزس","شصضطظعغفقكل","منو"]
const Q=[{k:"mcq",p:[["وضعت نورة كوب ماء في المجمّد مساءً، وتركته حتى الصباح. ماذا تجد في الكوب؟","Noura put a cup of water in the freezer in the evening and left it until morning. What does she find in the cup?",[["ماءً متجمّدًا","Frozen water"],["ماءً ساخنًا","Hot water"],["عصيرًا باردًا","Cold juice"],["رملًا ناعمًا","Soft sand"]]]]},{k:"listen",p:[["استمع إلى الجملة. أين القلم؟","Listen to the sentence. Where does Salem go?",[["تحت الكتاب","To the beach"],["على الكتاب","To the market"],["بجانب الكتاب","To the airport"],["داخل الكتاب","To the library"]]]]},{k:"two",src:["وضع سيف 3 كرات متساوية في الكفة اليمنى من الميزان، ووضع كرتين مثلها في الكفة اليسرى.","Saif puts 3 equal balls in the right pan of a balance. He puts 2 of the same balls in the left pan."],p:[["أي كفة تنزل؟","Which pan goes down?",[["الكفة اليسرى","The left pan"],["الكفتان معًا","Both pans"],["الكفة اليمنى","The right pan"],["لا تنزل أي كفة","Neither pan"]]],["ما السبب؟","Why?",[["لأن الكرات فيها أكثر، فهي أثقل","It holds more balls, so it is heavier"],["لأن الكرات فيها أكبر حجمًا","The balls in it are larger"],["لأن سيفًا ملأها أولًا","Saif filled it first"],["لأن لون كراتها مختلف","Its balls are a different colour"]]]]},{k:"spell"},{k:"mcq",p:[["يقول الناس «مرحبًا» بلغات كثيرة. ما الذي يجمع هذه التحيات؟","People say “hello” in many languages. What do these greetings have in common?",[["تُكتب بالحروف نفسها","They use the same letters"],["تُقال في المساء فقط","They are said only in the evening"],["تُنطق بالطريقة نفسها","They sound the same"],["تعبّر عن الترحيب بالآخرين","They welcome other people"]]]]}]
function tryit(c){const{X,en,h,main,toast}=c,ans={},sure={},n=Q.length,MAXP=3
let i=-1,lock=false,plays=0,sp=0,word="",au=null,tm=0,dead=false
const quiet=()=>{clearTimeout(tm)
if(au){au.onended=au.onerror=null
au.pause()
au=null}}
const kd=e=>{if(!document.getElementById("dcF"))return
if((e.key||"").length===1&&!e.ctrlKey&&!e.metaKey&&e.key!==" "){e.preventDefault()
const t=document.getElementById("dcT")
if(t)t.textContent=X("اكتب من اللوحة التي على الشاشة.","Use the keyboard on the screen.")}},ps=e=>{if(document.getElementById("dcF"))e.preventDefault()}
document.addEventListener("keydown",kd,true)
document.addEventListener("paste",ps,true)
clean=()=>{dead=true
quiet()
document.removeEventListener("keydown",kd,true)
document.removeEventListener("paste",ps,true)}
const play=(L,done)=>{quiet()
let j=0
const next=()=>{if(dead)return
if(j>=L.length){au=null
done(true)
return}au=new Audio(A(L[j++]))
au.onended=()=>{au=null
tm=setTimeout(next,j<L.length?500:0)}
au.onerror=()=>{au=null
done(false)}
au.play().catch(()=>au&&au.onerror&&au.onerror())}
next()}
const LET=en?["A","B","C","D"]:["أ","ب","ج","د"]
const page=x=>{const a=main.querySelector(".hmk-try"),had=!!a
const html=`<p class="hmk-ban">${X("تجربة تعريفية — 5 أسئلة تدريبية عامة خارج بنك الاختبارات الرسمي","Introductory trial — 5 general practice questions, not from the official test bank")}</p>${x}`
if(had){a.innerHTML=html
return}h(`<div id="mkRoot">${head(c,"maeyar-try",X("جرّب اختبار معيار حراء","Try the Hiraa Benchmark test"),X("هكذا يرى الطالب شاشة الاختبار. لا تحتاج إلى حساب، ولا تُحفظ إجاباتك.","This is how students see the test screen. No account is needed, and your answers are not saved."))}<section class="section dn no-tr" style="padding-top:20px" dir="${X("rtl","ltr")}" lang="${X("ar","en")}"><div class="wrap"><div class="hmk hmk-try">${html}</div></div></section></div>`)}
const bar=()=>`<div class="dn-head"><b>${X("تجربة معيار حراء","Hiraa Benchmark trial")}</b><div class="dn-prog" role="progressbar" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${Math.min(i,n)}"><span style="width:${Math.round(Math.min(i,n)/n*100)}%"></span></div><span class="dn-count">${Math.min(i+1,n)} / ${n}</span></div>`
const go=k=>{quiet()
i=k
lock=false
paint()
const t=main.querySelector(".hmk-try")
if(t)window.scrollTo({top:Math.max(0,t.getBoundingClientRect().top+scrollY-90),behavior:"instant"})}
const intro=()=>{page(`<div class="dn-card"><h1>${X("قبل أن تبدأ","Before you start")}</h1><ul class="dn-rules">${X(["اقرأ السؤال واختر الإجابة، ثم بيّن هل أنت متأكد منها.","تمضي إلى الأمام فقط، كما في الاختبار الحقيقي.","السؤال 2 مسموع، والسؤال 4 إملاء مسموع، فجهّز السمّاعة."],["Read the question and choose an answer. Then show whether you are sure of it.","You move forward only, as in the real test.","Questions 2 and 4 use sound, so have your headset ready."]).map(x=>`<li>${x}</li>`).join("")}</ul><div class="row-actions"><button type="button" class="btn btn-dawn" id="tyGo">${X("ابدأ","Start")}</button></div></div>`)
document.getElementById("tyGo").onclick=()=>go(0)}
const paint=()=>{if(i>=n)return finish()
const q=Q[i]
if(q.k==="spell")return spell()
const two=q.p.length>1,at=two&&lock?1:0,more=two&&!lock,id=k=>i+"-"+k,full=!more&&q.p.every((_,k)=>ans[id(k)]!=null)
page(`${bar()}${q.src?`<div class="dn-scene new"><p>${X(q.src[0],q.src[1])}</p></div>`:""}<div class="dn-card">\n        ${q.k==="listen"?`<p class="dn-listen"><button type="button" class="btn btn-dawn btn-small" id="tyL" ${plays<2&&!au?"":"disabled"}>${X("استمع","Listen")}</button> <small class="muted" id="tyN" role="status">${plays===0?X("تستطيع أن تستمع مرّتين","You can listen twice"):plays===1?X("بقي لك استماع واحد","You can listen once more"):X("استمعت مرّتين","You have listened twice")}</small></p>`:""}\n        ${q.p.slice(0,at+1).map((p,k)=>`<fieldset class="dn-item${k<at?" locked":""}"${k<at?" disabled":""}><legend class="dn-stem"${k&&k===at?' id="tyP2" tabindex="-1"':""}>${two?`<span class="dn-part">${k?X("الجزء الثاني","Part 2"):X("الجزء الأول","Part 1")}${k<at?` · ${X("ثُبّتت إجابتك","Your answer is locked")}`:""}</span>`:""}<p>${X(p[0],p[1])}</p></legend><div class="dn-opts">${p[2].map((o,j)=>`<button type="button" class="dn-opt${ans[id(k)]===j?" on":""}" data-k="${k}" data-j="${j}" aria-pressed="${ans[id(k)]===j}"><span class="dn-l">${LET[j]}</span><span>${X(o[0],o[1])}</span></button>`).join("")}</div></fieldset>`).join("")}\n        ${more?`<div class="row-actions"><button type="button" class="btn btn-dawn" id="tyLock" ${ans[id(0)]!=null?"":"disabled"}>${X("ثبّت إجابتك","Lock my answer")}</button></div><p class="muted small">${X("بعد التثبيت يظهر الجزء الثاني، ولا يمكن تغيير إجابة الجزء الأول.","After you lock it, part 2 appears, and you cannot change your answer to part 1.")}</p>`:`<div class="dn-sure${full?"":" wait"}"><p>${X("هل أنت متأكد من إجابتك؟","Are you sure of your answer?")}</p><button type="button" class="dn-s${sure[i]===true?" on":""}" data-s="1" aria-pressed="${sure[i]===true}">${X("متأكد","Sure")}</button> <button type="button" class="dn-s${sure[i]===false?" on":""}" data-s="0" aria-pressed="${sure[i]===false}">${X("غير متأكد","Not sure")}</button></div><div class="row-actions"><button type="button" class="btn btn-dawn" id="dnNext" ${full&&sure[i]!=null?"":"disabled"}>${i===n-1?X("أنهيت الأسئلة","I have finished"):X("التالي","Next")}</button></div>`}</div>`)
const keep=sel=>{const el=main.querySelector(sel)
if(el)el.focus({preventScroll:true})}
main.querySelectorAll(".dn-opt").forEach(b=>b.onclick=()=>{const k=b.dataset.k,j=+b.dataset.j
if(b.closest("fieldset").disabled)return
ans[i+"-"+k]=j
paint()
keep(`.dn-opt[data-k="${k}"][data-j="${j}"]`)})
main.querySelectorAll(".dn-s").forEach(b=>b.onclick=()=>{if(!full)return
sure[i]=b.dataset.s==="1"
paint()
keep(`.dn-s[data-s="${b.dataset.s}"]`)})
const lk=document.getElementById("tyLock")
if(lk)lk.onclick=()=>{lock=true
paint()
keep("#tyP2")
const p2=document.getElementById("tyP2")
if(p2)p2.scrollIntoView({block:"center"})}
const nx=document.getElementById("dnNext")
if(nx)nx.onclick=()=>go(i+1)
const lb=document.getElementById("tyL")
if(lb)lb.onclick=()=>{if(plays>=2||au)return
lb.disabled=true
document.getElementById("tyN").textContent=X("يُسمَع الآن…","Playing…")
const at0=i
play([X("listen-ar","listen-en")],ok=>{if(ok)plays++
else toast(X("تعذّر تشغيل المقطع. حاول مرة أخرى.","Could not play the clip. Try again."))
if(i===at0)paint()})}}
const spell=()=>{const can=sp<MAXP&&!au
page(`${bar()}<div class="dn-card dc"><h1>${X("اكتب الكلمة الناقصة","Write the missing word")}</h1><p class="muted">${X("ستسمع الجملة، ثم الكلمة وحدها، ثم الجملة مرة أخرى. لا تكتب الحركات.","You will hear the sentence, then the word, then the sentence again. Do not write vowel marks. This task is in Arabic, for Arabic-speaking students.")}</p>\n        <p><button type="button" class="btn btn-dawn" id="dcP" ${can?"":"disabled"}>${X("استمع","Listen")}</button> <small class="muted" id="dcL" role="status">${sp===0?"":sp===1?X("بقيت إعادتان","2 replays left"):sp===2?X("بقيت إعادة واحدة","1 replay left"):X("انتهت مرات الاستماع","No replays left")}</small></p>\n        <p class="dc-s" dir="rtl" lang="ar">الكرة في <span class="dc-gap" aria-label="${X("كلمة ناقصة","missing word")}">ـــــــ</span>.</p>\n        <div class="dc-f${word?" has":""}" id="dcF" dir="rtl" lang="ar" role="status" aria-live="polite" aria-label="${X("الكلمة التي كتبتها","The word you wrote")}"><b>${word}</b><i aria-hidden="true"></i></div><p class="muted small" id="dcT"></p>\n        <div class="dc-kb" dir="rtl" lang="ar" role="group" aria-label="${X("لوحة الحروف","Arabic letters")}">${KB.map((r,k)=>`<div>${[...r].map(x=>`<button type="button" data-c="${x}">${x}</button>`).join("")}${k===3?`<button type="button" class="w" data-c="&lt;">${X("امسح حرفًا","Delete letter")}</button><button type="button" class="w" data-c="x">${X("امسح الكلمة","Clear word")}</button>`:""}</div>`).join("")}</div>\n        <div class="row-actions"><button type="button" class="btn btn-dawn" id="dnNext" ${word?"":"disabled"}>${X("التالي","Next")}</button></div></div>`)
main.querySelectorAll(".dc-kb [data-c]").forEach(b=>b.onclick=()=>{const x=b.dataset.c
if(x==="<")word=word.slice(0,-1)
else if(x==="x")word=""
else if(word.length<20)word+=x
const f=document.getElementById("dcF")
f.querySelector("b").textContent=word
f.classList.toggle("has",!!word)
document.getElementById("dnNext").disabled=!word})
document.getElementById("dnNext").onclick=()=>go(i+1)
document.getElementById("dcP").onclick=()=>{if(sp>=MAXP||au)return
document.getElementById("dcP").disabled=true
document.getElementById("dcL").textContent=X("يُسمَع الآن…","Playing…")
play(["spell-sentence","spell-word","spell-sentence"],ok=>{if(ok)sp++
else toast(X("تعذّر تشغيل المقطع. حاول مرة أخرى.","Could not play the clip. Try again."))
if(Q[i]&&Q[i].k==="spell")spell()})}}
const finish=()=>{const l=en?"en":"ar"
page(`${bar()}<div class="dn-card hmk-end"><div class="hmk-big">${IC.ok}</div><h1>${X("هكذا ينهي الطالب اختباره","This is how a student finishes the test")}</h1>\n        <p>${X("في الاختبار الحقيقي يضغط الطالب «سلّم»، فتُرسل إجاباته ولا تتغيّر بعدها. ولا تظهر له درجة.","In the real test, the student presses “Submit”. The answers are sent and cannot be changed. No score is shown.")}</p>\n        <ul class="hmk-l">${X([["الثقة مع الإجابة","تكشف الخطأ الذي يظنه الطالب صوابًا."],["الاستماع المحدود","عدد مرات الاستماع واحد لكل الطلاب."],["القفل بين الجزأين","لا يغيّر الطالب إجابته بعد أن يرى السبب."],["إملاء بلا تصحيح تلقائي","الكتابة من لوحة الشاشة وحدها."]],[["Confidence with every answer","It shows errors a student believes are right."],["Limited listening","Every student can listen the same number of times."],["A lock between two parts","Students cannot change an answer after seeing the reasons."],["Spelling without autocorrect","Students write with the on-screen keyboard only."]]).map(x=>`<li><b>${x[0]}</b>${x[1]}</li>`).join("")}</ul>\n        <h2>${X("وهذا ما تراه المدرسة بعده","And this is what the school sees next")}</h2><p class="muted">${X("التقريران عيّنة ببيانات افتراضية.","Both are samples with fictional data.")}</p>\n        <div class="row-actions"><a class="btn btn-dawn" href="#/darna-report?demo=1&lang=${l}">${X("عيّنة تقرير المدرسة","Sample school report")}</a> <a class="btn btn-dawn" href="#/maeyar-inspect?demo=1&lang=${l}">${X("عيّنة صفحة التقييم المدرسي","Sample inspection page")}</a></div>\n        <div class="row-actions"><button type="button" class="btn btn-ghost" id="tyR">${X("أعد التجربة","Try again")}</button> <a class="btn btn-ghost" href="#/maeyar-check?lang=${l}">${X("افحص جهازك","Check your device")}</a> <a class="btn btn-ghost" href="${c.exit}">${X("رجوع","Back")}</a></div></div>`)
document.getElementById("tyR").onclick=()=>{stop()
tryit(c)
window.scrollTo(0,0)}}
main.replaceChildren()
intro()}window.HiraaMxKit=(k,{h,main,lang,toast,exit})=>{stop()
const en=lang==="en"
if(!document.getElementById("mkCss")){const s=document.createElement("style")
s.id="mkCss"
s.textContent=CSS
document.head.appendChild(s)}const c={h,main,toast,en,exit:exit(en),X:(a,b)=>en?b:a};(k==="maeyar-check"?check:tryit)(c)
document.title=k==="maeyar-check"?c.X("فحص جاهزية الجهاز | معيار حراء","Device readiness check | Hiraa Benchmark"):c.X("جرّب اختبار معيار حراء","Try the Hiraa Benchmark test")}})()
