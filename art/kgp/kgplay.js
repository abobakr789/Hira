window.HiraKG=function(){const V="5"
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
const star=svg('<path d="m24 5 5.5 12 13 1.500-9.700 8.800 2.700 13L24 33.700 12.500 40.300l2.700-13L5.500 18.500l13-1.500z" fill="#F2C14E"/>')
const ICON={listen:svg('<path d="M14 20a10 10 0 1 1 20 0c0 8-8 9-8 15a6 6 0 0 1-11 3" fill="#F4CFA3"/><path d="M20 21a4 5 0 0 1 8 0"/><path d="M39 12q4 7 0 14"/>'),story:svg('<rect x="3" y="12" width="12" height="17" rx="3" fill="#A8C686"/><rect x="18" y="12" width="12" height="17" rx="3" fill="#F2C14E"/><rect x="33" y="12" width="12" height="17" rx="3" fill="#D9925B"/><path d="M38 38H10m4-4-4 4 4 4"/>'),pairs:svg('<rect x="5" y="10" width="17" height="27" rx="4" fill="#1F6F68"/><rect x="26" y="10" width="17" height="27" rx="4" fill="#fff"/><circle cx="34.500" cy="23.500" r="5" fill="#F2C14E"/>'),sort:svg('<path d="M4 25h18l-3 15H7z" fill="#D9925B"/><path d="M26 25h18l-3 15H29z" fill="#A8C686"/><circle cx="13" cy="14" r="6" fill="#F2C14E"/><rect x="29" y="8" width="12" height="12" rx="3" fill="#1F6F68"/>'),go:svg('<rect x="3" y="7" width="13" height="13" rx="4" fill="#F2C14E"/><rect x="3" y="28" width="13" height="13" rx="4" fill="#A8C686"/><rect x="32" y="7" width="13" height="13" rx="4" fill="#A8C686"/><rect x="32" y="28" width="13" height="13" rx="4" fill="#F2C14E"/><path d="M16 14l16 20M16 34l16-20"/>'),full:svg('<path d="M8 18V8h10M30 8h10v10M40 30v10H30M18 40H8V30" stroke-width="4"/>'),hear:svg('<path d="M8 19h7l10-9v28l-10-9H8z" fill="#fff"/><path d="M31 17q5 7 0 14M36 12q9 12 0 24"/>'),home:svg('<path d="M7 23 24 8l17 15"/><path d="M12 21v19h24V21" fill="#F7E3B5"/><path d="M21 40V29h6v11"/>'),again:svg('<path d="M38 24a14 14 0 1 1-5-10.700" stroke-width="4"/><path d="M34 5v9h-9" stroke-width="4"/>')}
const NAMES={listen:["اِسْمَعْ وَالْمِسْ","Listen and tap"],story:["اِسْمَعِ الْحِكايَةَ ثُمَّ رَتِّبْها","Listen to the story, then put it in order"],pairs:["اِبْحَثْ عَنِ الْمُتَشابِهَيْنِ","Find the two the same"],sort:["ضَعْ كُلَّ صورَةٍ في سَلَّتِها","Put each picture in its basket"],go:["صِلْ ما يَتَناسَبُ","Join the pairs"]}
const SHORT={listen:["اِسْمَعْ وَالْمِسْ","Listen and tap"],story:["رَتِّبِ الْحِكايَةَ","The story"],pairs:["المُتَشابِهانِ","Find the pair"],sort:["السِّلالُ","Baskets"],go:["صِلْ","Join"]}
const hill=(c,d)=>`<path d="${d}" fill="${c}"/>`
const SCENE={ss:["#A9DDEB","#EAF7F3",`<circle cx="720" cy="190" r="58" fill="#FFD867"/>${hill("#8FC9D2","M0 470V400h90v-70h50v70h60v-120h30l8-30 8 30h30v120h50v-60h70v60h40v-150h26l10-50 10 50h26v150h60v-90h60v90h50v-60h40v-60h50v120h60v-110h60v110h70v-50h60v50h100v-90h60v90h60v70z")}<path d="M0 462h1200v120H0z" fill="#6FBCCB"/><path d="M90 494h120M420 508h150M760 492h130M1010 512h110" stroke="#B9E4EA" stroke-width="7" stroke-linecap="round"/>${hill("#F3D79B","M0 700V560q170-70 380-20t400 0 420-14v174z")}${hill("#E9C27A","M0 700v-70q260-56 560-10t640-30v110z")}<g transform="translate(120 384)"><path d="M30 190q10-80 2-160" stroke="#9A6A3C" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M33 30Q-8 0-46 38-8 22 33 30zM33 30Q74 0 112 38 74 22 33 30zM33 30Q-16 30-28 82-4 42 33 30zM33 30Q82 30 94 82 70 42 33 30zM33 30Q19-6 33-28 47-6 33 30z" fill="#3F8F4F"/><circle cx="27" cy="42" r="7" fill="#C2703A"/><circle cx="41" cy="42" r="7" fill="#C2703A"/></g>`],ie:["#BDE3F7","#F3F8E6",`<g fill="#fff"><ellipse cx="420" cy="180" rx="86" ry="24"/><ellipse cx="460" cy="160" rx="52" ry="27"/><ellipse cx="830" cy="130" rx="86" ry="22"/><ellipse cx="790" cy="112" rx="46" ry="24"/></g>${hill("#A9D9B0","M0 700V500q220-90 470-30t730-20v250z")}<g transform="translate(940 312)" fill="#fff" stroke="#7FB391" stroke-width="4" stroke-linejoin="round"><path d="M10 160V92h130v68z"/><path d="M26 92q0-56 49-74 49 18 49 74z"/><path d="M75 18V4"/><path d="M154 160V38l12-26 12 26v122z"/><path d="M58 160v-34q17-24 34 0v34z" fill="#7FB391"/></g>${hill("#7CC08A","M0 700v-120q300-70 640-20t560-24v164z")}${hill("#5FAE72","M0 700v-46q320-40 640 0t560-14v60z")}<g fill="#F49AB0"><circle cx="410" cy="640" r="9"/><circle cx="560" cy="612" r="8"/><circle cx="960" cy="622" r="9"/><circle cx="180" cy="626" r="8"/></g><g fill="#FFD867"><circle cx="480" cy="622" r="8"/><circle cx="720" cy="640" r="9"/><circle cx="300" cy="604" r="8"/></g>`],ar:["#FFDDB5","#FFF6E0",`<circle cx="440" cy="190" r="56" fill="#FFC94D"/><g fill="#fff"><ellipse cx="780" cy="150" rx="92" ry="25"/><ellipse cx="736" cy="130" rx="50" ry="26"/></g>${hill("#B9DDA2","M0 700V500q260-90 600-26t600-24v250z")}<g transform="translate(960 384)" stroke="#2B2A26" stroke-width="4" stroke-linejoin="round"><path d="M0 100V16q46-24 80 6 34-30 80-6v84q-46-22-80 6-34-28-80-6z" fill="#fff"/><path d="M80 22v84" fill="none"/><path d="M18 40q26-10 46 4M18 60q26-10 46 4M96 44q20-14 46-4M96 64q20-14 46-4" fill="none" stroke="#1F6F68"/></g><g transform="translate(110 330) rotate(-8)" stroke="#2B2A26" stroke-width="4" stroke-linejoin="round"><path d="M0 150V40L20 0l20 40v110z" fill="#F2C14E"/><path d="M12 16L20 0l8 16z" fill="#2B2A26"/><path d="M0 130h40v24H0z" fill="#E2829A"/></g>${hill("#93CB7D","M0 700v-130q320-60 660-12t540-24v166z")}${hill("#77B765","M0 700v-50q340-40 660-6t540-12v68z")}`]}
const scene=sub=>{const[a,b,c]=SCENE[sub]||SCENE.ie
return`<svg class="kgp-scene" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMax slice" aria-hidden="true" style="background:linear-gradient(${a},${b})">${c}</svg>`}
const basket=`<svg class="kgp-bsk" viewBox="0 0 200 116" preserveAspectRatio="none" aria-hidden="true"><path d="M12 22h176l-20 84q-2 8-12 8H44q-10 0-12-8z" fill="#E0A25F" stroke="#2B2A26" stroke-width="4"/><path d="M20 48h160M26 74h148M33 98h134" stroke="#B87A3C" stroke-width="5"/><path d="M52 26l8 86M84 26l4 86M116 26l-4 86M148 26l-8 86" stroke="#C98C49" stroke-width="5"/><rect x="4" y="8" width="192" height="22" rx="11" fill="#F0BC7C" stroke="#2B2A26" stroke-width="4"/></svg>`
const CSS=`\n.kgp{font-family:Qomra,sans-serif;color:#2B2A26;text-align:center;margin:0 0 16px;position:relative}\n.kgp button{font-family:Qomra,sans-serif;color:#2B2A26;cursor:pointer;-webkit-tap-highlight-color:transparent}\n.arc-menu:has(.kgp) .arc-card:disabled{display:none}\n.kgp svg{display:block}\n.kgp-scene{position:absolute;inset:0;width:100%;height:100%;border-radius:inherit}\n/* قائمة الألعاب: كل بطاقة فيها صور من الدرس نفسه */\n.kgp-menu{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:16px}\n.kgp-pick{position:relative;overflow:hidden;background:#fff;border:3px solid #2B2A26;border-radius:26px;padding:0;box-shadow:0 6px 0 #2B2A26;transition:transform .15s}\n.kgp-pick:hover{transform:translateY(-3px)}.kgp-pick:active{transform:translateY(5px);box-shadow:0 1px 0 #2B2A26}\n.kgp-pick .pv{display:flex;align-items:center;justify-content:center;gap:6px;height:128px;padding:8px;position:relative}\n.kgp-pick .pv img{width:70px;height:70px;object-fit:contain}.kgp-pick .pv .c{background:#fff;border:2.5px solid #2B2A26;border-radius:16px;padding:5px;display:flex;flex:none;line-height:0}.kgp-pick .pv .c img{width:42px;height:42px}\n.kgp-pick .pv .c .kgp-gl{font-size:28px;line-height:42px;width:42px}.kgp-pick .pv .ln{width:26px;border-top:5px dotted #2B2A26}.kgp-pick .pv .ic svg{width:50px;height:50px}\n.kgp-pick .pv .bk{position:relative;width:104px;height:96px}.kgp-pick .pv .bk img{position:absolute;left:22px;top:0;width:60px;height:60px}.kgp-pick .pv .bk .kgp-bsk{position:absolute;left:0;bottom:0;width:104px;height:56px}\n.kgp-pick .pv .flip{background:#1F6F68}.kgp-pick .pv .flip i{width:42px;height:42px;display:grid;place-items:center}.kgp-pick .pv .flip svg{height:36px}\n.kgp-pick b{display:block;font-weight:800;font-size:1.3rem;padding:8px 6px 10px;background:#fff;border-top:3px solid #2B2A26}\n.kgp-pick.listen .pv{background:#BFE6EF}.kgp-pick.go .pv{background:#FFD9C7}.kgp-pick.sort .pv{background:#CDE8BC}.kgp-pick.story .pv{background:#FFE7A3}.kgp-pick.pairs .pv{background:#E5D6F2}\n/* شاشة اللعب */\n.kgp-game{scroll-margin-top:130px;border:3px solid #2B2A26;border-radius:28px;padding:14px 14px 0;overflow:hidden;min-height:560px;display:flex;flex-direction:column;isolation:isolate;touch-action:pan-y;user-select:none;-webkit-user-select:none}\n.kgp-game>*{position:relative}.kgp-game>.kgp-scene{position:absolute;z-index:-1;border-radius:0}\n.kgp-game:fullscreen{border:0;border-radius:0;height:100vh;width:100vw}\n.kgp-bar{display:flex;align-items:center;gap:10px}.kgp-bar .sp{flex:1}\n.kgp-round{width:64px;height:64px;flex:none;border-radius:50%;border:3px solid #2B2A26;background:#F2C14E;display:grid;place-items:center;padding:0;box-shadow:0 4px 0 #2B2A26}.kgp-round:active{transform:translateY(3px);box-shadow:0 1px 0 #2B2A26}.kgp-round.w{background:#fff}.kgp-round svg{width:36px;height:36px}\n.kgp-round.on{animation:kgp-talk .5s ease-in-out infinite alternate}\n.kgp-lamps{display:flex;gap:5px;justify-content:center;background:#fffd;border:3px solid #2B2A26;border-radius:22px;padding:6px 14px}.kgp-lamps i{width:26px;height:35px}.kgp-lamps .kg-g{fill:#EFEAE0;transition:fill .3s}.kgp-lamps .lit{animation:kgp-pop .6s}.kgp-lamps .lit .kg-g{fill:#FFC52E}\n.kgp-stage{flex:1;display:flex;flex-direction:column;justify-content:center;padding:14px 0 6px;position:relative;z-index:2}\n.kgp-grid{display:grid;gap:18px;margin:0 auto;width:100%;max-width:660px;grid-template-columns:repeat(3,1fr)}.kgp-grid.two{grid-template-columns:1fr 1fr;max-width:470px}\n.kgp .kgp-tile{aspect-ratio:1;min-width:0;background:#fff;border:3px solid #2B2A26;border-radius:28px;display:flex;align-items:center;justify-content:center;gap:4px;padding:10px;position:relative;box-shadow:0 7px 0 #2B2A26;animation:kgp-in .4s cubic-bezier(.3,1.5,.6,1) both;transition:transform .14s,opacity .3s,filter .3s}\n.kgp-tile:hover{transform:translateY(-3px)}.kgp-tile:active{transform:translateY(5px);box-shadow:0 2px 0 #2B2A26}.kgp-tile img{max-width:100%;max-height:100%;min-width:0;min-height:0;flex:1 1 0;width:0;height:100%;object-fit:contain;pointer-events:none;border-radius:14px}\n.kgp .kgp-tile.ok{background:#E2F5DC;border-color:#2F7D40;box-shadow:0 7px 0 #2F7D40;animation:kgp-pop .6s}.kgp .kgp-tile.no{animation:kgp-shake .45s}.kgp .kgp-tile.out{opacity:.35;filter:grayscale(.8);pointer-events:none}.kgp .kgp-tile.tip{animation:kgp-tip .9s ease-in-out infinite}\n.kgp-word{position:absolute;inset-inline:-3px;bottom:-3px;background:#2F7D40;color:#fff;font-weight:800;font-size:clamp(15px,2.6vw,24px);line-height:1.5;padding:2px 6px 4px;border-radius:0 0 25px 25px;animation:kgp-rise .3s both;pointer-events:none}\n.kgp-word.under{bottom:auto;top:calc(100% + 12px);inset-inline:-8px;border:3px solid #2B2A26;border-radius:16px;padding:4px 6px 6px}\n.kgp-num{position:absolute;top:6px;inset-inline-start:6px;width:42px;height:42px;border-radius:50%;background:#1F6F68;color:#fff;font:800 25px/42px Qomra,sans-serif;font-variant-numeric:lining-nums}\n.kgp-back{position:absolute;inset:7px;border-radius:19px;background:#1F6F68;display:flex;align-items:center;justify-content:center;box-shadow:inset 0 0 0 4px #ffffff55}.kgp-back i{width:42%;aspect-ratio:3/4}\n.kgp-flip{animation:kgp-flip .3s}\n.kgp-gl{font-family:Qomra,sans-serif;font-weight:800;font-size:clamp(44px,11vw,84px);line-height:1.45;pointer-events:none;display:block;text-align:center}\n.kgp-ask{display:block;width:124px;height:124px;object-fit:contain;margin:0 auto 14px;background:#fff;border:3px solid #2B2A26;border-radius:50%;padding:16px;animation:kgp-in .35s both}\n.kgp-guide{height:176px;object-fit:contain;object-position:bottom;align-self:flex-start;margin:-34px 10px -6px;z-index:1;pointer-events:none;transform-origin:bottom}.kgp-guide.hop{animation:kgp-jump .5s ease-in-out 2}\n/* السلال */\n.kgp-item{width:150px;height:150px;margin:0 auto 10px;background:#fff;border:3px solid #2B2A26;border-radius:28px;padding:12px;display:grid;place-items:center;box-shadow:0 7px 0 #2B2A26;cursor:grab;touch-action:none;animation:kgp-in .4s cubic-bezier(.3,1.5,.6,1) both;z-index:5;position:relative}.kgp-item img{width:100%;height:100%;object-fit:contain;pointer-events:none;border-radius:12px}.kgp-item.drag{cursor:grabbing;animation:none;transition:none}.kgp-item.home{animation:none;transition:transform .3s}.kgp-item.gone{visibility:hidden}\n.kgp-bins{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:16px;max-width:720px;width:100%;margin:0 auto}\n.kgp .kgp-bin{min-width:0;height:206px;background:none;border:0;padding:0;position:relative}.kgp-bin .kgp-bsk{position:absolute;inset:auto 0 0;width:100%;height:136px;filter:drop-shadow(0 5px 0 #0002)}\n.kgp-tag{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);width:84px;height:84px;background:#fff;border:3px solid #2B2A26;border-radius:20px;padding:7px;display:grid;place-items:center;pointer-events:none}.kgp-tag img{position:absolute;inset:7px;width:calc(100% - 14px);height:calc(100% - 14px);object-fit:contain;border-radius:8px}.kgp-tag .kgp-gl{font-size:40px;line-height:64px;white-space:nowrap}.kgp-tag.wide{width:auto;min-width:84px;padding:7px 12px}.kgp-tag.wide .kgp-gl{font-size:28px}\n.kgp-in{position:absolute;inset:10px 8% auto;display:flex;justify-content:center;pointer-events:none}.kgp-in img{width:64px;height:74px;object-fit:contain;margin:0 -7px;animation:kgp-drop .4s both}\n.kgp .kgp-bin.ok{animation:kgp-pop .6s}.kgp .kgp-bin.no{animation:kgp-shake .45s}.kgp .kgp-bin.over,.kgp .kgp-bin.tip{animation:kgp-tip .7s ease-in-out infinite}\n/* صل */\n.kgp-go{display:grid;grid-template-columns:1fr 1fr;column-gap:clamp(70px,24vw,250px);row-gap:12px;width:100%;max-width:640px;margin:0 auto;position:relative}.kgp-go>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}\n.kgp .kgp-go .kgp-tile{aspect-ratio:auto;height:clamp(84px,14vh,116px);touch-action:none;border-radius:24px;padding:8px;z-index:1}.kgp-go .kgp-gl{font-size:46px;line-height:1.3}.kgp-go .kgp-tile.sel{background:#FFF0B8;transform:scale(1.05)}\n.kgp-go .kgp-tile.ok{animation:kgp-pop .6s}.kgp-go line{stroke-width:9;stroke-linecap:round}\n.kgp-spark{position:absolute;width:28px;height:28px;left:50%;top:50%;margin:-14px;pointer-events:none;animation:kgp-spark .8s ease-out forwards;z-index:6}\n.kgp-fly{position:absolute;width:44px;height:44px;margin:-22px;z-index:9;pointer-events:none;transition:transform .65s cubic-bezier(.4,-.3,.6,1),opacity .2s .55s}\n.kgp-bit{position:absolute;top:-20px;width:12px;height:18px;border-radius:3px;animation:kgp-fall linear forwards;z-index:8;pointer-events:none}\n.kgp-end{display:flex;flex-direction:column;align-items:center}.kgp-end .kgp-duo{display:flex;align-items:flex-end;gap:6px}.kgp-end .kgp-duo img{height:230px;animation:kgp-jump .8s ease-in-out infinite}.kgp-end .kgp-duo img+img{animation-delay:.4s}\n.kgp-stars{display:flex;justify-content:center;gap:10px;margin-bottom:22px}.kgp-stars i{width:78px;height:78px;animation:kgp-in .5s cubic-bezier(.3,1.7,.6,1) both}.kgp-stars i:nth-child(2){margin-top:-14px}.kgp-stars .off path{fill:#fff8}\n.kgp-acts{display:flex;justify-content:center;gap:28px;margin:12px 0 4px}.kgp-acts .kgp-round{width:76px;height:76px}\n@media(max-width:700px){.kgp-game{scroll-margin-top:76px}}\n@media(max-width:560px){.kgp-menu{grid-template-columns:1fr 1fr;gap:12px}.kgp-pick .pv{height:104px;gap:5px;padding:8px}.kgp-pick .pv .c img,.kgp-pick .pv .c .kgp-gl,.kgp-pick .pv .flip i{width:40px;height:40px}.kgp-pick .pv .c .kgp-gl{line-height:40px;font-size:26px}.kgp-pick .pv .ln{width:14px}.kgp-pick b{font-size:1.1rem}\n.kgp-game{padding:10px 10px 0;min-height:540px;border-radius:22px}.kgp-round{width:52px;height:52px}.kgp-round svg{width:29px;height:29px}.kgp-bar{gap:6px}.kgp-lamps{padding:4px 7px;gap:2px}.kgp-lamps i{width:18px;height:24px}.kgp-full{display:none}\n.kgp-grid{gap:10px}.kgp .kgp-tile{border-radius:20px;padding:6px;border-width:2.5px}.kgp-word{border-radius:0 0 17px 17px}.kgp-guide{height:118px;margin-top:4px}.kgp-item{width:122px;height:122px}.kgp-bins{gap:6px}.kgp .kgp-bin{height:164px}.kgp-bin .kgp-bsk{height:108px}.kgp-tag{width:62px;height:62px;bottom:12px;padding:5px;border-width:2.5px;border-radius:15px}.kgp-tag .kgp-gl{font-size:30px;line-height:48px}.kgp-tag.wide{min-width:56px;padding:5px 6px}.kgp-tag.wide .kgp-gl{font-size:19px}.kgp-in img{width:46px;height:54px}.kgp-ask{width:104px;height:104px}.kgp-end .kgp-duo img{height:170px}}\n@keyframes kgp-in{from{transform:scale(.4);opacity:0}}@keyframes kgp-pop{40%{transform:scale(1.13)}}@keyframes kgp-rise{from{transform:translateY(60%);opacity:0}}@keyframes kgp-drop{from{transform:translateY(-70px)}}\n@keyframes kgp-shake{20%,60%{transform:translateX(9px) rotate(2deg)}40%,80%{transform:translateX(-9px) rotate(-2deg)}}@keyframes kgp-tip{50%{transform:scale(1.07) translateY(-4px)}}@keyframes kgp-talk{to{transform:scale(1.1)}}\n@keyframes kgp-flip{from{transform:rotateY(90deg)}}@keyframes kgp-jump{50%{transform:translateY(-16px)}}\n@keyframes kgp-spark{to{transform:translate(var(--x),var(--y)) rotate(200deg) scale(.3);opacity:0}}@keyframes kgp-fall{to{transform:translateY(900px) rotate(720deg)}}\n@media(prefers-reduced-motion:reduce){.kgp *{animation:none!important;transition:none!important}}`
const shuffle=a=>{a=a.slice()
for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a}
const face1=x=>x.t?`<span class="kgp-gl" dir="rtl">${x.t}</span>`:imgs(x.p)
const imgs=p=>[].concat(p).map(s=>`<img alt="" draggable="false" src="${s}">`).join("")
const isLead=p=>/\/ss\/(zayed|mbz|mbr)\.webp$/.test(p||"")
function open(o,L,game){const root=o.root,k=o.en?1:0,mine=++run
const T=(a,b)=>o.en?b:a
const alive=()=>mine===run&&root.querySelector(".kgp-game")===box
const later=(f,ms)=>setTimeout(()=>{if(alive())f()},ms)
const buddy=Math.random()<.5?"salem":"salama",pose=(p,b)=>`art/${b||buddy}/pose-${p}.webp`
root.innerHTML=`<div class="kgp kgp-game" dir="${o.en?"ltr":"rtl"}">${scene(o.sub||"ie")}<div class="kgp-bar"><button type="button" class="kgp-round w" data-home aria-label="${T("رجوع","Back")}">${ICON.home}</button><span class="sp"></span><div class="kgp-lamps"></div><span class="sp"></span><button type="button" class="kgp-round w kgp-full" data-full aria-label="${T("ملء الشاشة","Full screen")}">${ICON.full}</button><button type="button" class="kgp-round" data-hear aria-label="${T("أعد الصوت","Say it again")}">${ICON.hear}</button></div><div class="kgp-stage"></div><img class="kgp-guide" alt="" src="${pose("welcome")}"></div>`
const box=root.querySelector(".kgp-game"),stage=box.querySelector(".kgp-stage"),lamps=box.querySelector(".kgp-lamps"),guide=box.querySelector(".kgp-guide"),hear=box.querySelector("[data-hear]")
const tell=(t,f)=>{say(t,f)
hear.classList.add("on")
clearTimeout(tell.t)
tell.t=setTimeout(()=>hear.classList.remove("on"),700+t.length*60)}
const leave=()=>{run++
stop()
if(document.fullscreenElement)document.exitFullscreen()
snd("tick")
o.back()}
box.querySelector("[data-home]").onclick=leave
hear.onclick=()=>tell(said,saidF)
const full=box.querySelector("[data-full]")
if(box.requestFullscreen)full.onclick=()=>document.fullscreenElement?document.exitFullscreen():box.requestFullscreen().catch(()=>{})
else full.remove()
let lit=0,total=0,slips=0
const setLamps=n=>{total=n
lamps.innerHTML=`<i>${lamp}</i>`.repeat(n)}
const at=e=>{const a=e.getBoundingClientRect(),b=box.getBoundingClientRect()
return[a.left+a.width/2-b.left,a.top+a.height/2-b.top]}
const light=from=>{const e=lamps.children[lit++]
if(!e)return
const[x,y]=at(from),[u,v]=at(e),f=document.createElement("i")
f.className="kgp-fly"
f.innerHTML=star
f.style.left=x+"px"
f.style.top=y+"px"
box.append(f)
void f.offsetWidth
f.style.transform=`translate(${u-x}px,${v-y}px) scale(.5) rotate(360deg)`
f.style.opacity=0
later(()=>{f.remove()
e.className="lit"},650)}
let mood
const act=p=>{guide.src=pose(p)
guide.classList.remove("hop")
clearTimeout(mood)
if(p!=="point"){if(p==="cheer"){void guide.offsetWidth
guide.classList.add("hop")}mood=setTimeout(()=>{guide.src=pose("point")
guide.classList.remove("hop")},1700)}}
const spark=b=>{for(let i=0;i<8;i++){const s=document.createElement("i")
s.className="kgp-spark"
s.innerHTML=star
const a=i/8*6.283
s.style.setProperty("--x",Math.cos(a)*95+"px")
s.style.setProperty("--y",Math.sin(a)*95+"px")
b.append(s)
setTimeout(()=>s.remove(),850)}}
const good=(b,lampToo=true)=>{b.classList.remove("tip","no")
b.classList.add("ok")
spark(b)
snd("ok")
if(lampToo)light(b)
act("cheer")}
const bad=b=>{slips++
b.classList.remove("no")
void b.offsetWidth
b.classList.add("no")
snd("no")
act("raise")}
const word=(b,t,c="")=>b.insertAdjacentHTML("beforeend",`<span class="kgp-word${c}" dir="auto">${t}</span>`)
const grid=two=>{stage.innerHTML=`<div class="kgp-grid${two?" two":""}"></div>`
return stage.lastChild}
const tile=(g,html,fn,i)=>{const b=document.createElement("button")
b.type="button"
b.className="kgp-tile"
b.style.animationDelay=i*.09+"s"
b.innerHTML=html
b.onclick=()=>fn(b)
g.append(b)
return b}
function done(){const stars=slips===0?3:slips<=2?2:1,C=["#F2C14E","#1F6F68","#E2829A","#5BA7C9","#7CC08A"]
stage.innerHTML=`<div class="kgp-end"><div class="kgp-stars">${[0,1,2].map(i=>`<i class="${i<stars?"":"off"}" style="animation-delay:${i*.3}s">${star}</i>`).join("")}</div><div class="kgp-duo"><img alt="" src="${pose("cheer","salem")}"><img alt="" src="${pose("cheer","salama")}"></div><div class="kgp-acts"><button type="button" class="kgp-round" data-again aria-label="${T("مرّة أخرى","Again")}">${ICON.again}</button><button type="button" class="kgp-round w" data-menu aria-label="${T("لعبة أخرى","Another game")}">${ICON.home}</button></div><p class="arc-pts" aria-live="polite"></p></div>`
guide.remove()
lamps.querySelectorAll("i").forEach(e=>e.className="lit")
snd("win")
for(let i=0;i<36;i++){const c=document.createElement("i")
c.className="kgp-bit"
c.style.cssText=`left:${Math.random()*100}%;background:${C[i%5]};animation-duration:${2+Math.random()*2}s;animation-delay:${Math.random()*.9}s`
box.append(c)
setTimeout(()=>c.remove(),5200)}tell(T("رائِعٌ! أَنْهَيْتَ اللُّعْبَةَ.","Excellent! You finished."))
stage.querySelector("[data-again]").onclick=()=>{snd("tick")
open(o,L,game)}
stage.querySelector("[data-menu]").onclick=leave
const pts=stage.querySelector(".arc-pts"),max=total,score=Math.max(0,Math.round(total-slips))
if(o.onFinish)Promise.resolve(o.onFinish("kg-"+game,score,max,[])).then(h=>{pts.innerHTML=h||""}).catch(()=>{})}const G={listen(){const R=shuffle(L.listen).slice(0,5).map((r,i)=>{const w=shuffle(r.o.filter(x=>!x.ok))
return{...r,o:r.o.filter(x=>x.ok).concat(i<2&&!isLead(w[0].p)?w.slice(0,1):w)}})
setLamps(R.length)
let i=0;(function next(){if(i===R.length)return done()
const r=R[i],g=grid(r.o.length===2)
let busy=false,miss=0,right
if(r.s)g.insertAdjacentHTML("beforebegin",`<img class="kgp-ask" alt="" src="${r.s}">`)
shuffle(r.o).forEach((x,n)=>{const b0=tile(g,face1(x),b=>{if(busy)return
if(x.ok){busy=true
good(b)
word(b,x.n[k]," under")
tell(x.n[k])
i++
later(next,2300)
return}miss++
tell(x.n[k])
if(isLead(x.p))slips+=.5
else{bad(b)
later(()=>b.classList.add("out"),500)}if(miss>=2||r.o.length===2)later(()=>right.classList.add("tip"),900)
later(()=>{if(!busy)tell(r.q[k],r.a)},1700)},n)
if(x.ok)right=b0})
act("point")
tell(r.q[k],r.a)})()},go(){const used=new Set,P=shuffle(L.go.r).filter(([a,b])=>{const u=a.t||a.p
return!used.has(u)&&!used.has(b.p)&&used.add(u)&&used.add(b.p)}).slice(0,4)
setLamps(P.length)
stage.innerHTML=`<div class="kgp-go"><svg aria-hidden="true"></svg></div>`
const g=stage.firstChild,sv=g.firstChild,A=shuffle(P.map((_,i)=>i)),B=shuffle(P.map((_,i)=>i))
if(P.length>1&&A.every((v,i)=>v===B[i]))B.push(B.shift())
const C=["#E2829A","#5BA7C9","#F2A33A","#7CC08A"],els={}
let sel=null,left=P.length,live=null,drag=false
const mid=e=>{const a=e.getBoundingClientRect(),b=g.getBoundingClientRect()
return[a.left+a.width/2-b.left,a.top+a.height/2-b.top]}
const line=c=>{const l=document.createElementNS("http://www.w3.org/2000/svg","line")
l.setAttribute("stroke",c)
sv.append(l)
return l}
const put=(l,p,q)=>{l.setAttribute("x1",p[0])
l.setAttribute("y1",p[1])
l.setAttribute("x2",q[0])
l.setAttribute("y2",q[1])}
const clear=()=>{if(sel)sel.classList.remove("sel")
sel=null
if(live)live.remove()
live=null}
const join=(a,b)=>{if(a._s===b._s||a._i!==b._i){if(a._s!==b._s){bad(b)
tell(b._x.n[k])}clear()
return}clear()
const l=line(C[left%4])
put(l,mid(a),mid(b))
a.classList.add("ok")
good(b)
tell(a._x.n[k])
later(()=>tell(b._x.n[k]),1300)
if(--left===0)later(done,3300)}
const start=b=>{sel=b
b.classList.add("sel")
snd("tick")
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
drag=true
try{b.setPointerCapture(e.pointerId)}catch(e2){}}
b.onpointermove=e=>{if(!drag||sel!==b)return
const q=g.getBoundingClientRect(),to=[e.clientX-q.left,e.clientY-q.top],m=mid(b)
if(Math.hypot(to[0]-m[0],to[1]-m[1])<40)return
if(!live)live=line("#2B2A26")
put(live,m,to)}
b.onpointerup=e=>{drag=false
if(!live)return
const t=[...g.querySelectorAll(".kgp-tile")].find(z=>{const c=z.getBoundingClientRect()
return e.clientX>c.left-14&&e.clientX<c.right+14&&e.clientY>c.top-6&&e.clientY<c.bottom+6})
if(t&&t!==b&&!t.classList.contains("ok"))join(b,t)
else clear()}
b.onpointercancel=()=>{drag=false
clear()}
b.onkeydown=e=>{if(e.key!=="Enter"&&e.key!==" ")return
e.preventDefault()
if(b.classList.contains("ok"))return
if(sel&&sel!==b)join(sel,b)
else if(!sel)start(b)}}act("point")
tell(L.go.q[k])},story(){const P=L.story
setLamps(P.length)
const g=grid(false),shown=P.map(x=>tile(g,imgs(x.p),()=>{},0))
shown.forEach(b=>{b.style.animation="none"
b.style.opacity=0})
guide.src=pose("book")
P.forEach((x,i)=>later(()=>{shown[i].style.opacity=1
shown[i].classList.add("kgp-flip")
shown[i].style.animation=""
tell(x.n[k])},i*3e3+200))
later(()=>{const g2=grid(false)
let at0=0,m=shuffle(P.map((x,i)=>i))
if(m.every((v,i)=>v===i))m.reverse()
const E=[]
m.forEach((i,n)=>{E[i]=tile(g2,imgs(P[i].p),b=>{if(b.classList.contains("ok"))return
if(i!==at0){bad(b)
tell(T("حاوِلْ مَرَّةً أُخْرى","Try again"))
E[at0].classList.add("tip")
return}at0++
good(b)
b.insertAdjacentHTML("beforeend",`<span class="kgp-num">${at0}</span>`)
tell(P[i].n[k])
if(at0===P.length)later(done,2800)},n)})
act("point")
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
word(b,c.n[k])
word(a.b,c.n[k])
if(++found===C.length)later(done,2e3)}else{busy=true
slips+=.25
later(()=>{flip(a.b,back)
flip(b,back)
busy=false},1400)}},n))
act("point")
tell(T("اِبْحَثْ عَنِ الْمُتَشابِهَيْنِ","Find the two the same"))},sort(){const S=L.sort,R=shuffle(S.i).slice(0,8)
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
const over=e=>els.findIndex(b=>{const c=b.getBoundingClientRect()
return e.clientX>c.left&&e.clientX<c.right&&e.clientY>c.top-20&&e.clientY<c.bottom+20})
function next(){if(i===R.length)return done()
busy=false
miss=0
els.forEach(b=>b.classList.remove("ok","no","tip"))
now.innerHTML=`<div class="kgp-item"><img alt="" draggable="false" src="${R[i].p}"></div>`
it=now.firstChild
tell(R[i].n[k])
let sx,sy,on=false
const el=it
el.onpointerdown=e=>{if(busy)return
e.preventDefault()
on=true
sx=e.clientX
sy=e.clientY
el.className="kgp-item drag"
try{el.setPointerCapture(e.pointerId)}catch(e2){}}
el.onpointermove=e=>{if(!on)return
el.style.transform=`translate(${e.clientX-sx}px,${e.clientY-sy}px) scale(.9) rotate(-4deg)`
const j=over(e)
els.forEach((b,n)=>b.classList.toggle("over",n===j))}
const end=(e,drop)=>{if(!on)return
on=false
els.forEach(b=>b.classList.remove("over"))
const j=drop?over(e):-1
if(j>=0&&j===R[i].b)return put(j,els[j])
el.className="kgp-item home"
el.style.transform=""
if(j>=0)put(j,els[j])
else tell(R[i].n[k])}
el.onpointerup=e=>end(e,true)
el.onpointercancel=e=>end(e,false)}function put(j,b){if(busy)return
const x=R[i]
if(j!==x.b){bad(b)
tell(S.b[j].n[k])
if(++miss>=2)els[x.b].classList.add("tip")
later(()=>{if(!busy&&R[i]===x)tell(x.n[k])},1700)
return}busy=true
it.classList.add("gone")
b.querySelector(".kgp-in").insertAdjacentHTML("beforeend",`<img alt="" src="${x.p}">`)
good(b)
tell(S.b[j].n[k])
i++
later(next,1800)}act("point")
tell(S.q[k])
S.b.forEach((x,j)=>later(()=>{els[j].classList.add("ok")
tell(x.n[k])
later(()=>els[j].classList.remove("ok"),1200)},2400+j*1600))
later(next,2400+S.b.length*1600)}}
tell(NAMES[game][k])
later(()=>{slips=0
G[game]()},game==="story"?2800:1600)
box.scrollIntoView({block:"start",behavior:"smooth"})}function preview(g,L){const c=x=>`<span class="c">${face1(x)}</span>`,P=(L.pairs||[]).length?L.pairs:L.sort?L.sort.i:L.listen[0].o
if(g==="listen")return`<span class="ic">${ICON.listen}</span>${L.listen[0].o.filter(x=>!isLead(x.p)).concat(P).slice(0,2).map(c).join("")}`
if(g==="go")return`${c(L.go.r[0][0])}<span class="ln"></span>${c(L.go.r[0][1])}`
if(g==="sort")return`<span class="bk"><img alt="" src="${L.sort.i[0].p}">${basket}</span>`
if(g==="story")return L.story.slice(0,3).map(x=>`<span class="c"><img alt="" src="${x.p[x.p.length-1]}"></span>`).join("")
return`${c(P[0])}<span class="c flip"><i>${lamp.replace('class="kg-g"','fill="#F2C14E"')}</i></span>${c(P[0])}`}function mix(Ls){const seen=new Set,pick=g=>{const a=shuffle(Ls.filter(x=>x[g]&&(x[g].length||x[g].b)))
return a[0]&&a[0][g]}
return{listen:Ls.flatMap(x=>shuffle(x.listen||[]).slice(0,3)),pairs:Ls.flatMap(x=>x.pairs||[]).filter(c=>!seen.has(c.p)&&seen.add(c.p)),story:pick("story"),sort:pick("sort"),go:shuffle(Ls.filter(x=>x.go)).map(x=>x.go)[0]}}async function strip(host,o){const at=(o.codes||[o.code]).map(keyOf).filter(Boolean)
if(!at.length)return false
let d
try{d=await load(at[0].sub)}catch(e){return false}const Ls=at.map(x=>d[x.key]).filter(Boolean),L=o.codes?Ls.length&&mix(Ls):Ls[0]
if(!L||!host.isConnected)return false
if(!document.getElementById("kgpCss")){const s=document.createElement("style")
s.id="kgpCss"
s.textContent=CSS
document.head.append(s)}const games=["listen","go","sort","story","pairs"].filter(g=>L[g]&&(L[g].length||L[g].b||L[g].r))
if(!games.length)return false
const k=o.en?1:0
host.innerHTML=`<div class="kgp" dir="${o.en?"ltr":"rtl"}"><div class="kgp-menu">${games.map(g=>`<button type="button" class="kgp-pick ${g}" data-kg="${g}"><span class="pv">${preview(g,L)}</span><b>${SHORT[g][k]}</b></button>`).join("")}</div></div>`
host.querySelectorAll("[data-kg]").forEach(b=>b.onclick=()=>{snd("tick")
open({...o,sub:at[0].sub||"ie"},L,b.dataset.kg)})
return true}window.addEventListener("hashchange",()=>{run++
stop()})
return{strip,keyOf}}()