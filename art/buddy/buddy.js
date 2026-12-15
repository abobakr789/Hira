window.hiraaCharacter=value=>{const v=String(value??"").trim().toLowerCase()
if(["male","m","boy","ذكر","ولد"].includes(v))return"salem"
if(["female","f","girl","أنثى","انثى","بنت"].includes(v))return"salama"
return null}
window.mountHiraaBuddy=function(button,forced,{speed=1,year=6,firstVisit=false,assets="./",lang="ar"}={}){const host=document.createElement("span"),root=host.attachShadow({mode:"open"})
host.style.cssText="position:absolute;bottom:0;right:0;width:100%;height:205px;pointer-events:none;overflow:visible"
button.append(host)
const who=window.hiraaCharacter(forced),EN=lang==="en"
const NEUTRAL='<svg style="position:absolute;bottom:8px;right:12px" width="52" height="52" viewBox="0 0 52 52"><circle cx="26" cy="26" r="25" fill="#097d79"/><path fill="white" d="M12 16Q12 13 16 13H36Q40 13 40 17V30Q40 34 36 34H25L17 40V34H16Q12 34 12 30Z"/><path stroke="#097d79" stroke-width="3" d="M18 21H34M18 27H29"/></svg>'
if(!who){root.innerHTML=NEUTRAL
return Object.assign(()=>host.remove(),{play:()=>{}})}const girl=who==="salama",name=girl?"سلامة":"سالم"
root.innerHTML="<style>canvas{position:absolute;bottom:0;right:2px;width:124px;z-index:1;filter:drop-shadow(0 2px 3px #102a4c18)}i{position:absolute;bottom:-21px;border:1px solid #42b9bf;background:radial-gradient(circle at 30% 25%,white 10%,transparent 14%),linear-gradient(130deg,#dff 0%,#52cfdb44 85%);border-radius:50%}b{position:absolute;inset:0;overflow:hidden}span{position:absolute;bottom:140px;"+(EN?"left":"right")+':4px;white-space:nowrap;background:white;color:#08635f;padding:7px 12px;border-radius:14px;box-shadow:0 3px 12px #102a4c20;font:bold 14px Tahoma;line-height:1.4;opacity:0;transition:opacity .2s}span:after{content:"";position:absolute;bottom:-6px;'+(EN?"left":"right")+':26px;border:6px solid transparent;border-top-color:white;border-bottom:0}</style><b><canvas></canvas></b><span dir="auto"></span>'
const ASK=EN?"Ask me about the lesson!":"اسألني عن الدرس!"
const clip=root.querySelector("b"),canvas=root.querySelector("canvas"),tip=root.querySelector("span"),ctx=canvas.getContext("2d"),img=new Image,reduce=matchMedia("(prefers-reduced-motion: reduce)")
const files={}
const url=key=>files[key]||assets+key
const id=girl?"s":"b",W=girl?150:120,H=girl?174:198,rest=girl?0:5
const sheet=new Image,think=new Image,good=new Image
const level=year<=4?0:year<=8?1:2,amount=[1,.82,.56][level]
let active=true,ready=false,queued=firstVisit?"intro":"lesson",mode="idle",frame,timer,blinkTimer,hideTimer,n=rest,eye=0,lean=0,gaze=0,blinkFrame,token=0
const eyes=girl?[[197,179,26,25,199,184,14],[277,160,21,25,272,166,12]]:[[142,108,11,14,146,112,6],[185,106,13,15,186,109,7]]
function face(){for(const[x,y,rx,ry,cx,cy,r]of eyes){ctx.save()
if(gaze){ctx.beginPath()
ctx.ellipse(cx,cy,r+.4,r*1.22,0,0,7)
ctx.clip()
ctx.fillStyle="#fffaf5"
ctx.fillRect(cx-r-1,cy-2*r,r*2+2,4*r)
ctx.drawImage(img,gaze*r*.14,0)}ctx.restore()
if(eye<.01)continue
ctx.save()
ctx.translate(x,y)
ctx.rotate(girl?-.17:-.06)
ctx.beginPath()
ctx.ellipse(0,0,rx+1,ry+1,0,0,7)
ctx.clip()
const skin=ctx.createLinearGradient(0,-ry,0,ry)
skin.addColorStop(0,girl?"#ffcd95":"#ffc784")
skin.addColorStop(1,girl?"#ffcf9c":"#ffca8c")
ctx.fillStyle=skin
ctx.fillRect(-rx-2,-ry-2,rx*2+4,ry*2+4)
let h=1-eye
if(h>.1){ctx.save()
ctx.rotate(girl?.17:.06)
ctx.translate(0,eye*ry*.17)
ctx.scale(1,h)
ctx.drawImage(img,x-rx-1,y-ry-1,2*rx+2,2*ry+2,-rx-1,-ry-1,2*rx+2,2*ry+2)
ctx.restore()}if(h<.25){ctx.strokeStyle="#37221a"
ctx.lineWidth=girl?4:2.1
ctx.lineCap="round"
ctx.beginPath()
ctx.moveTo(-rx*.77,0)
ctx.quadraticCurveTo(0,ry*.55,rx*.77,0)
ctx.stroke()}ctx.restore()}}function paint(){if(!ready||!active)return
const w=canvas.width,h=canvas.height
ctx.clearRect(0,0,w,h)
if(mode==="think"||mode==="good"){const pic=mode==="think"?think:good,ht=h*.96,wd=pic.width*ht/pic.height
ctx.drawImage(pic,(w-wd)/2,h-ht,wd,ht)
return}ctx.save()
const x=girl?226:173,y=girl?259:165
ctx.translate(x,y)
ctx.rotate(lean)
ctx.translate(-x,-y)
ctx.drawImage(img,0,0)
face()
ctx.drawImage(sheet,n%5*W,Math.floor(n/5)*H,W,H,0,0,W,H)
ctx.restore()}function blink(){if(!ready||!active||reduce.matches||document.hidden)return
cancelAnimationFrame(blinkFrame)
let start
function run(t){start??=t
let u=Math.min(1,(t-start)*speed/185)
eye=Math.min(1,Math.sin(u*Math.PI)*1.18)
paint()
if(u<1)blinkFrame=requestAnimationFrame(run)}blinkFrame=requestAnimationFrame(run)}function schedule(){blinkTimer=setTimeout(()=>{if(mode==="idle")blink()
if(active)schedule()},4e3+Math.random()*4e3)}function pop(out=false){for(let j=0;j<[13,8,4][level];j++){const b=document.createElement("i"),s=6+j*7%15,d=(j%2?1:-1)*(6+j%5*3),h=92+j*33%92
b.style.cssText="width:"+s+"px;height:"+s+"px;left:"+(5+j*37%100)+"px"
clip.append(b)
b.animate([{opacity:0,transform:"translateY(0) scale(.35)"},{opacity:.9,offset:.22},{opacity:.8,offset:.88,transform:"translate("+d+"px,-"+h+"px)"},{opacity:0,transform:"translate("+d+"px,-"+(h+6)+"px) scale(1.36)"}],{duration:(out?820:1170+j*23)/speed,delay:j*(out?32:57)/speed,fill:"both"}).onfinish=()=>b.remove()}}function hide(){tip.style.opacity=0}function say(msg){tip.textContent=msg
tip.style.opacity=1
clearTimeout(hideTimer)
hideTimer=setTimeout(hide,2100)}function play(state){if(!active)return
if(!ready){queued=state
return}const rev=++token
cancelAnimationFrame(frame)
cancelAnimationFrame(blinkFrame)
clearTimeout(timer)
hide()
canvas.getAnimations().forEach(a=>a.cancel())
clip.querySelectorAll("i").forEach(b=>b.remove())
mode=state
n=rest
lean=eye=0
canvas.style.opacity="1"
paint()
const motion=!reduce.matches
if(state==="exit"){if(!motion){canvas.style.opacity="0"
return}pop(true)
canvas.animate([{transform:"translateY(0)"},{transform:"translateY(134px)"}],{duration:760/speed,easing:"ease-in-out",fill:"forwards"})
return}if(state==="think"||state==="good"){say(state==="think"?EN?"One moment, thinking…":"لحظة، أفكّر…":EN?"Well done!":girl?"أحسنتِ!":"أحسنتَ!")
if(motion)canvas.animate([{opacity:.35,transform:"translateY(6px)"},{opacity:1,transform:"none"}],{duration:245/speed,easing:"ease-out"})
if(state==="good")timer=setTimeout(()=>play("idle"),2050/speed)
return}if(!motion){mode="idle"
return}if(state==="intro"){pop()
canvas.animate([{transform:"translateY(132px)"},{transform:"translateY(0)"}],{duration:920/speed,delay:230/speed,fill:"backwards",easing:"cubic-bezier(.33,0,.16,1)"}).onfinish=()=>{if(active&&rev===token)wave(true)}
return}if(state==="wave"){wave()
return}mode="idle"
if(state==="lesson")blink()
if(level<2)canvas.animate([{transform:"translateY(0)"},{transform:"translateY(1px)"},{transform:"translateY(0)"}],{duration:4800,easing:"ease-in-out",iterations:Infinity})}function greetWhenStill(k){timer=setTimeout(()=>{if(!active)return
if(still())say(ASK)
else if(k<10)greetWhenStill(k+1)},(k?150:260)/speed)}function wave(greet){mode="wave"
let start
const keys=[[0,rest],[.245,24],[.465,0],[.675,19],[.87,2],[1,rest]]
function step(t){start??=t
const u=Math.min(1,(t-start)*speed/(level===2?1050:1430))
let j=1
while(keys[j][0]<u)j++
let[a,b]=keys[j-1],[c,d]=keys[j]
n=Math.round(rest+amount*(b+(d-b)*(.5-.5*Math.cos(Math.PI*(u-a)/(c-a)))-rest))
lean=.013*amount*Math.sin(u*Math.PI)**2
paint()
if(u<1)frame=requestAnimationFrame(step)
else{play("idle")
if(greet)greetWhenStill(0)}}frame=requestAnimationFrame(step)}const still=()=>ready&&mode==="idle"&&!clip.querySelector("i")&&!canvas.getAnimations().some(a=>a.playState==="running"&&a.effect&&a.effect.getTiming().iterations!==Infinity)
function hover(){if(still())say(ASK)}function move(e){if(mode!=="idle"||reduce.matches||e.pointerType!=="mouse")return
const r=button.getBoundingClientRect()
gaze=Math.max(-1,Math.min(1,2*(e.clientX-r.left)/r.width-1))
paint()}function leave(){gaze=0
paint()
if(mode==="idle")hide()}function tap(){if(!still())return
hover()
if(!reduce.matches)canvas.animate([{translate:"0 0"},{translate:"0 3px"},{translate:"0 0"}],220)}const events={pointerenter:hover,pointermove:move,pointerleave:leave,focus:hover,blur:leave,click:tap}
for(const k in events)button.addEventListener(k,events[k])
function change(){if(ready)play(["good","think","exit"].includes(mode)?mode:"idle")}reduce.addEventListener("change",change)
Promise.all([img,sheet,think,good].map((p,i)=>{p.src=url(id+[".png",".webp","think.webp","good.webp"][i])
return p.decode()})).then(()=>{if(!active)return
canvas.width=img.width
canvas.height=img.height
ready=true
play(queued)
schedule()}).catch(()=>{if(active)root.innerHTML=NEUTRAL})
function dispose(){active=false
clearTimeout(timer)
clearTimeout(hideTimer)
clearTimeout(blinkTimer)
cancelAnimationFrame(frame)
cancelAnimationFrame(blinkFrame)
reduce.removeEventListener("change",change)
for(const k in events)button.removeEventListener(k,events[k])
host.remove()}return Object.assign(dispose,{play})}