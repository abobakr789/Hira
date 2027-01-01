window.hiraaCharacter=value=>{
 const v=String(value??'').trim().toLowerCase();
 if(['male','m','boy','ذكر','ولد'].includes(v))return 'salem';
 if(['female','f','girl','أنثى','انثى','بنت'].includes(v))return 'salama';
 return null
};
// Call once per lesson mount. Returns a cleanup function.
window.mountHiraaBuddy=function(button,forced,{speed=1,year=6,firstVisit=false,assets="./",lang="ar"}={}){
const host=document.createElement('span'),root=host.attachShadow({mode:'open'});
host.style.cssText='position:absolute;bottom:0;right:0;width:100%;height:205px;pointer-events:none;overflow:visible';
button.append(host);
const who=window.hiraaCharacter(forced),EN=lang==='en';
// حراء: نصوص التلميح بلغة الواجهة
const NEUTRAL='<svg style="position:absolute;bottom:8px;right:12px" width="52" height="52" viewBox="0 0 52 52"><circle cx="26" cy="26" r="25" fill="#097d79"/><path fill="white" d="M12 16Q12 13 16 13H36Q40 13 40 17V30Q40 34 36 34H25L17 40V34H16Q12 34 12 30Z"/><path stroke="#097d79" stroke-width="3" d="M18 21H34M18 27H29"/></svg>';
if(!who){
root.innerHTML=NEUTRAL;
return Object.assign(()=>host.remove(),{play:()=>{}})
}
const girl=who==='salama',name=girl?'سلامة':'سالم';

root.innerHTML=`<style>
b,div,canvas{position:absolute;bottom:0;right:0;display:block}
b{inset:0;overflow:hidden}
div{width:124px;height:126px;right:2px;opacity:0}
canvas{width:100%;height:100%}
span{position:absolute;bottom:136px;${EN?'left':'right'}:4px;white-space:nowrap;background:white;color:#08635f;padding:7px 12px;border-radius:14px;box-shadow:0 3px 12px #102a4c20;font:700 15px/1.45 Alexandria,system-ui,-apple-system,sans-serif;opacity:0;transition:opacity .2s}
span:after{content:"";position:absolute;bottom:-6px;${EN?'left':'right'}:28px;border:6px solid transparent;border-top-color:white;border-bottom:0}
@media(prefers-reduced-motion:reduce){span{transition:none}}
</style><b><div><canvas></canvas></div></b><span dir="auto"></span>`;
const ASK=EN?'Ask me about the lesson!':'اسألني عن الدرس!';
const char=root.querySelector('div'),tip=root.querySelector('span'),W=420,H=426,reduce=matchMedia('(prefers-reduced-motion: reduce)');
const view=root.querySelector('canvas'),comp=document.createElement('canvas');
for(const c of [view,comp]){c.width=W;c.height=H}
const vg=view.getContext('2d'),cg=comp.getContext('2d');
const clamp=x=>Math.max(0,Math.min(1,x)),smooth=x=>{x=clamp(x);return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t;
let ready=false,active=true,rig,raf,timer,hideTimer,mode='idle',queued=firstVisit?'intro':'lesson';
const id=girl?'s':'b',think=new Image(),good=new Image(),img=new Image(),handImg=new Image();
think.src=assets+id+'think.webp';good.src=assets+id+'good.webp';
// حراء 23-12-2026: الجسم والذراع والكفّ والجفون قطع منفصلة من الرسم المعتمد، فتنزل اليد في السكون وترتفع للتلويح
function makeRig(src,handSrc){
 const piece=(im,outline)=>{const c=document.createElement('canvas');c.width=430;c.height=650;const g=c.getContext('2d');g.clip(new Path2D(outline));g.drawImage(im,0,0);return c};
 const hand=piece(handSrc,'M32 136H129V194L121 212Q120 231 101 246L92 230 36 209Z');
 const relaxed=piece(handSrc,'M318 418 Q344 421 365 411L378 433 371 485H314Z');
 const body=piece(src,girl?'M0 0H240L238 233 219 247 Q207 286 197 313L223 338 280 487 260 579Q159 626 0 589Z':'M105 0H405V581L340 577 Q285 630 149 580L122 470 159 306 192 302 202 246 163 241 136 166 126 140 112 124Z');
 const eyes=girl?[[123,142,26,25],[196,135,16,24]]:[[195,145,17,21],[260,142,21,22]];
 const INK=girl?'#153356':'#272637',SKIN=girl?'#83b4e4':'#f6f6fc',SHADE=girl?'#6ba3d8':'#dfe2f0';
 function blink(g,b){
  if(b<.001)return;
  for(const [x,y,w,h] of eyes){
   g.save();g.translate(x,y);g.beginPath();g.ellipse(0,0,w+2,h+1,0,0,7);g.clip();
   const skin=g.createLinearGradient(0,-h,0,h);skin.addColorStop(0,girl?'#ffcf99':'#ffc887');skin.addColorStop(1,girl?'#ffd09f':'#ffca91');
   g.fillStyle=skin;g.globalAlpha=smooth(b/.26);g.fillRect(-w-3,-h-2,2*w+6,2*h+4);g.globalAlpha=1;
   const edge=h*.23*b,top=mix(-1.43,.72,b)*h,low=mix(1.36,.74,b)*h;
   const lid=()=>{g.moveTo(-w*.93,edge);g.bezierCurveTo(-w*.64,top,w*.63,top,w*.93,edge)};
   g.save();g.beginPath();lid();g.bezierCurveTo(w*.65,low,-w*.65,low,-w*.93,edge);g.clip();g.drawImage(src,-x,-y);g.restore();
   g.strokeStyle='#40271b';g.lineCap='round';g.lineWidth=girl?3.7:3;g.beginPath();lid();g.stroke();g.restore();
  }
 }
 // كمّ واحد منحنٍ يضيق نحو المعصم، بلا مفصل ظاهر عند الكتف أو المرفق
 function arm(g,lift,wave,late){
  g.save();g.translate(girl?190:200,girl?280:272);if(girl)g.scale(-1,1);
  const up=mix(1.30,.42,lift),fo=mix(1.44,-1.12,lift)+wave*.17;
  const ex=-88*Math.cos(up),ey=88*Math.sin(up),wx=ex-86*Math.cos(fo),wy=ey+86*Math.sin(fo);
  const cx=ex*1.62-wx*.31,cy=ey*1.62-wy*.31,L=[],R=[],N=26;
  for(let i=0;i<=N;i++){
   const t=i/N,q=1-t,x=2*q*t*cx+t*t*wx,y=2*q*t*cy+t*t*wy;
   let dx=2*q*cx+2*t*(wx-cx),dy=2*q*cy+2*t*(wy-cy);const d=Math.hypot(dx,dy)||1;dx/=d;dy/=d;
   const h=mix(30,25,smooth(t*1.25));L.push([x-dy*h,y+dx*h]);R.push([x+dy*h,y-dx*h]);
  }
  const trace=(pts,from=0)=>{g.beginPath();pts.slice(from).forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]))};
  const shape=()=>{g.beginPath();L.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));R.slice().reverse().forEach(p=>g.lineTo(p[0],p[1]));g.closePath()};
  g.lineJoin=g.lineCap='round';const inner=Math.round(mix(8,4,lift));
  g.fillStyle=SKIN;g.beginPath();g.arc(0,0,29,0,7);g.fill();shape();g.fill();
  g.save();shape();g.clip();trace(R,girl?0:inner+1);g.strokeStyle=SHADE;g.lineCap='butt';g.lineWidth=15;g.stroke();g.restore();
  g.strokeStyle=INK;g.lineWidth=3.2;trace(L,girl?0:5);g.stroke();trace(R,girl?0:inner);g.stroke();
  // خط الكتف يصل الكمّ بالياقة في كل وضع
  if(!girl){const a=L[5],b=L[7];g.beginPath();g.moveTo(-17,-31);g.quadraticCurveTo(a[0]*2.6-b[0]*1.6,mix(-25,-29,lift),a[0],a[1]);g.stroke()}
  // ثنية خفيفة عند المرفق حين ينثني
  if(lift>.45){g.globalAlpha=(lift-.45)/.55*.55;g.lineWidth=2;g.beginPath();const a=R[13],b=L[13];g.moveTo(a[0],a[1]);g.quadraticCurveTo(mix(a[0],b[0],.2)-4,mix(a[1],b[1],.2)+3,mix(a[0],b[0],.36),mix(a[1],b[1],.36));g.stroke();g.globalAlpha=1}
  const end=Math.atan2(wy-cy,wx-cx);
  // الكفّ تدور حول نفسها أثناء الصعود (من الجانب إلى الأمام) فلا تتبدّل فجأة
  const open=lift>.5,turn=Math.max(.5,Math.abs(mix(-1,1,smooth((lift-.22)/.56))));
  g.save();g.translate(wx,wy);
  if(open){g.rotate(mix(-.9,.36,smooth((lift-.5)/.5))+wave*.17+late*.30);g.scale(.88*turn,.88);g.drawImage(hand,-104,-231)}
  else{g.rotate(end-1.72);g.scale(-.88*turn,.88);g.drawImage(relaxed,-344,-418)}
  g.restore();
  g.save();g.translate(wx,wy);g.rotate(end-1.5708);g.fillStyle=SHADE;g.strokeStyle=INK;g.lineWidth=2.6;g.beginPath();g.roundRect(-27.5,-13,55,20,8);g.fill();g.stroke();g.restore();
  g.restore();
 }
 return (g,p)=>{
  const k=W/424*.985;g.save();g.scale(k,k);g.translate(girl?mix(82,18,smooth(p.lift)):mix(-34,14,smooth(p.lift)),6);// في الوسط ساكنًا، ويتنحّى قليلًا حين يلوّح
  
  if(girl)arm(g,p.lift,p.wave,p.late);
  g.drawImage(body,0,0);if(!girl)arm(g,p.lift,p.wave,p.late);
  blink(g,p.blink);g.restore();
 }
}
// وقفة حيّة: ميل خفيف من الأسفل إلى الرأس، وتنفّس، وهبوط ناعم
function present(lean=0,breath=0){
  vg.clearRect(0,0,W,H);
 if(Math.abs(lean)+Math.abs(breath)*50<.02){vg.drawImage(comp,0,0);return}
 const z=1+breath;
 for(let y=0;y<H;y+=2){const k=(H-y)/H;vg.drawImage(comp,0,y,W,2,lean*k*k,H-(H-y)*z,W,2*z+.35)}
}
function paint({lift=0,wave=0,late=0,blink=0,lean=0,breath=0}={}){
 if(!ready)return;
 cg.clearRect(0,0,W,H);rig(cg,{lift,wave,late,blink});present(lean,breath);
}
// تلويحتان هادئتان تبدآن وتنتهيان بنعومة
function swing(u){u=clamp(u);return Math.sin(u*Math.PI*4)*smooth(u/.14)*(1-smooth((u-.66)/.34))}
function lidMotion(v){return v<.35?smooth(v/.35):v<.44?1:1-smooth((v-.44)/.56)}
function hide(){tip.style.opacity=0}
function say(msg){clearTimeout(hideTimer);tip.textContent=msg;tip.style.opacity=1;hideTimer=setTimeout(hide,2100)}
function film(g,x,y,r,alpha,girl,w){
 if(alpha<.005||r<1)return;
 g.save();g.translate(x,y);g.scale(r*(1+w),r*(1-w));g.globalAlpha=alpha;
 let f=g.createRadialGradient(0,0,.04,0,0,1);
 for(const [p,col] of [[0,'#ffffff06'],[.7,'#dfffff23'],[.87,girl?'#f0bfe645':'#7bdfee47'],[.958,'#a3f3f882'],[.99,'#ffffffb0'],[1,'#ffffff22']])f.addColorStop(p,col);
 g.fillStyle=f;g.beginPath();g.arc(0,0,1,0,Math.PI*2);g.fill();
 let edge=g.createLinearGradient(-.5,-1,.5,1);
 ['#52adcb','#fff','#65c6d6','#e5ade4','#fff2c6','#61c6cc'].forEach((c,i)=>edge.addColorStop(i/5,c));
 g.lineCap='round';
 function arc(radius,start,end,width,color){g.strokeStyle=color;g.lineWidth=width;g.beginPath();g.arc(0,0,radius,start,end);g.stroke()}
 arc(1,0,6.284,Math.max(.014,1.85/r),edge);
 arc(.91,3.55,4.23,.047,'#fffffff0');arc(.87,3.78,4.08,.019,'#ffffffbd');
 arc(.94,.37,1.31,.041,'#fff9f2d9');arc(.89,.65,1.12,.022,'#ffcae4bb');
 arc(.96,2.1,2.83,.027,'#8bffedec');arc(.9,5.27,5.76,.04,'#ffffff88');
 g.fillStyle='#fff';g.beginPath();g.arc(-.30,-.86,.035,0,6.29);g.fill();g.restore()
}
let foam;
function soapEntrance(exit){
 const fx=foam=document.createElement('canvas');
 fx.width=480;fx.height=768;
 const g=fx.getContext('2d');if(g)g.scale(1.5,1.5);
 if(!g){foam=null;if(exit)char.style.opacity='0';else motion(true);return}
 root.querySelector('b').append(fx);
 char.style.opacity='0';
 let start;
 function frame(now){
  if(!active||foam!==fx)return;
  start??=now;
  const progress=clamp((now-start)*speed/(exit?740:1850));
  const t=exit?1-progress:progress;
  const grow=smooth((t-.09)/.68),rise=1-(1-clamp(t/.76))**2;
  const x=160+16*Math.sin(t*8)*(1-grow),y=585-231*rise-10*Math.sin(grow*Math.PI);
  const r=31+119*grow,burst=smooth((t-.76)/.1);
  g.clearRect(0,0,320,512);
  for(let i=0;i<14;i++){
   const k=clamp((t-(i*7%17)*.019)/(.53+.11*(i%4)));
   if(k>0&&k<1)film(g,160+(i%2?1:-1)*(48+i*6+21*Math.sin(6*k+i)),545-k*(174+i*15),8+i*7%16,Math.sin(k*Math.PI)*.94,girl,.02*Math.sin(k*6))
  }
  const scale=.15+.85*grow;
  g.save();
  g.globalAlpha=smooth((t-.11)/.35);
  g.beginPath();g.arc(x,y,r+burst*95,0,Math.PI*2);g.clip();
  present(7*Math.sin(t*8)*(1-grow)+(exit?0:3*Math.sin(t*5)*(1-burst)));g.drawImage(view,x-155*scale,y-157*scale,310*scale,315*scale);
  g.restore();
  film(g,x,y,r+burst*6,1-burst,girl,.022*Math.sin(t*11)*(1-grow));
  const z=clamp((t-.77)/.23);
  if(z>0)for(let i=0;i<12;i++){
   const a=i*2.4,d=142+z*(30+i*4);
   film(g,x+Math.cos(a)*d,y+Math.sin(a)*d-z*47,6+i%4*3,Math.sin(z*Math.PI),girl,0)
  }
  if(progress<1){raf=requestAnimationFrame(frame);return}
  fx.remove();foam=null;
  if(!exit){present();char.style.opacity='1';motion(true,true)}
 }
 raf=requestAnimationFrame(frame)
}
function stop(){
 if(foam){foam.remove();foam=null}

 moving=false;clearTimeout(timer);cancelAnimationFrame(raf);
 
}
function schedule(){
 if(!active||document.hidden||reduce.matches)return;
 timer=setTimeout(()=>{if(mode==='idle')motion(false)},(2900+Math.random()*3200)/speed)
}
// ضغطة الطالب: رمشتان سريعتان، في السكون أو أثناء التلويح
let tapped=-1e4;
const tapBlink=t=>Math.max(lidMotion(clamp((t-tapped)/230)),lidMotion(clamp((t-tapped-330)/230)));
function tap(){
 if(!active||!ready||reduce.matches||foam||(mode!=='idle'&&mode!=='wave'))return;
 tapped=performance.now();if(mode==='idle'&&!moving)motion(false)
}
let moving=false;
function motion(wave,landed){
 stop();mode=wave?'wave':'idle';
 const calm=year>=9?.8:1,dir=girl?1:-1,length=wave?4100:2400,blinks=wave?[girl?760:560,3050]:[Math.random()<.5?250:900];
 let start,spoken=!landed;moving=true;const byTap=!wave&&performance.now()-tapped<50;
 function draw(t){
  if(!active)return;
  start??=t;const ms=(t-start)*speed,u=clamp(ms/length),env=smooth(u/.12)*(1-smooth((u-.72)/.28));
  let blink=tapBlink(t);if(!byTap)for(const b of blinks)blink=Math.max(blink,lidMotion(clamp((ms-b)/230)));
  const p={blink,breath:.006*Math.sin(u*Math.PI*(wave?4:2))*env};
  if(wave){
   // ترتفع الذراع بعد ميل صغير، تتجاوز موضعها قليلًا، تلوّح، ثم تنزل على مهل
   const s=ms/1000,rise=clamp((s-.16)/.85),fall=smooth((s-2.85)/1.05);
   p.lift=(smooth(rise)+.03*Math.sin(rise*Math.PI)*rise)*(1-fall);
   const w=(s-.8)/2.2;p.wave=.72*swing(w)*calm;p.late=.72*swing(w-.05)*calm;
   p.lean=(-dir*3*smooth(s/.18)*(1-smooth((s-.18)/.3))+dir*5*smooth((s-.2)/.7)*(1-smooth((s-2.9)/1))+1.3*swing(w-.07))*calm;
   if(landed){const d=ms/1000;p.breath+=-.022*Math.exp(-5.5*d)*Math.cos(d*15)}
   if(!spoken&&ms>260){spoken=true;say(ASK)}
  }else p.lean=dir*3.2*Math.sin(u*Math.PI)**2*calm;
  if(u<1){paint(p);raf=requestAnimationFrame(draw)}
  else{mode='idle';moving=false;paint();schedule()}
 }
 raf=requestAnimationFrame(draw)
}
// عند التفكير والتشجيع: قفزة صغيرة ناعمة بدل تبدّل الصورة فجأة
function settle(){
 if(reduce.matches){present();return}
 let start;
 (function draw(t){if(!active)return;if(t){start??=t;const d=(t-start)*speed/1000;if(d>1){present();return}present(0,.045*Math.exp(-5*d)*Math.sin(d*13))}raf=requestAnimationFrame(draw)})()
}
function play(state,msg){
 if(!active)return;
 if(!ready){if(state!=='hint')queued=state;return}
 stop();hide();mode=state;char.style.opacity='1';paint();
 if(state==='exit'){
  if(reduce.matches){char.style.opacity='0';return}
  soapEntrance(true);return
 }
 if(state==='think'||state==='good'||state==='hint'){
  const pic=state==='good'?good:think;
  if(pic.complete&&pic.naturalWidth){
   const h=H*.96,w=pic.naturalWidth*h/pic.naturalHeight;
   cg.clearRect(0,0,W,H);cg.drawImage(pic,(W-w)/2,H-h,w,h);settle()
  }
  say(state==='hint'&&msg==='auto'?(EN?'So close! Try once more':girl?'قريب! حاولي مرة ثانية':'قريب! حاول مرة ثانية'):state==='hint'?(EN?'So close! Read the hint, then try again':girl?'قريب! اقرئي التلميح، ثم حاولي':'قريب! اقرأ التلميح، ثم حاول'):state==='think'?(EN?'One moment, thinking…':'لحظة، أفكّر…'):msg==='retry'?(EN?'You looked again and got it!':girl?'أحسنتِ! راجعتِ ثم أصبتِ':'أحسنتَ! راجعتَ ثم أصبتَ'):EN?'Well done!':girl?'أحسنتِ!':'أحسنتَ!');
  if(state!=='think')timer=setTimeout(()=>play('idle'),(state==='hint'?3200:msg?2600:2050)/speed);
  return
 }
 if(reduce.matches||document.hidden){mode='idle';if(state==='intro')say(ASK);return}
 if(state==='intro'){
  soapEntrance(false)
 }else if(state==='wave')motion(true);
 else{mode='idle';schedule()}
}
function hover(){if(ready&&(mode==='idle'||mode==='wave'))say(ASK)}
function leave(){if(mode==='idle')hide()}
function change(){if(ready&&!['exit','think','good','hint'].includes(mode))play('idle')}
const events={pointerdown:tap,pointerenter:hover,pointerleave:leave,focus:hover,blur:leave};
for(const k in events)button.addEventListener(k,events[k]);
reduce.addEventListener('change',change);
document.addEventListener('visibilitychange',change);
img.src=assets+(girl?'salama':'salem')+'-rig.webp?v=1';handImg.src=assets+'salem-rig.webp?v=1';
Promise.all([img.decode(),handImg.decode()]).then(()=>{
 if(!active)return;
 rig=makeRig(img,handImg);ready=true;play(queued)
}).catch(()=>{if(active){ready=false;root.innerHTML=NEUTRAL}});
function dispose(){
 active=false;stop();clearTimeout(hideTimer);
 reduce.removeEventListener('change',change);document.removeEventListener('visibilitychange',change);
 for(const k in events)button.removeEventListener(k,events[k]);host.remove()
}
return Object.assign(dispose,{play})
}

