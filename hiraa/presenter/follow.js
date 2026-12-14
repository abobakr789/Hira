(function R(){"use strict"
if(window.HIRAA_DEEP&&!window.__booted&&(R.n=(R.n||0)+1)<60){setTimeout(R,200)
return}var W=window,D=document
if(W.__follow)return
var ev=function(s){try{return W.eval(s)}catch(e){return undefined}}
var css=D.createElement("style")
css.textContent="#tb,.pop,#notes,aside,#nP,#nN,#att,#pg,#hbTip,.ansp,.ansbtn,.thk,.cmp{display:none!important}html.fwAns .sl.on .ansp{display:block!important;opacity:1!important;transform:none!important}#wrap{top:0!important;bottom:0!important}"+"#fwBlack{position:fixed;inset:0;z-index:50;display:none;align-items:center;justify-content:center;background:#05080E;color:rgba(255,255,255,.55);font:700 28px 'Thmanyah Text',Tahoma,sans-serif;text-align:center;padding:20px}#fwBlack.on{display:flex}"
D.head.appendChild(css)
var EN=(D.documentElement.lang||"").indexOf("en")===0,MSG_LOOK=EN?"👀 Look at your teacher":"👀 انظر إلى معلمك",MSG_TCH=EN?"📊 Your teacher is reviewing the results":"📊 معلمك يراجع النتائج"
var black=D.createElement("div")
black.id="fwBlack"
black.textContent=MSG_LOOK
D.body.appendChild(black)
var block=function(e){e.stopPropagation()
e.stopImmediatePropagation()
if(e.cancelable)e.preventDefault()};["keydown","keyup","keypress","wheel"].forEach(function(t){W.addEventListener(t,block,{capture:true,passive:false})})
D.addEventListener("click",function(e){if(e.target.closest&&e.target.closest("a[href^='http'],video,audio"))return
block(e)},true)
var fit2=function(){var st=D.getElementById("stage")
if(!st)return
var w=innerWidth,h=innerHeight,k=Math.min(w/1920,h/1080)
st.style.transform="translate("+(w-1920*k)/2+"px,"+(h-1080*k)/2+"px) scale("+k+")"}
W.addEventListener("resize",function(){setTimeout(fit2,0)})
fit2()
var SL=[].slice.call(D.querySelectorAll("#stage > .sl"))
var cur=function(){var m=((D.getElementById("pg")||{}).textContent||"").match(/(\d+)\s*\/\s*(\d+)/)
if(m)return+m[1]-1
var k=SL.findIndex(function(s){return s.classList.contains("on")})
return k<0?0:k}
var builds=function(s){return[].slice.call(s.querySelectorAll("[data-build-in]")).sort(function(a,c){return(parseInt((a.dataset.buildIn||"").split(" ")[1],10)||0)-(parseInt((c.dataset.buildIn||"").split(" ")[1],10)||0)})}
var RWM={solo:["🧍",EN?"On your own":"فردي","#1E6BC2"],pair:["👫",EN?"In pairs":"ثنائي","#7C3AED"],group:["👥",EN?"In groups":"مجموعات","#0B7A75"],silent:["🤫",EN?"Silent work":"صمت تام","#B91C1C"],class:["💬",EN?"Class talk":"نقاش الصف","#B8860B"]}
var RWS=[["🔴",EN?"Silence":"صمت","#D64545"],["🟠",EN?"Whisper":"همس","#E8833A"],["🟡",EN?"Quiet talk":"حوار هادئ","#E6B325"],["🟢",EN?"Class voice":"صوت الصف","#2E9E5B"]]
var rwEl=D.createElement("div")
rwEl.id="fwRW"
rwEl.style.cssText="position:fixed;top:10px;inset-inline-start:10px;z-index:49;display:none;gap:8px;flex-wrap:wrap;font:800 22px/1.2 'Thmanyah Display',Tahoma,sans-serif;pointer-events:none"
D.body.appendChild(rwEl)
var rwKey=""
var rwShow=function(r){var m=r&&RWM[r.m],s=r&&r.s>=0?RWS[r.s]:null,key=r?r.m+"|"+r.s:""
if(key===rwKey)return
rwKey=key
var chip=function(c,bg,dark){return'<div style="display:flex;gap:8px;align-items:center;border-radius:16px;padding:6px 14px;color:'+(dark?"#1B1405":"#fff")+";background:"+bg+';box-shadow:0 6px 16px rgba(0,0,0,.35);border:2px solid rgba(255,255,255,.4)"><span style="font-size:28px">'+c[0]+"</span>"+c[1]+"</div>"}
rwEl.innerHTML=(m?chip(m,m[2]):"")+(s?chip(s,s[2],r.s===2):"")
rwEl.style.display=m||s?"flex":"none"}
W.__follow=function(p){if(!p)return
var k=Math.max(0,Math.min(SL.length-1,+p.k||0))
var tch=!!(SL[k]&&SL[k].querySelector("[data-tally]"))
black.textContent=tch&&!p.black?MSG_TCH:MSG_LOOK
black.classList.toggle("on",!!p.black||tch)
D.documentElement.classList.toggle("fwAns",!!p.ans&&!tch)
rwShow(p.rw)
if(cur()!==k){if(typeof W.show==="function")W.show(k)
else ev("show("+k+")")}var bl=builds(SL[k]),b=Math.max(0,Math.min(bl.length,+p.b||0))
bl.forEach(function(e,j){e.classList.toggle("hid",j>=b)})
ev("b="+b)
fit2()}
if(W.__followPending)W.__follow(W.__followPending)})();(function(){try{if(window.__hbHic)return
window.__hbHic=1
var cs=document.currentScript,src=cs&&cs.src?cs.src.replace(/follow\.js(\?.*)?$/,"hbar-hic.js"):"/hiraa/presenter/hbar-hic.js"
if(!/\?v=/.test(src))src+="?v=20261214h"
var s=document.createElement("script")
s.src=src
s.defer=true
document.head.appendChild(s)}catch(e){}})()