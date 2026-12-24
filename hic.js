(function(){const P={masks:'<path d="M2 3c3.3 1.4 6.7 1.4 10 0v7.5a5 5 0 0 1-10 0z"/><path d="M5 7.5h.01M9 7.5h.01M5 11.5c1.2 1 2.8 1 4 0"/><path d="M12 8c3.3 1.4 6.7 1.4 10 0v7.5a5 5 0 0 1-10 0"/><path d="M15 12.5h.01M19 12.5h.01M15 17.3c1.2-1 2.8-1 4 0"/>',hero:'<path d="M12 1.800v2.200M8.300 7.600C8.600 5.300 10 4 12 4s3.400 1.300 3.700 3.600"/><path d="M6.800 7.600h10.400l-1.700 10.800h-7zM8 21.500h8M9.200 18.400v3.100M14.800 18.400v3.100"/><path d="M12 10.600c1.500 1.600 1.900 2.400 1.900 3.300a1.900 1.900 0 0 1-3.800 0c0-.9.4-1.700 1.900-3.300z"/>',telescope:'<path d="M4 13l12-6 2 4-12 6z"/><path d="M16 7l3-1.5 2 4-3 1.5"/><path d="M10 16l-3 5M10 16l3 5"/><path d="M3 12.5l1 2"/>',crown:'<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/><path d="M5 19h14"/>',robot:'<rect x="4" y="8" width="16" height="11" rx="3"/><path d="M12 4v4M9 13h.01M15 13h.01M9.5 16h5M2 12v3M22 12v3"/><circle cx="12" cy="3.5" r="1"/>',feather:'<path d="M20 4c-7 0-13 5-13 12v4"/><path d="M20 4c0 8-5 13-12 13"/><path d="M7 20l-3 1M10 13h5M12 9h5"/>',print:'<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M6 14h12v7H6z"/>',edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',write:'<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.1 2.1 0 0 1 3 3L12 15l-4 1 1-4z"/>',book:'<path d="M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2z"/><path d="M22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z"/>',save:'<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-8H7v8M7 3v5h8"/>',clip:'<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>',plus:'<path d="M12 5v14M5 12h14"/>',up:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M17 8l-5-5-5 5M12 3v12"/>',down:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5M12 15V3"/>',trash:'<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6"/>',repeat:'<path d="M17 1l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>',refresh:'<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',chart:'<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>',check:'<path d="M20 6 9 17l-5-5"/>',phones:'<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1v-6h3zM3 19a2 2 0 0 0 2 2h1v-6H3z"/>',screen:'<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4M10 7l5 3-5 3z"/>',mic:'<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 19v3"/>',users:'<circle cx="9" cy="7" r="4"/><path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2M16 3.1a4 4 0 0 1 0 7.8M21 21v-2a4 4 0 0 0-3-3.9"/>',medal:'<circle cx="12" cy="15" r="6"/><path d="M8.5 10 6 2h4l2 5 2-5h4l-2.5 8"/>',cal:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',compass:'<circle cx="12" cy="12" r="10"/><path d="m16 8-2 6-6 2 2-6z"/>',vol:'<path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>',eye:'<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z"/><circle cx="12" cy="12" r="3"/>',gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v9H5v-9M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',shuffle:'<path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6"/>',mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/>',cam:'<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',lock:'<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',unlock:'<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',tool:'<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',cap:'<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5M22 10v6"/>',cards:'<rect x="2" y="6" width="13" height="16" rx="2"/><path d="M8 2h12a2 2 0 0 1 2 2v14"/>',bell:'<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/>',chat:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',star:'<path d="M12 1.800v2.200M8.300 7.600C8.600 5.300 10 4 12 4s3.400 1.300 3.700 3.600"/><path d="M6.800 7.600h10.400l-1.700 10.800h-7zM8 21.500h8M9.200 18.400v3.100M14.800 18.400v3.100"/><path d="M12 10.600c1.500 1.600 1.900 2.400 1.900 3.300a1.900 1.900 0 0 1-3.800 0c0-.9.4-1.700 1.900-3.300z"/>',lanF:'<path d="M12 1.800v2.200M8 21.500h8M9.200 18.400v3.100M14.800 18.400v3.100"/><path fill="currentColor" fill-rule="evenodd" d="M8.300 7.600C8.600 5.300 10 4 12 4s3.400 1.300 3.700 3.600h1.500l-1.700 10.800h-7L6.800 7.600zM12 9.600c1.900 2 2.300 3 2.300 4.100a2.300 2.300 0 0 1-4.600 0c0-1.100.4-2.100 2.300-4.100z"/>',home:'<path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',bolt:'<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',pin:'<path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',box:'<rect x="2" y="3" width="20" height="5" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8M10 12h4"/>',scale:'<path d="M12 3v18M5 21h14M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/>',bulb:'<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V16h8v-1.3A7 7 0 0 0 12 2z"/>',phone:'<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>',teach:'<rect x="9" y="3" width="13" height="9" rx="1"/><circle cx="5" cy="8" r="2.5"/><path d="M1.5 21v-3.5A3.5 3.5 0 0 1 5 14h1.5l3.5-3"/>',map:'<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3z"/><path d="M9 3v15M15 6v15"/>',type:'<path d="M4 7V4h16v3M9 20h6M12 4v16"/>',puzzle:'<path d="M19.4 14.9a2.5 2.5 0 1 0 0-3.8V7h-4.1a2.5 2.5 0 1 0-3.8 0H7.4v4.1a2.5 2.5 0 1 1 0 3.8V19h4.1a2.5 2.5 0 1 1 3.8 0h4.1z"/>',sprout:'<path d="M12 22v-9"/><path d="M12 13C12 8 8 6 3 6c0 5 4 7 9 7zM12 11c0-4 3-6 8-6 0 4-3 6-8 6z"/>',hand:'<path d="M18 11V6a2 2 0 0 0-4 0v5M14 10V4a2 2 0 0 0-4 0v6M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-6-2.4l-3.6-3.6a2 2 0 0 1 2.8-2.8L7 15"/>',mirror:'<ellipse cx="12" cy="10" rx="6" ry="8"/><path d="M12 18v4M8 22h8M10 6.5a3 3 0 0 1 2-1"/>',clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',play:'<circle cx="12" cy="12" r="10"/><path d="m10 8 6 4-6 4z"/>',door:'<path d="M5 21V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17M3 21h18"/><path d="M15 12h.01"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>',mosque:'<path d="M12 3c-3 2-5 3.5-5 6.5h10C17 6.5 15 5 12 3z"/><path d="M5 21V12h14v9M10 21v-4a2 2 0 0 1 4 0v4M2 21h20M21 21V8M3 21V8"/>',ext:'<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'}
const M={"🎬":"play","↗":"ext","🎒":"user","🪞":"mirror","⏰":"clock","▶":"play","🚪":"door","👦":"user","👧":"user","🧒":"user","🎖":"medal","👋":"hand","🖨":"print","✏":"edit","✎":"edit","📝":"write","✍":"write","🖋":"write","🗒":"write","📖":"book","📚":"book","📘":"book","📗":"book","💾":"save","📋":"clip","➕":"plus","📤":"up","⬇":"down","🗑":"trash","🔁":"repeat","🔄":"refresh","📊":"chart","📈":"chart","✅":"check","✔":"check","🎧":"phones","📽":"screen","📺":"screen","🎙":"mic","👨‍👩‍👧":"users","👥":"users","👪":"users","🏅":"medal","🏆":"medal","📅":"cal","📆":"cal","🗓":"cal","🧭":"compass","🔊":"vol","👁":"eye","👀":"eye","🎁":"gift","🔗":"link","📎":"link","🌍":"globe","🎯":"target","🎲":"shuffle","🔀":"shuffle","📄":"file","📑":"file","✉":"mail","📧":"mail","📬":"mail","📷":"cam","🔒":"lock","🗂":"box","🌙":"moon","🔓":"unlock","🎓":"cap","💭":"chat","🃏":"cards","🔑":"lock","🔔":"bell","💬":"chat","⭐":"star","✨":"star","★":"lanF","☆":"star","✦":"star","🏠":"home","🏡":"home","⚡":"bolt","🖼":"image","🛠":"tool","🔧":"tool","📌":"pin","📍":"pin","📦":"box","🗄":"box","📁":"box","🧳":"box","⚖":"scale","💡":"bulb","📲":"phone","🧑‍🏫":"teach","👩‍🏫":"teach","👨‍🏫":"teach","🗺":"map","🔤":"type","🧩":"puzzle","🌱":"sprout","🙋":"hand","🕌":"mosque","🌟":"star","📜":"file","📒":"book","🗣":"chat","📮":"mail","🛂":"file"}
const keys=Object.keys(M).sort((a,b)=>b.length-a.length)
window.__HIC={P,M}})();(function(){const H=window.__HIC
if(!H)return
const P=Object.assign({},H.P,{alert:'<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17h.01"/>',sky:'<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',shield:'<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',help:'<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',pause:'<circle cx="12" cy="12" r="10"/><path d="M10 9v6M14 9v6"/>',stop:'<circle cx="12" cy="12" r="10"/><rect x="9" y="9" width="6" height="6"/>',next:'<path d="m5 4 10 8-10 8zM19 5v14"/>',hourglass:'<path d="M6 2h12M6 22h12M7 2c0 5 5 6 5 10s-5 5-5 10M17 2c0 5-5 6-5 10s5 5 5 10"/>',kaaba:'<path d="M4 7l8-4 8 4v11l-8 4-8-4z"/><path d="M4 9.5l8 4 8-4"/>',heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>',school:'<path d="M3 21h18M5 21V10l7-5 7 5v11M10 21v-5h4v5"/>',coin:'<circle cx="12" cy="12" r="9"/><path d="M14.5 9.5c-.5-1-1.5-1.5-2.5-1.5-1.4 0-2.5.8-2.5 2s1.1 1.7 2.5 2 2.5.8 2.5 2-1.1 2-2.5 2c-1 0-2-.5-2.5-1.5M12 6.5v1.5M12 16v1.5"/>',flag:'<path d="M4 22V4M4 4h16v10H4"/><path d="M4 7.3h16M4 10.7h16"/>',ear:'<path d="M6 8.5a6 6 0 0 1 12 0c0 4-4 4.5-4 8a3 3 0 0 1-5.5 1.5"/><path d="M10 8.5a2 2 0 0 1 4 0"/>'})
const M2=Object.assign({},H.M,{"⏳":"hourglass","⌛":"hourglass","⏱":"clock","🕒":"clock","🕐":"clock","🧠":"bulb","🌟":"star","⚠":"alert","🛡":"shield","⚙":"gear","❓":"help","❔":"help","❌":"x","✖":"x","⏸":"pause","⏹":"stop","⏭":"next","▶️":"play","🕋":"kaaba","🕌":"mosque","🇦🇪":"flag","❤":"heart","💗":"heart","💚":"heart","🤍":"heart","🏫":"school","💰":"coin","💵":"coin","👂":"ear","🎤":"mic","🥇":"medal","🥈":"medal","🥉":"medal","🏆":"medal","🎮":"puzzle","🤝":"hand","✋":"hand","🤲":"hand","🐪":"mosque","🎭":"masks","🦸":"hero","🔭":"telescope","👑":"crown","🤖":"robot","🪶":"feather","🌠":"sky","🌿":"sprout","🌳":"sprout","🌴":"sprout","📜":"file","📒":"book","📓":"book","📙":"book","📕":"book","🗒":"write","📨":"mail","🗃":"box","🧪":"bulb","🔬":"bulb","📢":"vol","📣":"vol","🔈":"vol","🔉":"vol","🔇":"vol","🧑‍🎓":"user","👩‍🎓":"user","👨‍🎓":"user","👤":"user","👩":"user","👨":"user","🧕":"user","👴":"user","👵":"user","🏁":"target","🚩":"pin","📐":"tool","🧮":"chart","📉":"chart","🗳":"box","🪜":"chart","🧾":"file","📃":"file","📰":"file","🌐":"globe","🗣":"chat","🗨":"chat"})
const keys=Object.keys(M2).map(k=>k.replace(/️/g,"")).sort((a,b)=>b.length-a.length)
const MAP={}
Object.keys(M2).forEach(k=>{MAP[k.replace(/️/g,"")]=M2[k]})
const esc=x=>x.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")
const EMO="(?:[\\u{1F1E6}-\\u{1F1FF}]{2}|(?:[\\u{1F300}-\\u{1FAFF}\\u{2600}-\\u{26FF}\\u{2700}-\\u{2712}\\u{2714}\\u{2716}-\\u{2756}\\u{2758}-\\u{27BF}\\u{2B50}\\u{2B55}\\u{231A}\\u{231B}\\u{23E9}-\\u{23FA}\\u{25B6}\\u{25C0}\\u{2934}\\u{2935}\\u{2B05}-\\u{2B07}]|\\u{2605})\\uFE0F?(?:\\u200D[\\u{1F300}-\\u{1FAFF}\\u{2600}-\\u{27BF}]\\uFE0F?)*)"
const RE=new RegExp("("+keys.map(esc).join("|")+")\\uFE0F?|"+EMO,"gu")
const TEST=new RegExp("[\\u{1F170}-\\u{1F19A}\\u{20E3}\\u{1F1E6}-\\u{1F1FF}\\u{1F300}-\\u{1FAFF}\\u{2600}-\\u{27BF}\\u{2B50}\\u{231A}\\u{231B}\\u{23E9}-\\u{23FA}\\u{25B6}\\u{2605}]","u")
const DOTS={"🔴":"#D64545","🟠":"#E8892B","🟡":"#E8B923","🟢":"#2E9E5B","🔵":"#2F6FD6","🟣":"#7A4FC2","⚪":"#D9DEE3","⚫":"#333","🟥":"#D64545","🟧":"#E8892B","🟨":"#E8B923","🟩":"#2E9E5B","🟦":"#2F6FD6"}
const KEEP=new Set(["✓","✗","✕","☐","☑","✔"])
const SKIPC="textarea, input, select, option, [contenteditable], script, style, svg, code, .qf, .td-quran, .quran-ref, .mf, .mk-ayah, .kid-ic, .kid-pic, .kid-boy, .ky-pic, [class^='arc'], [class*=' arc-'], #arcBox, .em-keep, .emoji-pick, hg-i"
const PICC=".q-stem, .q-opt, .ut-rev, .q-match, .q-order, .bs-body, .drl-q, .sm-words, .sm-mqs, .sm-mopts, .sm-q > p, .vc-stem, .vc-opts, .uc-prev, .prep-q, .lv-q, .lv-q-en, .lv-opt, .lv-pq, .lv-btns, .pv-stem, .pv-opts, .paper-stem, .paper-opts, .rc-q, .fr-h, .fr-opts, .pl-stem, .pl-opt, .kg-stem, .kg-opt, .dn-scene, .dn-stem, .dn-opt, .tk-list, .tk-bank, .rem-sheet ol, .pg .q, "+".rd-pre-e, .fc-card, .g-opt, .g-chip, .g-sentence, .rd-art, .rd-txt, .rd-words, .rd-conf, .rd-cv-art, .lv-podium, .race-list, .lv-board, .ky-flip"
const CS=document.currentScript,OWN=CS&&/hic\.js/.test(CS.src||""),BASE=OWN?CS.src.replace(/hic\.js.*$/,""):location.href.split("#")[0]
const STUDENT=OWN&&!/teacher-deck|lesson-deck|teacher-guide/.test(location.pathname)
const PRE=/(?:[0-9]\uFE0F?\u20E3|[\u{1F170}-\u{1F19A}]\uFE0F?|[\u{1F1E6}-\u{1F1FF}]{2}|[\u{1F300}-\u{1FAFF}\u231A\u231B\u23E9-\u23FA\u25B6\u25C0\u2600-\u27BF\u2B00-\u2BFF]\uFE0F?[\u{1F3FB}-\u{1F3FF}]?(?:\u200D[\u{1F300}-\u{1FAFF}\u2600-\u27BF]\uFE0F?[\u{1F3FB}-\u{1F3FF}]?)*)/gu
const SAME={"🗝":"🔑","🗨":"💬","🌆":"🏙","👭":"👫","🐏":"🐑","💙":"❤","🖤":"❤","🤎":"❤","💖":"❤","🔸":"🔹","🗃":"📦","⌛":"⏳","📨":"✉","📩":"✉","🤚":"✋","🚙":"🚗","🚕":"🚗","🚐":"🚌","🚍":"🚌","🗻":"⛰","🌺":"🌸","🛳":"🚢","👩‍🍳":"👨‍🍳","🔈":"🔊","📂":"📁","🚃":"🚂","🍏":"🍎","🥩":"🍖","🍜":"🍝","🥘":"🍲","🐣":"🐥","🌩":"⛈","👨‍💻":"💻","👩‍💻":"💻","🧑‍💻":"💻","🕗":"🕒","🕓":"🕒","🕑":"🕒","👩‍👧‍👦":"👨‍👩‍👧‍👦","👨‍👩‍👦‍👦":"👨‍👩‍👧‍👦","👨‍👧‍👦":"👨‍👩‍👧‍👦","👩‍👧":"👨‍👩‍👧","👩‍👦":"👨‍👩‍👧","🧑‍🦱":"🧑","👨‍💼":"🧑‍💼","👩‍🚀":"🧑‍🚀","👨‍🔧":"🧑‍🔧","👩‍⚖":"🧑‍⚖","🧑‍🦳":"👴","🥉":"🏅","🔕":"🔔","🟧":"🟠","📽":"🎬","🎦":"🎬","🌨":"❄","🌥":"⛅","🏐":"⚽","🐳":"🐋","🍀":"🌿","👜":"🎒","👝":"🎒","👚":"👕"}
let REG=null,picP=null
const nk=e=>String(e||"").replace(/[\uFE0E\uFE0F]|[\u{1F3FB}-\u{1F3FF}]/gu,"")
const js=u=>new Promise((ok,no)=>{const el=document.createElement("script")
el.src=u
el.onload=ok
el.onerror=()=>{el.remove()
no(new Error(u))}
document.head.append(el)})
const picLoad=()=>picP||(picP=Promise.all([fetch(new URL("art/icon-registry.json",BASE).href).then(r=>r.ok?r.json():{}).catch(()=>({})).then(j=>{const pp=j&&j.pictures||{},o={}
Object.keys(pp).forEach(k=>{o[nk(k)]=pp[k]})
REG=o}),(OWN&&!window.HiraGI?js(new URL("pix.js",BASE).href):Promise.resolve()).then(()=>window.HiraGP||js(new URL(window.HIRA_PICS_URL||"gamepics.js",BASE).href)).catch(()=>{})]))
const BADGE={"🅿":"P","🅰":"A","🅱":"B","🆎":"AB","🆘":"SOS","🆚":"VS","🆔":"ID","🆕":"NEW","🆓":"FREE","🆗":"OK"}
const box48=b=>`<svg viewBox="0 0 48 48" fill="none" stroke="#2B2A26" stroke-width="2.4" stroke-linejoin="round" aria-hidden="true" style="display:block;width:100%;height:100%">${b}</svg>`
const STAR=box48('<path d="M24.300 5c1.800 4.600 3.300 8.400 5.200 12.300 4.500.6 8.700 1 13 1.900-3 3.400-6.300 6.300-9.700 9.200.9 4.500 2 8.700 2.700 13.300-4-2.300-7.600-4.400-11.300-6.900-3.900 2.300-7.500 4.700-11.500 6.700.9-4.500 1.800-8.700 3-13.100-3.400-3.100-6.800-6-9.700-9.500 4.400-.8 8.600-1.200 13-1.600 1.800-4 3.400-8 5.300-12.300z" fill="#F5C16B"/>')
const draw1=k=>{const n=/^[0-9]\u20E3/.test(k)?k[0]:BADGE[k]
if(n)return box48(`<path d="M8 6.500c11-1 21-1 32 0 1.300 11 1.300 23 0 34.500-11 1-21 1-32 0-1.300-11.500-1.300-23.500 0-34.500z" fill="#CAE3F5"/><text x="24" y="${n.length>2?29:33}" text-anchor="middle" font-size="${n.length>3?13:n.length>2?15:n.length>1?20:26}" font-weight="700" font-family="Thmanyah Sans,Arial,sans-serif" fill="#2B2A26" stroke="none">${n}</text>`)
const f=REG&&REG[k]
if(f)return`<img src="${new URL("art/"+f+(/\.\w+$/.test(f)?"":".webp"),BASE).href}" alt="" style="display:block;width:100%;height:100%;object-fit:contain;margin:0;border:0;border-radius:0;box-shadow:none;background:none">`
return window.HiraGI&&window.HiraGI.art(k)||""}
const QS=".q-stem, .q-opt, .ut-rev, .bs-body, .pv-stem, .pv-opts, .paper-stem, .paper-opts, .lv-q, .lv-opt, .pg .q",QPIC={"🌙":"icons-v13/crescent.webp","👁":"icons-v13/eye.webp","✋":"icons-v15/raised-hand.webp","🇦🇪":"icons-v13/uae-flag.webp","✏":"icons-v13/pencil.webp","😢":"icons-v13/sad-child.webp","🍭":"icons-v13/sweet.webp","⭐":"star","🧢":"cap","🥒":"cucumber","🐸":"frog","🍓":"strawberry","🐇":"rabbit","🐊":"crocodile","👧":"girl","👩‍⚕":"doctor","📕":"book","🍅":"tomato","🐥":"chick","🕒":"clock3","⚪":"circle","🟦":"square","🔴":"red-spot","🍟":"fries","➡":"arrow"}
const qDrawn=(el,e)=>{const f=QPIC[nk(e)]
return f&&el.closest(QS)?`<img src="${new URL("art/"+(/\.\w+$/.test(f)?f:"qpic/"+f+".svg"),BASE).href}" alt="" style="display:block;width:100%;height:100%;object-fit:contain;margin:0;border:0;border-radius:0;box-shadow:none;background:none">`:""}
const qSize=el=>{const o=el.closest(".q-opt"),st=!o&&el.closest(".q-stem"),has=x=>/[\p{L}\p{N}]/u.test([...x.childNodes].map(c=>c.nodeType===3||!c.querySelector||!c.matches("hg-i")?c.textContent:"").join("").replace(PRE,""))
if(o&&!has(el.parentNode))el.style.setProperty("--hp","3.6em")
else if(st&&!(el.previousSibling&&has({childNodes:[el.previousSibling]})))el.style.setProperty("--hp","2.5em")}
const drawn=e=>{const k=nk(e),g=k.replace(/\u200D[\u2640\u2642]/g,"")
return draw1(k)||draw1(g)||SAME[g]&&draw1(SAME[g])||""}
const fillPic=el=>{qSize(el)
const e=el.dataset.e,a=qDrawn(el,e)||(/^(⭐|🌟)/.test(e)&&!el.closest(".rd-conf, .lv-podium, .race-list, .lv-board")?STAR:drawn(e))
if(a){el.firstChild.innerHTML=a
const c=el.firstChild.firstElementChild
if(c){c.style.cssText+=";display:block;width:100%;height:100%;margin:0"
const v2=c.matches("svg, img")?null:c.querySelector("svg, img")
if(v2)v2.style.cssText+=";display:block;width:100%;height:100%;margin:0"}return}if(el.closest(".rd-art, .rd-cv-art")&&window.HI){el.firstChild.innerHTML=window.HI.pic("kitab",{size:48})
return}const k=MAP[nk(e)]
if(k&&P[k])el.firstChild.innerHTML=svg(k).replace('class="bi"','style="display:block;width:100%;height:100%"')
else el.style.display="none"}
const picText=t=>{const v=t.nodeValue,D=t.ownerDocument,f=D.createDocumentFragment(),els=[]
let m,last=0
PRE.lastIndex=0
while(m=PRE.exec(v)){if(KEEP.has(nk(m[0]))||/^[\u2713-\u2718]/.test(m[0]))continue
const el=D.createElement("hg-i")
el.className="hg-pic"
el.dataset.e=m[0]
el.style.cssText="display:inline-block;position:relative;width:var(--hp,1.5em);height:var(--hp,1.5em);vertical-align:middle;margin-inline:.12em;line-height:1"
el.innerHTML='<i style="display:block;width:100%;height:100%"></i><b style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap"></b>'
el.lastChild.textContent=m[0]
f.append(v.slice(last,m.index),el)
els.push(el)
last=m.index+m[0].length}if(!els.length)return
f.append(v.slice(last))
t.replaceWith(f)
if(REG&&window.HiraGP)els.forEach(fillPic)
else picLoad().then(()=>els.forEach(fillPic))}
const UIK=new Set(["✏","📝","✍","📖","💾","📋","➕","📤","⬇","🗑","🔁","🔄","✅","✔","🎧","🎙","🎤","🔊","🔈","🔇","👁","🔗","🔀","🔒","🔓","💬","⭐","🌟","✨","★","☆","✦","▶","⏳","⏱","❓","❔","❌","✖","⏸","⏹","⏭","⚠","⚙","🏅","🏆","🥇","🥈","🥉","💡","🎯","🔤","🏮"])
const THING=new Set(["🧠","🔬","🧪","🐪","🌿","🌳","🌴","🕌","🕋","❤","💗","💚","🤍","🏫","💰","💵","👂","🎭","🔭","👑","🤖","🪶","📜","👩","👨","🧕","👴","👵","👦","👧","🧒","🎒","🪞","🎁","🚪","🧭","🌙","🏠","🏡","🌱","🔑","🧳","🌍","🗺","🇦🇪"])
const svg=k=>`<svg class="bi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[k]}</svg>`
const STARS=new Set(["⭐","🌟","★","☆","✨"]),skyNear=e=>{if(document.getElementById("main"))return false
const T=x=>String(x&&x.textContent||""),own=T(e),up=T(e.parentElement)
return/نجم|نجوم|كوكب|كواكب|\bstars?\b|\bplanets?\b/i.test((own.trim().length>6||up.length>160?own:up).slice(0,200).replace(/[\u064B-\u0652\u0670]/g,""))}
const fixText=(t,pr=true)=>{const v=t.nodeValue
if(!v||!TEST.test(v))return
const par=t.parentElement
if(!par||par.closest(SKIPC))return
if(par.closest(PICC)){picText(t)
return}const D=t.ownerDocument
const alone=pr&&!v.replace(RE,"").trim()&&!(par.textContent||"").replace(RE,"").trim()
RE.lastIndex=0
let m,last=0,changed=false
const f=D.createDocumentFragment()
while(m=RE.exec(v)){const raw=m[0],base0=raw.replace(/️/g,""),base=STARS.has(base0)&&skyNear(par)?"🌠":base0
if(KEEP.has(base))continue
const k=MAP[base]
const dc=DOTS[base]
if(alone&&!dc&&!(k&&P[k])||STUDENT&&(alone?!UIK.has(base0)&&!dc:THING.has(base0))){if(STUDENT||pr&&!OWN){picText(t)
return}continue}f.appendChild(D.createTextNode(v.slice(last,m.index)))
if(dc){const sp=D.createElement("span")
sp.className="em-dot"
sp.style.cssText=`background:${dc};display:inline-block;width:.7em;height:.7em;border-radius:50%;margin-inline:.1em .35em`
f.appendChild(sp)
last=m.index+raw.length}else if(k&&P[k]){const sp=D.createElement("span")
sp.className="bi-w bi-in"
sp.style.cssText="display:inline-flex;vertical-align:-.15em;margin-inline:.1em .3em"
sp.innerHTML=svg(k).replace('class="bi"','class="bi" width="1.1em" height="1.1em" style="width:1.1em;height:1.1em"')
f.appendChild(sp)
last=m.index+raw.length}else{last=m.index+raw.length
if(v.charAt(last)===" "&&(m.index===0||v.charAt(m.index-1)===" "))last++}changed=true}if(!changed)return
f.appendChild(D.createTextNode(v.slice(last)))
t.parentNode.replaceChild(f,t)}
const walk=(root,pr)=>{if(!root)return
if(root.nodeType===3){fixText(root,pr)
return}if(root.nodeType!==1)return
const opts=root.tagName==="OPTION"?[root]:root.querySelectorAll?[...root.querySelectorAll("option")]:[]
opts.forEach(o=>{const v=o.textContent
if(v&&TEST.test(v))o.textContent=v.replace(RE,x=>KEEP.has(x.replace(/\uFE0F/g,""))?x:"").replace(/\s{2,}/g," ").trim()})
if(root.closest&&root.closest(SKIPC))return
const w=root.ownerDocument.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>TEST.test(n.nodeValue)?1:3})
const list=[]
let n
while(n=w.nextNode())list.push(n)
list.forEach(x=>fixText(x,pr))
if(root.querySelectorAll)root.querySelectorAll("[placeholder],[title],[aria-label]").forEach(el=>["placeholder","title","aria-label"].forEach(a=>{const v=el.getAttribute(a)
if(v&&TEST.test(v))el.setAttribute(a,v.replace(RE,x=>KEEP.has(x.replace(/️/g,""))?x:"").replace(/\s{2,}/g," ").trim())}))}
let pend=new Set,q=false
const flush=()=>{q=false
const arr=[...pend]
pend=new Set
arr.forEach(n=>{if(n.isConnected)walk(n)})}
new MutationObserver(recs=>{recs.forEach(r=>{if(r.type==="characterData")pend.add(r.target)
else r.addedNodes.forEach(n=>pend.add(n))})
if(!q&&pend.size){q=true
requestAnimationFrame(flush)}}).observe(document.documentElement,{childList:true,subtree:true,characterData:true})
walk(document.body)
if(!OWN)setTimeout(()=>{try{if(Object.keys(localStorage).some(k=>/^sb-.*-auth-token$/.test(k)))picLoad()}catch(e){}},8e3)
window.__hicLine=e=>{const k=MAP[String(e||"").replace(/\uFE0F/g,"")]
return k&&P[k]?svg(k):""}
window.__hicClean=d=>{try{if(!d||d===document)return
if(d.body)walk(d.body,true)
if(d.title&&TEST.test(d.title))d.title=d.title.replace(RE,"").trim()}catch(e){}}})();(function(){if(!/student-journey\.html$/.test(location.pathname))return
var faces=[[400,"Regular"],[500,"Medium"],[600,"Bold"],[700,"Bold"],[800,"Black"],[900,"Black"]],css="";["Thmanyah Display","Thmanyah Text","Thmanyah Sans"].forEach(function(n){faces.forEach(function(x){css+='@font-face{font-family:"'+n+'";font-weight:'+x[0]+';src:url("/art/fonts/qomra-'+x[1]+'.woff2") format("woff2");font-display:swap;unicode-range:U+0000-002F,U+003A-0040,U+005B-0060,U+007B-00BF,U+0250-10FFFF}'})})
css+='.scene.verse .txt{font-family:"Uthmanic Hafs","Amiri Quran",serif!important}'+"#top .ttl b{white-space:normal!important;overflow:visible!important;text-overflow:clip!important;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;line-height:1.35}"
var st=document.createElement("style")
st.id="hjFont"
st.textContent=css;(document.head||document.documentElement).appendChild(st)})();(function(){if(!/student-journey\.html$/.test(location.pathname))return
var st=document.createElement("style"),L="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#5E5540" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2.500"/><path d="M8 11V7.500a4 4 0 0 1 8 0V11"/></svg>')
st.textContent='.node.locked .lbl::before{content:""!important;display:inline-block;width:13px;height:13px;margin-inline-end:4px;vertical-align:-1px;background:url("'+L+'") center/contain no-repeat}';(document.head||document.documentElement).appendChild(st)})()