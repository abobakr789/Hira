(function(){"use strict"
var D=document,W=window,B=W.__hiraaBi
if(!B||D.getElementById("bi-css"))return
var M={},k;[B.common,B.lesson].forEach(function(o){for(k in o||{})M[k]=o[k]})
var norm=function(s){return String(s||"").replace(/[\u2066-\u2069\u200e\u200f]/g,"").replace(/\s+/g," ").trim()}
var RX=[[/^المجموعة (\d+): (.+)$/,function(m){var t=M[m[2]]
return["g","Group "+m[1]+(t&&t[1]?": "+t[1]:"")]}],[/^نموذج: .+$/,function(){return["g","Model answer"]}],[/^معيار النجاح: (.+)$/,function(m){var t=M[m[1]]
return t?["r","Success criterion: "+t[1]]:null}],[/^ابدأ المؤقّت: (\d+) د$/,function(m){return["r","Start timer: "+m[1]+" min"]}],[/^ما معنى («.+»)؟$/,function(m){return["g","What does "+m[1]+" mean?"]}],[/^(اقرأ النص مرّتين بسرعة طبيعية ولا تعرضه قبل الإجابة\.) النص: ([^]+)$/,function(m){return["r","Read the text twice at a natural speed, and do not show it before the answers. Text: "+m[2]]}]]
var look=function(t,id){t=norm(t)
var v=M[t+"@"+id]||M[t]
if(v)return v
for(var i=0;i<RX.length;i++){var m=t.match(RX[i][0])
if(m)return RX[i][1](m)}return null}
D.documentElement.lang="en"
var css=D.createElement("style")
css.id="bi-css"
css.textContent=".bi{display:block;direction:ltr;unicode-bidi:isolate}.bi-g{font:500 .7em/1.4 'Thmanyah Text',Tahoma,sans-serif;color:#1B6E8C;text-align:right;margin-top:2px}"+".tt .bi-g{font-size:26px;line-height:1.3;margin-top:-2px}.tt h2:not(.bi-src){display:inline-block}.tt h2+.bi-g{display:inline-block;font-size:34px;margin:0 28px 0 0}.tt{top:64px}.cvt .bi-g{font-size:32px}.fact .bi-g,h3+.bi-g{margin-bottom:6px}.bi-r{text-align:left}.fact .bi-r{text-align:center}.tt .bi-r{font-size:31px;line-height:1.5;color:#2F6F6B;text-align:right}.tag.bi-r{display:inline-block}.cvt .bi-r{text-align:right}"+".mdl .bi-g,.stu .bi-g,.no .bi-g{color:inherit;opacity:.8}.bi-src{display:none!important}body.bi-off .bi-g{display:none}body.edit .bi{display:none}body.edit .bi-src{display:revert!important}"+"#biT{position:fixed;left:16px;bottom:16px;z-index:12;font:700 17px/1 'Thmanyah Text',Tahoma,sans-serif;padding:12px 18px;border-radius:999px;border:2px solid #8CCBB0;background:#123A38;color:#fff;cursor:pointer;direction:ltr}#biT[aria-pressed=false]{opacity:.72}#biT.in{position:static;padding:9px 14px;font-size:15px;margin-inline-start:8px;background:transparent}#biT.in[aria-pressed=true]{background:#8CCBB0;color:#12294B}#notes{direction:ltr!important;text-align:left}"
D.head.appendChild(css)
var fill=function(n,t){t.split(/(«[^»]*»)/).forEach(function(x){if(/^«/.test(x)&&/[\u0600-\u06ff]/.test(x)&&!/[A-Za-z]/.test(x)){var q=D.createElement("bdi")
q.dir="rtl"
q.lang="ar"
q.textContent=x
n.appendChild(q)}else if(x)n.appendChild(D.createTextNode(x))})}
var slides=[].slice.call(D.querySelectorAll("section.sl")),KEY="hiraa-deck-"+(location.pathname.length>1?location.pathname:W.HIRAA_CODE||"")
slides.forEach(function(s){s.lang="ar"
var id=s.id
s.querySelectorAll(".fact").forEach(function(x){x.classList.add("fit")})
s.querySelectorAll("aside").forEach(function(a){var v=look(a.textContent,id)
if(v&&v[1])a.textContent=v[1]})
s.querySelectorAll(".st span").forEach(function(a){var v=look(a.textContent,id)
if(v&&v[0]==="b")a.textContent=v[1]})
s.querySelectorAll("button.b").forEach(function(b){var v=look(b.textContent,id)
if(v&&v[1]){b.textContent=v[1]
b.dataset.t=v[1]
b.dir="ltr"
new MutationObserver(function(){if(b.textContent==="إخفاء")b.textContent="Hide"}).observe(b,{childList:true,characterData:true,subtree:true})}})
s.querySelectorAll(".key span").forEach(function(x){[].forEach.call(x.childNodes,function(n){var v=n.nodeType===3&&look(n.nodeValue,id)
if(v&&v[1])n.nodeValue=v[1]})})
s.querySelectorAll("h1,h2,h3,p,span.tag").forEach(function(e){if(e.closest(".bi")||e.querySelector("p,h3"))return
var v=look(e.textContent,id)
if(!v||v[0]==="b")return
if(v[0]==="h"){e.classList.add("bi-src")
return}if(!v[1])return
var n=D.createElement("span")
n.lang="en"
n.dir="ltr"
fill(n,v[1])
if(v[0]==="r"){n.className="bi bi-r "+e.className
if(e.getAttribute("style"))n.style.cssText=e.getAttribute("style")
n.style.fontWeight=getComputedStyle(e).fontWeight
if(/^H/.test(e.tagName)){var c=getComputedStyle(e)
n.style.font=c.font
n.style.color=c.color
n.style.marginBottom=c.marginBottom}e.classList.add("bi-src")
e.after(n)}else{n.className="bi bi-g"
if(getComputedStyle(e).textAlign==="center")n.style.textAlign="center"
var p=e.parentElement,f=getComputedStyle(p)
if(f.display==="flex"&&!/column/.test(f.flexDirection)){var w=D.createElement("div")
w.style.cssText="flex:1;min-width:0"
p.insertBefore(w,e)
w.appendChild(e)
w.appendChild(n)}else e.after(n)}})})
var refit=function(){slides.forEach(function(s){var d=s.querySelector(".bd")
if(d)delete d.dataset.z})
var i=slides.findIndex(function(s){return s.classList.contains("on")})
if(W.show)W.show(Math.max(0,i))}
var on=true
try{on=localStorage.getItem("hiraa-deck-en")!=="0"}catch(e){}var b=D.createElement("button")
b.id="biT"
b.type="button"
b.title="Show or hide the small English translation"
D.body.appendChild(b)
var paint=function(){D.body.classList.toggle("bi-off",!on)
b.setAttribute("aria-pressed",String(on))
b.textContent=on?"EN ✓":"EN"
refit()}
b.onclick=function(e){e.stopPropagation()
on=!on
try{localStorage.setItem("hiraa-deck-en",on?"1":"0")}catch(x){}paint()}
var FX={smart:"Smart",fade:"Fade",slide:"Slide",zoom:"Zoom",none:"None"}
var n0=0,iv=setInterval(function(){D.querySelectorAll("#fx option, #hbFx option").forEach(function(o){if(FX[o.value]&&o.textContent!==FX[o.value])o.textContent=FX[o.value]})
var z=D.getElementById("hbZ")
if(z&&b.parentElement!==z.parentElement){b.className="in"
z.parentElement.appendChild(b)}if(z&&D.getElementById("hbFx")&&n0++>6||n0>90)clearInterval(iv)
if(!z)n0+=.5},200)
paint()
if(D.fonts&&D.fonts.ready)D.fonts.ready.then(function(){setTimeout(refit,300)})})()