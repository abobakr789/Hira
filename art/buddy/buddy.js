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
root.innerHTML=`<style>\nb,div,canvas{position:absolute;bottom:0;right:0;display:block}\nb{inset:0;overflow:hidden}\ndiv{width:124px;height:126px;right:2px;opacity:0}\ncanvas{width:100%;height:100%}\nspan{position:absolute;bottom:136px;${EN?"left":"right"}:4px;white-space:nowrap;background:white;color:#08635f;padding:7px 12px;border-radius:14px;box-shadow:0 3px 12px #102a4c20;font:700 15px/1.45 Qomra,ThmanyahSans,Arial,sans-serif;opacity:0;transition:opacity .2s}\nspan:after{content:"";position:absolute;bottom:-6px;${EN?"left":"right"}:28px;border:6px solid transparent;border-top-color:white;border-bottom:0}\n@media(prefers-reduced-motion:reduce){span{transition:none}}\n</style><b><div><canvas></canvas><canvas></canvas><canvas></canvas></div></b><span dir="auto"></span>`
const ASK=EN?"Ask me about the lesson!":"اسألني عن الدرس!"
const char=root.querySelector("div"),tip=root.querySelector("span"),W=300,H=304,reduce=matchMedia("(prefers-reduced-motion: reduce)")
const layers=Array.from(root.querySelectorAll("canvas"))
for(const layer of layers){layer.width=W
layer.height=H}const[ctx,arm,eyeCtx]=layers.map(el=>el.getContext("2d")),canvas=layers[0]
const profiles={salem:{x:0,scale:300/424,eyes:[[137,103,18,18],[184,100,19,19]]},salama:{x:25,scale:.78,eyes:[[161,101,23,20],[211,88,15,19]]}}
const p=profiles[who],clamp=x=>Math.max(0,Math.min(1,x)),smooth=x=>{x=clamp(x)
return x*x*(3-2*x)}
let ready=false,active=true,frames,original,eyeData,lastAngle,lastBlink,raf,timer,hideTimer,anim,mode="idle",queued=firstVisit?"intro":"lesson"
const id=girl?"s":"b",think=new Image,good=new Image,img=new Image
think.src=assets+id+"think.webp"
good.src=assets+id+"good.webp"
function drawHand(a){const{boy,pixels:src,patch}=frames
const[px,py]=boy?[74,161]:[64,74],angle=a*(boy?a>0?.073:.265:a>0?.062:.235)
const[x0,y0,w,h]=boy?[0,90,107,106]:[0,0,107,111]
if(Math.abs(a)<1e-5){arm.putImageData(original,0,0,x0,y0,w,h)
return}const data=patch.data
for(let y=y0;y<y0+h;y++){const z=-angle*(1-smooth((y-(boy?144:47))/(boy?29:17))),cs=Math.cos(z),sn=Math.sin(z)
for(let x=0;x<w;x++){const i=(y-y0)*w*4+4*x
const edge=t=>boy?Math.min(107,Math.min(95,82+(t-90)*.72)+Math.max(0,t-140)*.39):Math.max(85,Math.min(94,93-(t-39)*.55))
const limit=edge(y)
if(x>=limit||y>=(boy?172:61)){const j=(y*W+x)*4
for(let k=0;k<4;k++)data[i+k]=src[j+k]
continue}const wt=boy?smooth((limit-x)/Math.max(1,Math.min(14,y-152))):smooth((limit-x)/Math.max(1,Math.min(10,y-44)))
const u=x+wt*((x-px)*(cs-1)-(y-py)*sn),v=y+wt*((x-px)*sn+(y-py)*(cs-1))
const xx=Math.floor(u),yy=Math.floor(v),dx=u-xx,dy=v-yy
data[i+3]=0
if(xx<0||yy<0||u>=edge(v))continue
let r=0,b=0,green=0,alpha=0
for(let k=0;k<4;k++){const j=((yy+(k>>1))*W+xx+(k&1))*4,t=(k&1?dx:1-dx)*(k&2?dy:1-dy)*src[j+3]
alpha+=t
r+=t*src[j]
green+=t*src[j+1]
b+=t*src[j+2]}if(alpha){data[i]=r/alpha
data[i+1]=green/alpha
data[i+2]=b/alpha
data[i+3]=alpha}}}arm.putImageData(patch,x0,y0)}function rgb(src,x,y){const i=(Math.round(y)*W+Math.round(x))*4
return[src[i],src[i+1],src[i+2]]}function build(img,profile){ctx.clearRect(0,0,W,H)
ctx.drawImage(img,profile.x,0,img.width*profile.scale,img.height*profile.scale)
const org=ctx.getImageData(0,0,W,H),src=org.data,outFrames=[],eyes=[]
const boy=profile===profiles.salem,parts={boy,pixels:src,patch:ctx.createImageData(107,boy?106:111)}
for(const[cx,cy,rx,ry]of profile.eyes){const x0=Math.floor(cx-rx-2),y0=Math.floor(cy-ry-2),w=Math.ceil(2*rx+4),h=Math.ceil(2*ry+4)
const eye=ctx.getImageData(x0,y0,w,h),colors=[rgb(src,cx,cy-ry-2),rgb(src,cx,cy+ry+2)],closed=ctx.createImageData(w,h)
for(let y=0;y<h;y++)for(let x=0;x<w;x++){const dx=(x+x0-cx)/rx,dy=(y+y0-cy)/ry,rad=Math.hypot(dx,dy),a=1-smooth((rad-.84)/.19),z=clamp((dy+1)/2),i=(y*w+x)*4
for(let k=0;k<3;k++)closed.data[i+k]=eye.data[i+k]*(1-a)+(colors[0][k]*(1-z)+colors[1][k]*z)*a
closed.data[i+3]=eye.data[i+3]}const openCanvas=document.createElement("canvas"),closedCanvas=document.createElement("canvas")
for(const c of[openCanvas,closedCanvas]){c.width=w
c.height=h}openCanvas.getContext("2d").putImageData(eye,0,0)
closedCanvas.getContext("2d").putImageData(closed,0,0)
eyes.push({cx,cy,rx,ry,x0,y0,w,h,openCanvas,closedCanvas})}return{original:org,frames:parts,eyes}}function mountLayers(){ctx.clearRect(0,0,W,H)
ctx.putImageData(original,0,0)
ctx.clearRect(0,frames.boy?90:0,107,frames.boy?106:111)
arm.clearRect(0,0,W,H)
eyeCtx.clearRect(0,0,W,H)
lastAngle=lastBlink=null}function paint(angle=0,blink=0){if(!ready)return
if(lastAngle===null||Math.abs(angle-lastAngle)>3e-4||angle===0&&lastAngle!==0){drawHand(angle)
lastAngle=angle}if(blink===lastBlink)return
lastBlink=blink
eyeCtx.clearRect(0,0,W,H)
if(blink<.01)return
for(const e of eyeData){const{cx,cy,rx,ry,x0,y0,w,h,openCanvas,closedCanvas}=e
const k=blink,ey=cy+ry*.14,side=rx*(who==="salama"?.79:.76),outer=who==="salama"&&cx>190?1:-1
const g=eyeCtx
g.save()
g.globalAlpha=smooth(k/.25)
g.drawImage(closedCanvas,x0,y0)
g.globalAlpha=1
const yr=ey+ry*.04*k,top=yr-ry*1.15*(1-k)+ry*.17*k,bot=yr+ry*.79*(1-k)+ry*.17*k
function lid(){g.moveTo(cx-side,yr)
g.bezierCurveTo(cx-side*.68,top,cx+side*.66,top,cx+side,yr)}if(k<.999){g.save()
g.beginPath()
lid()
g.bezierCurveTo(cx+side*.66,bot,cx-side*.68,bot,cx-side,yr)
g.closePath()
g.clip()
g.drawImage(openCanvas,x0,y0)
g.restore()}g.globalAlpha=smooth(k/.23)
g.strokeStyle=who==="salama"?"#38211c":"#502c20"
g.lineWidth=who==="salama"?2.15:1.8
g.lineCap="round"
g.beginPath()
lid()
g.stroke()
if(who==="salama"){g.lineWidth=1.4
g.beginPath()
g.moveTo(cx+outer*side,yr)
g.quadraticCurveTo(cx+outer*(side+2),yr,cx+outer*(side+3),yr-2.2)
g.stroke()}g.restore()}}function gesture(u){const keys=[[0,0],[.094,.49],[.285,-1],[.48,.78],[.66,-.74],[.835,.37],[1,0]]
let i=1
while(i<keys.length-1&&u>keys[i][0])i++
const[t,x]=keys[i-1],[end,y]=keys[i]
return x+(y-x)*(.5-.5*Math.cos(Math.PI*clamp((u-t)/(end-t))))}function lidMotion(v){return v<.35?smooth(v/.35):v<.44?1:1-smooth((v-.44)/.56)}function hide(){tip.style.opacity=0}function say(msg){clearTimeout(hideTimer)
tip.textContent=msg
tip.style.opacity=1
hideTimer=setTimeout(hide,2100)}function stop(){clearTimeout(timer)
cancelAnimationFrame(raf)
if(anim){anim.onfinish=null
anim.cancel()
anim=null}}function schedule(){if(!active||document.hidden||reduce.matches)return
timer=setTimeout(()=>{if(mode==="idle")motion(false)},(2900+Math.random()*3200)/speed)}function motion(wave){stop()
mode=wave?"wave":"idle"
let start
const length=wave?girl?1780:1660:201,blink=wave?710+Math.random()*420:0
function draw(t){if(!active)return
start??=t
const ms=(t-start)*speed,u=clamp(ms/length)
paint(wave?gesture(u)*(year>=9?.8:1):0,lidMotion(clamp((ms-blink)/201)))
if(u<1)raf=requestAnimationFrame(draw)
else{mode="idle"
paint()
schedule()}}raf=requestAnimationFrame(draw)}function play(state){if(!active)return
if(!ready){queued=state
return}stop()
hide()
mode=state
char.style.opacity="1"
mountLayers()
paint()
if(state==="exit"){if(reduce.matches){char.style.opacity="0"
return}anim=char.animate([{transform:"translateY(0)"},{transform:"translateY(102%)"}],{duration:650/speed,easing:"ease-in-out",fill:"forwards"})
return}if(state==="think"||state==="good"){const pic=state==="think"?think:good
if(pic.complete&&pic.naturalWidth){const h=H*.96,w=pic.naturalWidth*h/pic.naturalHeight
ctx.clearRect(0,0,W,H)
arm.clearRect(0,0,W,H)
ctx.drawImage(pic,(W-w)/2,H-h,w,h)}say(state==="think"?EN?"One moment, thinking…":"لحظة، أفكّر…":EN?"Well done!":girl?"أحسنتِ!":"أحسنتَ!")
if(state==="good")timer=setTimeout(()=>play("idle"),2050/speed)
return}if(reduce.matches||document.hidden){mode="idle"
if(state==="intro")say(ASK)
return}if(state==="intro"){anim=char.animate([{transform:"translateY(100%)",opacity:0},{transform:"translateY(23%)",opacity:1,offset:.55},{transform:"translateY(0)",opacity:1}],{duration:950/speed,easing:"cubic-bezier(.19,.69,.25,1)"})
anim.onfinish=()=>{if(!active||mode!=="intro")return
anim=null
say(ASK)
timer=setTimeout(()=>motion(true),250/speed)}}else if(state==="wave")motion(true)
else{mode="idle"
schedule()}}function hover(){if(ready&&(mode==="idle"||mode==="wave"))say(ASK)}function leave(){if(mode==="idle")hide()}function change(){if(ready&&!["exit","think","good"].includes(mode))play("idle")}const events={pointerenter:hover,pointerleave:leave,focus:hover,blur:leave}
for(const k in events)button.addEventListener(k,events[k])
reduce.addEventListener("change",change)
document.addEventListener("visibilitychange",change)
img.src=assets+(girl?"../salama/pose-raise.webp":"../salem/full.webp")
img.decode().then(()=>{if(!active)return;({original,frames,eyes:eyeData}=build(img,p))
ready=true
play(queued)}).catch(()=>{if(active){ready=false
root.innerHTML=NEUTRAL}})
function dispose(){active=false
stop()
clearTimeout(hideTimer)
reduce.removeEventListener("change",change)
document.removeEventListener("visibilitychange",change)
for(const k in events)button.removeEventListener(k,events[k])
host.remove()}return Object.assign(dispose,{play})}