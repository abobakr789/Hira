window.HiraKG=function(){const V="8"
let DATA={},VOICE={},run=0,audio=null,said="",saidF="",mineSay=0
let voiceP
const load=sub=>DATA[sub]||(DATA[sub]=Promise.all([fetch("art/kgp/data"+(sub?"-"+sub:"")+".json?v="+V).then(r=>{if(!r.ok)throw 0
return r.json()}),voiceP||(voiceP=fetch("art/kgp/voice/index.json?v="+V).then(r=>r.ok?r.json():{}).catch(()=>({})))]).then(([d,v])=>{VOICE=v||{}
return d}).catch(e=>{DATA[sub]=null
throw e}))
const keyOf=code=>{const m=/^(AR-|SS-)?KG([12])-(N|NN)-T\d-L(\d+)/.exec(code||"")
return m?{sub:(m[1]||"").slice(0,2).toLowerCase(),key:m[2]+"-"+m[4].padStart(2,"0")}:null}
const snd=k=>{try{window.HiraArcade.sound.p(k)}catch(e){}}
function stop(){mineSay++
try{if(audio)audio.pause()
audio=null
speechSynthesis.cancel()}catch(e){}}const cut=t=>(/[A-Za-z]/.test(t)?t.split(/([\u0600-\u06FF][\u0600-\u06FF\s]*)/):[t]).map(x=>x.replace(/[«»]/g," ").trim()).filter(x=>/[A-Za-z0-9\u0600-\u06FF]/.test(x))
function pieces(t){const m=/^(أَيْنَ صورَةُ): (.+)؟$/.exec(t)||/^(Where is the picture): (.+)\?$/.exec(t),n=/^Listen: «(.+)»\. Find the picture\.$/.exec(t),l=/^Letter (.)$/.exec(t)
const r=m?[m[1]+(m[1][0]==="W"?"?":"؟"),m[2]]:n?["Listen, then find the picture.",n[1]]:l?[`حَرْفُ «${l[1]}»`]:null
return r&&r.every(x=>VOICE[x])?r:null}function say(t,f){said=t
saidF=f||""
stop()
const parts=(VOICE[t]?[t]:pieces(t)||cut(t)).concat(f?[{f}]:[])
const tts=x=>{try{const u=new SpeechSynthesisUtterance(x)
u.lang=/[\u0600-\u06FF]/.test(x)?"ar-SA":"en-GB"
u.rate=.8
u.onend=()=>said===t&&mineSay===n&&go()
speechSynthesis.speak(u)}catch(e){}}
const n=++mineSay
function go(){const x=parts.shift()
if(!x||mineSay!==n)return
if(f&&parts.length===1)setTimeout(()=>{if(mineSay===n&&parts.length===1){try{speechSynthesis.cancel()}catch(e){}go()}},4500)
if(x.f){audio=new Audio(x.f)
audio.play().catch(()=>{})
return}if(VOICE[x]){audio=new Audio("art/kgp/voice/"+VOICE[x])
audio.onended=go
audio.play().catch(()=>tts(x))}else tts(x)}go()}const svg=(b,v)=>`<svg viewBox="0 0 ${v||"48 48"}" fill="none" stroke="#2B2A26" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${b}</svg>`
const lamp=svg('<path d="M15 2v5"/><path d="M8 13q7-9 14 0z" fill="#1F6F68"/><path class="kg-g" d="M8 13h14l3 11-5 10H10L5 24z"/><path d="M10 34h10v4H10z" fill="#1F6F68"/>',"30 40")
const flame=svg('<path d="M24 4q15 15 13 27a13 13 0 0 1-26 0q0-9 7-14 1 5 4 6 3-9 2-19z" fill="#F2A33A"/><path d="M24 24q7 7 6 12a6 6 0 0 1-12 0q0-5 6-12z" fill="#FFE07A" stroke="none"/>')
const GIFT='<svg viewBox="0 0 120 130" fill="none" stroke="#2B2A26" stroke-width="5" stroke-linejoin="round" aria-hidden="true"><path d="M16 62h88v56q0 6-6 6H22q-6 0-6-6z" fill="#E2829A"/><path d="M50 62h20v62H50z" fill="#F2C14E"/><g class="lid"><rect x="8" y="40" width="104" height="24" rx="7" fill="#F09CB0"/><path d="M50 40h20v24H50z" fill="#F2C14E"/><path d="M60 40Q26 38 32 16q12-14 28 24 16-38 28-24 6 22-28 24z" fill="#F2C14E"/></g></svg>'
const ICON={listen:svg('<path d="M14 20a10 10 0 1 1 20 0c0 8-8 9-8 15a6 6 0 0 1-11 3" fill="#F4CFA3"/><path d="M20 21a4 5 0 0 1 8 0"/><path d="M39 12q4 7 0 14"/>'),story:svg('<rect x="3" y="12" width="12" height="17" rx="3" fill="#A8C686"/><rect x="18" y="12" width="12" height="17" rx="3" fill="#F2C14E"/><rect x="33" y="12" width="12" height="17" rx="3" fill="#D9925B"/><path d="M38 38H10m4-4-4 4 4 4"/>'),pairs:svg('<rect x="5" y="10" width="17" height="27" rx="4" fill="#1F6F68"/><rect x="26" y="10" width="17" height="27" rx="4" fill="#fff"/><circle cx="34.500" cy="23.500" r="5" fill="#F2C14E"/>'),sort:svg('<path d="M4 25h18l-3 15H7z" fill="#D9925B"/><path d="M26 25h18l-3 15H29z" fill="#A8C686"/><circle cx="13" cy="14" r="6" fill="#F2C14E"/><rect x="29" y="8" width="12" height="12" rx="3" fill="#1F6F68"/>'),go:svg('<rect x="3" y="7" width="13" height="13" rx="4" fill="#F2C14E"/><rect x="3" y="28" width="13" height="13" rx="4" fill="#A8C686"/><rect x="32" y="7" width="13" height="13" rx="4" fill="#A8C686"/><rect x="32" y="28" width="13" height="13" rx="4" fill="#F2C14E"/><path d="M16 14l16 20M16 34l16-20"/>'),full:svg('<path d="M8 18V8h10M30 8h10v10M40 30v10H30M18 40H8V30" stroke-width="4"/>'),hear:svg('<path d="M8 19h7l10-9v28l-10-9H8z" fill="#fff"/><path d="M31 17q5 7 0 14M36 12q9 12 0 24"/>'),play:svg('<path d="M14 8v32l27-16z" fill="#fff" stroke-width="4"/>'),album:svg('<rect x="5" y="8" width="38" height="32" rx="6" fill="#BDE3F7"/><path d="M7 34q9-12 17-4 8-10 17 2v3q0 3-3 3H10q-3 0-3-4z" fill="#7CC08A"/><circle cx="32" cy="18" r="5" fill="#F2C14E"/>'),home:svg('<path d="M7 23 24 8l17 15"/><path d="M12 21v19h24V21" fill="#F7E3B5"/><path d="M21 40V29h6v11"/>'),again:svg('<path d="M38 24a14 14 0 1 1-5-10.700" stroke-width="4"/><path d="M34 5v9h-9" stroke-width="4"/>')}
const NAMES={listen:["اِسْمَعْ وَالْمِسْ","Listen and tap"],story:["اِسْمَعِ الْحِكايَةَ ثُمَّ رَتِّبْها","Listen to the story, then put it in order"],pairs:["اِبْحَثْ عَنِ الْمُتَشابِهَيْنِ","Find the two the same"],sort:["ضَعْ كُلَّ صورَةٍ في سَلَّتِها","Put each picture in its basket"],go:["صِلْ ما يَتَناسَبُ","Join the pairs"],shade:["ظِلُّ الصّورَةِ","Shadows"],puz:["رَكِّبِ الصّورَةَ","Build the picture"],pop:["الْفُقاعاتُ","Bubbles"]}
const SHORT={listen:["اِسْمَعْ وَالْمِسْ","Listen and tap"],story:["رَتِّبِ الْحِكايَةَ","The story"],pairs:["المُتَشابِهانِ","Find the pair"],sort:["السِّلالُ","Baskets"],go:["صِلْ","Join"],pop:["الْفُقاعاتُ","Bubbles"],shade:["الظِّلُّ","Shadows"],puz:["التَّرْكيبُ","Puzzle"],album:["لَوْحَتي","My picture"]}
const hill=(c,d)=>`<path d="${d}" fill="${c}"/>`
const SCENE={ss:["#A9DDEB","#EAF7F3",`<circle cx="720" cy="190" r="58" fill="#FFD867"/>${hill("#8FC9D2","M0 470V400h90v-70h50v70h60v-120h30l8-30 8 30h30v120h50v-60h70v60h40v-150h26l10-50 10 50h26v150h60v-90h60v90h50v-60h40v-60h50v120h60v-110h60v110h70v-50h60v50h100v-90h60v90h60v70z")}<path d="M0 462h1200v120H0z" fill="#6FBCCB"/><path class="wv" d="M90 494h120M420 508h150M760 492h130M1010 512h110" stroke="#B9E4EA" stroke-width="7" stroke-linecap="round"/>${hill("#F3D79B","M0 700V560q170-70 380-20t400 0 420-14v174z")}${hill("#E9C27A","M0 700v-70q260-56 560-10t640-30v110z")}<g transform="translate(120 384)"><g class="sw"><path d="M30 190q10-80 2-160" stroke="#9A6A3C" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M33 30Q-8 0-46 38-8 22 33 30zM33 30Q74 0 112 38 74 22 33 30zM33 30Q-16 30-28 82-4 42 33 30zM33 30Q82 30 94 82 70 42 33 30zM33 30Q19-6 33-28 47-6 33 30z" fill="#3F8F4F"/><circle cx="27" cy="42" r="7" fill="#C2703A"/><circle cx="41" cy="42" r="7" fill="#C2703A"/></g></g>`],ie:["#BDE3F7","#F3F8E6",`<g class="cl" fill="#fff"><ellipse cx="420" cy="180" rx="86" ry="24"/><ellipse cx="460" cy="160" rx="52" ry="27"/></g><g class="cl" fill="#fff"><ellipse cx="830" cy="130" rx="86" ry="22"/><ellipse cx="790" cy="112" rx="46" ry="24"/></g>${hill("#A9D9B0","M0 700V500q220-90 470-30t730-20v250z")}<g transform="translate(940 312)" fill="#fff" stroke="#7FB391" stroke-width="4" stroke-linejoin="round"><path d="M10 160V92h130v68z"/><path d="M26 92q0-56 49-74 49 18 49 74z"/><path d="M75 18V4"/><path d="M154 160V38l12-26 12 26v122z"/><path d="M58 160v-34q17-24 34 0v34z" fill="#7FB391"/></g>${hill("#7CC08A","M0 700v-120q300-70 640-20t560-24v164z")}${hill("#5FAE72","M0 700v-46q320-40 640 0t560-14v60z")}<g fill="#F49AB0"><circle cx="410" cy="640" r="9"/><circle cx="560" cy="612" r="8"/><circle cx="960" cy="622" r="9"/><circle cx="180" cy="626" r="8"/></g><g fill="#FFD867"><circle cx="480" cy="622" r="8"/><circle cx="720" cy="640" r="9"/><circle cx="300" cy="604" r="8"/></g>`],ar:["#FFDDB5","#FFF6E0",`<circle cx="440" cy="190" r="56" fill="#FFC94D"/><g class="cl" fill="#fff"><ellipse cx="780" cy="150" rx="92" ry="25"/><ellipse cx="736" cy="130" rx="50" ry="26"/></g>${hill("#B9DDA2","M0 700V500q260-90 600-26t600-24v250z")}<g transform="translate(960 384)" stroke="#2B2A26" stroke-width="4" stroke-linejoin="round"><path d="M0 100V16q46-24 80 6 34-30 80-6v84q-46-22-80 6-34-28-80-6z" fill="#fff"/><path d="M80 22v84" fill="none"/><path d="M18 40q26-10 46 4M18 60q26-10 46 4M96 44q20-14 46-4M96 64q20-14 46-4" fill="none" stroke="#1F6F68"/></g><g transform="translate(110 330) rotate(-8)" stroke="#2B2A26" stroke-width="4" stroke-linejoin="round"><path d="M0 150V40L20 0l20 40v110z" fill="#F2C14E"/><path d="M12 16L20 0l8 16z" fill="#2B2A26"/><path d="M0 130h40v24H0z" fill="#E2829A"/></g>${hill("#93CB7D","M0 700v-130q320-60 660-12t540-24v166z")}${hill("#77B765","M0 700v-50q340-40 660-6t540-12v68z")}`]}
const SKY={pop:["#8FD0EE","#DDF3FB"],pairs:["#CDBDEB","#FBEFF3"],shade:["#FFC9A8","#FFF0D6"],go:["#FFDDB5","#FFF6E0"],puz:["#B8CDF2","#EEF3FC"],story:["#F7C7B6","#FFF1DC"]}
const birds='<g class="bd" fill="none" stroke="#2B2A26" stroke-width="4" stroke-linecap="round"><path d="M0 0q9-10 18 0 9-10 18 0"/><path d="M46 22q8-9 16 0 8-9 16 0"/><path d="M-20 30q7-8 14 0 7-8 14 0"/></g>'
const scene=(sub,g)=>{const[a0,b0,c]=SCENE[sub]||SCENE.ie,[a,b]=SKY[g]||[a0,b0]
return`<svg class="kgp-scene" viewBox="0 0 1200 700" preserveAspectRatio="xMidY${g?"Max":"Mid"} slice" aria-hidden="true" style="background:linear-gradient(${a},${b})">${c}${birds}</svg>`}
const basket=`<svg class="kgp-bsk" viewBox="0 0 200 116" preserveAspectRatio="none" aria-hidden="true"><path d="M12 22h176l-20 84q-2 8-12 8H44q-10 0-12-8z" fill="#E0A25F" stroke="#2B2A26" stroke-width="4"/><path d="M20 48h160M26 74h148M33 98h134" stroke="#B87A3C" stroke-width="5"/><path d="M52 26l8 86M84 26l4 86M116 26l-4 86M148 26l-8 86" stroke="#C98C49" stroke-width="5"/><rect x="4" y="8" width="192" height="22" rx="11" fill="#F0BC7C" stroke="#2B2A26" stroke-width="4"/></svg>`
const CSS=`\n.kgp{font-family:Qomra,sans-serif;color:#2B2A26;text-align:center;margin:0 0 16px;position:relative}\n.kgp button{font-family:Qomra,sans-serif;color:#2B2A26;cursor:pointer;-webkit-tap-highlight-color:transparent}\n.kgp :is(button,.kgp-item,.kgp-pc,.kgp-stk):focus-visible{outline:5px solid #1266BB;outline-offset:3px}\n.kgp,.kgp *,.kgp-dlg{box-sizing:border-box}.kgp svg{display:block}\n.kgp-scene{position:absolute;inset:0;width:100%;height:100%;border-radius:inherit}\n.kgp-scene .cl{animation:kgp-drift 46s linear infinite alternate}.kgp-scene .cl+.cl{animation-duration:64s}.kgp-scene .sw{animation:kgp-sway 5s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}.kgp-scene .wv{animation:kgp-wave 4s ease-in-out infinite alternate}\n.kgp-scene .bd{animation:kgp-bird 26s linear infinite}.kgp-scene .bd path{animation:kgp-flap .5s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 50%}\n/* الواجهة: مشهد فيه زر لعب كبير وطريق القناديل، ثم الألعاب */\n.kgp-hero{position:relative;overflow:hidden;border:3px solid #2B2A26;border-radius:28px;height:290px;margin-bottom:18px;isolation:isolate}\n.kgp-hero>.kgp-duo{position:absolute;bottom:-6px;inset-inline-start:4%;display:flex;align-items:flex-end}.kgp-hero .kgp-duo img{height:206px;transform-origin:50% 100%;animation:kgp-breathe 2.6s ease-in-out infinite alternate}.kgp-hero .kgp-duo img+img{animation-delay:-1.3s;margin-inline-start:-14px}\n.kgp .kgp-play{position:absolute;left:50%;top:44%;width:128px;height:128px;margin:-64px;border-radius:50%;border:4px solid #2B2A26;background:#F2C14E;box-shadow:0 8px 0 #2B2A26;display:grid;place-items:center;padding:0;animation:kgp-call 2.2s ease-in-out infinite}.kgp .kgp-play:active{transform:translateY(6px);box-shadow:0 2px 0 #2B2A26;animation:none}.kgp-play svg{width:62px;height:62px;margin-inline-start:8px}[dir=rtl] .kgp-play svg,[dir=rtl] .kgp-next svg{transform:scaleX(-1)}\n.kgp-path{position:absolute;bottom:14px;left:50%;transform:translateX(-50%);display:flex;gap:4px;background:#fffd;border:3px solid #2B2A26;border-radius:22px;padding:6px 14px}.kgp-path i{width:26px;height:35px}.kgp-path .kg-g{fill:#EFEAE0}.kgp-path .lit .kg-g{fill:#FFC52E}\n.kgp .kgp-alb{position:absolute;top:16px;inset-inline-end:16px;width:84px;height:84px;border-radius:24px;border:3px solid #2B2A26;background:#fff;box-shadow:0 5px 0 #2B2A26;display:grid;place-items:center;padding:0}.kgp-alb svg{width:54px;height:54px}.kgp-alb b{position:absolute;top:-10px;inset-inline-start:-10px;min-width:32px;height:32px;padding:0 6px;border-radius:16px;background:#1F6F68;color:#fff;font:800 18px/32px Qomra,sans-serif}\n.kgp-menu{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}\n.kgp-pick{position:relative;min-width:0;overflow:hidden;background:#fff;border:3px solid #2B2A26;border-radius:26px;padding:0;box-shadow:0 6px 0 #2B2A26;transition:transform .15s}\n.kgp-pick:hover{transform:translateY(-3px)}.kgp-pick:active{transform:translateY(5px);box-shadow:0 1px 0 #2B2A26}\n.kgp-pick .pv{display:flex;align-items:center;justify-content:center;gap:6px;height:128px;padding:8px;position:relative}\n.kgp-pick .pv .c{background:#fff;border:2.5px solid #2B2A26;border-radius:16px;padding:5px;display:flex;flex:0 1 auto;min-width:0;line-height:0;transition:transform .25s}.kgp-pick .pv .c img{width:44px;height:44px;min-width:0;object-fit:contain}.kgp-pick:hover .pv .c:nth-child(odd){transform:rotate(-5deg)}.kgp-pick:hover .pv .c:nth-child(even){transform:rotate(5deg)}\n.kgp-pick .pv .c .kgp-gl{font-size:28px;line-height:44px;width:44px}.kgp-pick .pv .ln{width:22px;border-top:5px dotted #2B2A26}.kgp-pick .pv .ic svg{width:46px;height:46px}\n.kgp-pick .pv .bk{position:relative;width:104px;height:96px}.kgp-pick .pv .bk img{position:absolute;left:22px;top:0;width:60px;height:60px;object-fit:contain}.kgp-pick .pv .bk .kgp-bsk{position:absolute;left:0;bottom:0;width:104px;height:56px}\n.kgp-pick .pv .flip{background:#1F6F68}.kgp-pick .pv .flip i{width:44px;height:44px;display:grid;place-items:center}.kgp-pick .pv .flip svg{height:36px}\n.kgp-pick .pv .b{width:58px;height:58px;border-radius:50%;border:2.5px solid #2B2A26;background:#fff9;display:grid;place-items:center}.kgp-pick .pv .b img{width:36px;height:36px;object-fit:contain}.kgp-pick .pv .b .kgp-gl{font-size:24px;line-height:36px}.kgp-pick .pv .b:nth-child(2){transform:translateY(-14px)}.kgp-pick .pv .sh img{filter:brightness(0) opacity(.6)}\n.kgp-pick .pv .pz{position:relative;width:96px;height:96px;display:block}.kgp-pick .pv .pz svg{position:absolute;overflow:visible}\n.kgp-pick b{display:block;font-weight:800;font-size:1.25rem;padding:8px 6px 10px;background:#fff;border-top:3px solid #2B2A26}\n.kgp-pick .dn{position:absolute;top:8px;inset-inline-start:8px;width:24px;height:32px;z-index:1}.kgp-pick .dn .kg-g{fill:#FFC52E}\n.kgp-pick.listen .pv{background:#BFE6EF}.kgp-pick.go .pv{background:#FFD9C7}.kgp-pick.sort .pv{background:#CDE8BC}.kgp-pick.story .pv{background:#FFE7A3}.kgp-pick.pairs .pv{background:#E5D6F2}.kgp-pick.pop .pv{background:#A9DDEB}.kgp-pick.shade .pv{background:#F6D3DC}.kgp-pick.puz .pv{background:#C9D9F4}\n/* شاشة اللعب: ملء النافذة دائمًا */\nhtml:has(.kgp-dlg[open]){overflow:hidden}\n.kgp-dlg{border:0;padding:0;margin:0;width:100vw;max-width:none;height:100vh;height:100dvh;max-height:none;background:none;overflow:hidden}.kgp-dlg::backdrop{background:#14294A}\n.kgp-dlg .kgp-game{--u:min(1vw,1.5vh);margin:0;width:100%;height:100%;padding:16px 18px 0;display:flex;flex-direction:column;isolation:isolate;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;animation:kgp-iris .55s ease-out both}\n.kgp-game>*{position:relative}.kgp-game>.kgp-scene{position:absolute;z-index:-1;border-radius:0}\n.kgp-bar{display:flex;align-items:center;gap:12px;z-index:4;width:100%;max-width:1240px;margin:0 auto}.kgp-bar .sp{flex:1}\n.kgp-round{width:68px;height:68px;flex:none;border-radius:50%;border:3px solid #2B2A26;background:#F2C14E;display:grid;place-items:center;padding:0;box-shadow:0 5px 0 #2B2A26}.kgp-round:active{transform:translateY(4px);box-shadow:0 1px 0 #2B2A26}.kgp-round.w{background:#fff}.kgp-round svg{width:38px;height:38px}\n.kgp-round.on{animation:kgp-talk .5s ease-in-out infinite alternate}\n.kgp-lamps{display:flex;gap:5px;justify-content:center;background:#fffd;border:3px solid #2B2A26;border-radius:22px;padding:6px 14px}.kgp-lamps i{width:28px;height:37px}.kgp-lamps .kg-g{fill:#EFEAE0;transition:fill .3s}.kgp-lamps .lit{animation:kgp-pop .6s}.kgp-lamps .lit .kg-g{fill:#FFC52E}\n.kgp-stage{flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center;padding:10px 0 max(20px,3vh);position:relative;z-index:2;width:100%;max-width:1240px;margin:0 auto}.kgp-stage.bye{animation:kgp-bye .32s ease-in both}\n.kgp-grid{display:grid;gap:clamp(12px,2.4vh,26px);margin:0 auto;width:100%;max-width:min(860px,122vh);grid-template-columns:repeat(3,1fr)}.kgp-grid.two{grid-template-columns:1fr 1fr;max-width:min(620px,88vh)}.kgp-grid.c4{grid-template-columns:repeat(4,1fr);max-width:min(940px,122vh)}.kgp-grid.six{max-width:min(760px,88vh)}\n.kgp .kgp-tile{aspect-ratio:1;min-width:0;background:#fff;border:3px solid #2B2A26;border-radius:30px;display:flex;align-items:center;justify-content:center;gap:4px;padding:7%;position:relative;box-shadow:0 8px 0 #2B2A26;animation:kgp-in .45s cubic-bezier(.3,1.5,.6,1) both;transition:transform .14s,opacity .3s,filter .3s}\n.kgp-tile:hover{transform:translateY(-3px)}.kgp-tile:active{transform:translateY(6px) scale(.98);box-shadow:0 2px 0 #2B2A26}.kgp-tile img{max-width:100%;max-height:100%;min-width:0;min-height:0;flex:1 1 0;width:0;height:100%;object-fit:contain;pointer-events:none;border-radius:14px}\n.kgp .kgp-tile.ok{background:#E2F5DC;border-color:#2F7D40;box-shadow:0 8px 0 #2F7D40;animation:kgp-pop .6s}.kgp .kgp-tile.no{animation:kgp-shake .45s}.kgp .kgp-tile.out{opacity:.35;filter:grayscale(.8);pointer-events:none}.kgp .kgp-tile.tip{animation:kgp-tip .9s ease-in-out infinite}\n.kgp-word{position:absolute;inset-inline:-3px;bottom:-3px;background:#2F7D40;color:#fff;font-weight:800;font-size:clamp(15px,2.6vw,26px);line-height:1.5;padding:2px 6px 4px;border-radius:0 0 27px 27px;animation:kgp-rise .3s both;pointer-events:none}\n.kgp-word.under{bottom:auto;top:calc(100% + 14px);inset-inline:-8px;border:3px solid #2B2A26;border-radius:16px;padding:4px 6px 6px;z-index:3}\n.kgp-gl{font-family:Qomra,sans-serif;font-weight:800;font-size:clamp(44px,13vh,120px);line-height:1.45;pointer-events:none;display:block;text-align:center}\n.kgp-ask{display:block;width:clamp(100px,20vh,170px);height:clamp(100px,20vh,170px);object-fit:contain;margin:0 auto 18px;background:#fff;border:3px solid #2B2A26;border-radius:50%;padding:20px;animation:kgp-in .35s both}\n.kgp-guide{position:absolute!important;bottom:-6px;inset-inline-start:max(10px,calc(50% - 680px));height:clamp(120px,30vh,270px);z-index:1;pointer-events:none;transform-origin:50% 100%;animation:kgp-breathe 2.4s ease-in-out infinite alternate}.kgp-guide.hop{animation:kgp-jump .5s ease-in-out 2}.kgp-guide.talk{animation:kgp-chat .32s ease-in-out infinite alternate}\n.kgp-hand{position:absolute!important;left:0;top:0;width:78px;height:78px;margin:-8px 0 0 -26px;z-index:20;pointer-events:none;filter:drop-shadow(0 4px 0 #0003)}\n/* السلال */\n.kgp-item{width:clamp(110px,25vh,210px);height:clamp(110px,25vh,210px);margin:0 auto 14px;background:#fff;border:3px solid #2B2A26;border-radius:30px;padding:14px;display:grid;place-items:center;box-shadow:0 8px 0 #2B2A26;cursor:grab;touch-action:none;animation:kgp-para .8s cubic-bezier(.3,1.2,.6,1) both;z-index:5;position:relative}.kgp-item img{width:100%;height:100%;min-height:0;object-fit:contain;pointer-events:none;border-radius:12px}.kgp-item.drag{cursor:grabbing;animation:none;transition:none}.kgp-item.home{animation:none;transition:transform .3s}.kgp-item.gone{visibility:hidden}\n.kgp-bins{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:20px;max-width:min(900px,118vh);width:100%;margin:0 auto}\n.kgp .kgp-bin{min-width:0;height:clamp(150px,36vh,290px);background:none;border:0;padding:0;position:relative}.kgp-bin .kgp-bsk{position:absolute;inset:auto 0 0;width:100%;height:66%;filter:drop-shadow(0 6px 0 #0002)}\n.kgp-tag{position:absolute;left:50%;bottom:8%;transform:translateX(-50%);width:min(clamp(62px,14vh,116px),84%);aspect-ratio:1;background:#fff;border:3px solid #2B2A26;border-radius:20px;padding:7px;display:grid;place-items:center;pointer-events:none}.kgp-tag img{position:absolute;inset:7px;width:calc(100% - 14px);height:calc(100% - 14px);object-fit:contain;border-radius:8px}.kgp-tag .kgp-gl{font-size:clamp(28px,6vh,54px);line-height:1.5;white-space:nowrap}.kgp-tag.wide{width:auto;aspect-ratio:auto;min-width:84px;max-width:96%;padding:7px 12px}.kgp-tag.wide .kgp-gl{font-size:clamp(18px,4vh,34px)}\n.kgp-in{position:absolute;inset:4% 8% auto;display:flex;justify-content:center;pointer-events:none}.kgp-in img{width:clamp(46px,11vh,92px);height:clamp(54px,13vh,106px);object-fit:contain;margin:0 -7px;animation:kgp-drop .5s cubic-bezier(.3,1.6,.6,1) both}\n.kgp .kgp-bin.ok{animation:kgp-pop .6s}.kgp .kgp-bin.no{animation:kgp-shake .45s}.kgp .kgp-bin.over,.kgp .kgp-bin.tip{animation:kgp-tip .7s ease-in-out infinite}\n/* صل */\n.kgp-go{display:grid;grid-template-columns:1fr 1fr;column-gap:clamp(76px,30vw,420px);row-gap:clamp(12px,2.4vh,24px);width:100%;max-width:min(980px,130vh);margin:0 auto;position:relative}.kgp-go>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}\n.kgp .kgp-go .kgp-tile{aspect-ratio:auto;height:clamp(84px,18vh,176px);touch-action:none;padding:10px;z-index:1}.kgp-go.r4 .kgp-tile{height:clamp(78px,15vh,150px)}.kgp-go .kgp-gl{font-size:clamp(40px,9vh,84px);line-height:1.3}.kgp-go .kgp-tile.sel{background:#FFF0B8;transform:scale(1.05)}\n.kgp-go path{fill:none;stroke-width:11;stroke-linecap:round}\n/* الفقاعات */\n.kgp-sea{position:absolute;inset:0;overflow:hidden}.kgp .kgp-bub{position:absolute;left:0;top:0;width:var(--s);height:var(--s);border-radius:50%;border:3px solid #ffffffd9;background:radial-gradient(circle at 32% 26%,#fff 0 7%,#fff0 8%),#ffffff8c;box-shadow:0 0 0 2.5px #2b2a2659;display:grid;place-items:center;padding:0;will-change:transform;touch-action:manipulation}.kgp-bub img{width:62%;height:62%;object-fit:contain;pointer-events:none}.kgp-bub .kgp-gl{font-size:calc(var(--s)*.46);line-height:1.3}.kgp-bub>span{display:contents}.kgp-bub.no{border-color:#C2543A;box-shadow:0 0 0 4px #C2543A}.kgp-bub.tip{border-color:#F2A33A;box-shadow:0 0 0 7px #FFC52E}\n.kgp-ring{position:absolute;width:var(--s);height:var(--s);margin:calc(var(--s)/-2);border-radius:50%;border:8px solid #fff;pointer-events:none;animation:kgp-ring .4s ease-out forwards;z-index:3}\n/* الظل */\n.kgp-row{display:flex;justify-content:center;gap:clamp(12px,3vw,44px);touch-action:none}.kgp-row+.kgp-row{margin-top:clamp(18px,5vh,54px)}\n.kgp-slot{width:clamp(88px,25vh,220px);aspect-ratio:1;max-width:27vw;border:4px dashed #2b2a2699;border-radius:30px;background:#ffffffa6;display:grid;place-items:center;padding:12px;position:relative}.kgp-slot img{width:100%;height:100%;min-height:0;object-fit:contain;filter:brightness(0) opacity(.55);transition:filter .5s;pointer-events:none}.kgp-slot.ok{border:4px solid #2F7D40;background:#E2F5DC;animation:kgp-pop .6s}.kgp-slot.ok img{filter:none}.kgp-slot.over,.kgp-slot.tip{animation:kgp-tip .7s ease-in-out infinite}.kgp-slot.no{animation:kgp-shake .45s}\n.kgp-row.r4 :is(.kgp-slot,.kgp-pc.sq){width:clamp(74px,21vh,190px);max-width:21vw}\n.kgp .kgp-pc{position:relative;background:none;border:0;padding:0;cursor:grab;touch-action:none;animation:kgp-in .45s cubic-bezier(.3,1.5,.6,1) both;z-index:3}.kgp .kgp-pc.sq{width:clamp(88px,25vh,220px);aspect-ratio:1;max-width:27vw;background:#fff;border:3px solid #2B2A26;border-radius:30px;box-shadow:0 8px 0 #2B2A26;padding:12px}.kgp-pc img{width:100%;height:100%;object-fit:contain;pointer-events:none}.kgp-pc.drag{z-index:9;animation:none;cursor:grabbing}.kgp-pc.home{animation:none;transition:transform .3s}.kgp-pc.gone{visibility:hidden}.kgp-pc.sel{filter:drop-shadow(0 0 0 #000) drop-shadow(0 0 7px #F2A33A)}\n/* التركيب */\n.kgp-puz{display:flex;align-items:center;justify-content:center;gap:clamp(18px,6vw,90px);direction:ltr}.kgp-board{position:relative;width:var(--b);height:var(--b);flex:none;border:5px solid #2B2A26;border-radius:20px;background:#fff;box-shadow:0 9px 0 #2B2A26}.kgp-board>img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;padding:6%;opacity:.17;pointer-events:none}.kgp-board.ok{animation:kgp-pop .6s}.kgp-board.ok>img{opacity:1;z-index:4;background:#FFF6E0;border-radius:15px;animation:kgp-in .5s cubic-bezier(.3,1.5,.6,1)}.kgp-board .kgp-hole{position:absolute;pointer-events:auto}.kgp-board .kgp-hole.tip{background:#FFC52E99;border-radius:12px;animation:kgp-talk .5s infinite alternate}\n.kgp-tray{display:grid;grid-template-columns:repeat(2,auto);gap:clamp(8px,2vh,22px);justify-items:center}.kgp-pc svg,.kgp-board svg{overflow:visible;pointer-events:none}.kgp-pc.jig{filter:drop-shadow(0 5px 0 #0003)}.kgp-board .kgp-set{position:absolute;animation:kgp-pop .4s}\n/* الحكاية */\n.kgp-film{display:flex;justify-content:center;gap:clamp(8px,1.6vw,22px);background:#2B2A26;border-radius:26px;padding:26px 18px;width:fit-content;max-width:100%;margin:0 auto clamp(18px,4vh,40px);background-image:radial-gradient(circle,#fff 0 5px,#0000 6px),radial-gradient(circle,#fff 0 5px,#0000 6px);background-size:30px 14px;background-position:8px 6px,8px calc(100% - 6px);background-repeat:repeat-x}\n.kgp-frame{width:clamp(88px,28vh,250px);max-width:26vw;aspect-ratio:1;border-radius:16px;background:#fff3;border:3px dashed #fff8;display:grid;place-items:center;position:relative;color:#fff;font:800 clamp(34px,8vh,70px)/1 Qomra,sans-serif;font-variant-numeric:lining-nums}.kgp-frame.on{background:#fff;border:3px solid #fff}.kgp-frame.now{transform:scale(1.12);z-index:2;box-shadow:0 0 0 6px #F2C14E;transition:transform .4s}.kgp-frame .pic{position:absolute;inset:6%;display:flex;gap:4px;animation:kgp-in .4s cubic-bezier(.3,1.5,.6,1)}.kgp-frame .pic img{flex:1 1 0;min-width:0;height:100%;object-fit:contain}\n.kgp-under{display:flex;justify-content:center;gap:clamp(12px,2.6vw,34px)}.kgp .kgp-under .kgp-tile{width:clamp(84px,24vh,210px);max-width:27vw}.kgp-tile .pic{position:absolute;inset:7%;display:flex;gap:4px}.kgp-under .gone{visibility:hidden}.kgp-game:focus{outline:0}\n@media(min-width:901px){.kgp-stage{padding-inline:clamp(0px,11vw,150px)}}\n/* البطاقتان */\n.kgp .kgp-tile.fl{background:none;border:0;box-shadow:none;padding:0;perspective:900px}.kgp-fl{position:absolute;inset:0;transform-style:preserve-3d;transition:transform .42s cubic-bezier(.4,.1,.3,1.2)}.up>.kgp-fl{transform:rotateY(180deg)}.kgp-fl>span{position:absolute;inset:0;border:3px solid #2B2A26;border-radius:30px;box-shadow:0 8px 0 #2B2A26;backface-visibility:hidden;-webkit-backface-visibility:hidden;display:flex;align-items:center;justify-content:center;overflow:hidden}.kgp-fl .bk{background:#1F6F68}.kgp-fl .bk::before{content:"";position:absolute;inset:8px;border-radius:20px;border:3px solid #ffffff66}.kgp-fl .bk i{width:40%;aspect-ratio:3/4}.kgp-fl .ft{background:#fff;transform:rotateY(180deg);padding:9%}.fl.ok .ft{background:#E2F5DC;border-color:#2F7D40;box-shadow:0 8px 0 #2F7D40}\n.kgp-spark{position:absolute;width:30px;height:30px;left:50%;top:50%;margin:-15px;pointer-events:none;animation:kgp-spark .8s ease-out forwards;z-index:6}\n.kgp-fly{position:absolute!important;width:46px;height:46px;margin:-23px;z-index:9;pointer-events:none;transition:transform .65s cubic-bezier(.4,-.3,.6,1),opacity .2s .55s}\n.kgp-bit{position:absolute!important;top:-20px;width:13px;height:19px;border-radius:3px;animation:kgp-fall linear forwards;z-index:1;pointer-events:none}\n/* النهاية والهدية */\n.kgp-end{display:flex;flex-direction:column;align-items:center}.kgp-end .kgp-duo{display:flex;align-items:flex-end;gap:clamp(0px,2vw,26px)}.kgp-end .kgp-duo>img{height:clamp(140px,36vh,320px);animation:kgp-jump .8s ease-in-out infinite}.kgp-end .kgp-duo>img:last-child{animation-delay:.4s}\n.kgp-won{display:flex;justify-content:center;gap:16px;margin-bottom:12px}.kgp-won i{width:clamp(44px,10vh,78px);animation:kgp-in .5s cubic-bezier(.3,1.7,.6,1) both}.kgp-won .kg-g{fill:#EFEAE0}.kgp-won .on .kg-g{fill:#FFC52E}.kgp-won i:nth-child(2){margin-top:-12px}\n.kgp .kgp-gift{width:clamp(110px,24vh,190px);height:clamp(110px,24vh,190px);background:none;border:0;padding:0;align-self:center;position:relative;animation:kgp-call 1.2s ease-in-out infinite}.kgp-gift svg{width:100%;height:100%;overflow:visible}.kgp-gift.open{animation:none;cursor:default}.kgp-gift.open .lid{transform:translateY(-34px) rotate(-14deg);transition:transform .35s}.kgp-gift .st{position:absolute;inset:-6% 8% 20%;animation:kgp-out .6s cubic-bezier(.3,1.6,.6,1) both}.kgp-stk img,.kgp-gift .st img{width:100%;height:100%;object-fit:contain;filter:drop-shadow(3px 0 0 #fff) drop-shadow(-3px 0 0 #fff) drop-shadow(0 3px 0 #fff) drop-shadow(0 -3px 0 #fff) drop-shadow(0 3px 2px #0004);pointer-events:none}\n.kgp-acts{display:flex;align-items:center;justify-content:center;gap:26px;margin:18px 0 6px}.kgp-acts .kgp-round{width:80px;height:80px}.kgp .kgp-next{width:112px;height:112px;animation:kgp-call 1.6s ease-in-out infinite}.kgp-next svg{width:54px;height:54px;margin-inline-start:7px}.kgp-end .arc-pts{margin:4px 0 0;background:#fffd;border-radius:14px;padding:4px 16px}.kgp-end .arc-pts:empty{display:none}\n/* لوحتي */\n.kgp-canvas{flex:1;min-height:0;position:relative;margin:0 -18px;touch-action:none}.kgp .kgp-stk{position:absolute;width:clamp(76px,17vh,150px);height:clamp(76px,17vh,150px);margin:calc(clamp(76px,17vh,150px)/-2);background:none;border:0;padding:0;cursor:grab;touch-action:none;transition:scale .15s}.kgp-stk.drag{cursor:grabbing;scale:1.18;z-index:8}\n.kgp-old{margin:18px 0 0}.kgp-old>summary{cursor:pointer;font-weight:700;padding:12px 4px;min-height:44px}\n@media(max-width:900px){.kgp-menu{gap:12px}}\n@media(max-width:700px){.kgp-menu{grid-template-columns:1fr 1fr}.kgp-hero{height:250px;border-radius:24px}.kgp-hero .kgp-duo img{height:128px}.kgp-hero>.kgp-duo{inset-inline-start:0}.kgp .kgp-play{width:112px;height:112px;margin:-56px;top:36%}[dir=rtl] .kgp-play{left:30%}[dir=ltr] .kgp-play{left:70%}.kgp-path{bottom:10px;inset-inline-end:10px;left:auto;transform:none;gap:2px;padding:4px 8px}.kgp-path i{width:18px;height:25px}.kgp .kgp-alb{width:66px;height:66px}.kgp-alb svg{width:42px;height:42px}\n.kgp-pick .pv{height:104px;gap:5px;padding:6px}.kgp-pick .pv .c img,.kgp-pick .pv .flip i{width:36px;height:36px}.kgp-pick .pv .c .kgp-gl{width:36px;line-height:36px;font-size:24px}.kgp-pick b{font-size:1.1rem}\n.kgp-dlg .kgp-game{padding:10px 10px 0}.kgp-round{width:54px;height:54px}.kgp-round svg{width:30px;height:30px}.kgp-bar{gap:7px}.kgp-lamps{padding:4px 7px;gap:2px}.kgp-lamps i{width:20px;height:27px}.kgp-full{display:none}\n.kgp .kgp-tile,.kgp-fl>span{border-radius:22px}.kgp-word{border-radius:0 0 19px 19px}.kgp-guide{height:min(19vh,150px)}.kgp-stage{padding-bottom:min(17vh,140px)}.kgp-grid.c4{grid-template-columns:repeat(2,1fr);max-width:56vh}.kgp-bins{gap:6px}.kgp-tag{border-radius:16px;padding:5px}.kgp-canvas{margin:0 -10px}.kgp-acts{gap:16px}.kgp-acts .kgp-round{width:64px;height:64px}.kgp .kgp-next{width:92px;height:92px}}\n@media(max-aspect-ratio:1/1){.kgp-puz{flex-direction:column}.kgp-tray{grid-template-columns:repeat(2,auto)}.kgp-tray.t6{grid-template-columns:repeat(3,auto)}}\n@media(max-height:480px){.kgp-stage{justify-content:flex-start}.kgp .kgp-go .kgp-tile,.kgp .kgp-go.r4 .kgp-tile{height:min(17vh,17.5vw);padding:4px;border-radius:18px;border-width:2.5px;box-shadow:0 4px 0 #2B2A26}.kgp-go{row-gap:6px}.kgp-grid.two{max-width:72vh}.kgp-grid.six{max-width:92vh}.kgp-grid{max-width:112vh}.kgp-round{width:46px;height:46px}.kgp-round svg{width:26px;height:26px}.kgp-lamps i{width:18px;height:24px}.kgp-stage{padding:4px 0 8px}.kgp-guide{height:27vh}.kgp-film{padding:16px 12px;margin-bottom:10px;background-size:22px 8px;background-position:6px 3px,6px calc(100% - 3px)}.kgp-item{margin-bottom:4px}.kgp-acts{margin:6px 0 0}.kgp .kgp-next{width:74px;height:74px}.kgp-acts .kgp-round{width:54px;height:54px}}\n@keyframes kgp-in{from{transform:scale(.4);opacity:0}}@keyframes kgp-pop{40%{transform:scale(1.13)}}@keyframes kgp-rise{from{transform:translateY(60%);opacity:0}}@keyframes kgp-drop{from{transform:translateY(-90px)}}@keyframes kgp-para{from{transform:translateY(-60vh) rotate(-14deg)}60%{transform:translateY(6px) rotate(5deg)}}\n@keyframes kgp-shake{20%,60%{transform:translateX(9px) rotate(2deg)}40%,80%{transform:translateX(-9px) rotate(-2deg)}}@keyframes kgp-tip{50%{transform:scale(1.07) translateY(-4px)}}@keyframes kgp-talk{to{transform:scale(1.1)}}@keyframes kgp-call{50%{transform:scale(1.07)}}\n@keyframes kgp-jump{50%{transform:translateY(-16px)}}@keyframes kgp-breathe{to{transform:scale(1.02,.975)}}@keyframes kgp-chat{to{transform:rotate(2.5deg) scale(1.02)}}\n@keyframes kgp-bye{to{opacity:0;transform:translateY(24px) scale(.96)}}@keyframes kgp-iris{from{clip-path:circle(0 at 50% 50%)}to{clip-path:circle(75% at 50% 50%)}}@keyframes kgp-ring{to{transform:scale(1.7);opacity:0;border-width:1px}}@keyframes kgp-out{from{transform:translateY(60%) scale(.2)}}\n@keyframes kgp-drift{to{transform:translateX(130px)}}@keyframes kgp-sway{to{transform:rotate(3deg)}}@keyframes kgp-wave{to{transform:translateX(26px)}}@keyframes kgp-bird{from{transform:translate(-120px,150px)}50%{transform:translate(600px,90px)}to{transform:translate(1320px,170px)}}@keyframes kgp-flap{to{transform:scaleY(-.5)}}\n@keyframes kgp-spark{to{transform:translate(var(--x),var(--y)) rotate(200deg) scale(.3);opacity:0}}@keyframes kgp-fall{to{transform:translateY(110vh) rotate(720deg)}}\n@media(prefers-reduced-motion:reduce){.kgp *,.kgp-dlg *{animation:none!important;transition:none!important}}`
const shuffle=a=>{a=a.slice()
for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a}
const face1=x=>x.t?`<span class="kgp-gl" dir="rtl">${x.t}</span>`:imgs(x.p)
const imgs=p=>[].concat(p).map(s=>`<img alt="" draggable="false" src="${s}">`).join("")
const isLead=p=>/\/ss\/(zayed|mbz|mbr)\.webp$/.test(p||"")
const calm=()=>matchMedia("(prefers-reduced-motion:reduce)").matches
const mem=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k))
localStorage.setItem(k,JSON.stringify(v))}catch(e){}return null}
const ORDER=["listen","pop","pairs","shade","go","sort","puz","story"]
const has=(L,g)=>L[g]&&(L[g].length||L[g].b||L[g].r)
let AC
const tone=(f,at,d,v,f2,type)=>{try{if(localStorage.getItem("hiraArcSnd")==="0")return
AC=AC||new(window.AudioContext||window.webkitAudioContext)
if(AC.state==="suspended")AC.resume()
const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+at
o.type=type||"sine"
o.frequency.setValueAtTime(f,t)
if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d)
g.gain.setValueAtTime(1e-4,t)
g.gain.exponentialRampToValueAtTime(v,t+.012)
g.gain.exponentialRampToValueAtTime(1e-4,t+d)
o.connect(g).connect(AC.destination)
o.start(t)
o.stop(t+d+.03)}catch(e){}}
const SCALE=[523,587,659,784,880,1047,1175,1319]
const fx={good:n=>{const f=SCALE[Math.min(n,7)]
tone(f,0,.28,.1,0,"triangle")
tone(f*1.5,.09,.34,.07,0,"triangle")},no:()=>tone(230,0,.2,.07,165),pop:()=>{tone(340,0,.09,.16,1250)},place:()=>{tone(190,0,.08,.14,90)
tone(720,.05,.12,.05)},pick:()=>tone(520,0,.06,.05,700),flip:()=>tone(420,0,.09,.05,640),open:()=>[0,1,2,3].forEach(i=>tone(392*Math.pow(1.26,i),i*.08,.3,.07,0,"triangle")),win:()=>[0,2,3,5,7].forEach((n,i)=>tone(SCALE[n],i*.12,.42,.09,0,"triangle"))}
function jig(c,r,cols,rows,uid){const w=100/cols,h0=100/rows,x=c*w,y=r*h0,s=Math.min(w,h0)*.2,sign=(a,b)=>(a*7+b*13)%2?1:-1
const side=(x0,y0,x1,y1,k)=>{if(!k)return`L${x1} ${y1}`
const dx=x1-x0,dy=y1-y0,l=Math.hypot(dx,dy),ux=dx/l,uy=dy/l,nx=uy*k,ny=-ux*k,P=(a,b)=>`${(x0+dx/2+ux*a*s+nx*b*s).toFixed(2)} ${(y0+dy/2+uy*a*s+ny*b*s).toFixed(2)}`
return`L${P(-.45,0)}C${P(-.3,.35)} ${P(-.85,.4)} ${P(-.75,.85)}C${P(-.65,1.35)} ${P(.65,1.35)} ${P(.75,.85)}C${P(.85,.4)} ${P(.3,.35)} ${P(.45,0)}L${x1} ${y1}`}
const d=`M${x} ${y}`+side(x,y,x+w,y,r?-sign(c,r):0)+side(x+w,y,x+w,y+h0,c<cols-1?sign(c+1,r+5):0)+side(x+w,y+h0,x,y+h0,r<rows-1?sign(c,r+1):0)+side(x,y+h0,x,y,c?-sign(c,r+5):0)+"Z"
return{x,y,w,h:h0,svg:src=>`<svg viewBox="${x} ${y} ${w} ${h0}" width="100%" height="100%" aria-hidden="true"><defs><clipPath id="${uid}-${c}-${r}"><path d="${d}"/></clipPath></defs><g clip-path="url(#${uid}-${c}-${r})"><rect x="-5" y="-5" width="110" height="110" fill="#FFF6E0"/><path d="M-5-5h55v55H-5z" fill="#BFE6EF"/><path d="M50-5h55v55H50z" fill="#FFE7A3"/><path d="M-5 50h55v55H-5z" fill="#CDE8BC"/><path d="M50 50h55v55H50z" fill="#FFD9C7"/><image href="${src}" x="6" y="6" width="88" height="88"/></g><path d="${d}" fill="none" stroke="#2B2A26" stroke-width="1.3" stroke-linejoin="round"/></svg>`}}let uids=0
const HAND='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M17 25V8a4 4 0 0 1 8 0v12l12 3q5 1.5 4 7l-2 10q-1 5-6 5H23q-4 0-6-4L9 30q-2-4 1-6t7 1z" fill="#fff" stroke="#2B2A26" stroke-width="2.5" stroke-linejoin="round"/></svg>'
function open(o,L,game,queue){const root=o.root,k=o.en?1:0,mine=++run
root.querySelectorAll(".kgp-dlg").forEach(d=>d.remove())
const T=(a,b)=>o.en?b:a
const alive=()=>mine===run&&root.contains(box)
const later=(f,ms)=>setTimeout(()=>{if(alive())f()},ms)
const buddy=Math.random()<.5?"salem":"salama",pose=(p,b)=>`art/${b||buddy}/pose-${p}.webp`
root.insertAdjacentHTML("beforeend",`<dialog class="kgp-dlg" aria-label="${(SHORT[game]||SHORT.album)[k]}"><div class="kgp kgp-game" tabindex="-1" dir="${o.en?"ltr":"rtl"}">${scene(o.sub||"ie",game)}<div class="kgp-bar"><button type="button" class="kgp-round w" data-home aria-label="${T("رجوع","Back")}">${ICON.home}</button><span class="sp"></span><div class="kgp-lamps"></div><span class="sp"></span><button type="button" class="kgp-round w kgp-full" data-full aria-label="${T("ملء الشاشة","Full screen")}">${ICON.full}</button><button type="button" class="kgp-round" data-hear aria-label="${T("أعد الصوت","Say it again")}">${ICON.hear}</button></div><div class="kgp-stage"></div><img class="kgp-guide" alt="" src="${pose("welcome")}"></div></dialog>`)
const dlg=root.lastElementChild,box=dlg.firstChild,stage=box.querySelector(".kgp-stage"),lamps=box.querySelector(".kgp-lamps"),guide=box.querySelector(".kgp-guide"),hear=box.querySelector("[data-hear]")
try{dlg.showModal()
box.focus({preventScroll:true})}catch(e){dlg.setAttribute("open","")
dlg.style.cssText="position:fixed;inset:0;z-index:9999"}const tell=(t,f)=>{say(t,f)
hear.classList.add("on")
if(!guide.classList.contains("hop"))guide.classList.add("talk")
clearTimeout(tell.t)
tell.t=setTimeout(()=>{hear.classList.remove("on")
guide.classList.remove("talk")},700+t.length*60)}
const leave=()=>{run++
stop()
if(document.fullscreenElement)document.exitFullscreen()
fx.pick()
dlg.remove()
o.back()}
dlg.oncancel=e=>{e.preventDefault()
leave()}
box.querySelector("[data-home]").onclick=leave
hear.onclick=()=>tell(said,saidF)
const full=box.querySelector("[data-full]")
if(box.requestFullscreen)full.onclick=()=>document.fullscreenElement?document.exitFullscreen():box.requestFullscreen().catch(()=>{})
else full.remove()
let lit=0,total=0,max=0,slips=0,streak=0
const setLamps=(n,pts)=>{total=n
max=pts||n
lamps.innerHTML=`<i>${lamp}</i>`.repeat(n)}
const at=e=>{const a=e.getBoundingClientRect(),b=box.getBoundingClientRect()
return[a.left+a.width/2-b.left,a.top+a.height/2-b.top]}
const stage2=html=>{stage.innerHTML=html
return stage.firstElementChild}
const swap=f=>{stage.classList.add("bye")
later(()=>{stage.classList.remove("bye")
f()},320)}
const light=from=>{const e=lamps.children[lit++]
if(!e)return
const[x,y]=Array.isArray(from)?from:at(from),[u,v]=at(e),f=document.createElement("i")
f.className="kgp-fly"
f.innerHTML=flame
f.style.left=x+"px"
f.style.top=y+"px"
box.append(f)
void f.offsetWidth
f.style.transform=`translate(${u-x}px,${v-y}px) scale(.5)`
f.style.opacity=0
later(()=>{f.remove()
e.className="lit"},650)}
let mood
const act=p=>{guide.src=pose(p)
guide.classList.remove("hop")
clearTimeout(mood)
if(p!=="point"){if(p==="cheer"){guide.classList.remove("talk")
void guide.offsetWidth
guide.classList.add("hop")}mood=setTimeout(()=>{guide.src=pose("point")
guide.classList.remove("hop")},1700)}}
const spark=b=>{if(calm())return
for(let i=0;i<9;i++){const s=document.createElement("i")
s.className="kgp-spark"
s.innerHTML=flame
const a=i/9*6.283
s.style.setProperty("--x",Math.cos(a)*110+"px")
s.style.setProperty("--y",Math.sin(a)*110+"px")
b.append(s)
setTimeout(()=>s.remove(),850)}}
const good=(b,lampToo=true)=>{b.classList.remove("tip","no")
b.classList.add("ok")
spark(b)
fx.good(streak++)
if(lampToo)light(b)
act(streak&&streak%3===0?"thumb":"cheer")}
const bad=b=>{slips++
streak=0
b.classList.remove("no")
void b.offsetWidth
b.classList.add("no")
fx.no()
act("raise")}
const word=(b,t,c="")=>b.insertAdjacentHTML("beforeend",`<span class="kgp-word${c}" dir="auto">${t}</span>`)
const grid=c=>stage2(`<div class="kgp-grid ${c||""}"></div>`)
const tile=(g,html,fn,i)=>{const b=document.createElement("button")
b.type="button"
b.className="kgp-tile"
b.style.animationDelay=i*.08+"s"
b.innerHTML=html
b.onclick=()=>fn(b)
g.append(b)
return b}
let hand
const noHand=()=>{if(hand)hand.remove()
hand=null}
const show=(...els)=>{noHand()
els=els.filter(e=>e&&e.isConnected)
if(!els.length||calm())return
const P=els.map(at)
hand=document.createElement("i")
hand.className="kgp-hand"
hand.innerHTML=HAND
box.append(hand)
const tr=(p,s)=>`translate(${p[0]}px,${p[1]}px) scale(${s})`,F=P.length===1?[{transform:tr(P[0],1.25),opacity:0},{transform:tr(P[0],1.25),opacity:1,offset:.25},{transform:tr(P[0],.9),opacity:1,offset:.5},{transform:tr(P[0],1.25),opacity:1,offset:.75},{transform:tr(P[0],1.25),opacity:0}]:[{transform:tr(P[0],1.25),opacity:0},{transform:tr(P[0],.95),opacity:1,offset:.2},...P.slice(1).map((p,i)=>({transform:tr(p,.95),opacity:1,offset:.2+.6*(i+1)/(P.length-1)})),{transform:tr(P[P.length-1],1.25),opacity:0}]
const a=hand.animate(F,{duration:1100+500*P.length,iterations:2,easing:"ease-in-out"}),me=hand
a.onfinish=()=>{me.remove()
if(hand===me)hand=null}}
let help=null,quiet
const wait=ms=>{clearTimeout(quiet)
quiet=setTimeout(()=>{if(alive()&&help){help()
wait(9e3)}},ms||8e3)}
const guideWith=(f,now)=>{help=f
wait()
if(now)later(()=>help===f&&f(true),now)}
box.addEventListener("pointerdown",()=>{noHand()
wait()},true)
const drag=(el,{can,over,drop,tap,start})=>{let sx,sy,on=false,moved=false
el.onpointerdown=e=>{if(!can())return
e.preventDefault()
on=true
moved=false
sx=e.clientX
sy=e.clientY
el.classList.remove("home")
el.classList.add("drag")
try{el.setPointerCapture(e.pointerId)}catch(e2){}fx.pick()
if(start)start()}
el.onpointermove=e=>{if(!on)return
if(Math.hypot(e.clientX-sx,e.clientY-sy)>10)moved=true
if(moved)el.style.transform=`translate(${e.clientX-sx}px,${e.clientY-sy}px) scale(1.06) rotate(-3deg)`
over(e,true)}
const end=(e,ok)=>{if(!on)return
on=false
el.classList.remove("drag")
const j=ok&&moved?over(e):-1
over(null)
if(j>=0&&drop(j))return
el.classList.add("home")
el.style.transform=""
if(ok&&!moved)tap()}
el.onpointerup=e=>end(e,true)
el.onpointercancel=e=>end(e,false)
el.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault()
if(can())tap()}}}
const hit=(els,e,pad=16)=>els.findIndex(b=>{const c=b.getBoundingClientRect()
return e.clientX>c.left-pad&&e.clientX<c.right+pad&&e.clientY>c.top-pad&&e.clientY<c.bottom+pad})
function done(){help=null
clearTimeout(quiet)
noHand()
const won=slips===0?3:slips<=2?2:1,C=["#F2C14E","#1F6F68","#E2829A","#5BA7C9","#7CC08A"],next=queue&&queue[0]
const dk=o.mem+".done",D=mem(dk)||{},dc=D[o.id]||[]
if(!dc.includes(game)){dc.push(game)
D[o.id]=dc
mem(dk,D)
push(o)}const st=newSticker(o,L)
stage2(`<div class="kgp-end"><div class="kgp-won" role="img" aria-label="${won} / 3">${[0,1,2].map(i=>`<i class="${i<won?"on":""}" style="animation-delay:${i*.25}s">${lamp}</i>`).join("")}</div><div class="kgp-duo"><img alt="" src="${pose("cheer","salem")}">${st?`<button type="button" class="kgp-gift" aria-label="${T("افتح الهدية","Open the gift")}">${GIFT}</button>`:""}<img alt="" src="${pose("cheer","salama")}"></div><div class="kgp-acts"><button type="button" class="kgp-round w" data-menu aria-label="${T("كل الألعاب","All games")}">${ICON.home}</button>${next?`<button type="button" class="kgp-round kgp-next" data-next aria-label="${T("اللعبة التالية","Next game")}: ${SHORT[next][k]}">${ICON.play}</button>`:""}<button type="button" class="kgp-round ${next?"w":""}" data-again aria-label="${T("مرّة أخرى","Again")}">${ICON.again}</button></div><p class="arc-pts" aria-live="polite"></p></div>`)
guide.hidden=true
guide.style.display="none"
lamps.querySelectorAll("i").forEach(e=>e.className="lit")
fx.win()
if(!calm())for(let i=0;i<44;i++){const c=document.createElement("i")
c.className="kgp-bit"
c.style.cssText=`left:${Math.random()*100}%;background:${C[i%5]};animation-duration:${2+Math.random()*2}s;animation-delay:${Math.random()*.9}s`
box.append(c)
setTimeout(()=>c.remove(),5200)}tell(T("رائِعٌ! أَنْهَيْتَ اللُّعْبَةَ.","Excellent! You finished."))
const gift=stage.querySelector(".kgp-gift")
if(gift){gift.onclick=()=>{if(gift.classList.contains("open"))return
gift.classList.add("open")
fx.open()
gift.insertAdjacentHTML("beforeend",`<span class="st"><img alt="" src="${st.p}"></span>`)
spark(gift)
keepSticker(o,st)
tell(st.n[k])}
later(()=>show(gift),2600)}stage.querySelector("[data-again]").onclick=()=>{fx.pick()
open(o,L,game,queue)}
stage.querySelector("[data-menu]").onclick=leave
if(next)stage.querySelector("[data-next]").onclick=()=>{fx.pick()
open(o,L,next,queue.slice(1))}
const pts=stage.querySelector(".arc-pts"),score=Math.max(0,Math.round(max-slips))
if(o.onFinish)Promise.resolve(o.onFinish("kg-"+game,score,max,[])).then(h=>{pts.innerHTML=h||""}).catch(()=>{})}const G={listen(){const R=shuffle(L.listen).slice(0,5)
setLamps(R.length)
let i=0,hard=false;(function next(){if(i===R.length)return done()
const r=R[i],w=shuffle(r.o.filter(x=>!x.ok)),O=r.o.filter(x=>x.ok).concat(hard||isLead(w[0].p)?w:w.slice(0,1))
let busy=false,miss=0,right
const g=grid(O.length===2?"two":"")
if(r.s)g.insertAdjacentHTML("beforebegin",`<img class="kgp-ask" alt="" src="${r.s}">`)
const all=shuffle(O).map((x,n)=>{const b0=tile(g,face1(x),b=>{if(busy)return
if(x.ok){busy=true
help=null
good(b)
word(b,x.n[k]," under")
tell(x.n[k])
i++
hard=miss===0
later(()=>swap(next),2100)
return}miss++
tell(x.n[k])
if(isLead(x.p))slips+=.5
else{bad(b)
later(()=>b.classList.add("out"),500)}if(miss>=2||O.length===2)later(()=>right.classList.add("tip"),900)
later(()=>{if(!busy)tell(r.q[k],r.a)},1700)},n)
if(x.ok)right=b0
return b0})
act("point")
tell(r.q[k],r.a)
guideWith(first=>{if(!first)tell(r.q[k],r.a)
show(...all)},i===0?1500:0)})()},pop(){const R=shuffle(L.pop.map(i=>L.listen[i])).slice(0,4),N=3
setLamps(R.length)
let i=0,speed=1
guide.style.zIndex=0
stage.style.position="static";(function next(){if(i===R.length){stage.style.position=""
return done()}const r=R[i],ok=r.o.find(x=>x.ok),no=shuffle(r.o.filter(x=>!x.ok))
let left=N,miss=0,live=true
const sea=stage2('<div class="kgp-sea"></div>'),W=box.clientWidth,H=box.clientHeight,s=Math.max(92,Math.min(W*.21,H*.2,170))
sea.style.setProperty("--s",s+"px")
const X=shuffle([...Array(N).fill(ok),...no.flatMap(x=>no.length>1?[x,x]:[x,x,x])]),lanes=shuffle(X.map((_,n)=>n)),still=calm()
const B=X.map((x,n)=>{const b=document.createElement("button")
b.type="button"
b.className="kgp-bub"
b.innerHTML=face1(x)
b.setAttribute("aria-label",x.n[k])
b._ok=x===ok
const span=W-s-24
b._={x:12+span*(lanes[n]+.5)/X.length-span/X.length/4,y:H*.42+n*H*.62/X.length,v:(.042+Math.random()*.02)*H*speed,a:10+Math.random()*18,p:Math.random()*6}
if(still){b._.y=100+Math.floor(n/4)*(s+14)
b._.x=14+n%4*((W-s-28)/3)}b.onclick=()=>{if(!live||b._gone)return
if(!b._ok){b.classList.remove("tip")
bad(b)
setTimeout(()=>b.classList.remove("no"),600)
b._.v*=1.6
tell(x.n[k])
if(++miss>=2)B.forEach(z=>z._ok&&!z._gone&&z.classList.add("tip"))
later(()=>live&&tell(r.q[k]),1600)
return}b._gone=true
const c=at(b)
fx.pop()
fx.good(streak++)
const ring=document.createElement("i")
ring.className="kgp-ring"
ring.style.left=c[0]+"px"
ring.style.top=c[1]+"px"
sea.append(ring)
later(()=>ring.remove(),420)
b.remove()
act("cheer")
tell(x.n[k])
if(--left===0){live=false
help=null
light(c)
i++
speed=miss?.85:Math.min(1.5,speed+.18)
later(()=>swap(next),1500)}}
sea.append(b)
return b})
let t0=0
const move=t=>{if(!alive()||!sea.isConnected)return
const d=t0?Math.min(.05,(t-t0)/1e3):0
t0=t
B.forEach(b=>{if(b._gone)return
const q=b._
if(!still){q.y-=q.v*d
q.p+=d*1.4
if(q.y<-s)q.y=H+10}b.style.transform=`translate(${q.x+(still?0:Math.sin(q.p)*q.a)}px,${q.y}px)`})
if(!still)requestAnimationFrame(move)}
requestAnimationFrame(move)
act("point")
tell(r.q[k])
guideWith(first=>{if(!first){tell(r.q[k])
B.forEach(z=>z._ok&&!z._gone&&z.classList.add("tip"))}},0)})()},go(){const used=new Set,P0=shuffle(L.go.r).filter(([a,b])=>{const u=a.t||a.p
return!used.has(u)&&!used.has(b.p)&&used.add(u)&&used.add(b.p)})
const boards=P0.length>=6?[P0.slice(0,3),P0.slice(3,6)]:[P0.slice(0,4)]
setLamps(boards.flat().length)
let bi=0
const C=["#E2829A","#5BA7C9","#F2A33A","#7CC08A"];(function board(){const P=boards[bi++]
if(!P)return done()
const g=stage2(`<div class="kgp-go r${P.length}"><svg aria-hidden="true"></svg></div>`),sv=g.firstChild,A=shuffle(P.map((_,i)=>i)),B=shuffle(P.map((_,i)=>i))
if(P.length>1&&A.every((v,i)=>v===B[i]))B.push(B.shift())
let sel=null,left=P.length,live=null,dragging=false
const mid=(e,side)=>{const a=e.getBoundingClientRect(),b=g.getBoundingClientRect(),r=getComputedStyle(g).direction==="rtl"
return[(side===undefined?a.left+a.width/2:side===0===r?a.left:a.right)-b.left,a.top+a.height/2-b.top]}
const line=c=>{const l=document.createElementNS("http://www.w3.org/2000/svg","path")
l.setAttribute("stroke",c)
sv.append(l)
return l}
const put=(l,p,q)=>{const x=(p[0]+q[0])/2,y=Math.abs(q[0]-p[0])*.12
l.setAttribute("d",`M${p[0]} ${p[1]}C${x} ${p[1]+y} ${x} ${q[1]+y} ${q[0]} ${q[1]}`)}
const clear=()=>{if(sel)sel.classList.remove("sel")
sel=null
if(live)live.remove()
live=null}
const join=(a,b)=>{if(a._s===b._s||a._i!==b._i){if(a._s!==b._s){bad(b)
tell(b._x.n[k])}clear()
return}clear()
const l=line(C[left%4])
put(l,mid(a,a._s),mid(b,b._s))
const n=l.getTotalLength()
if(!calm())l.animate([{strokeDasharray:n,strokeDashoffset:n},{strokeDasharray:n,strokeDashoffset:0}],{duration:350,easing:"ease-out"})
a.classList.add("ok")
good(b)
tell(a._x.n[k])
later(()=>tell(b._x.n[k]),1300)
if(--left===0){help=null
later(()=>swap(board),3e3)}}
const start=b=>{sel=b
b.classList.add("sel")
fx.pick()
tell(b._x.n[k])}
for(let r=0;r<P.length;r++)for(const s of[0,1]){const i=(s?B:A)[r],x=P[i][s],b=tile(g,face1(x),()=>{},r)
b._s=s
b._i=i
b._x=x
b.onclick=null
b.onpointerdown=e=>{if(b.classList.contains("ok"))return
e.preventDefault()
if(sel&&sel!==b){if(sel._s!==b._s)return join(sel,b)
clear()}else if(sel===b){clear()
return}start(b)
dragging=true
try{b.setPointerCapture(e.pointerId)}catch(e2){}}
b.onpointermove=e=>{if(!dragging||sel!==b)return
const q=g.getBoundingClientRect(),to=[e.clientX-q.left,e.clientY-q.top],m=mid(b)
if(Math.hypot(to[0]-m[0],to[1]-m[1])<40)return
if(!live)live=line("#2B2A26")
put(live,mid(b,b._s),to)}
b.onpointerup=e=>{dragging=false
if(!live)return
const T0=[...g.querySelectorAll(".kgp-tile")],j=hit(T0,e,14),t=T0[j]
if(t&&t!==b&&!t.classList.contains("ok"))join(b,t)
else clear()}
b.onpointercancel=()=>{dragging=false
clear()}
b.onkeydown=e=>{if(e.key!=="Enter"&&e.key!==" ")return
e.preventDefault()
if(b.classList.contains("ok"))return
if(sel&&sel!==b)join(sel,b)
else if(!sel)start(b)}}act("point")
tell(L.go.q[k])
guideWith(first=>{const a=[...g.querySelectorAll(".kgp-tile:not(.ok)")],x=a.find(e=>e._s===0)
if(!first)tell(L.go.q[k])
if(x)show(x,a.find(e=>e._s===1&&e._i===x._i))},bi===1?1600:0)})()},story(){const P=L.story
setLamps(P.length)
guide.src=pose("book")
stage.innerHTML=`<div class="kgp-film">${P.map((_,i)=>`<span class="kgp-frame"><b>${i+1}</b></span>`).join("")}</div><div class="kgp-under"></div>`
const F=[...stage.querySelectorAll(".kgp-frame")],under=stage.lastElementChild
const fill=i=>{F[i].classList.add("on")
F[i].innerHTML=`<span class="pic">${imgs(P[i].p)}</span>`}
const play=cb=>{P.forEach((x,i)=>later(()=>{F.forEach((f,n)=>f.classList.toggle("now",n===i))
fill(i)
tell(x.n[k])},i*2900+200))
later(()=>{F.forEach(f=>f.classList.remove("now"))
cb()},P.length*2900+300)}
play(()=>{F.forEach((f,i)=>{f.classList.remove("on")
f.innerHTML=`<b>${i+1}</b>`})
let n0=0,m=shuffle(P.map((_,i)=>i))
if(m.every((v,i)=>v===i))m.reverse()
const E=[]
const put=(i,b)=>{if(i!==n0){bad(b)
tell(T("حاوِلْ مَرَّةً أُخْرى","Try again"))
later(()=>E[n0]&&E[n0].classList.add("tip"),700)
return false}b.classList.add("gone")
fill(i)
fx.place()
good(F[i])
tell(P[i].n[k])
n0++
if(n0===P.length){help=null
later(()=>play(done),2400)}return true}
m.forEach((i,n)=>{const b=E[i]=tile(under,`<span class="pic">${imgs(P[i].p)}</span>`,()=>{},n)
b._i=i
b.onclick=null
b.style.touchAction="none"
drag(b,{can:()=>n0<P.length&&!b.classList.contains("gone"),over:(e,paint)=>e?hit(F,e):-1,drop:j=>j===n0?put(i,b):(bad(b),false),tap:()=>put(i,b)})})
act("point")
tell(T("ماذا حَدَثَ أَوَّلًا؟ ثُمَّ ماذا؟","What happened first? Then next?"))
guideWith(first=>{if(first)return show(E[0],F[0])
tell(T("ماذا حَدَثَ أَوَّلًا؟ ثُمَّ ماذا؟","What happened first? Then next?"))
show(F[n0])},1600)})},pairs(){const A=shuffle(L.pairs),rounds=A.length>=4?[A.slice(0,2),slips===0&&A.length>=6?A.slice(2,6):shuffle(A).slice(0,3)]:[A.slice(0,3)]
setLamps(rounds.flat().length)
let ri=0
const back=`<span class="bk"><i>${lamp.replace('class="kg-g"','fill="#F2C14E"')}</i></span>`;(function round(){const C=rounds[ri++]
if(!C)return done()
let first=null,found=0,busy=false
const g=grid(C.length===2?"two":C.length===4?"c4":"six")
const all=shuffle(C.concat(C)).map((c,n)=>{const b0=tile(g,`<span class="kgp-fl">${back}<span class="ft">${imgs(c.p)}</span></span>`,b=>{if(busy||b.classList.contains("ok")||first&&first.b===b)return
b.classList.add("up")
fx.flip()
tell(c.n[k])
if(!first){first={b,c}
return}const a=first
first=null
busy=true
if(a.c===c)later(()=>{busy=false
a.b.classList.add("ok")
good(b);[b,a.b].forEach(z=>word(z.querySelector(".ft"),c.n[k]))
if(++found===C.length){help=null
later(()=>swap(round),1700)}},420)
else{streak=0
slips+=.25
later(()=>{a.b.classList.remove("up")
b.classList.remove("up")
fx.flip()
busy=false},1400)}},n)
b0.classList.add("fl")
b0.setAttribute("aria-label",T("بطاقة","Card")+" "+(n+1))
b0._c=c
return b0})
act("point")
tell(T("اِبْحَثْ عَنِ الْمُتَشابِهَيْنِ","Find the two the same"))
guideWith(firstTime=>{const z=all.filter(b=>!b.classList.contains("up"))
if(z.length)show(z[0],...firstTime?[]:[z[z.length-1]])},ri===1?1500:0)})()},sort(){const S=L.sort,R=shuffle(S.i).slice(0,8)
setLamps(R.length)
let i=0,busy=true,miss=0,it=null
stage.innerHTML=`<div class="kgp-now"><div class="kgp-item gone"></div></div><div class="kgp-bins"></div>`
const now=stage.firstChild,bins=stage.lastChild
const els=S.b.map((x,j)=>{const b=document.createElement("button")
b.type="button"
b.className="kgp-bin"
b.setAttribute("aria-label",x.n[k])
b.innerHTML=`<span class="kgp-in"></span>${basket}<span class="kgp-tag${x.t&&x.t.length>2?" wide":""}">${face1(x)}</span>`
b.onclick=()=>put(j,b)
bins.append(b)
return b})
function next(){if(i===R.length)return done()
busy=false
miss=0
els.forEach(b=>b.classList.remove("ok","no","tip"))
now.innerHTML=`<div class="kgp-item" tabindex="0"><img alt="" draggable="false" src="${R[i].p}"></div>`
it=now.firstChild
tell(R[i].n[k])
drag(it,{can:()=>!busy,over:(e,paint)=>{const j=e?hit(els,e,20):-1
els.forEach((b,n)=>b.classList.toggle("over",!!paint&&n===j))
return j},drop:j=>{const ok=j===R[i].b
put(j,els[j])
return ok},tap:()=>tell(R[i].n[k])})
const x=R[i]
guideWith(first=>{if(R[i]!==x||busy)return
if(!first)tell(x.n[k])
show(it,els[x.b])},i===0?1500:0)}function put(j,b){if(busy)return
const x=R[i]
if(j!==x.b){bad(b)
tell(S.b[j].n[k])
if(++miss>=2)els[x.b].classList.add("tip")
later(()=>{if(!busy&&R[i]===x)tell(x.n[k])},1700)
return}busy=true
help=null
it.classList.add("gone")
b.querySelector(".kgp-in").insertAdjacentHTML("beforeend",`<img alt="" src="${x.p}">`)
fx.place()
good(b)
tell(S.b[j].n[k])
i++
later(next,1700)}act("point")
tell(S.q[k])
let intro=true
const begin=()=>{if(!intro)return
intro=false
els.forEach(b=>b.classList.remove("tip"))
next()}
S.b.forEach((x,j)=>later(()=>{if(!intro)return
els[j].classList.add("tip")
tell(x.n[k])
later(()=>intro&&els[j].classList.remove("tip"),1100)},2e3+j*1400))
bins.addEventListener("pointerdown",begin,true)
later(begin,2e3+S.b.length*1400)},shade(){const A=shuffle(L.shade),rounds=[A.slice(0,3)].concat(A.length>=6?[A.slice(3,7)]:A.length>=4?[shuffle(A).slice(0,4)]:[])
setLamps(rounds.flat().length)
let ri=0
const q=()=>tell(T("صِلْ كُلَّ صورَةٍ بِما يُناسِبُها","Join the pictures that go together"));(function round(){const C=rounds[ri++]
if(!C)return done()
let left=C.length,sel=null
const n4=C.length>3?" r4":""
const X=shuffle(C)
let Y=shuffle(C)
if(Y.every((c,i)=>c===X[i]))Y.push(Y.shift())
stage.innerHTML=`<div class="kgp-row${n4}">${X.map(c=>`<div class="kgp-slot">${imgs(c.p)}</div>`).join("")}</div><div class="kgp-row${n4}"></div>`
const S=[...stage.querySelectorAll(".kgp-slot")],tray=stage.lastElementChild
const place=(c,el,j)=>{if(S[j].classList.contains("ok"))return false
if(X[j]!==c){bad(S[j])
tell(c.n[k])
el._miss=(el._miss||0)+1
if(el._miss>=2)S[X.indexOf(c)].classList.add("tip")
return false}el.classList.add("gone")
fx.place()
good(S[j])
tell(c.n[k])
if(sel)sel.classList.remove("sel")
sel=null
if(--left===0){help=null
later(()=>swap(round),1700)}return true}
const P=Y.map((c,i)=>{const el=document.createElement("button")
el.type="button"
el.className="kgp-pc sq"
el.style.animationDelay=i*.08+"s"
el.setAttribute("aria-label",c.n[k])
el.innerHTML=imgs(c.p)
el._c=c
tray.append(el)
drag(el,{can:()=>!el.classList.contains("gone"),start:()=>tell(c.n[k]),over:(e,paint)=>{const j=e?hit(S,e):-1
S.forEach((s,n)=>s.classList.toggle("over",!!paint&&n===j&&!s.classList.contains("ok")))
return j},drop:j=>place(c,el,j),tap:()=>{const was=sel
if(sel)sel.classList.remove("sel")
sel=was===el?null:el
if(sel)sel.classList.add("sel")}})
return el})
S.forEach((s,j)=>s.onclick=()=>{if(sel)place(sel._c,sel,j)
else if(s.classList.contains("ok"))tell(X[j].n[k])})
act("point")
q()
guideWith(first=>{const el=P.find(e=>!e.classList.contains("gone"))
if(!el)return
if(!first)q()
show(el,S[X.indexOf(el._c)])},ri===1?1500:0)})()},puz(){const A=shuffle(L.puz).slice(0,2),sizes=[[2,2],[3,2]]
setLamps(2,10)
let ri=0
const name=()=>tell(T("رَكِّبِ الصّورَةَ","Build the picture"));(function round(){const c=A[ri]
if(!c)return done()
const[cols,rows]=sizes[ri++],uid="kj"+ ++uids,tall=box.clientHeight>box.clientWidth,cs=getComputedStyle(stage),room=stage.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),b=Math.min(box.clientHeight*(tall?.4:.66),room*(tall?.8:.46),520)
const J=[]
for(let r=0;r<rows;r++)for(let q=0;q<cols;q++)J.push(jig(q,r,cols,rows,uid))
const pw=b/cols,ph=b/rows,high=stage.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom),sc=Math.min(1,tall?Math.min((room-10)/(pw*cols*1.34),(high-b-40)/(ph*2.5)):Math.min((room-b-60)/(pw*2.4),high/(ph*(J.length/2)*1.32)))
const w=stage2(`<div class="kgp-puz"><div class="kgp-board" style="--b:${b}px"><img alt="" src="${c.p}">${J.map(p=>`<span class="kgp-hole" style="left:${p.x}%;top:${p.y}%;width:${p.w}%;height:${p.h}%"></span>`).join("")}</div><div class="kgp-tray${J.length===6?" t6":""}"></div></div>`),board=w.firstChild,tray=w.lastChild,H=[...board.querySelectorAll(".kgp-hole")]
let left=J.length,sel=null
tray.style.gap=Math.round(pw*sc*.28)+"px"
const place=(i,el,j)=>{if(H[j]._ok)return false
if(i!==j){slips+=.5
streak=0
fx.no()
el._miss=(el._miss||0)+1
if(el._miss>=2)H[i].classList.add("tip")
return false}H[i]._ok=true
H[i].classList.remove("tip")
const p=J[i]
board.insertAdjacentHTML("beforeend",`<span class="kgp-set" style="left:${p.x}%;top:${p.y}%;width:${p.w}%;height:${p.h}%">${p.svg(c.p)}</span>`)
el.classList.add("gone")
if(sel)sel.classList.remove("sel")
sel=null
fx.place()
fx.good(streak++)
act("thumb")
if(--left===0){help=null
later(()=>{good(board)
tell(c.n[k])
later(()=>swap(round),2300)},350)}return true}
const P=shuffle(J.map((_,i)=>i)).map((i,n)=>{const el=document.createElement("button")
el.type="button"
el.className="kgp-pc jig"
el.style.cssText=`width:${pw*sc}px;height:${ph*sc}px;animation-delay:${n*.07}s`
el.setAttribute("aria-label",T("قطعة","Piece")+" "+(n+1))
el.innerHTML=J[i].svg(c.p).split(uid).join(uid+"t")
el._i=i
tray.append(el)
const near=e=>{const r=board.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height
return x<-.08||y<-.08||x>1.08||y>1.08?-1:Math.min(rows-1,Math.max(0,Math.floor(y*rows)))*cols+Math.min(cols-1,Math.max(0,Math.floor(x*cols)))}
drag(el,{can:()=>!el.classList.contains("gone"),over:e=>e?near(e):-1,drop:j=>place(i,el,j),tap:()=>{const was=sel
if(sel)sel.classList.remove("sel")
sel=was===el?null:el
if(sel)sel.classList.add("sel")}})
return el})
H.forEach((s,j)=>s.onclick=()=>sel&&place(sel._i,sel,j))
act("point")
name()
guideWith(first=>{const el=P.find(e=>!e.classList.contains("gone"))
if(!el)return
if(!first)name()
show(el,H[el._i])},ri===1?1500:0)})()},album(){lamps.remove()
guide.remove()
stage.remove()
const cv=document.createElement("div")
cv.className="kgp-canvas"
box.append(cv)
const S=stickers(o)
let z=1
S.forEach((s,i)=>{const b=document.createElement("button")
b.type="button"
b.className="kgp-stk"
b.setAttribute("aria-label",s.n[k])
b.innerHTML=`<img alt="" draggable="false" src="${s.p}">`
const pos=()=>{b.style.left=s.x+"%"
b.style.top=s.y+"%"}
pos()
cv.append(b)
let on=false
b.onpointerdown=e=>{e.preventDefault()
on=true
b.style.zIndex=++z
b.classList.add("drag")
try{b.setPointerCapture(e.pointerId)}catch(e2){}fx.pick()
tell(s.n[k])}
b.onpointermove=e=>{if(!on)return
const r=cv.getBoundingClientRect()
s.x=Math.max(6,Math.min(94,(e.clientX-r.left)/r.width*100))
s.y=Math.max(9,Math.min(90,(e.clientY-r.top)/r.height*100))
pos()}
b.onpointerup=b.onpointercancel=()=>{if(!on)return
on=false
b.classList.remove("drag")
fx.place()
s.t=Date.now()
mem(o.mem+".stk",S)
push(o)}
b.onkeydown=e=>{const d={ArrowLeft:[-3,0],ArrowRight:[3,0],ArrowUp:[0,-3],ArrowDown:[0,3]}[e.key]
if(!d)return
e.preventDefault()
s.x=Math.max(6,Math.min(94,s.x+d[0]))
s.y=Math.max(9,Math.min(90,s.y+d[1]))
pos()
s.t=Date.now()
mem(o.mem+".stk",S)
push(o)}})}}
fx.open()
if(game==="album")return G.album()
const spoken=game==="pop"?NAMES.listen:NAMES[game]
if(game==="shade"||game==="puz")later(()=>G[game](),500)
else{tell(spoken[k])
later(()=>G[game](),game==="story"?2800:1700)}}const okPic=p=>/^(art|resources\/kg\/art)\/[A-Za-z0-9_/-]{1,80}\.(webp|png)$/.test(p||"")
const synced={}
let pushT=0
const sync=async o=>{const f=window.HiraKGStore
if(!f||!o.pid)return
const K=o.mem,sent=JSON.stringify([mem(K+".stk"),mem(K+".done")])
const r=await f(o.pid,mem(K+".stk")||[],mem(K+".done")||{}).catch(()=>null)
if(!r)return
synced[K]=1
if(JSON.stringify([mem(K+".stk"),mem(K+".done")])!==sent)return push(o)
if(Array.isArray(r.stickers))mem(K+".stk",r.stickers.filter(x=>okPic(x.p)&&Array.isArray(x.n)))
if(r.done)mem(K+".done",r.done)}
const push=o=>{if(!window.HiraKGStore||!o.pid)return
clearTimeout(pushT)
pushT=setTimeout(()=>sync(o),document.querySelector(".kgp-canvas")?6e3:1500)}
const stickers=o=>mem(o.mem+".stk")||[]
const newSticker=(o,L)=>{const own=new Set(stickers(o).map(s=>s.p))
if(own.size>=40)return null
return shuffle((L.puz||[]).concat((L.shade||[]).filter(c=>/icons-v/.test(c.p)))).find(c=>!own.has(c.p))||null}
const keepSticker=(o,c)=>{const S=stickers(o),n=S.length
S.push({p:c.p,n:c.n,x:12+n*37%76,y:22+n*23%58,t:Date.now()})
mem(o.mem+".stk",S)
push(o)}
function preview(g,L){const c=x=>`<span class="c">${face1(x)}</span>`,P=(L.pairs||[]).length?L.pairs:L.sort?L.sort.i:L.listen[0].o
if(g==="listen")return`<span class="ic">${ICON.listen}</span>${L.listen[0].o.filter(x=>!isLead(x.p)).concat(P).slice(0,2).map(c).join("")}`
if(g==="pop")return L.listen[L.pop[0]].o.concat(P).slice(0,3).map(x=>`<span class="b">${face1(x)}</span>`).join("")
if(g==="shade")return`<span class="c">${imgs(L.shade[0].p)}</span><span class="ln"></span><span class="c sh">${imgs(L.shade[0].p)}</span>`
if(g==="puz"){const u="kp"+ ++uids
return`<span class="pz">${[0,1,2,3].map(n=>{const p=jig(n%2,n>>1,2,2,u)
return`<span style="position:absolute;left:${p.x}%;top:${p.y}%;width:50%;height:50%;${n===1?"transform:translate(14px,-7px) rotate(12deg)":""}">${p.svg(L.puz[0].p)}</span>`}).join("")}</span>`}if(g==="go")return`${c(L.go.r[0][0])}<span class="ln"></span>${c(L.go.r[0][1])}`
if(g==="sort")return`<span class="bk"><img alt="" src="${L.sort.i[0].p}">${basket}</span>`
if(g==="story")return L.story.slice(0,3).map(x=>`<span class="c"><img alt="" src="${x.p[x.p.length-1]}"></span>`).join("")
return`${c(P[0])}<span class="c flip"><i>${lamp.replace('class="kg-g"','fill="#F2C14E"')}</i></span>${c(P[0])}`}function mix(Ls){const seen=new Set,pick=g=>{const a=shuffle(Ls.filter(x=>x[g]&&(x[g].length||x[g].b)))
return a[0]&&a[0][g]},listen=[],pop=[]
Ls.forEach(x=>shuffle((x.listen||[]).map((r,i)=>[r,(x.pop||[]).includes(i)])).slice(0,3).forEach(([r,p])=>{if(p)pop.push(listen.length)
listen.push(r)}))
return{listen,pop:pop.length>=3?pop:null,pairs:Ls.flatMap(x=>x.pairs||[]).filter(c=>!seen.has(c.p)&&seen.add(c.p)),story:pick("story"),sort:pick("sort"),shade:pick("shade"),puz:shuffle(Ls.flatMap(x=>x.puz||[])).slice(0,8),go:shuffle(Ls.filter(x=>x.go)).map(x=>x.go)[0]}}async function strip(host,o){const at=(o.codes||[o.code]).map(keyOf).filter(Boolean)
if(!at.length)return false
let d
try{d=await load(at[0].sub)}catch(e){return false}const Ls=at.map(x=>d[x.key]).filter(Boolean),L=o.codes?Ls.length&&mix(Ls):Ls[0]
if(!L||!host.isConnected)return false
if(!document.getElementById("kgpCss")){const s=document.createElement("style")
s.id="kgpCss"
s.textContent=CSS
document.head.append(s)}const games=ORDER.filter(g=>has(L,g))
if(!games.length)return false
const k=o.en?1:0,sub=at[0].sub||"ie"
o={...o,sub,id:(at[0].sub||"ie")+at.map(x=>x.key).join(),mem:"hiraa.kgp."+(o.pid||"guest")}
if(!synced[o.mem]){await Promise.race([sync(o),new Promise(z=>setTimeout(z,1500))])
if(!host.isConnected)return false}const did=((mem(o.mem+".done")||{})[o.id]||[]).filter(g=>games.includes(g)),n=stickers(o).length
host.innerHTML=`<div class="kgp" dir="${o.en?"ltr":"rtl"}"><div class="kgp-hero">${scene(sub)}<div class="kgp-duo"><img alt="" src="art/salem/pose-welcome.webp"><img alt="" src="art/salama/pose-welcome.webp"></div><button type="button" class="kgp-play" aria-label="${o.en?"Play all the games":"العب الألعاب كلها"}">${ICON.play}</button><div class="kgp-path" role="img" aria-label="${did.length} / ${games.length}">${games.map(g=>`<i class="${did.includes(g)?"lit":""}">${lamp}</i>`).join("")}</div>${n?`<button type="button" class="kgp-alb" aria-label="${SHORT.album[k]}">${ICON.album}<b>${n}</b></button>`:""}</div>\n      <div class="kgp-menu">${games.map(g=>`<button type="button" class="kgp-pick ${g}" data-kg="${g}">${did.includes(g)?`<span class="dn">${lamp}</span>`:""}<span class="pv">${preview(g,L)}</span><b>${SHORT[g][k]}</b></button>`).join("")}</div></div>`
host.querySelectorAll("[data-kg]").forEach(b=>b.onclick=()=>open(o,L,b.dataset.kg))
host.querySelector(".kgp-play").onclick=()=>{const q=games.filter(g=>!did.includes(g)),a=q.length?q:games
open(o,L,a[0],a.slice(1))}
const al=host.querySelector(".kgp-alb")
if(al)al.onclick=()=>open(o,L,"album")
return true}window.addEventListener("hashchange",()=>{run++
stop()
document.querySelectorAll(".kgp-dlg").forEach(d=>d.remove())})
return{strip,keyOf}}()