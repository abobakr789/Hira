window.HiraPuppet=function(){const W=560,H=790,GY=760,D=Math.PI/180,cache={}
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),smooth=x=>{x=clamp(x)
return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t,rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0]
const CH={salem:{base:230,g:"L",sh:{L:[194,247],R:[286,254]},len:[70,68],w:[23,25,26,26],ink:"#272637",c:"#f5f5fb",s:"#dcdfee",head:[243,214],rigid:206,soft:130,tail:.3,order:["head","arms0","feet","torso","arms"],eye:[{x:201.5,y:126,rx:14.5,ry:19,px:9.6,py:11.6},{x:264.5,y:134.5,rx:18.5,ry:20,px:11.2,py:12.6}],brow:[[[186,97],[197,82],[215,87]],[[253,93],[272,90],[287,108]]],bw:4.6,mouth:[229,167,23,.05],skin:"#ffc983",blush:[[188,153],[271,163]]},salama:{base:172,g:"R",sh:{L:[103,280],R:[226,262]},len:[62,60],w:[22,24,26,22],ink:"#18202e",c:"#86b3e4",s:"#6b9bd2",head:[178,205],rigid:186,soft:62,tail:0,up:20,order:["feet","arms0","torso","arms","head","fore"],eye:[{x:161,y:126,rx:20.5,ry:20.5,px:11.4,py:14.6,lash:[[-20,-5,-31,-9],[-21,0,-33,0]]},{x:226.5,y:117,rx:12.5,ry:20,px:8.2,py:14.4,lash:[[10,-13,16,-18],[12,-8,18,-11]]}],brow:[[[133,98],[148,78],[173,82]],[[214,77],[226,65],[239,83]]],bw:4,mouth:[200,161,20.5,-.06],skin:"#ffd2a0",blush:[[140,150],[234,144]]}}
const load=who=>cache[who]||(cache[who]=Promise.all([fetch(`art/kgp/puppet/${who}.json?v=1`).then(r=>{if(!r.ok)throw 0
return r.json()}),new Promise((ok,no)=>{const i=new Image
i.onload=()=>ok(i)
i.onerror=no
i.src=`art/kgp/puppet/${who}.webp?v=1`})]).catch(e=>{delete cache[who]
throw e}))
const SP={a1:[130,.72],a2:[150,.62],b1:[110,.75],b2:[130,.64],ar:[170,.5],br:[170,.5],tilt:[70,.62],nod:[120,.6],turn:[70,.85],lean:[50,.7],sq:[260,.42],x:[40,.9],gx:[1100,1],gy:[1100,1],happy:[190,.95],lid:[200,1],brL:[150,.7],brR:[150,.7],brT:[150,.8],open:[420,.85],smile:[140,.9],round:[200,.9],blush:[40,1],sho:[160,.7]}
const REST={a1:17,a2:7,b1:15,b2:6,ar:0,br:0,tilt:0,nod:0,turn:0,lean:0,sq:0,x:0,gx:0,gy:.05,happy:0,lid:0,brL:0,brR:0,brT:0,open:0,smile:.75,round:0,blush:0,sho:0,ah:"rest",bh:"rest"}
const STAND=[{},{},{b1:50,b2:-48,bh:"fist",br:30,lean:2},{a1:14,a2:-58,b1:14,b2:-58,ar:-12,br:-12},{lean:-2.5,tilt:3}]
const env=(t,a,b,f=.18)=>smooth((t-a)/f)*(1-smooth((t-b)/f))
const hop=(t,a,d,h)=>{const u=(t-a)/d
return u>0&&u<1?4*h*u*(1-u):0}
const CLIP={jump(t,P,O){P.happy=t>.08?1:0
P.smile=1
P.open=t<1.5?.85:.3
P.blush=1
P.brL=P.brR=5
if(t<.2){P.sq=-.13
P.a1=P.b1=38
P.a2=P.b2=22
P.nod=7}else if(t<1.45){P.a1=146+10*Math.sin(t*17)
P.b1=142-10*Math.sin(t*17)
P.a2=168
P.b2=166
P.ah=P.bh="fist"
P.nod=-5
P.tilt=4*Math.sin(t*8)}if(t>.7&&t<.8||t>1.18&&t<1.27)P.sq=-.12
O.y=hop(t,.2,.5,92)+hop(t,.78,.4,46)
return t<1.9},clap(t,P,O){const e=env(t,.12,1.75),c=Math.sin(t*24)
P.happy=t<1.8?1:0
P.smile=1
P.open=.55
P.blush=.8
if(t<1.85){P.a1=P.b1=30
P.a2=P.b2=-92
P.ah=P.bh="open"
P.ar=P.br=-58
P.tilt=5*Math.sin(t*6)}O.a2=O.b2=e*(9+13*c)
O.y=e*Math.abs(Math.sin(t*9))*13
return t<2.1},thumb(t,P,O){P.smile=1
P.blush=.7
if(t<1.7){P.a1=42
P.a2=152
P.ah="thumb"
P.ar=-4
P.b1=50
P.b2=-48
P.bh="fist"
P.br=30
P.tilt=-7
P.lean=3}P.brL=4
O.wink=env(t,.45,.95,.09)
P.open=t>.3&&t<1?.45:.1
O.a2=env(t,.35,.95)*-7*Math.sin((t-.35)*13)
P.nod=t>.5&&t<.7?6:0
return t<1.95},pump(t,P,O){P.happy=t>.25&&t<1.5?1:0
P.smile=1
P.open=t<1.4?.75:.1
P.blush=.8
const dn=t>.28&&t<.52||t>.76&&t<1.1
if(t<1.4){P.ah="fist"
P.a1=dn?26:74
P.a2=dn?142:168
P.b1=26
P.b2=-20
P.bh="fist"
P.sq=dn?-.075:.03
P.nod=dn?9:-5
P.lean=dn?-3:3}O.y=hop(t,.1,.24,18)+hop(t,.54,.24,24)
return t<1.7},dance(t,P,O){const b=Math.sin(t*7.2)
P.happy=1
P.smile=1
P.open=.5+.2*b
P.blush=1
P.a1=86+40*b
P.a2=142+26*b
P.b1=86-40*b
P.b2=142-26*b
P.ah=P.bh="open"
P.lean=7*b
P.tilt=-8*b
O.y=Math.abs(Math.cos(t*7.2))*17
P.x=9*b
return t<2.6},big(t,P,O){if(t>1.05){const r=CLIP.dance(t-1.05,P,O)
return r&&t<3.1}P.happy=1
P.smile=P.open=P.blush=1
if(t<.24){P.sq=-.17
P.a1=P.b1=42
P.a2=P.b2=25
P.nod=8}else{P.a1=P.b1=150
P.a2=P.b2=172
P.ah=P.bh="fist"}O.y=hop(t,.24,.66,104)
O.spin=smooth((t-.32)/.46)
if(t>.9)P.sq=-.13
return true},think(t,P,O){if(t<1.25){P.a1=26
P.a2=-140
P.ah="fist"
P.ar=-20
P.b1=26
P.b2=-78
P.tilt=8
P.smile=.15
P.round=.5
P.open=.1
P.brL=8
P.brR=-3
if(t>.4){P.gx=.55
P.gy=-.85}O.front=1
O.a2=3*Math.sin(t*9)}else return again(t-1.25,P,O)
return true},shrug(t,P,O){if(t<1.05){P.a1=P.b1=36
P.a2=P.b2=92
P.ah=P.bh="palm"
P.ar=P.br=8
P.sho=1
P.tilt=-10
P.brL=P.brR=8
P.smile=.5
P.open=.12}else return again(t-1.05,P,O)
return true},oh(t,P,O){if(t<.85){P.brL=P.brR=11
P.round=1
P.open=.55
P.smile=0
P.a1=30
P.a2=158
P.ah="open"
P.b1=24
P.b2=26
P.lean=-4
P.nod=-5
P.sq=t<.14?.05:0}else return again(t-.85,P,O)
return true},ask(t,P){const e=t<1.9
if(e){P.a1=66
P.a2=92
P.ah="palm"
P.lean=3
P.tilt=-3}P.brL=P.brR=e?4:0
P.smile=1
if(t>.15&&t<1.2){P.gx=-.8
P.gy=-.35
P.turn=-.7}return t<2},wave(t,P,O){if(t<2.3){P.a1=66
P.a2=158
P.ah="open"
P.tilt=5
P.lean=2
P.brL=P.brR=4
P.smile=1
P.open=.5}const w=env(t,.3,2)*Math.sin((t-.3)*11)
O.a2=13*w
O.ar=9*Math.sin((t-.42)*11)*env(t,.3,2)
O.y=hop(t,.12,.3,14)
return t<2.5},giggle(t,P,O){P.happy=t<1.2?1:0
P.smile=1
P.open=.6
P.blush=1
P.a1=P.b1=22
P.a2=P.b2=-64
P.tilt=8
P.sho=.6
O.y=env(t,0,1.1,.1)*Math.abs(Math.sin(t*15))*7
return t<1.4},look(t,P){P.turn=.8
P.gx=.8
if(t>.9){P.turn=-.8
P.gx=-.85}P.brL=P.brR=3
return t<1.9},stretch(t,P){if(t<1.1){P.a1=P.b1=128
P.a2=P.b2=176
P.ah=P.bh="fist"
P.sq=.035
P.happy=1
P.smile=1
P.open=.25
P.tilt=-5}return t<1.5}}
const again=(t,P,O)=>{P.smile=1
P.brL=P.brR=5
P.open=t>.1&&t<.7?.4:.05
if(t<1){P.a1=60
P.a2=96
P.ah="palm"
P.lean=3}P.nod=t>.15&&t<.35?8:t>.5&&t<.68?6:0
if(t>.3&&t<1){P.gx=-.75
P.gy=-.3
P.turn=-.6}return t<1.2}
const SETS={yes:["jump","clap","thumb","pump"],oops:["think","shrug","oh"],fidget:["look","stretch","wave"]}
function mount(host,who,o={}){const C=CH[who],cv=document.createElement("canvas"),g=cv.getContext("2d")
cv.className="kgp-pup"
cv.setAttribute("aria-hidden","true")
host.append(cv)
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches,other={L:"R",R:"L"}
let A,im,on=true,raf=0,last=0,acc=0,T=rnd(0,9),clip=null,t0=0,prev="",stand={},nextStand=0,nextFid=rnd(5,9),blink=-1,nextBlink=rnd(.6,2),dart=[0,.05],nextDart=0,tgt=null,tgtTill=0,gest=null,gestT=0,level=0,drape=0,drapeV=0,hem=0,hemV=0,quietT=0
const S={},V={},hand={a:"rest",b:"rest"},flip={a:1,b:1}
for(const k in SP){S[k]=REST[k]
V[k]=0}let O={},zz=1,slow=false,heavy=0,skip=false
const start=n=>{clip=n
t0=T
prev=n}
const api={el:cv,do(n){if(SETS[n])n=pick(SETS[n].filter(x=>x!==prev))
if(!CLIP[n]||!on)return
start(n)
if(calm){const P={...REST}
CLIP[n](n==="jump"||n==="big"?.5:.6,P,{})
Object.assign(S,P)
hand.a=P.ah
hand.b=P.bh
O={}
draw()
clearTimeout(api.c)
api.c=setTimeout(()=>{Object.assign(S,REST)
hand.a=hand.b="rest"
draw()},1500)}},busy:()=>!!clip,look(x,y,ms=1400){if(x==null){tgtTill=0
return}tgt=[x,y]
tgtTill=T+ms/1e3},dispose(){on=false
cancelAnimationFrame(raf)
cv.remove()}}
function think(dt){T+=dt
const P={...REST,...stand}
O={y:0,a2:0,b2:0,ar:0,br:0,wink:0,spin:0}
const v=o.voice?clamp(o.voice()):0
level+=(v-level)*(v>level?.55:.3)
if(v>.04)quietT=T
const talking=T-quietT<.28
if(clip){if(!CLIP[clip](T-t0,P,O)){clip=null
nextFid=T+rnd(5,9)
gestT=0}}else if(talking){if(T>gestT){gest=pick([{a1:30,a2:106,ah:"palm"},{a1:24,a2:142,ah:"point",ar:4},{a1:26,a2:84,ah:"palm",b1:26,b2:84,bh:"palm"},{}])
gestT=T+rnd(1.3,2.4)}Object.assign(P,gest)
if(gest.a2)O.a2=13*level
if(gest.b2)O.b2=11*level
P.nod=level*4.5
P.brL=P.brR=2+level*4
P.tilt=4*Math.sin(T*1.3)
nextFid=T+rnd(5,9)}else{if(T>nextStand){stand=pick(STAND)
nextStand=T+rnd(4,8)}if(T>nextFid){start(pick(SETS.fidget))}}if(talking){P.open=Math.max(clip?P.open*.4:0,.06+level*.82)
P.round=.35+.35*Math.sin(T*5.3)
if(!clip)P.smile=.7}if(tgt&&T<tgtTill){const r=cv.getBoundingClientRect(),hx=r.left+r.width/2,hy=r.top+r.height*.34,d=Math.max(90,Math.hypot(tgt[0]-hx,tgt[1]-hy)),f=o.flip?-1:1
const gx=clamp((tgt[0]-hx)/d*1.15,-1,1)*f,gy=clamp((tgt[1]-hy)/d*1.1,-1,1)
P.gx=gx
P.gy=gy
P.turn=gx*.9
P.nod+=gy*5
P.tilt+=gx*2.5}else if(!clip){if(T>nextDart){dart=Math.random()<.55?[0,.05]:[rnd(-.7,.7),rnd(-.4,.35)]
nextDart=T+rnd(.7,2.6)}P.gx=dart[0]
P.gy=dart[1]
P.turn+=dart[0]*.45}if(T>nextBlink){blink=T
nextBlink=T+(Math.random()<.18?.32:rnd(1.8,4.8))}P.lean+=1.3*Math.sin(T*.83)+.7*Math.sin(T*.37+1)
P.tilt+=1.6*Math.sin(T*.61+2)
P.a1+=1.5*Math.sin(T*1.7)
P.b1+=1.5*Math.sin(T*1.7+.6)
if(C.up)for(const k of["a","b"])if(P[k+"1"]>100){P[k+"1"]-=C.up
P[k+"2"]-=C.up}for(const k in SP){const[K,z]=SP[k]
V[k]+=((P[k]-S[k])*K-2*z*Math.sqrt(K)*V[k])*dt
S[k]+=V[k]*dt}for(const s of["a","b"]){const w=P[s+"h"]
if(w!==hand[s]){flip[s]-=dt*12
if(flip[s]<.42)hand[s]=w}else flip[s]=Math.min(1,flip[s]+dt*8)}const pull=-V.tilt*.05-V.lean*.16-V.x*.03
drapeV+=((pull-drape)*55-5.5*drapeV)*dt
drape+=drapeV*dt
hemV+=((-V.lean*.32-V.x*.05-hem)*70-6*hemV)*dt
hem+=hemV*dt}const part=n=>{const[x,y,w,h,px,py,ox,oy]=A[n]
g.drawImage(im,x,y,w,h,ox,oy,w,h)}
function head(br){const[x,y,w,h,,,ox,oy]=A.head,[px,py]=C.head,th=S.tilt*D,dy=S.nod*.8-br*2.4,dx=S.turn*3.5
const at=k=>{g.translate(px+dx*(C.tail?1-k*.5:1-k),py+dy*(C.tail?1-k*.3:1-k))
g.rotate(C.tail?th*(1-k*(1-C.tail))+drape*D*k*1.6:th*(1-k)+drape*D*Math.sin(k*3.14)*.5)
g.translate(-px,-py)}
const r0=Math.round(C.rigid-oy)
const step=Math.max(3,1.4/zz)
for(let r=r0;r<h;r+=step){const k=smooth((r-r0)/C.soft),n=Math.min(step+2/zz,h-r)
g.save()
at(k)
g.drawImage(im,x,y+r,w,n,ox,oy+r,w,n)
g.restore()}g.save()
at(0)
g.drawImage(im,x,y,w,r0+1,ox,oy,w,r0+1)
face()
g.restore()}const curve=(p,w0,w1,w2,col)=>{const[a,b,c]=p,L=[],R=[]
for(let i=0;i<=12;i++){const t=i/12,q=1-t,x=q*q*a[0]+2*q*t*b[0]+t*t*c[0],y=q*q*a[1]+2*q*t*b[1]+t*t*c[1]
let dx=q*(b[0]-a[0])+t*(c[0]-b[0]),dy=q*(b[1]-a[1])+t*(c[1]-b[1])
const d=Math.hypot(dx,dy)||1,w=q*q*w0+2*q*t*w1+t*t*w2
L.push([x-dy/d*w,y+dx/d*w])
R.unshift([x+dy/d*w,y-dx/d*w])}g.beginPath()
L.concat(R).forEach((p2,i)=>i?g.lineTo(p2[0],p2[1]):g.moveTo(p2[0],p2[1]))
g.closePath()
g.fillStyle=col
g.fill()}
function face(){const fx=S.turn*4.5,fy=S.nod*.35,hp=clamp(S.happy),bl=blink>0?T-blink:9,bk=bl<.07?bl/.07:bl<.11?1:bl<.24?1-(bl-.11)/.13:0
g.lineCap=g.lineJoin="round"
if(S.blush>.02)for(const[x,y]of C.blush){const r=g.createRadialGradient(x+fx,y,0,x+fx,y,19)
r.addColorStop(0,`rgba(255,120,105,${.42*clamp(S.blush)})`)
r.addColorStop(1,"rgba(255,120,105,0)")
g.fillStyle=r
g.fillRect(x+fx-20,y-20,40,40)}C.eye.forEach((e,i)=>{const x=e.x+fx*(i?1.1:.9),y=e.y+fy,shut=clamp(Math.max(bk,S.lid,i===(C.g==="L"?0:1)?0:O.wink||0)),wink=i!==(C.g==="L"?0:1)&&O.wink>.6
g.save()
g.translate(x,y)
const closed=shut>.86,joy=hp>.62||wink
const lash=ky=>{if(e.lash){g.lineWidth=2.6
for(const[a,b,c,d]of e.lash){g.beginPath()
g.moveTo(a,b*ky+(1-ky)*6)
g.quadraticCurveTo((a+c)/2,(b+d)/2*ky+(1-ky)*7+2,c,d*ky+(1-ky)*3)
g.stroke()}}}
g.strokeStyle="#100d10"
if(joy){g.lineWidth=4.4
g.beginPath()
g.moveTo(-e.rx,5)
g.quadraticCurveTo(0,-e.ry*.95,e.rx,5)
g.stroke()
lash(.35)}else if(closed){g.lineWidth=3.8
g.beginPath()
g.moveTo(-e.rx,2)
g.quadraticCurveTo(0,e.ry*.62,e.rx,2)
g.stroke()
lash(.1)}else{const top=mix(-e.ry,e.ry*.42,shut),low=mix(e.ry,e.ry*.2,hp),lid=()=>{g.moveTo(-e.rx,0)
g.bezierCurveTo(-e.rx,top*1.32,e.rx,top*1.32,e.rx,0)}
g.beginPath()
lid()
g.bezierCurveTo(e.rx,low*1.32,-e.rx,low*1.32,-e.rx,0)
g.fillStyle="#fff"
g.fill()
g.save()
g.clip()
const qx=S.gx*(e.rx-e.px*.72),qy=S.gy*(e.ry-e.py)*.95+1.5,big=1+.05*clamp(S.brL/8,0,1)
g.fillStyle="#0b0a0d"
g.beginPath()
g.ellipse(qx,qy,e.px*big,e.py*big,0,0,7)
g.fill()
g.fillStyle="#fff"
g.beginPath()
g.ellipse(qx-e.px*.34,qy-e.py*.44,e.px*.29,e.py*.27,0,0,7)
g.fill()
g.globalAlpha=.55
g.beginPath()
g.arc(qx+e.px*.36,qy+e.py*.45,e.px*.13,0,7)
g.fill()
g.restore()
g.lineWidth=3.4
g.beginPath()
lid()
g.stroke()
lash(1-shut*.7)}g.restore()
const[a,b,c]=C.brow[i],up=-(i?S.brR:S.brL)-hp*3+bk*1.2
curve([[a[0]+fx,a[1]+up],[b[0]+fx,b[1]+up*1.35],[c[0]+fx,c[1]+up]],i?C.bw:1.6,C.bw*1.05,i?1.6:C.bw,"#3c1f16")})
const[mx,my,mw,mr]=C.mouth,op=clamp(S.open,0,1.05),rd=clamp(S.round)*clamp(1-hp),sm=clamp(S.smile,-.4,1.1),w=mw*(1-.42*rd-.07*op)
g.save()
g.translate(mx+fx*1.15,my+fy+2)
g.rotate(mr)
if(op<.09){g.strokeStyle="#3a1c14"
g.lineWidth=3
g.beginPath()
g.moveTo(-w*.92,-sm*1.5)
g.quadraticCurveTo(0,sm*13,w*.92,-sm*1.5)
g.stroke()
g.lineWidth=2
g.beginPath()
g.moveTo(-w*.92-2,-sm*1.5+2)
g.lineTo(-w*.92+1.5,-sm*1.5-2)
g.moveTo(w*.92-1.5,-sm*1.5-2)
g.lineTo(w*.92+2,-sm*1.5+2)
g.stroke()}else{const c=-sm*3*(1-rd),up=mix(sm*4.5,-op*9,rd),lo=mix(sm*9+op*29,5+op*24,rd)
g.beginPath()
g.moveTo(-w,c)
g.bezierCurveTo(-w*.55,mix(c+3,up,.8),w*.55,mix(c+3,up,.8),w,c)
g.bezierCurveTo(w*.86,lo*.72,w*.5,lo,0,lo)
g.bezierCurveTo(-w*.5,lo,-w*.86,lo*.72,-w,c)
g.closePath()
g.fillStyle="#511a16"
g.fill()
g.save()
g.clip()
g.fillStyle="#ef6f55"
g.beginPath()
g.ellipse(0,lo+1,w*.62,Math.max(2,lo*.4),0,0,7)
g.fill()
if(rd<.6){g.fillStyle="#fff"
g.beginPath()
g.moveTo(-w*.86,c)
g.quadraticCurveTo(0,up*1.5,w*.86,c)
g.lineTo(w*.72,c+3+op*4)
g.quadraticCurveTo(0,up*1.4+4+op*8,-w*.72,c+3+op*4)
g.closePath()
g.fill()}g.restore()
g.strokeStyle="#2c1310"
g.lineWidth=2.8
g.stroke()}g.restore()}function arm(s,pass){const k=s===C.g?"a":"b",out=s==="L"?-1:1,br=Math.sin(T*2.1),sh=[C.sh[s][0],C.sh[s][1]-S.sho*9-br*1.2],a1=S[k+"1"]*D,a2=(S[k+"2"]+(O[k+"2"]||0))*D,[l1,l2]=C.len
const e=[sh[0]+out*Math.sin(a1)*l1,sh[1]+Math.cos(a1)*l1],w=[e[0]+out*Math.sin(a2)*l2,e[1]+Math.cos(a2)*l2],c=[e[0]*1.62-(sh[0]+w[0])*.31,e[1]*1.62-(sh[1]+w[1])*.31],N=18,Q=[]
for(let i=0;i<=N;i++){const t=i/N,q=1-t,p=t*3,j=Math.min(2,p|0)
let dx=q*(c[0]-sh[0])+t*(w[0]-c[0]),dy=q*(c[1]-sh[1])+t*(w[1]-c[1])
const d=Math.hypot(dx,dy)||1
Q.push([q*q*sh[0]+2*q*t*c[0]+t*t*w[0],q*q*sh[1]+2*q*t*c[1]+t*t*w[1],mix(C.w[j],C.w[j+1],p-j),dx/d,dy/d])}const body=(from,add,col,ox=0,oy=0)=>{g.fillStyle=col
g.beginPath()
for(let i=from;i<=N;i++){const[x,y,r0,dx,dy]=Q[i],r=r0+add
if(i<N){g.moveTo(x+ox+r,y+oy)
g.arc(x+ox,y+oy,r,0,7)}if(i>from){const[X,Y,R0,DX,DY]=Q[i-1],R=R0+add
const P=[[X+DY*R,Y-DX*R],[x+dy*r,y-dx*r],[x-dy*r,y+dx*r],[X-DY*R,Y+DX*R]]
P.forEach((p,n)=>n?g.lineTo(p[0]+ox,p[1]+oy):g.moveTo(p[0]+ox,p[1]+oy))
g.closePath()}}g.fill("nonzero")}
const end=Q[N],EA=Math.atan2(end[4],end[3])
if(pass==="under"){body(0,1.7,C.ink)
return}const from=pass==="fore"?9:0
const h=A["h_"+hand[k]],[x,y,hw,hh,px,py,,,ang,side]=h,m=side===s?1:-1
g.save()
g.translate(end[0],end[1])
g.rotate(EA+out*-(S[k+"r"]+(O[k+"r"]||0))*D)
g.scale(.98,m*.98*clamp(flip[k],.42,1))
g.rotate(-ang)
g.drawImage(im,x,y,hw,hh,-px,-py,hw,hh)
g.restore()
g.save()
g.beginPath()
{const R=400,[ex,ey,,dx,dy]=end
g.moveTo(ex+dy*R+dx*2,ey-dx*R+dy*2)
g.lineTo(ex-dy*R+dx*2,ey+dx*R+dy*2)
g.lineTo(ex-dy*R-dx*R,ey+dx*R-dy*R)
g.lineTo(ex+dy*R-dx*R,ey-dx*R-dy*R)}if(S[k+"2"]<120&&Math.abs(S[k+"1"]-S[k+"2"])<105)g.clip()
body(Math.max(from,4),1.7,C.ink)
body(from,0,C.c)
body(Math.max(from,5),-.2,C.s)
body(from,-2.6,C.c,-2.2,-2.4)
g.restore()
g.save()
g.translate(end[0],end[1])
g.rotate(EA)
const r=end[2]
g.fillStyle=C.c
g.strokeStyle=C.ink
g.lineWidth=3.2
g.beginPath()
g.moveTo(-9,-r)
g.lineTo(1,-r)
g.quadraticCurveTo(7,0,1,r)
g.lineTo(-9,r)
g.closePath()
g.fill()
g.beginPath()
g.moveTo(-9,-r-.4)
g.lineTo(1,-r-.4)
g.quadraticCurveTo(7,0,1,r+.4)
g.lineTo(-9,r+.4)
g.stroke()
g.strokeStyle=C.s
g.lineWidth=2
g.beginPath()
g.moveTo(-11,-r+3)
g.quadraticCurveTo(-5,0,-11,r-3)
g.stroke()
g.restore()}function torso(){const[x,y,w,h,,,ox,oy]=A.torso
if(Math.abs(hem)<.25)return part("torso")
const step=Math.max(4,1.6/zz)
for(let r=0;r<h;r+=step){const k=clamp((r-90)/(h-90)),n=Math.min(step+2/zz,h-r)
g.drawImage(im,x,y+r,w,n,ox+hem*k*k*1.5,oy+r,w,n)}}function draw(){const q=Math.min(slow?1.5:2.25,window.devicePixelRatio||1),cw=Math.max(1,Math.round(cv.clientWidth*q))
if(cw<4)return
if(cv.width!==cw){cv.width=cw
cv.height=Math.round(cw*H/W)}const z=zz=cw/W,air=O.y||0,br=Math.sin(T*2.1)
g.setTransform(z,0,0,z,0,0)
g.clearRect(0,0,W,H)
if(o.flip){g.translate(W,0)
g.scale(-1,1)}g.fillStyle=`rgba(13,60,110,${.2*(1-clamp(air/190))})`
g.beginPath()
g.ellipse(W/2+S.x,GY+1,104*(1-air/320),13*(1-air/320),0,0,7)
g.fill()
const sp=Math.cos((O.spin||0)*2*Math.PI),st=1+S.sq+br*.0035
g.translate(W/2+S.x,GY-air)
g.transform(1,0,-Math.tan(S.lean*D),1,0,0)
g.scale((Math.abs(sp)<.12?.12*Math.sign(sp||1):sp)*(1-S.sq*.62),st)
g.translate(-C.base,-600)
for(const p of C.order){if(p==="head")head(br)
else if(p==="torso")torso()
else if(p==="feet")for(const[n,d]of[["footL",1],["footR",-1]]){const f=A[n],a=clamp(air/60)*d*.3
g.save()
g.translate(f[4]+f[6],f[5]+f[7]-30)
g.rotate(a)
g.translate(-f[4]-f[6],-f[5]-f[7]+30+clamp(air/60)*9)
part(n)
g.restore()}else if(p==="arms0"){arm(other[C.g],"under")
arm(C.g,"under")}else if(p==="arms"){arm(other[C.g],"over")
arm(C.g,"over")}else if(p==="fore"&&O.front)arm(C.g,"fore")}}function frame(t){if(!on)return
if(!cv.isConnected){on=false
return}raf=requestAnimationFrame(frame)
if(document.hidden){last=0
return}const dt=last?Math.min(.1,(t-last)/1e3):1/60
last=t
acc+=dt
while(acc>=1/120){think(1/120)
acc-=1/120}if(dt>.03)heavy++
else heavy=Math.max(0,heavy-.5)
if(heavy>45)slow=true
skip=slow&&!skip
if(!skip)draw()}api.ready=load(who).then(([a,i])=>{if(!on)return
A=a
im=i
if(calm){O={}
requestAnimationFrame(draw)
addEventListener("resize",draw)
return}raf=requestAnimationFrame(frame)})
api._at=(n,t)=>{cancelAnimationFrame(raf)
for(const k in SP){S[k]=REST[k]
V[k]=0}hand.a=hand.b="rest"
flip.a=flip.b=1
stand={}
nextStand=nextFid=1e9
nextBlink=1e9
blink=-1
nextDart=1e9
dart=[0,.05]
clip=null
tgt=null
if(n)start(n)
for(let i=0;i<t*120;i++)think(1/120)
draw()}
return api}return{mount,load}}()