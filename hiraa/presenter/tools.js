/* حراء · أدوات العروض في كل المواد والمسارات (المجموعات، فكّر–زاوج، التقرير، ولي الأمر، الحركة، مراحل الحصة)،
   وقناديل قياس التقدّم في التربية الإسلامية للصفوف 5–12.
   يُحقن من المنصة قبل hbar.js، ولا يعدّل ملف العرض. يقرأ بيانات الدرس من الشرائح نفسها. */
(function(){
  "use strict";
  var W=window,D=document,tb=D.getElementById("tb");
  if(!tb||W.__hbTools)return; W.__hbTools=1;
  const S=[].slice.call(D.querySelectorAll(".sl")); if(!S.length)return;
  const EN=(D.documentElement.lang||"").toLowerCase()==="en";
  const CODE=((W.__hiraa&&W.__hiraa.lesson)||(location.pathname.match(/GLB-(?:AR|IE)-[A-Z]+-LV\d+(?:-U\d+)?/)||location.pathname.match(/IE-Y\d+-N+-T\d-L\d+/)||location.pathname.match(/\/([A-Z]{2}-[A-Z0-9-]+)\/[^/]*$/)||[0,"IE"]).slice(-1)[0]);
  /* منهج حراء العالمي (GLB-*): مستوى لا صف، وبلا ذكر لدولة أو هيئة. NEU لا تمسّ نص الدروس الأخرى */
  const GL=/^GLB-/.test(CODE),NEU=s=>GL?String(s).replace(/\s*\(ADEK \/ KHDA\)/g,"").replace(/في مجتمع الإمارات/g,"في مجتمعنا").replace(/وثقافتنا في الإمارات/g,"وثقافتنا").replace(/identity and culture in the UAE/g,"our identity and culture").replace(/in UAE society/g,"in our society").replace(/UAE identity/g,"Our identity"):s;
  const gr=(CODE.match(GL?/-LV0*(\d+)/:/-Y(\d+)/)||[])[1],IE=/^IE-/.test(CODE),SUB=GL?CODE.slice(4,6):CODE.slice(0,2);
  const GRADE=GL?(EN?"Level ":"المستوى ")+gr:SUB==="IG"?"IGCSE":EN?"Year "+(gr||""):({"1":"الصف الأول","2":"الصف الثاني","3":"الصف الثالث","4":"الصف الرابع","5":"الصف الخامس","6":"الصف السادس","7":"الصف السابع","8":"الصف الثامن","9":"الصف التاسع","10":"الصف العاشر","11":"الصف الحادي عشر","12":"الصف الثاني عشر"}[gr]||"");
  const clean=s=>String(s||"").replace(/\s+/g," ").trim();
  const coverH=S[0].querySelector("h1,h2");
  const TITLE=clean(coverH?coverH.innerHTML.replace(/<br[^>]*>/g," ").replace(/<[^>]+>/g,""):D.title);

  /* ---------- القناديل ---------- */
  const LAMP=["<svg class=\"lp\" data-lv=\"1\" viewBox=\"0 0 100 100\" aria-hidden=\"true\" style=\"width:__S__px;height:__S__px;flex:none;display:block\"><circle cx=\"50\" cy=\"50\" r=\"50\" fill=\"#FBE1DD\"/><g transform=\"translate(50 50) scale(.86) translate(-50 -50)\"><g fill=\"none\" stroke=\"#2B4A78\" stroke-width=\"3.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M49.5 9c.3 3 .1 5 .4 7\"/><path d=\"M44 16.5c4-1.2 8-1.1 12.3.3\"/><path d=\"M38 27.5c3.5-6.8 20-7.6 24.6.2\"/><path d=\"M35.2 28.8c9.6-1.9 20.4-1.7 30.1.4\"/><path d=\"M37.3 30.5c-4.1 14.2-5.2 33.8-1.6 51.2\"/><path d=\"M63.4 30.8c3.6 15.1 4.4 33.6.9 50.5\"/><path d=\"M44.6 31c-1.5 16.6-1.3 33.2.4 50.2\" opacity=\".55\"/><path d=\"M55.8 31.2c1.2 16.5 1 33.1-.7 50\" opacity=\".55\"/><path d=\"M33.8 82.4c10.9 2.4 22 2.2 33.4-.3\"/><path d=\"M40 86.6c6.5 1.4 13.4 1.3 20.4-.2\"/><path d=\"M45.5 90.8c3 .5 6.2.4 9.3-.1\"/></g></g></svg>", "<svg class=\"lp\" data-lv=\"2\" viewBox=\"0 0 100 100\" aria-hidden=\"true\" style=\"width:__S__px;height:__S__px;flex:none;display:block\"><circle cx=\"50\" cy=\"50\" r=\"50\" fill=\"#FFF0C2\"/><g transform=\"translate(50 50) scale(.86) translate(-50 -50)\"><ellipse cx=\"50\" cy=\"66\" rx=\"14\" ry=\"16\" fill=\"#FFD98A\" opacity=\".55\"/><path d=\"M50 74c-5-3-6-9-1-15 1 4 4 5 4 9 1-2 2-3 2-5 3 5 1 10-5 11z\" fill=\"#F0A23A\"/><g fill=\"none\" stroke=\"#2B4A78\" stroke-width=\"3.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M49.5 9c.3 3 .1 5 .4 7\"/><path d=\"M44 16.5c4-1.2 8-1.1 12.3.3\"/><path d=\"M38 27.5c3.5-6.8 20-7.6 24.6.2\"/><path d=\"M35.2 28.8c9.6-1.9 20.4-1.7 30.1.4\"/><path d=\"M37.3 30.5c-4.1 14.2-5.2 33.8-1.6 51.2\"/><path d=\"M63.4 30.8c3.6 15.1 4.4 33.6.9 50.5\"/><path d=\"M44.6 31c-1.5 16.6-1.3 33.2.4 50.2\" opacity=\".55\"/><path d=\"M55.8 31.2c1.2 16.5 1 33.1-.7 50\" opacity=\".55\"/><path d=\"M33.8 82.4c10.9 2.4 22 2.2 33.4-.3\"/><path d=\"M40 86.6c6.5 1.4 13.4 1.3 20.4-.2\"/><path d=\"M45.5 90.8c3 .5 6.2.4 9.3-.1\"/></g></g></svg>", "<svg class=\"lp\" data-lv=\"3\" viewBox=\"0 0 100 100\" aria-hidden=\"true\" style=\"width:__S__px;height:__S__px;flex:none;display:block\"><circle cx=\"50\" cy=\"50\" r=\"50\" fill=\"#DCF0E1\"/><g transform=\"translate(50 50) scale(.86) translate(-50 -50)\"><circle cx=\"50\" cy=\"64\" r=\"40\" fill=\"#FFE7A8\" opacity=\".45\"/><ellipse cx=\"50\" cy=\"66\" rx=\"18\" ry=\"20\" fill=\"#FFC94D\" opacity=\".75\"/><g stroke=\"#E8A93A\" stroke-width=\"3\" stroke-linecap=\"round\"><path d=\"M14 60l-7-2\"/><path d=\"M86 60l7-2\"/><path d=\"M20 36l-6-5\"/><path d=\"M80 36l6-5\"/></g><path d=\"M50 77c-8-4-9-13-1-22 1 6 6 7 6 13 2-3 3-4 3-7 5 7 1 15-8 16z\" fill=\"#E8892A\"/><path d=\"M50 74c-3-2-3-6 0-9 2 3 3 6 0 9z\" fill=\"#FFF1C2\"/><g fill=\"none\" stroke=\"#2B4A78\" stroke-width=\"3.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M49.5 9c.3 3 .1 5 .4 7\"/><path d=\"M44 16.5c4-1.2 8-1.1 12.3.3\"/><path d=\"M38 27.5c3.5-6.8 20-7.6 24.6.2\"/><path d=\"M35.2 28.8c9.6-1.9 20.4-1.7 30.1.4\"/><path d=\"M37.3 30.5c-4.1 14.2-5.2 33.8-1.6 51.2\"/><path d=\"M63.4 30.8c3.6 15.1 4.4 33.6.9 50.5\"/><path d=\"M44.6 31c-1.5 16.6-1.3 33.2.4 50.2\" opacity=\".55\"/><path d=\"M55.8 31.2c1.2 16.5 1 33.1-.7 50\" opacity=\".55\"/><path d=\"M33.8 82.4c10.9 2.4 22 2.2 33.4-.3\"/><path d=\"M40 86.6c6.5 1.4 13.4 1.3 20.4-.2\"/><path d=\"M45.5 90.8c3 .5 6.2.4 9.3-.1\"/></g></g></svg>"];
  const lamp=(n,size)=>LAMP[n-1].replace(/__S__/g,size);
  const lampEl=(n,size)=>{const t=D.createElement("span");t.innerHTML=lamp(n,size);return t.firstChild;};
  const textNodes=(root,fn)=>{const w=D.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;const a=[];while((n=w.nextNode()))a.push(n);a.forEach(fn);};
  if(IE)S.forEach(s=>{
    /* الصفوف 6–8: أزرار العدّ 1/2/3 */
    let hit=false;
    s.querySelectorAll(".prs .fc>span:first-child, .leg>span>span:first-child").forEach(sp=>{const n=+sp.textContent.trim();if(n>=1&&n<=3&&!sp.querySelector("svg")){sp.replaceWith(lampEl(n,sp.closest(".leg")?46:62));hit=true;}});
    /* الصف الخامس: دوائر 1–5 في شريحتي قياس التقدّم */
    if(s.id==="progress"||s.id==="progress2"){
      const rows=new Set();s.querySelectorAll("b").forEach(el=>{if(el.textContent.trim()!=="5")return;let r=el;while(r!==s&&r.textContent.replace(/\s/g,"").length<5)r=r.parentElement;if(r.textContent.replace(/\s/g,"")==="12345")rows.add(r);});
      rows.forEach(r=>{r.innerHTML="";r.style.cssText+=";display:flex;flex-direction:row;justify-content:space-between;gap:14px;align-items:center";[1,2,3].forEach(n=>r.appendChild(lampEl(n,46)));hit=true;});
      if(rows.size){s.querySelectorAll("p").forEach(p=>{const t=p.textContent.replace(/[\u064B-\u0652]/g,"");
          if(/من 1 [اإ]لى 5/.test(t))p.innerHTML=s.id==="progress"?"اِخْتَرِ الْقِنْديلَ الَّذي يُشْبِهُكَ في كُلِّ مِعْيارٍ <b>قَبْلَ</b> الدَّرْسِ.":"اِخْتَرِ الْقِنْديلَ الَّذي يُشْبِهُكَ الْآنَ <b>بَعْدَ</b> الدَّرْسِ، وَقارِنْهُ بِقِنْديلِكَ في أَوَّلِ الْحِصَّةِ.";
          else if(EN&&/rate yourself/i.test(t))p.innerHTML=s.id==="progress"?"Choose the lantern that matches you for each criterion <b>before</b> the lesson.":"Choose your lantern again <b>after</b> the lesson and compare it with your first one.";});
        /* مفتاح القناديل داخل صندوق التعليمات حتى لا يزاحم التذييل */
        const box=[...s.children].find(c=>c.tagName==="DIV"&&getComputedStyle(c).position!=="absolute"&&c.children.length===1&&c.firstElementChild.tagName==="P"&&!/12345/.test(c.textContent));
        const leg=D.createElement("div");leg.className="lp-leg";leg.style.cssText="display:flex;justify-content:center;gap:28px;font-size:22px;color:#5B6472;flex:none;white-space:nowrap";
        (EN?["Not yet","A little","I can do it"]:["لا أَعْرِفُ بَعْدُ","أَعْرِفُ قَليلًا","أَعْرِفُ جَيِّدًا"]).forEach((t,k)=>{const p=D.createElement("span");p.style.cssText="display:flex;align-items:center;gap:8px";p.appendChild(lampEl(k+1,40));p.appendChild(D.createTextNode(t));leg.appendChild(p);});
        if(box){box.style.display="flex";box.style.alignItems="center";box.style.gap="24px";box.firstElementChild.style.flex="1";box.appendChild(leg);}}
    }
    if(!hit)return;
    s.querySelectorAll("h1,h2").forEach(h=>{const t=clean(h.textContent);if(t==="My confidence now")h.textContent="Progress check: after the lesson";else if(t==="ثِقَتي الْآنَ")h.textContent="قِياسُ التَّقَدُّمِ: بَعْدَ الدَّرْسِ";});
    textNodes(s,n=>{let v=n.nodeValue;
      v=v.replace("ثِقَتي الْآنَ",/^\s*ثِقَتي الْآنَ\s*$/.test(v)?"قِياسُ التَّقَدُّمِ: بَعْدَ الدَّرْسِ":"ثِقَتي الْآنَ").replace(/^\s*My confidence now\s*$/,"Progress check: after the lesson")
       .replace(/أختار الوجه الذي|أختار الرقم الذي/,"أختار القنديل الذي").replace(/the (face|number) that/i,"the lantern that");
      if(v!==n.nodeValue)n.nodeValue=v;});
    s.querySelectorAll(".pcmp").forEach(el=>{const fix=()=>{const t=el.textContent;if(t.indexOf("🟢")>-1)el.textContent=t.replace(/🟢\s*(\d+)\s*←\s*(\d+)/,(m,a,b)=>(EN?"before "+a+" → now "+b:"قبل "+a+" ← الآن "+b));};new MutationObserver(fix).observe(el,{childList:true,characterData:true,subtree:true});fix();});
  });

  /* ---------- المادة وبيانات الدرس من المنصة (لملخص ولي الأمر) ---------- */
  const SUBJ=({AR:["اللغة العربية","Arabic"],SS:["الدراسات الاجتماعية","Social Studies"],EH:["الدراسات الاجتماعية","Social Studies"],SN:["السنع الإماراتي","Emirati Sanaa"]})[SUB]||["التربية الإسلامية","Islamic Education"];
  let DB=null;
  try{const H=W.__hiraa;if(H&&H.sb&&!IE&&!GL)H.sb.from("lessons").select("title_ar,title_en,objective_ar,objective_en,success_criteria(statement_ar,statement_en,sort_order)").eq("code",CODE).maybeSingle().then(r=>{if(r&&r.data)DB=r.data;},()=>{});}catch(e){}
  const bare=t=>clean(t).replace(/[\u064B-\u0652\u0640]/g,"");

  /* ---------- مراحل الحصة: قائمة تنقل بين محطات الدرس، تُقرأ من عناوين الشرائح ---------- */
  if(!D.getElementById("phaseStrip")){
    const inf=S.map(s=>({id:s.id||"",t:bare([...s.querySelectorAll("h1,h2,h3")].map(x=>x.textContent).join(" | ")||s.textContent.slice(0,80))}));
    const find=(from,ids,re)=>{for(let i=from;i<inf.length;i++)if(ids.test(inf[i].id)||re.test(inf[i].t))return i;return -1;};
    const goal=find(1,/^(goal|objectives)$/,/هدف|معايير|وجهتنا|[إا]لى [أا]ين نمضي|مسار التعلم|objective|success criteria|learning goal/i);
    const grp=find(Math.max(goal,1)+1,/^(groups|groupmap|g1)$/,/العمل الجماعي|المجموعة 1|[أا]ربع مجموعات|كل مجموعة|مهام المجموعات|تحدي المجموعات|[أا]نشطة متمايزة|المهمة المشتركة|group (work|task|challenge)|our groups|group 1/i);
    const solo=grp<0?-1:find(grp+1,/^solo$/,/وحدي|فردي|[أا]نت تفعل|independent|individual|on my own|by myself|my turn/i);
    const end=find(Math.max(grp,solo,Math.floor(inf.length/2))+1,/^(quick|progress2|exit)$/,/الخروج|الختامي|نختم|exit (ticket|card|question)|exit$/i);
    const P=[[0,"التهيئة","Starter","#6B7BA7"],[goal,"الهدف والتعلّم","Goal and learning","#1266BB"],[grp,"العمل التعاوني","Group work","#3E9E5B"],[solo,"التطبيق الفردي","Independent work","#8C5D27"],[end,"التقويم والختام","Check and close","#417EAA"]].filter(p=>p[0]>=0);
    const okP=P.every((p,i)=>!i||p[0]>P[i-1][0])&&P.length>=3;
    if(okP){
      const nav=D.createElement("nav");nav.id="phaseStrip";nav.style.display="none";nav.dir=EN?"ltr":"rtl";nav.setAttribute("aria-label",EN?"Lesson phases":"مراحل الحصة");
      const c=D.createElement("style");c.textContent='#phaseStrip{background:#0B2F52;font-family:Alexandria,system-ui,-apple-system,sans-serif}#phaseStrip button{border:0;border-radius:13px;background:rgba(255,255,255,.1);color:#E3EEF8;font:600 15px Alexandria,system-ui,-apple-system,sans-serif;cursor:pointer;padding:0 12px}#phaseStrip button:hover{background:rgba(255,255,255,.2);color:#fff}#phaseStrip button.active{background:var(--pc);color:#fff;font-weight:700}';D.head.appendChild(c);
      const paint=()=>{const k=Math.max(0,S.findIndex(s=>s.classList.contains("on")));let a=0;P.forEach((p,i)=>{if(p[0]<=k)a=i;});[...nav.children].forEach((b,i)=>b.classList.toggle("active",i===a));};
      P.forEach((p,i)=>{const b=D.createElement("button");b.type="button";b.style.setProperty("--pc",p[3]);b.textContent=(i+1)+" · "+(EN?p[2]:p[1]);b.onclick=()=>{if(typeof W.show==="function")W.show(p[0]);};nav.appendChild(b);});
      D.body.appendChild(nav);paint();const stg=D.getElementById("stage")||S[0].parentNode;new MutationObserver(paint).observe(stg,{subtree:true,attributes:true,attributeFilter:["class"]});
    }
  }

  /* ---------- الأدوات (إن لم تكن في العرض أصلًا) ---------- */
  if(D.getElementById("bGrp")||D.getElementById("hGrpBg"))return;
  const TR={"ما الدليل من النص على إجابتكم؟":"What evidence from the text supports your answer?","ما الدليل من الكتاب أو الخريطة أو الصورة على إجابتكم؟":"What evidence from the book, map or picture supports your answer?","ما الدليل من الدرس على إجابتكم؟":"What evidence from the lesson supports your answer?","اللغة":"Language","هل راجعنا الإملاء والتراكيب وعلامات الترقيم؟":"Did we check spelling, structures and punctuation?","كيف يرتبط درسنا بهويتنا وثقافتنا في الإمارات؟":"How does our lesson link to identity and culture in the UAE?","سلامة اللغة والتعبير":"Accurate language and expression","صورة عمل المجموعة": "Group work photo", "عمل المجموعة": "Group work", "عمل معروض": "Displayed work", "كلمة أو دليل مختصر...": "A short word or piece of evidence...", "إخفاء من العرض": "Remove from display", "فتح مساحة العمل": "Open workspace", "مجموعة": "Group", "%) — مستوى متميّز؛ اقترح تحدّيًا إثرائيًا في الحصة القادمة.": "%) — excellent; plan an enrichment challenge next lesson.", "%) — يُنصح بتدخّل علاجي قصير (5 د) وتجميع الطلاب المحتاجين للدعم (": "%) — a short 5-minute catch-up is advised; group the students who need support (", "(بعد اعتماد المعلم فقط)": "(teacher-approved only)", "(ملاحظة: فُصلت المقارنة لأن العيّنة غير متطابقة).": "(Note: not compared because the two samples differ.)", "1 · فكّر (30ث)": "1 · Think (30s)", "2 · زاوج (60ث)": "2 · Pair (60s)", "3 · شارك (30ث)": "3 · Share (30s)", "اعتماد": "Approve", "اعتماد وعرض للصف": "Approve and show the class", "طلب تعديل": "Request changes", "· نمو التعلّم": " · learning gain", "أؤكّد أن بيانات القبلي والبعدي لنفس عيّنة الطلاب في هذه الحصة": "The before and after figures are for the same students in this lesson", "أتقنوا الفردي": "Secure in individual task", "أدخل عدد الحضور ونتائج القبلي والبعدي لرؤية تحليل التقدّم والتوصية التربوية الفورية (ADEK / KHDA).": "Enter attendance and before/after results to see progress and a next-step suggestion (ADEK / KHDA).", "أضف نصًا أو صورة قبل التسليم للمعلم.": "Add text or a photo before submitting.", "أُلغي طلب المساعدة.": "Help request cancelled.", "إزالة الصورة": "Remove photo", "إغلاق": "Close", "إلغاء": "Cancel", "إلغاء طلب المساعدة": "Cancel help request", "إيقاف أو تشغيل الحركة": "Motion on or off", "اختر صورة PNG أو JPEG أو WebP لا تتجاوز 12 ميغابايت.": "Choose a PNG, JPEG or WebP photo under 12 MB.", "استوديو المجموعات": "Group studio", "استوديو تسليم أعمال المجموعات ومراجعة واعتماد المعلم": "Submit, review and approve group work", "اكتبوا إجابتكم هنا أو صوّروا الورقة...": "Type your answer here or photograph your sheet...", "الأعمال المعروضة الآن:": "Work on display:", "الإتقان الفردي": "Individual mastery", "الاستدلال": "Evidence", "الاستدلال بدليل مناسب": "Uses suitable evidence", "التعاون وتبادل الأدوار": "Cooperation and roles", "الحركة": "Motion", "الحضور": "Attendance", "الخطوة القادمة": "Next step", "الدرس": "Lesson", "الربط بالحياة": "Real life", "الربط بالحياة والقيم": "Links to life and values", "الصف": "Year", "العودة للمجموعات": "Back to groups", "القيم": "Values", "المجموعات": "Groups", "المرحلة التالية": "Next stage", "الناتج:": "Product:", "الهوية الوطنية": "UAE identity", "انتهى نشاط فكّر–زاوج–شارك": "Think–pair–share finished", "بانتظار مراجعة المعلم": "Waiting for teacher review", "بلا أسماء ولا وجوه": "no names, no faces", "بوصلة التفكير (اختياري)": "Thinking compass (optional)", "تأكيد": "Confirm", "تحقّقت عتبة الإتقان (": "Mastery threshold reached (", "تحليل الحصة: بعديًا": "Lesson analysis: after", "تشغيل الحركة": "Turn motion on", "تصدير CSV (Excel)": "Export CSV (Excel)", "تصوير الورقة بالكاميرا أو إرفاق صورة الحل (تُضغط تلقائيًا)": "Photograph the sheet or attach a picture (compressed automatically)", "تعذّر النسخ التلقائي": "Could not copy", "تعذّر ضغط الصورة؛ جرّب صورة أصغر.": "Could not process the photo; try a smaller one.", "تقرير أدلة التعلّم والتفتيش": "Learning evidence report", "تقرير التفتيش": "Inspection report", "تم إرسال طلب التعديل للمجموعة.": "Change request sent to the group.", "تم إرسال طلب المساعدة للمعلم.": "Help request sent to the teacher.", "تم إرفاق الصورة بنجاح. اضغط «سلّم للمعلم» عند الانتهاء.": "Photo attached. Press “Submit to teacher” when ready.", "تم اعتماد العمل وعرضه في «معرض الأعمال».": "Work approved and shown in the gallery.", "تم اعتماد العمل.": "Work approved.", "تم التسليم للمعلم؛ سيظهر بعد مراجعته واعتماده.": "Submitted; it appears after the teacher approves it.", "تم تسجيل الحضور (": "Attendance recorded (", "تم تسليم": "Submitted:", "تم تصدير تقرير التفتيش (CSV متوافق مع Excel)": "Report exported (CSV)", "تم مسح بيانات الحصة بنجاح.": "Lesson data cleared.", "تم نسخ ملخص ولي الأمر للحافظة": "Parent summary copied", "تنبيه الخصوصية:": "Privacy:", "توجيه المعلم الخاص للمجموعة": "Teacher feedback for this group", "توجيه المعلم:": "Teacher feedback:", "جارٍ ضغط الصورة وتجهيزها...": "Preparing the photo...", "حفظ التوجيه": "Save feedback", "حُفظ التوجيه داخل مساحة المجموعة.": "Feedback saved in the group workspace.", "خطوة المعالجة / الحصة القادمة": "Next step / next lesson", "خلاصة عمل مجموعتنا": "Our group's answer", "دون عتبة الإتقان (": "Below the mastery threshold (", "دوّن أي مفهوم خاطئ ظهر خلال الحصة وكيف تم تصحيحه...": "Note any misconception and how it was corrected...", "دوّن خطوة التعزيز أو التدخل العلاجي للحصة القادمة...": "Note the follow-up or support for next lesson...", "سجل الأدلة وتقرير التفتيش الجاهز للطباعة": "Printable learning evidence report", "سلّم النجوم (1–3)": "Star rubric (1–3)", "سلّم للمعلم": "Submit to teacher", "سيتم مسح جميع أعمال المجموعات وملاحظات هذه الحصة من هذا الجهاز. هل تريد المتابعة؟": "All group work and notes for this lesson will be cleared from this device. Continue?", "صوِّر الورقة فقط —": "Photograph the sheet only —", "طالبًا). أكمل عدد المتقنين بعديًا لحساب نمو التعلّم ومقارنته بعتبة الإتقان (": " students). Add the after-lesson number to calculate the gain against the threshold (", "طباعة / حفظ PDF (A4)": "Print / save PDF (A4)", "طلب مساعدة": "Ask for help", "عتبة الإتقان": "Mastery threshold", "عرض فردي": "Single view", "فكّر–زاوج–شارك": "Think–pair–share", "فهم أفكار الدرس": "Understands the lesson ideas", "كيف نطبّق قيمة هذا الدرس يوميًا؟": "How can we live this lesson's value every day?", "كيف نعتزّ بهذه القيمة في مجتمع الإمارات؟": "How is this value honoured in UAE society?", "لا": "No", "لا يوجد عمل معروض للطلاب بعد. افتح تبويب «مراجعة واعتماد المعلم» لاعتماد عمل مجموعة وعرضه هنا.": "Nothing on display yet. Open “Teacher review” to approve a group's work.", "لا يوجد نص مُسلّم بعد.": "No text submitted yet.", "مؤقت فكّر–زاوج–شارك": "Think–pair–share timer", "مؤقت فكّر–زاوج–شارك التلقائي (30/60/30 ثانية)": "Think–pair–share timer (30/60/30 s)", "ما الدليل من القرآن أو الحديث على إجابتكم؟": "What evidence from the Qur'an or hadith supports your answer?", "ماذا لاحظتم وكيف تحقّقتم من الحل؟": "What did you notice and how did you check your answer?", "متقنون بعديًا": "Secure after", "متقنون قبليًا": "Secure before", "متى نطبّق ما تعلّمناه اليوم في البيت والمدرسة؟": "When will we use today's learning at home and school?", "مراجعة واعتماد المعلم": "Teacher review", "مساحات المجموعات": "Group spaces", "مسح الكل": "Clear all", "مسح بيانات الحصة": "Clear lesson data", "مسودة فارغة": "Empty draft", "مسودة محفوظة": "Draft saved", "مطلوب تعديل": "Changes requested", "معتمد (جاهز للعرض)": "Approved (ready to show)", "معرض الأعمال والمقارنة": "Gallery and compare", "معروض للصف": "On display", "مفهوم خاطئ": "Misconception", "مفهوم خاطئ مرصود (إن وُجد)": "Misconception noticed (if any)", "مقارنة عملَين جنبًا إلى جنب": "Compare two side by side", "من 4 مجموعات · لا يُعرض أي عمل للطلاب إلا بعد اعتماد المعلم.": "of 4 groups · work is shown to students only after teacher approval.", "موافق": "OK", "نسبة البعدي": "After", "نسبة القبلي": "Before", "نسبة بعدي": "After %", "نسبة قبلي": "Before %", "نسخ ملخص الدقيقة الواحدة لولي الأمر": "Copy the one-minute parent summary", "نعم": "Yes", "نفس العينة": "Same students", "نقطة قوة + خطوة تحسين واضحة...": "One strength + one clear next step...", "نقطة مئوية": "percentage points", "نمو التعلّم": "Learning gain", "وضوح العرض والتنظيم": "Clear, organised presentation", "ولي الأمر": "Parent", "يحتاجون دعمًا": "Need support"};
  if(GL)Object.keys(TR).forEach(k=>{const v=NEU(TR[k]),n=NEU(k);if(n!==k)delete TR[k];TR[n]=v;});
  const tr=s=>{if(!EN||s==null)return s;let o=String(s).replace(/الناتج:/g,"Product:");if(TR[o.trim()])return o.replace(o.trim(),TR[o.trim()]);TRK.forEach(k=>{if(k.length>=6&&o.indexOf(k)>-1)o=o.split(k).join(TR[k]);});return o;};
  const TRK=Object.keys(TR).sort((a,b)=>b.length-a.length);
  const translate=root=>{if(!EN)return;textNodes(root,n=>{if(n.parentElement&&n.parentElement.closest("textarea,[style*=pre-wrap]"))return;const v=tr(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;});
    root.querySelectorAll("[placeholder],[title],[aria-label]").forEach(e=>["placeholder","title","aria-label"].forEach(a=>{const v=e.getAttribute(a);if(v&&tr(v)!==v)e.setAttribute(a,tr(v));}));};
  const toast=m=>{const t=D.getElementById("toast");if(!t)return;t.textContent=tr(m);t.style.display="block";clearTimeout(t._h);t._h=setTimeout(()=>{t.style.display="none";},2200);};

  /* مهام المجموعات من شرائح العرض */
  function teams(){
    if(!IE){const o=teamsAny();if(o)return o;}
    const col=["#035C58","#0F6E75","#1D5B8A","#6B54C6"],out=[];
    for(let i=1;i<=4;i++){
      const re=new RegExp("^\\s*(الْمَجْموعَةُ|المجموعة|Expert group|Group)\\s*"+i+"(\\s*[:·]\\s*(.*))?\\s*$","i");
      let slide=null,head="";
      for(const s of S){const h=[...s.querySelectorAll("h1,h2,h3")].find(x=>re.test(x.textContent));if(h&&!s.querySelector(".prs")){slide=s;head=clean((h.textContent.match(re)||[])[3]);break;}}
      let task="",outp="",crit="";
      if(slide){
        const items=[...slide.querySelectorAll("li")].filter(x=>!x.closest(".ansp,aside")).map(x=>clean(x.textContent));
        const all=[...slide.querySelectorAll("p,div,span,h3")].filter(x=>!x.closest(".ansp,aside")&&!x.querySelector("div,p,li,ul,ol")).map(x=>clean(x.textContent)).filter(Boolean);
        task=items.slice(0,3).join(" ")||all.filter(t=>/^\d\./.test(t)).slice(0,3).join(" ");
        const pr=all.find(t=>/^(الْمُنْتَجُ|المنتج|Product)\s*:/i.test(t));if(pr)outp=clean(pr.replace(/^[^:]*:/,""));
        const big=[...slide.querySelectorAll(".body h3,.body .t-lg,.body p,h3,p")].map(x=>clean(x.textContent)).find(t=>t.length>18&&t.length<140&&!/^(\d|الْمُنْتَج|Product|المنتج)/.test(t));
        crit=head||big||"";if(/Talk it through|تكلم مع|تحدث مع/.test(crit.replace(/[\u064B-\u0652]/g,"")))crit="";
      }
      out.push({name:(EN?"Group ":"المجموعة ")+i+(crit?" · "+crit:""),task:task||(EN?"Complete your group task from the slide.":"أنجزوا مهمة مجموعتكم من الشريحة."),out:outp||"—",color:col[i-1]});
    }
    return out;
  }
  /* المواد الأخرى: بطاقات المجموعات بأشكالها المختلفة */
  function teamsAny(){
    const col=["#035C58","#0F6E75","#1D5B8A","#6B54C6"],G=EN?"Group ":"المجموعة ";
    const X="aside,.ansp,.rv,.mdl,.ft,button,svg";
    const lines=r=>[...r.querySelectorAll("p,li,td,h3,span")].filter(e=>!e.closest(X)&&!e.querySelector("p,li,h3")&&!(e.tagName==="SPAN"&&e.parentElement.closest("p,li,h3,td"))).map(e=>clean(e.textContent)).filter(t=>t.length>1);
    const cut=t=>t.length>260?t.slice(0,t.lastIndexOf(" ",258))+"…":t;
    const mk=(i,name,task,out)=>({name:G+(i+1)+(name?" · "+clean(name.replace(/[^\p{L}\p{M}\p{N}\s.,،:؛;«»()؟?!'’“”"&\/–—·-]/gu,"")):""),task:cut(clean(task))||(EN?"Complete your group task from the slide.":"أنجزوا مهمة مجموعتكم من الشريحة."),out:out||"—",color:col[i]});
    const GR=/(?:المجموعة|تحدي المجموعات|Expert group|Group|Task)\s*\(?([1-4])(?!\d)/gi,nums=t=>new Set([...bare(t).matchAll(GR)].map(m=>m[1]));
    const NO=/^(goal|objectives|models|feedback|home|exit)/;
    const own=i=>{ /* شريحة تخصّ المجموعة وحدها */
      let best=null;
      for(const s of S){
        if(NO.test(s.id)||s.querySelector(".prs"))continue;
        const c=[...s.querySelectorAll("h1,h2,h3,p,span")].filter(e=>!e.closest(X)&&e.textContent.length<140);const n=new Set();c.forEach(e=>nums(e.textContent).forEach(x=>n.add(x)));
        if(n.size!==1||!n.has(String(i+1)))continue;
        const h=clean((s.querySelector("h1,h2")||{}).textContent),hb=bare(h),isG=nums(h).size>0;
        let st=[...s.querySelectorAll(".gsteps p")].map(e=>{const k=e.cloneNode(true);const f=k.firstElementChild;if(f&&/^\d$/.test(clean(f.textContent)))f.remove();return clean(k.textContent);});
        if(!st.length)st=[...s.querySelectorAll(".c.tx p")].filter(e=>!e.closest(X)).map(e=>clean(e.textContent));
        if(!st.length)st=[...s.querySelectorAll("p")].filter(e=>!e.closest(X)&&e.previousElementSibling&&/^\d$/.test(clean(e.previousElementSibling.textContent))).map(e=>clean(e.textContent));
        if(!st.length)st=lines(s).filter(t=>/^\d\s*[.)]\s/.test(t)).map(t=>t.replace(/^\d\s*[.)]\s*/,""));
        const L=lines(s);
        if(!st.length&&/^g\d/.test(s.id)){const t=L.slice(L.indexOf(h)+1).find(t=>t.length>9&&!/^\s*[★⭐⏱👥]/u.test(t)&&!/^(عمل جماعي|معيار)/.test(bare(t)));if(t)st=[t];}
        const pr=L.find(t=>/^\W*(المنتج|الناتج|Product)\s*:/i.test(bare(t)));
        let nm=isG?clean(h.replace(/^.*?\d\s*\)?\s*[:·]?\s*/,"")):h;
        if(!nm){const t=L.find(t=>/^[^:]{3,40}:\s/.test(t)&&t!==pr&&!/^(Support|دعم)/.test(bare(t)));nm=t?t.split(":")[0]:"";}
        st=st.filter(t=>t&&!/^(الدرجات|Marks)/i.test(bare(t)));
        const c1={nm,task:st.slice(0,3).join(" "),out:pr?clean(pr.replace(/^[^:]*:/,"")):"",w:(st.length?2:0)+(isG||/^g\d/.test(s.id)?1:0)};
        if(!best||c1.w>best.w)best=c1;
      }
      return best&&best.w>=2?best:null;
    };
    const card=i=>{ /* بطاقة المجموعة داخل شريحة واحدة تجمع المجموعات */
      for(const s of S){
        if(NO.test(s.id)||nums(s.textContent).size<3)continue;
        const e=[...s.querySelectorAll("h3,h4,p,b,span")].filter(e=>!e.closest(X)&&e.textContent.length<90&&nums(e.textContent).has(String(i+1))&&nums(e.textContent).size===1).pop();if(!e)continue;
        let r=e;while(r.parentElement&&r.parentElement!==s&&nums(r.parentElement.textContent).size===1)r=r.parentElement;
        const ht=clean(e.textContent),L=lines(r).filter(t=>t!==ht&&/\p{L}{2}/u.test(t)&&!/^(معيار|criterion|الدرجات|Marks)/i.test(bare(t)));
        let nm=clean(ht.replace(/^.*?[1-4]\s*[:·]?\s*/,"").replace(/^(المجموعة|الْمَجْموعَةُ|Group|Task)\s*\d\s*[:·]?\s*/i,""));
        if(!L.length&&nm)return {nm:"",task:nm,out:""};
        if(L.length)return {nm:nm||(L.length>1?L[0]:""),task:nm||L.length<2?L[0]:L[1],out:""};
      }
      return null;
    };
    const A=[0,1,2,3].map(i=>{const o=own(i),c=o&&o.task&&o.nm?null:card(i);return o?{nm:o.nm||(c&&(c.nm||c.task))||"",task:o.task||(c&&c.task)||"",out:o.out}:c;});
    if(A.filter(Boolean).length>=3)return A.map((a,i)=>{const z=a||(i===3?A[2]:null);if(z&&!z.task&&z.nm){z.task=z.nm;}return z?mk(i,z.nm.length>90||z.nm===z.task?"":z.nm,z.task,z.out):mk(i,"","","");});
    /* مستويات متدرّجة بدل المجموعات المرقّمة */
    for(const s of S){
      const T0=bare((s.querySelector("h1,h2")||{}).textContent);if(!/المهمة المشتركة|كل مجموعة في مستواها|[أا]نشطة متمايزة/.test(T0))continue;
      const L=lines(s),B=L.map(bare);
      const at=[/^برونزي$/,/^فضي$/,/^ذهبي$/,/^تحد/].map(r=>B.findIndex(t=>r.test(t)&&t.length<9));
      if(at.slice(0,3).every(k=>k>=0))return at.map((k,i)=>k<0?mk(i,"","",""):mk(i,L[k],L[k+1]||"",""));
      const mt=[/^مبتد[ئأ]/,/^متطور/,/^متمكن/,/^(تحد|مبدع|موهوب|متفوق|إثراء)/].map((r,q)=>B.findIndex((t,x)=>r.test(t)&&t.length<45&&(q<3||x>B.findIndex(y=>/^متمكن/.test(y)))));
      if(mt.slice(0,3).every(k=>k>=0))return mt.map((k,i)=>{const j=k<0?mt[2]:k;return mk(i,L[j].split(/[:：]/)[0],L[j+1]||"","");});
      const lv=[/دعم [أا]كبر/,/دعم متوسط/,/استقلالية [أا]كثر/].map(r=>B.findIndex(t=>r.test(t)&&t.length<30));
      if(lv.every(k=>k>=0)){const g=clean((L.find(t=>/^🎯/u.test(t))||"").replace(/^🎯/u,""));return [0,1,2,2].map((j,i)=>mk(i,L[lv[j]].replace(/^[★\s]+/,""),(g?g+" ":"")+(L[lv[j]+1]||""),""));}
    }
    return null;
  }
  function parentText(){
    const nnp=!EN&&/-(NN|GC|LA)-/.test(CODE)&&DB&&DB.objective_en,E2=EN||nnp;
    if(!IE){
      const sc=DB?(DB.success_criteria||[]).slice().sort((a,b)=>a.sort_order-b.sort_order).map(x=>E2?x.statement_en:x.statement_ar).filter(Boolean):[];
      let it=sc.length?sc:[(DB&&(E2?DB.objective_en:DB.objective_ar))||""].filter(Boolean);
      if(!it.length){const g=S.find(s=>/^(goal|objectives)$/.test(s.id))||S.find(s=>/هدف|معايير|وجهتنا|objective/i.test(bare((s.querySelector("h1,h2,h3")||{}).textContent)));
        if(g)it=[...g.querySelectorAll("p,li,span")].filter(x=>!x.closest("aside")&&!x.querySelector("p,li,span")).map(x=>clean(x.textContent)).filter(t=>t.length>12&&t.length<160&&(EN?/^(I can|To )/i:/^(أ|ن)/).test(t));}
      const tt=(DB&&(E2?DB.title_en:DB.title_ar))||TITLE;
      return (E2?[SUBJ[1]+" lesson summary — Hiraa",(GL?"Level "+gr:SUB==="IG"?"IGCSE":"Year "+(gr||""))+" · "+tt,"","Today we worked on:"]:["ملخص درس "+SUBJ[0]+" — منصة حراء",GRADE+" · "+tt,"","عملنا اليوم على:"])
        .concat([...new Set(it)].slice(0,6).map(x=>"• "+x),E2?["","At home:","• Ask your child to explain one thing they learned today and how they will use it."]:["","في البيت:","• اسألوا ابنكم أو ابنتكم عن شيء تعلّمه اليوم وكيف سيستفيد منه."]).join("\n");
    }
    const g=S.find(s=>s.querySelector(".prs"))||S.find(s=>s.id==="objectives");
    let items=[];
    if(g){items=[...g.querySelectorAll(".pr")].map(r=>clean([r.querySelector(".vb"),r.querySelector("p")].map(x=>x?x.textContent:"").join(" ")));
      if(!items.length)items=[...g.querySelectorAll("p")].map(x=>clean(x.textContent)).filter(t=>/^(أَ|أس|أو|أب|أح|أذ)/.test(t));}
    return (EN?["Islamic Education lesson summary — Hiraa",GRADE+" · "+TITLE,"","Today we worked on:"]:["ملخص درس التربية الإسلامية — منصة حراء",GRADE+" · "+TITLE,"","عملنا اليوم على أن:"])
      .concat(items.map(x=>"• "+x),EN?["","At home:","• Ask your child to explain one thing they learned today and how they will apply it."]:["","في البيت:","• اسألوا ابنكم أو ابنتكم عن شيء تعلّمه اليوم وكيف سيطبّقه."]).join("\n");
  }

  const st=D.createElement("style");st.id="hiraa-tools-css";st.textContent="body.motion-off .sl,body.motion-off .sl *,body.motion-off [data-build-in]{animation:none!important;transition:none!important}\n#hConfirmBg{position:fixed;inset:0;background:rgba(14,22,33,.6);display:none;align-items:center;justify-content:center;z-index:24;direction:rtl;font-family:Alexandria,system-ui,-apple-system,sans-serif}\n#hConfirmBg.open{display:flex}\n#hConfirmBox{background:#fff;color:#1F2A3C;border-radius:20px;padding:24px 26px;max-width:440px;width:90%;box-shadow:0 18px 50px rgba(0,0,0,.35);display:flex;flex-direction:column;gap:14px}\n#hConfirmBox h3{margin:0;font-family:Alexandria,system-ui,-apple-system,sans-serif;font-size:22px}\n#hConfirmBox p{margin:0;font-size:17px;line-height:1.6}\n#hConfirmBox .hbtns{display:flex;gap:10px;justify-content:flex-end}\n#hConfirmBox button{font:600 16px Alexandria,system-ui,-apple-system,sans-serif;padding:8px 18px;border-radius:12px;border:1.5px solid #D5DCE4;background:#F8FAFC;color:#1F2A3C;cursor:pointer}\n#hConfirmBox button.danger{background:#B0582F;border-color:#B0582F;color:#fff}\n#hTpsBar{position:fixed;bottom:22px;left:50%;transform:translateX(-50%);background:#102235;color:#fff;border:2px solid #0FA4AF;border-radius:30px;padding:10px 20px;display:none;align-items:center;gap:14px;z-index:16;direction:rtl;font-family:Alexandria,system-ui,-apple-system,sans-serif;box-shadow:0 12px 34px rgba(0,0,0,.35)}\n#hTpsBar.open{display:flex}\n#hTpsBar .h-tps-step{font-size:14px;padding:4px 12px;border-radius:16px;color:#94A3B8;background:rgba(255,255,255,.06);white-space:nowrap}\n#hTpsBar .h-tps-step.on{background:#0FA4AF;color:#fff;font-weight:700}\n#hTpsClock{font:700 26px Alexandria,system-ui,-apple-system,sans-serif;color:#fff;direction:ltr;unicode-bidi:isolate;min-width:74px;text-align:center}\n#hTpsBar button{font:600 13px Alexandria,system-ui,-apple-system,sans-serif;background:rgba(255,255,255,.12);color:#fff;border:0;border-radius:14px;padding:5px 12px;cursor:pointer}\n#hTpsBar button:hover{background:rgba(255,255,255,.22)}\n#hReportBg{position:fixed;inset:0;background:rgba(14,22,33,.62);display:none;align-items:center;justify-content:center;z-index:22;direction:rtl;font-family:Alexandria,system-ui,-apple-system,sans-serif;padding:16px}\n#hReportBg.open{display:flex}\n#hReportBox{background:#fff;color:#1F2A3C;border-radius:20px;padding:26px 28px;max-width:760px;width:100%;max-height:92vh;overflow:auto;box-shadow:0 22px 60px rgba(0,0,0,.4);display:flex;flex-direction:column;gap:14px}\n#hReportBox h3{margin:0;font-family:Alexandria,system-ui,-apple-system,sans-serif;font-size:24px;line-height:1.5;padding-top:4px;color:#102235}\n#hReportBox .h-rhead{display:flex;align-items:center;justify-content:space-between;gap:12px;border-bottom:2px solid #E2E8F0;padding-bottom:10px}\n#hReportBox .h-rsub{font-size:13px;color:#475569;margin-top:4px}\n#hReportBox .h-rgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}\n@media (max-width:600px){#hReportBox .h-rgrid{grid-template-columns:repeat(2,1fr)}}\n#hReportBox label.h-rf{display:flex;flex-direction:column;gap:4px;font-size:13px;color:#334155;font-weight:600}\n#hReportBox input[type=\"number\"],#hReportBox select,#hReportBox textarea{font:15px Alexandria,system-ui,-apple-system,sans-serif;padding:7px 10px;border:1.5px solid #CBD5E1;border-radius:10px;color:#0F172A;background:#F8FAFC}\n#hReportBox .h-rkpis{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}\n#hReportBox .h-kpi{background:#F0FDFA;border:1.5px solid #99F6E4;border-radius:12px;padding:10px;text-align:center}\n#hReportBox .h-kpi b{display:block;font:700 26px Alexandria,system-ui,-apple-system,sans-serif;color:#0F6E75;direction:ltr;unicode-bidi:isolate}\n#hReportBox .h-kpi span{font-size:12px;color:#334155}\n#hReportBox .h-rrec{background:#EFF6FF;border-right:5px solid #1D5B8A;border-radius:10px;padding:10px 14px;font-size:14px;line-height:1.6;color:#1E3A5F}\n#hReportBox .h-rchk{display:flex;align-items:center;gap:8px;font-size:13px;color:#334155}\n#hReportBox .h-ract{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;border-top:1px solid #E2E8F0;padding-top:12px}\n#hReportBox .h-ract button{font:600 14px Alexandria,system-ui,-apple-system,sans-serif;padding:8px 16px;border-radius:10px;border:1.5px solid #CBD5E1;background:#F8FAFC;color:#0F172A;cursor:pointer}\n#hReportBox .h-ract button.pri{background:#0FA4AF;border-color:#0FA4AF;color:#fff}\n#hGrpBg{position:fixed;inset:0;background:rgba(14,22,33,.64);display:none;align-items:center;justify-content:center;z-index:23;direction:rtl;font-family:Alexandria,system-ui,-apple-system,sans-serif;padding:14px}\n#hGrpBg.open{display:flex}\n#hGrpBox{background:#FFFDF8;color:#1F2A3C;border-radius:22px;width:min(1120px,96vw);max-height:92vh;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 24px 64px rgba(0,0,0,.45)}\n.hg-head{background:#102235;color:#fff;padding:14px 22px;display:flex;align-items:center;justify-content:space-between;gap:12px}\n.hg-head h3{margin:0;font:700 21px Alexandria,system-ui,-apple-system,sans-serif}\n.hg-tabs{display:flex;gap:8px;flex-wrap:wrap}\n.hg-tab{font:600 14px Alexandria,system-ui,-apple-system,sans-serif;background:rgba(255,255,255,.12);color:#E2E8F0;border:0;border-radius:16px;padding:6px 14px;cursor:pointer}\n.hg-tab.on{background:#0FA4AF;color:#fff}\n.hg-x{border:0;background:rgba(255,255,255,.14);color:#fff;width:34px;height:34px;border-radius:17px;font-size:20px;cursor:pointer}\n.hg-body{padding:18px 22px;overflow:auto;display:flex;flex-direction:column;gap:14px}\n.hg-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px}\n.hg-card{background:#fff;border:1.5px solid #E2E8F0;border-top:5px solid var(--gc,#0FA4AF);border-radius:16px;padding:14px;display:flex;flex-direction:column;gap:8px}\n.hg-card h4{margin:0;font:700 17px Alexandria,system-ui,-apple-system,sans-serif;color:#102235}\n.hg-card p{margin:0;font-size:13px;color:#475569;line-height:1.5}\n.hg-pill{display:inline-block;font-size:12px;font-weight:700;padding:2px 10px;border-radius:12px;background:#F1F5F9;color:#475569}\n.hg-pill.sub{background:#FEF3C7;color:#92400E}\n.hg-pill.rev{background:#FEE2E2;color:#991B1B}\n.hg-pill.app{background:#CCFBF1;color:#0F6E75}\n.hg-pill.pub{background:#DCFCE7;color:#166534}\n.hg-pill.hlp{background:#FEE2E2;color:#B91C1C;border:1px solid #FCA5A5}\n.hg-btn{font:600 14px Alexandria,system-ui,-apple-system,sans-serif;padding:7px 14px;border-radius:12px;border:1.5px solid #CBD5E1;background:#fff;color:#1F2A3C;cursor:pointer}\n.hg-btn:hover{background:#F8FAFC}\n.hg-btn.pri{background:#0FA4AF;border-color:#0FA4AF;color:#fff}\n.hg-btn.pri:hover{background:#0C868F}\n.hg-btn.ok{background:#3E9E5B;border-color:#3E9E5B;color:#fff}\n.hg-btn.warn{background:#B0582F;border-color:#B0582F;color:#fff}\n.hg-btn:disabled{opacity:.45;cursor:not-allowed}\n.hg-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}\n.hg-two{display:grid;grid-template-columns:1.2fr .8fr;gap:16px}\n@media (max-width:860px){.hg-two{grid-template-columns:1fr}}\n.hg-field{display:flex;flex-direction:column;gap:4px;font-size:13px;font-weight:700;color:#334155}\n.hg-field textarea,.hg-field input[type=\"text\"],.hg-field select{font:14px Alexandria,system-ui,-apple-system,sans-serif;padding:8px 10px;border:1.5px solid #CBD5E1;border-radius:10px;background:#fff;color:#0F172A}\n.hg-lens{background:#F8FAFC;border:1px solid #E2E8F0;border-right:4px solid var(--lc,#0FA4AF);border-radius:10px;padding:8px 10px;display:flex;flex-direction:column;gap:4px}\n.hg-lens b{font-size:13px;color:#102235}\n.hg-lens small{font-size:12px;color:#64748B}\n.hg-img{max-width:100%;max-height:260px;object-fit:contain;border-radius:12px;border:1px solid #CBD5E1;background:#fff}\n.hg-rub{display:grid;gap:6px;background:#F8FAFC;border:1px solid #E2E8F0;border-radius:12px;padding:10px}\n.hg-rub-row{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:13px}\n.hg-stars{display:flex;gap:4px}\n.hg-star{border:1px solid #CBD5E1;background:#fff;color:#94A3B8;border-radius:8px;padding:2px 8px;cursor:pointer;font-size:15px}\n.hg-star.on{background:#E8F7F8;border-color:#0FA4AF;color:#0F6E75;font-weight:700}\n.hg-notice{background:#EFF6FF;border-right:4px solid #1D5B8A;border-radius:10px;padding:8px 12px;font-size:13px;color:#1E3A5F}\n.hg-showcase{display:grid;grid-template-columns:1fr;gap:14px}\n.hg-showcase.cmp{grid-template-columns:1fr 1fr}\n@media (max-width:860px){.hg-showcase.cmp{grid-template-columns:1fr}}\n.hg-show-card{background:#fff;border:2px solid #0FA4AF;border-radius:16px;padding:16px;display:flex;flex-direction:column;gap:10px}\n@media print{body.h-rprint *{visibility:hidden!important}body.h-rprint #hReportBg,body.h-rprint #hReportBg *{visibility:visible!important}body.h-rprint #hReportBg{position:fixed!important;inset:0!important;background:#fff!important;display:block!important;padding:0!important}body.h-rprint #hReportBox{box-shadow:none!important;max-width:none!important;max-height:none!important;border:1px solid #CBD5E1;padding:16px!important}body.h-rprint #hReportBox .h-ract{display:none!important}}"+(EN?"#hTpsBar,#hReportBg,#hGrpBg,#hConfirmBg{direction:ltr}":"");D.head.appendChild(st);
  const box=D.createElement("div");box.innerHTML=NEU("<div id=\"hConfirmBg\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"hConfirmTitle\"><div id=\"hConfirmBox\"><h3 id=\"hConfirmTitle\">تأكيد</h3><p id=\"hConfirmMsg\"></p><div class=\"hbtns\"><button id=\"hConfirmNo\">إلغاء</button><button class=\"danger\" id=\"hConfirmYes\">موافق</button></div></div></div>\n<div id=\"hTpsBar\" role=\"region\" aria-label=\"مؤقت فكّر–زاوج–شارك\"><span class=\"h-tps-step on\">1 · فكّر (30ث)</span><span class=\"h-tps-step\">2 · زاوج (60ث)</span><span class=\"h-tps-step\">3 · شارك (30ث)</span><span id=\"hTpsClock\">00:30</span><button id=\"hTpsNext\">المرحلة التالية</button><button id=\"hTpsClose\">إغلاق</button></div>\n<div id=\"hReportBg\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"hRepTitle\"><div id=\"hReportBox\"><div class=\"h-rhead\"><div><h3 id=\"hRepTitle\">تقرير أدلة التعلّم والتفتيش</h3><div class=\"h-rsub\">__SUB__</div></div><button type=\"button\" id=\"hRepX\" style=\"border:0;background:#F1F5F9;border-radius:10px;width:36px;height:36px;font-size:20px;cursor:pointer\">×</button></div><div class=\"h-rgrid\"><label class=\"h-rf\">الحضور<input id=\"rTotal\" type=\"number\" min=\"1\" max=\"100\" placeholder=\"24\"></label><label class=\"h-rf\">متقنون قبليًا<input id=\"rPre\" type=\"number\" min=\"0\" max=\"100\" placeholder=\"0\"></label><label class=\"h-rf\">متقنون بعديًا<input id=\"rPost\" type=\"number\" min=\"0\" max=\"100\" placeholder=\"0\"></label><label class=\"h-rf\">أتقنوا الفردي<input id=\"rSolo\" type=\"number\" min=\"0\" max=\"100\" placeholder=\"0\"></label><label class=\"h-rf\">يحتاجون دعمًا<input id=\"rSup\" type=\"number\" min=\"0\" max=\"100\" placeholder=\"0\"></label><label class=\"h-rf\">عتبة الإتقان<select id=\"rThr\"><option value=\"60\">60%</option><option value=\"70\">70%</option><option value=\"80\" selected>80%</option><option value=\"90\">90%</option></select></label></div><label class=\"h-rchk\"><input id=\"rCohort\" type=\"checkbox\" checked> أؤكّد أن بيانات القبلي والبعدي لنفس عيّنة الطلاب في هذه الحصة</label><div class=\"h-rkpis\"><div class=\"h-kpi\"><b id=\"kPre\">—</b><span>نسبة القبلي</span></div><div class=\"h-kpi\"><b id=\"kPost\">—</b><span>نسبة البعدي</span></div><div class=\"h-kpi\"><b id=\"kDiff\">—</b><span>نمو التعلّم</span></div><div class=\"h-kpi\"><b id=\"kSolo\">—</b><span>الإتقان الفردي</span></div></div><div id=\"hRepRec\" class=\"h-rrec\">أدخل عدد الحضور ونتائج القبلي والبعدي لرؤية تحليل التقدّم والتوصية التربوية الفورية (ADEK / KHDA).</div><label class=\"h-rf\">مفهوم خاطئ مرصود (إن وُجد)<textarea id=\"rMis\" rows=\"2\" placeholder=\"دوّن أي مفهوم خاطئ ظهر خلال الحصة وكيف تم تصحيحه...\"></textarea></label><label class=\"h-rf\">خطوة المعالجة / الحصة القادمة<textarea id=\"rNext\" rows=\"2\" placeholder=\"دوّن خطوة التعزيز أو التدخل العلاجي للحصة القادمة...\"></textarea></label><div class=\"h-ract\"><button type=\"button\" id=\"hRepCsv\">تصدير CSV (Excel)</button><button type=\"button\" id=\"hRepPrint\" class=\"pri\">طباعة / حفظ PDF (A4)</button><button type=\"button\" id=\"hRepClose\">إغلاق</button></div></div></div>\n<div id=\"hGrpBg\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"hGrpTitle\"><div id=\"hGrpBox\"><div class=\"hg-head\"><h3 id=\"hGrpTitle\">استوديو المجموعات</h3><div class=\"hg-tabs\"><button type=\"button\" class=\"hg-tab on\" data-gtab=\"hub\">مساحات المجموعات</button><button type=\"button\" class=\"hg-tab\" data-gtab=\"review\">مراجعة واعتماد المعلم</button><button type=\"button\" class=\"hg-tab\" data-gtab=\"show\">معرض الأعمال والمقارنة</button></div><button type=\"button\" class=\"hg-x\" id=\"hGrpX\" aria-label=\"إغلاق\">×</button></div><div class=\"hg-body\" id=\"hGrpBody\"></div></div></div>\n").replace("__SUB__",GRADE+" · "+TITLE);
  const panels=[...box.children];panels.forEach(p=>{D.body.appendChild(p);translate(p);if(EN)new MutationObserver(()=>translate(p)).observe(p,{childList:true,subtree:true});
    if(p.id!=="hTpsBar")["keydown","keyup","keypress"].forEach(ev=>p.addEventListener(ev,e=>{if(e.key!=="Escape")e.stopPropagation();}));});
  const bt=D.createElement("div");bt.innerHTML="<button id=\"bGrp\" title=\"استوديو تسليم أعمال المجموعات ومراجعة واعتماد المعلم\">المجموعات</button><button id=\"bTps\" title=\"مؤقت فكّر–زاوج–شارك التلقائي (30/60/30 ثانية)\">فكّر–زاوج–شارك</button><button id=\"bRep\" title=\"سجل الأدلة وتقرير التفتيش الجاهز للطباعة\">تقرير التفتيش</button><button id=\"bMo\" title=\"إيقاف أو تشغيل الحركة\">الحركة</button><button id=\"bPa\" title=\"نسخ ملخص الدقيقة الواحدة لولي الأمر\">ولي الأمر</button>";translate(bt);const before=D.getElementById("bPg")||null;[...bt.children].forEach(b=>tb.insertBefore(b,before&&before.parentNode===tb?before:null));

  // Motion toggle
  const moBtn=document.getElementById('bMo');
  if(moBtn)moBtn.onclick=()=>{const off=document.body.classList.toggle('motion-off');moBtn.classList.toggle('on',off);moBtn.textContent=off?'تشغيل الحركة':'الحركة';};

  // Think-Pair-Share (30/60/30) drift-free floating timer
  const tpsBar=document.getElementById('hTpsBar'),tpsClk=document.getElementById('hTpsClock'),tpsBtn=document.getElementById('bTps');
  const TPS_SEC=[30,60,30];let tpsIdx=0,tpsEnd=0,tpsIv=null;
  function paintTps(sec){
    tpsBar.querySelectorAll('.h-tps-step').forEach((el,k)=>el.classList.toggle('on',k===tpsIdx));
    const v=Math.max(0,sec);tpsClk.textContent=String(Math.floor(v/60)).padStart(2,'0')+':'+String(v%60).padStart(2,'0');
  }
  function stopTps(){clearInterval(tpsIv);tpsIv=null;tpsBar.classList.remove('open');if(tpsBtn)tpsBtn.classList.remove('on');}
  function startTps(step){
    tpsIdx=step;tpsEnd=Date.now()+TPS_SEC[step]*1000;paintTps(TPS_SEC[step]);clearInterval(tpsIv);
    tpsIv=setInterval(()=>{
      const left=Math.max(0,Math.ceil((tpsEnd-Date.now())/1000));paintTps(left);
      if(left===0){if(typeof SND!=='undefined'&&SND.chime)SND.chime();if(tpsIdx<2)startTps(tpsIdx+1);else{clearInterval(tpsIv);tpsIv=null;toast('انتهى نشاط فكّر–زاوج–شارك');}}
    },250);
  }
  if(tpsBtn)tpsBtn.onclick=()=>{if(tpsBar.classList.contains('open'))stopTps();else{tpsBar.classList.add('open');tpsBtn.classList.add('on');startTps(0);}};
  document.getElementById('hTpsNext').onclick=()=>{if(tpsIdx<2)startTps(tpsIdx+1);else stopTps();};
  document.getElementById('hTpsClose').onclick=stopTps;

  // Inspection Evidence Report (localStorage + live analytics + CSV UTF-8 BOM + A4 print)
  const RKEY='hiraa-report-'+location.pathname;
  const rBg=document.getElementById('hReportBg'),rBtn=document.getElementById('bRep');
  const rIds=['rTotal','rPre','rPost','rSolo','rSup','rThr','rCohort','rMis','rNext'];
  function rLoad(){try{const d=JSON.parse(localStorage.getItem(RKEY)||'{}');rIds.forEach(id=>{const el=document.getElementById(id);if(!el||d[id]==null)return;if(el.type==='checkbox')el.checked=!!d[id];else el.value=d[id];});}catch{}}
  function rSave(){const d={};rIds.forEach(id=>{const el=document.getElementById(id);if(!el)return;d[id]=el.type==='checkbox'?el.checked:el.value;});try{localStorage.setItem(RKEY,JSON.stringify(d));}catch{}return d;}
  function rCalc(){
    const d=rSave(),t=parseInt(d.rTotal,10),pre=parseInt(d.rPre,10),post=parseInt(d.rPost,10),solo=parseInt(d.rSolo,10),sup=parseInt(d.rSup,10)||0,thr=parseInt(d.rThr,10)||80;
    const valid=n=>Number.isInteger(n)&&n>=0&&Number.isInteger(t)&&t>0&&n<=t;
    const pPre=valid(pre)?Math.round(pre/t*100):null,pPost=valid(post)?Math.round(post/t*100):null,pSolo=valid(solo)?Math.round(solo/t*100):null;
    document.getElementById('kPre').textContent=pPre==null?'—':pPre+'%';
    document.getElementById('kPost').textContent=pPost==null?'—':pPost+'%';
    document.getElementById('kSolo').textContent=pSolo==null?'—':pSolo+'%';
    const diff=(pPre!=null&&pPost!=null&&d.rCohort)?(pPost-pPre):null;
    document.getElementById('kDiff').textContent=diff==null?'—':(diff>=0?'+'+diff:String(diff))+' pt';
    const rec=document.getElementById('hRepRec');
    if(!Number.isInteger(t)||t<=0){rec.textContent=NEU('أدخل عدد الحضور ونتائج القبلي والبعدي لرؤية تحليل التقدّم والتوصية التربوية الفورية (ADEK / KHDA).');return;}
    if(pPost==null){rec.textContent='تم تسجيل الحضور ('+t+' طالبًا). أكمل عدد المتقنين بعديًا لحساب نمو التعلّم ومقارنته بعتبة الإتقان ('+thr+'%).';return;}
    const status=pPost>=thr?'تحقّقت عتبة الإتقان ('+thr+'%) — مستوى متميّز؛ اقترح تحدّيًا إثرائيًا في الحصة القادمة.':'دون عتبة الإتقان ('+thr+'%) — يُنصح بتدخّل علاجي قصير (5 د) وتجميع الطلاب المحتاجين للدعم ('+sup+').';
    const cohortNote=d.rCohort?'':' (ملاحظة: فُصلت المقارنة لأن العيّنة غير متطابقة).';
    rec.textContent='تحليل الحصة: بعديًا '+pPost+'%'+(diff!=null?' · نمو التعلّم '+(diff>=0?'+':'')+diff+' نقطة مئوية':'')+cohortNote+' — '+status;
  }
  rLoad();rCalc();
  rIds.forEach(id=>{const el=document.getElementById(id);if(el){el.addEventListener('input',rCalc);el.addEventListener('change',rCalc);}});
  if(rBtn)rBtn.onclick=()=>{rCalc();rBg.classList.add('open');};
  ['hRepX','hRepClose'].forEach(id=>{const el=document.getElementById(id);if(el)el.onclick=()=>rBg.classList.remove('open');});
  rBg.onclick=e=>{if(e.target===rBg)rBg.classList.remove('open');};
  document.getElementById('hRepPrint').onclick=()=>{rSave();document.body.classList.add('h-rprint');addEventListener('afterprint',()=>document.body.classList.remove('h-rprint'),{once:true});window.print();};
  document.getElementById('hRepCsv').onclick=()=>{
    const d=rSave(),t=parseInt(d.rTotal,10)||'',pre=parseInt(d.rPre,10),post=parseInt(d.rPost,10),solo=parseInt(d.rSolo,10);
    const pct=n=>(t&&Number.isInteger(n)&&n>=0&&n<=t)?Math.round(n/t*100)+'%':'';
    const rows=[
      ['الدرس','الصف','الحضور','متقنون قبليًا','نسبة قبلي','متقنون بعديًا','نسبة بعدي','الإتقان الفردي','يحتاجون دعمًا','عتبة الإتقان','نفس العينة','مفهوم خاطئ','الخطوة القادمة'],
      [TITLE,GRADE,t,isNaN(pre)?'':pre,pct(pre),isNaN(post)?'':post,pct(post),isNaN(solo)?'':solo+' ('+pct(solo)+')',d.rSup||'',d.rThr+'%',d.rCohort?'نعم':'لا',d.rMis||'',d.rNext||'']
    ];
    const csv='\uFEFF'+rows.map(r=>r.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(',')).join('\r\n');
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));a.download='Hiraa-'+CODE+'-Inspection-Report.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
    toast('تم تصدير تقرير التفتيش (CSV متوافق مع Excel)');
  };

  // --- Group Studio (Camera Photo Capture + Privacy Notice + Clear Session + Teacher Approval Gate + 1-3 Star Rubric + 2-Work Comparison; NO JSON buttons) ---
  const GKEY='hiraa-groups-'+CODE;
  const G_TEAMS=teams();
  /* مهام المجموعات تظهر جاهزة في استوديو المجموعات المتصل */
  if(!W.__studioTasks)W.__studioTasks=G_TEAMS.map(t=>/من الشريحة\.$|from the slide\.$/.test(t.task)?"":t.task.slice(0,300));
  W.__hbToolsApi={teams:G_TEAMS,parent:parentText};
  const G_LENSES=[["الاستدلال", SUB==="AR"?"ما الدليل من النص على إجابتكم؟":SUB==="SS"||SUB==="EH"?"ما الدليل من الكتاب أو الخريطة أو الصورة على إجابتكم؟":SUB==="SN"?"ما الدليل من الدرس على إجابتكم؟":"ما الدليل من القرآن أو الحديث على إجابتكم؟", "#0FA4AF"], SUB==="AR"?["اللغة", "هل راجعنا الإملاء والتراكيب وعلامات الترقيم؟", "#8C5D27"]:["القيم", tr("كيف نطبّق قيمة هذا الدرس يوميًا؟"), "#8C5D27"], ["HPL", "ماذا لاحظتم وكيف تحقّقتم من الحل؟", "#6B54C6"], ["الهوية الوطنية", NEU(SUB==="IE"||SUB==="IG"||SUB==="SN"?"كيف نعتزّ بهذه القيمة في مجتمع الإمارات؟":"كيف يرتبط درسنا بهويتنا وثقافتنا في الإمارات؟"), "#3E9E5B"], ["الربط بالحياة", "متى نطبّق ما تعلّمناه اليوم في البيت والمدرسة؟", "#3F8FCF"]];
  const G_RUBRIC=["فهم أفكار الدرس", "الاستدلال بدليل مناسب", "التعاون وتبادل الأدوار", "وضوح العرض والتنظيم", SUB==="AR"?"سلامة اللغة والتعبير":"الربط بالحياة والقيم"];
  const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const gConfirm=(msg,title,okTxt)=>new Promise(res=>{
    const bg=document.getElementById('hConfirmBg'),yes=document.getElementById('hConfirmYes'),no=document.getElementById('hConfirmNo');
    if(!bg||!yes||!no){res(false);return;}
    document.getElementById('hConfirmTitle').textContent=tr(title||'تأكيد');document.getElementById('hConfirmMsg').textContent=tr(msg);yes.textContent=tr(okTxt||'موافق');
    bg.classList.add('open');const done=val=>{bg.classList.remove('open');yes.onclick=null;no.onclick=null;res(val);};
    yes.onclick=()=>done(true);no.onclick=()=>done(false);
  });
  let gState=(()=>{try{return JSON.parse(localStorage.getItem(GKEY)||'{}')||{};}catch{return {};}})();
  gState.works=gState.works||{};gState.reviews=gState.reviews||{};
  let gTab='hub',gDesk=0,gRev=0,gNotice='',gImgBusy=false,gCmp=null;
  const gSave=()=>{try{localStorage.setItem(GKEY,JSON.stringify(gState));return true;}catch{return false;}};
  const gWork=i=>gState.works[i]||(gState.works[i]={body:'',image:'',lenses:{},submitted:false,help:false});
  const gReview=i=>gState.reviews[i]||(gState.reviews[i]={status:'pending',guidance:'',rubric:{}});
  const gPub=i=>gWork(i).submitted&&gReview(i).status==='published';
  function gStatusMeta(i){
    const w=gWork(i),r=gReview(i);
    if(!w.submitted&&!w.body&&!w.image)return['مسودة فارغة',''];
    if(!w.submitted)return['مسودة محفوظة',''];
    if(r.status==='published')return['معروض للصف','pub'];
    if(r.status==='approved')return['معتمد (جاهز للعرض)','app'];
    if(r.status==='revision')return['مطلوب تعديل','rev'];
    return['بانتظار مراجعة المعلم','sub'];
  }
  function gRubSum(i){const rb=gReview(i).rubric||{};let sum=0,n=0;for(let j=0;j<G_RUBRIC.length;j++)if(Number.isInteger(rb[j])){sum+=rb[j];n++;}return{sum,n,max:G_RUBRIC.length*3};}
  function gRender(){
    const body=document.getElementById('hGrpBody');if(!body)return;
    document.querySelectorAll('#hGrpBg .hg-tab').forEach(b=>b.classList.toggle('on',b.dataset.gtab===gTab));
    const notice=gNotice?'<div class="hg-notice">'+esc(gNotice)+'</div>':'';
    if(gTab==='hub'){
      const subN=[0,1,2,3].filter(i=>gWork(i).submitted).length;
      body.innerHTML=notice
        +'<div class="hg-row" style="justify-content:space-between"><span>تم تسليم <b>'+subN+'</b> من 4 مجموعات · لا يُعرض أي عمل للطلاب إلا بعد اعتماد المعلم.</span><button type="button" class="hg-btn warn" id="hgClear">مسح بيانات الحصة</button></div>'
        +'<div class="hg-grid">'+G_TEAMS.map((t,i)=>{const [lbl,cls]=gStatusMeta(i),w=gWork(i);return '<div class="hg-card" style="--gc:'+t.color+'"><div class="hg-row" style="justify-content:space-between"><h4>'+esc(t.name)+'</h4>'+(w.help?'<span class="hg-pill hlp">طلب مساعدة</span>':'')+'</div><p>'+esc(t.task)+'</p><div class="hg-row"><span class="hg-pill '+cls+'">'+lbl+'</span><span style="font-size:12px;color:#64748B">الناتج: '+esc(t.out)+'</span></div><button type="button" class="hg-btn pri" data-gopen="'+i+'">فتح مساحة العمل</button></div>';}).join('')+'</div>';
    }else if(gTab==='desk'){
      const i=gDesk,t=G_TEAMS[i],w=gWork(i),r=gReview(i),[lbl,cls]=gStatusMeta(i);
      body.innerHTML=notice
        +'<div class="hg-row" style="justify-content:space-between"><div><b style="font-size:18px;color:#102235">'+esc(t.name)+'</b> <span class="hg-pill '+cls+'">'+lbl+'</span></div><button type="button" class="hg-btn" id="hgBack">العودة للمجموعات</button></div>'
        +(r.guidance?'<div class="hg-notice"><b>توجيه المعلم:</b> '+esc(r.guidance)+'</div>':'')
        +'<div class="hg-two"><div style="display:flex;flex-direction:column;gap:10px">'
        +'<label class="hg-field">خلاصة عمل مجموعتنا<textarea id="hgBody" rows="4" maxlength="1800" placeholder="اكتبوا إجابتكم هنا أو صوّروا الورقة...">'+esc(w.body)+'</textarea></label>'
        +'<div class="hg-notice" style="background:#FFF7ED;border-right-color:#C2571A;color:#7C2D12"><b>تنبيه الخصوصية:</b> صوِّر الورقة فقط — <b>بلا أسماء ولا وجوه</b>.</div>'
        +'<label class="hg-field">تصوير الورقة بالكاميرا أو إرفاق صورة الحل (تُضغط تلقائيًا)<input id="hgFile" type="file" accept="image/jpeg,image/png,image/webp" capture="environment"></label>'
        +(w.image?'<div class="hg-row"><img class="hg-img" src="'+esc(w.image)+'" alt="صورة عمل المجموعة"><button type="button" class="hg-btn warn" id="hgRmImg">إزالة الصورة</button></div>':'')
        +'<div class="hg-row"><button type="button" class="hg-btn pri" id="hgSub">سلّم للمعلم</button><button type="button" class="hg-btn" id="hgHelp">'+(w.help?'إلغاء طلب المساعدة':'طلب مساعدة')+'</button></div>'
        +'</div><div style="display:flex;flex-direction:column;gap:8px"><b style="font-size:14px;color:#0F6E75">بوصلة التفكير (اختياري)</b>'
        +G_LENSES.map(([nm,pr,cl],j)=>'<div class="hg-lens" style="--lc:'+cl+'"><b>'+esc(nm)+'</b><small>'+esc(pr)+'</small><input type="text" data-glens="'+j+'" maxlength="160" placeholder="كلمة أو دليل مختصر..." value="'+esc(w.lenses?.[j]||'')+'"></div>').join('')
        +'</div></div>';
    }else if(gTab==='review'){
      const i=gRev,w=gWork(i),r=gReview(i),[lbl,cls]=gStatusMeta(i),rs=gRubSum(i);
      body.innerHTML=notice
        +'<div class="hg-row">'+G_TEAMS.map((t,j)=>{const [l,c]=gStatusMeta(j);return '<button type="button" class="hg-btn '+(j===i?'pri':'')+'" data-grev="'+j+'">مجموعة '+(j+1)+' <span class="hg-pill '+c+'">'+l+'</span></button>';}).join('')+'</div>'
        +'<div class="hg-two"><div style="display:flex;flex-direction:column;gap:10px">'
        +'<div class="hg-card" style="--gc:'+G_TEAMS[i].color+'"><div class="hg-row" style="justify-content:space-between"><h4>'+esc(G_TEAMS[i].name)+'</h4><span class="hg-pill '+cls+'">'+lbl+'</span></div>'
        +(w.body?'<p style="font-size:15px;color:#0F172A;white-space:pre-wrap">'+esc(w.body)+'</p>':'<p>لا يوجد نص مُسلّم بعد.</p>')
        +(w.image?'<img class="hg-img" src="'+esc(w.image)+'" alt="عمل المجموعة">':'')
        +'</div>'
        +'<label class="hg-field">توجيه المعلم الخاص للمجموعة<textarea id="hgGuid" rows="2" maxlength="350" placeholder="نقطة قوة + خطوة تحسين واضحة...">'+esc(r.guidance||'')+'</textarea></label>'
        +'<div class="hg-row"><button type="button" class="hg-btn" id="hgSaveGuid">حفظ التوجيه</button><button type="button" class="hg-btn warn" data-gact="revision" '+(!w.submitted?'disabled':'')+'>طلب تعديل</button><button type="button" class="hg-btn pri" data-gact="approved" '+(!w.submitted?'disabled':'')+'>اعتماد</button><button type="button" class="hg-btn ok" data-gact="published" '+(!w.submitted?'disabled':'')+'>اعتماد وعرض للصف</button></div>'
        +'</div><div class="hg-rub"><div class="hg-row" style="justify-content:space-between"><b style="color:#102235">سلّم النجوم (1–3)</b><span><b>'+rs.sum+'</b> / '+rs.max+' ('+rs.n+'/5)</span></div>'
        +G_RUBRIC.map((crit,j)=>'<div class="hg-rub-row"><span>'+esc(crit)+'</span><div class="hg-stars">'+[1,2,3].map(st=>'<button type="button" class="hg-star '+(r.rubric?.[j]===st?'on':'')+'" data-grub="'+j+':'+st+'">'+'<img alt="" src="D" style="width:1.2em;height:1.2em">'.repeat(st)+'</button>').join('')+'</div></div>').join('')
        +'</div></div>';
    }else if(gTab==='show'){
      const pubIdx=[0,1,2,3].filter(gPub);const cmpValid=Array.isArray(gCmp)&&gCmp.length===2&&gCmp.every(gPub);
      body.innerHTML=notice
        +(pubIdx.length?'<div class="hg-row" style="justify-content:space-between"><span>الأعمال المعروضة الآن: <b>'+pubIdx.length+'</b> (بعد اعتماد المعلم فقط)</span>'+(pubIdx.length>=2?'<div class="hg-row"><button type="button" class="hg-btn '+(cmpValid?'pri':'')+'" id="hgToggleCmp">'+(cmpValid?'عرض فردي':'مقارنة عملَين جنبًا إلى جنب')+'</button></div>':'')+'</div>'
        +'<div class="hg-showcase '+(cmpValid?'cmp':'')+'">'+(cmpValid?gCmp:pubIdx).map(i=>{const w=gWork(i);return '<div class="hg-show-card"><div class="hg-row" style="justify-content:space-between"><h4 style="margin:0;color:#102235">'+esc(G_TEAMS[i].name)+'</h4><button type="button" class="hg-btn" data-gunpub="'+i+'">إخفاء من العرض</button></div>'+(w.body?'<p style="font-size:17px;line-height:1.6;margin:0;white-space:pre-wrap">'+esc(w.body)+'</p>':'')+(w.image?'<img class="hg-img" style="max-height:360px" src="'+esc(w.image)+'" alt="عمل معروض">':'')+'</div>';}).join('')+'</div>'
        :'<div class="hg-notice">لا يوجد عمل معروض للطلاب بعد. افتح تبويب «مراجعة واعتماد المعلم» لاعتماد عمل مجموعة وعرضه هنا.</div>');
    }
    const clrBtn=document.getElementById('hgClear');if(clrBtn)clrBtn.onclick=async()=>{if(await gConfirm('سيتم مسح جميع أعمال المجموعات وملاحظات هذه الحصة من هذا الجهاز. هل تريد المتابعة؟','مسح بيانات الحصة','مسح الكل')){gState={works:{},reviews:{}};gCmp=null;gSave();gNotice='تم مسح بيانات الحصة بنجاح.';gRender();}};
    const back=document.getElementById('hgBack');if(back)back.onclick=()=>{gTab='hub';gNotice='';gRender();};
    const bTxt=document.getElementById('hgBody');if(bTxt)bTxt.oninput=()=>{const w=gWork(gDesk);w.body=bTxt.value.slice(0,1800);w.submitted=false;gSave();};
    body.querySelectorAll('[data-glens]').forEach(inp=>{inp.oninput=()=>{const w=gWork(gDesk);w.lenses=w.lenses||{};w.lenses[inp.dataset.glens]=inp.value.slice(0,160);gSave();};});
    const fIn=document.getElementById('hgFile');if(fIn)fIn.onchange=async()=>{
      const file=fIn.files&&fIn.files[0];if(!file||gImgBusy)return;
      if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>12000000){gNotice='اختر صورة PNG أو JPEG أو WebP لا تتجاوز 12 ميغابايت.';gRender();return;}
      gImgBusy=true;gNotice='جارٍ ضغط الصورة وتجهيزها...';gRender();
      const url=URL.createObjectURL(file);
      try{
        const img=await new Promise((res,rej)=>{const x=new Image();x.onload=()=>res(x);x.onerror=rej;x.src=url;});
        const k=Math.min(1,1100/Math.max(img.width,img.height));
        const cv=document.createElement('canvas');cv.width=Math.max(1,Math.round(img.width*k));cv.height=Math.max(1,Math.round(img.height*k));
        const cx=cv.getContext('2d');cx.fillStyle='#fff';cx.fillRect(0,0,cv.width,cv.height);cx.drawImage(img,0,0,cv.width,cv.height);
        let out=cv.toDataURL('image/jpeg',.82);for(let q=.74;out.length>175000&&q>=.35;q-=.08)out=cv.toDataURL('image/jpeg',q);
        if(out.length>180000)throw new Error('big');
        const w=gWork(gDesk);w.image=out;w.submitted=false;gSave();gNotice='تم إرفاق الصورة بنجاح. اضغط «سلّم للمعلم» عند الانتهاء.';
      }catch{gNotice='تعذّر ضغط الصورة؛ جرّب صورة أصغر.';}finally{gImgBusy=false;URL.revokeObjectURL(url);gRender();}
    };
    const rm=document.getElementById('hgRmImg');if(rm)rm.onclick=()=>{gWork(gDesk).image='';gWork(gDesk).submitted=false;gSave();gRender();};
    const sub=document.getElementById('hgSub');if(sub)sub.onclick=()=>{
      const w=gWork(gDesk);if(!w.body.trim()&&!w.image){gNotice='أضف نصًا أو صورة قبل التسليم للمعلم.';gRender();return;}
      w.body=w.body.trim();w.submitted=true;w.help=false;gReview(gDesk).status='pending';gSave();gNotice='تم التسليم للمعلم؛ سيظهر بعد مراجعته واعتماده.';gRender();
    };
    const hlp=document.getElementById('hgHelp');if(hlp)hlp.onclick=()=>{const w=gWork(gDesk);w.help=!w.help;gSave();gNotice=w.help?'تم إرسال طلب المساعدة للمعلم.':'أُلغي طلب المساعدة.';gRender();};
    const sg=document.getElementById('hgSaveGuid');if(sg)sg.onclick=()=>{gReview(gRev).guidance=(document.getElementById('hgGuid').value||'').slice(0,350);gSave();gNotice='حُفظ التوجيه داخل مساحة المجموعة.';gRender();};
    body.querySelectorAll('[data-gopen]').forEach(b=>b.onclick=()=>{gDesk=+b.dataset.gopen;gTab='desk';gNotice='';gRender();});
    body.querySelectorAll('[data-grev]').forEach(b=>b.onclick=()=>{gRev=+b.dataset.grev;gNotice='';gRender();});
    body.querySelectorAll('[data-grub]').forEach(b=>b.onclick=()=>{const [j,st]=b.dataset.grub.split(':').map(Number);const rb=gReview(gRev).rubric;rb[j]=rb[j]===st?null:st;gSave();gRender();});
    body.querySelectorAll('[data-gact]').forEach(b=>b.onclick=()=>{const r=gReview(gRev);r.guidance=(document.getElementById('hgGuid')?.value||r.guidance||'').slice(0,350);r.status=b.dataset.gact;gSave();gNotice=r.status==='published'?'تم اعتماد العمل وعرضه في «معرض الأعمال».':r.status==='approved'?'تم اعتماد العمل.':'تم إرسال طلب التعديل للمجموعة.';gRender();});
    body.querySelectorAll('[data-gunpub]').forEach(b=>b.onclick=()=>{const idx=+b.dataset.gunpub;gReview(idx).status='approved';gCmp=null;gSave();gRender();});
    const tc=document.getElementById('hgToggleCmp');if(tc)tc.onclick=()=>{const p=[0,1,2,3].filter(gPub);gCmp=gCmp?null:p.slice(0,2);gRender();};
  }
  const grpBg=document.getElementById('hGrpBg'),grpBtn=document.getElementById('bGrp');
  if(grpBtn)grpBtn.onclick=()=>{gNotice='';gRender();grpBg.classList.add('open');};
  document.getElementById('hGrpX').onclick=()=>grpBg.classList.remove('open');
  grpBg.onclick=e=>{if(e.target===grpBg)grpBg.classList.remove('open');};
  grpBg.querySelectorAll('.hg-tab').forEach(b=>b.onclick=()=>{gTab=b.dataset.gtab;gNotice='';gRender();});

  // 1-minute Parent Summary copy
  const paBtn=document.getElementById('bPa');
  if(paBtn)paBtn.onclick=async()=>{
    const txt=parentText();
    try{
      if(navigator.clipboard&&navigator.clipboard.writeText)await navigator.clipboard.writeText(txt);
      else{const ta=document.createElement('textarea');ta.value=txt;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();}
      toast('تم نسخ ملخص ولي الأمر للحافظة');
    }catch{
      let ok=false;try{const ta=document.createElement('textarea');ta.value=txt;ta.style.cssText='position:fixed;top:0;opacity:0';document.body.appendChild(ta);ta.select();ok=document.execCommand('copy');ta.remove();}catch{}
      toast(ok?'تم نسخ ملخص ولي الأمر للحافظة':'تعذّر النسخ التلقائي');}
  };

})();
