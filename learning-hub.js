window.printSavedQuestions = function(kind) {
  if (kind !== "bookmarks" && kind !== "wrong") return;
  const rows = readLocal(kind);
  if (!rows.length) { alert("अभी इस सूची में कोई प्रश्न सेव नहीं है।"); return; }
  const safe = value => String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  const title = kind === "bookmarks" ? "मेरे बुकमार्क प्रश्न" : "मेरे गलत प्रश्न";
  const content = rows.map((row, index) => {
    const options = Array.isArray(row.options) ? row.options : [];
    const selected = Number.isInteger(Number(row.selected)) ? options[Number(row.selected)] : "";
    return "<article><h3>" + (index+1) + ". " + safe(row.question || "प्रश्न") + "</h3>" +
      "<p><b>टेस्ट:</b> " + safe(row.examName || "टेस्ट") + "</p>" +
      (selected ? "<p><b>आपका उत्तर:</b> " + safe(selected) + "</p>" : "") +
      "<p><b>सही उत्तर:</b> " + safe(options[Number(row.answer)] || "—") + "</p>" +
      "<p><b>व्याख्या:</b> " + safe(row.explanation || "उपलब्ध नहीं") + "</p></article>";
  }).join("");
  const win = window.open("", "_blank");
  if (!win) { alert("PDF बनाने के लिए Popup की अनुमति दें।"); return; }
  win.document.write("<!doctype html><html lang='hi'><meta charset='utf-8'><title>" + safe(title) + "</title><style>body{font-family:Arial,sans-serif;max-width:850px;margin:28px auto;padding:0 18px;color:#172b3a;line-height:1.6}h1{color:#174e68}article{border:1px solid #d9e2e9;border-radius:10px;padding:14px;margin:14px 0;break-inside:avoid}h3{margin-top:0}button{padding:10px 16px}@media print{button{display:none}body{margin:0 auto}}</style><h1>UK Test Series — " + safe(title) + "</h1><p>कुल प्रश्न: " + rows.length + "</p>" + content + "<button onclick='window.print()'>Print / Save PDF</button></html>");
  win.document.close();
};

const byId = id => document.getElementById(id);
const esc = value => String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const asArray = value => Array.isArray(value) ? value : (value && typeof value === "object" ? Object.values(value) : []);
let activeUser = null;

function localKey(kind) {
  return "ukts_" + kind + "_" + (activeUser?.uid || "guest");
}
function readLocal(kind) {
  try { return JSON.parse(localStorage.getItem(localKey(kind)) || "[]"); } catch { return []; }
}
function writeLocal(kind, rows) {
  localStorage.setItem(localKey(kind), JSON.stringify(rows));
}
function showEmpty(id, message) {
  const node = byId(id);
  if (node) node.textContent = message;
}
function renderSaved(kind, targetId) {
  const node = byId(targetId);
  if (!node) return;
  const rows = readLocal(kind);
  node.replaceChildren();
  if (!rows.length) { showEmpty(targetId, "अभी कोई प्रश्न सेव नहीं है।"); return; }
  rows.forEach((row, index) => {
    const item = document.createElement("article");
    item.className = "hub-item";
    const title = document.createElement("h3");
    title.textContent = row.question || "सेव किया गया प्रश्न";
    const detail = document.createElement("p");
    detail.textContent = (row.examName || "टेस्ट") + " • सही उत्तर: " + (row.options?.[row.answer] || "—") + (row.explanation ? " • " + row.explanation : "");
    const remove = document.createElement("button");
    remove.type = "button"; remove.textContent = "हटाएँ";
    remove.addEventListener("click", () => {
      const next = readLocal(kind); next.splice(index, 1); writeLocal(kind, next); renderSaved(kind, targetId);
    });
    item.append(title, detail, remove); node.appendChild(item);
  });
}

function renderPlanner() {
  const list = byId("plannerList");
  if (!list) return;
  const rows = readLocal("planner");
  list.replaceChildren();
  if (!rows.length) { showEmpty("plannerList", "अभी कोई लक्ष्य नहीं जोड़ा गया।"); return; }
  rows.forEach((row, index) => {
    const item = document.createElement("article"); item.className = "hub-item";
    const label = document.createElement("label");
    const check = document.createElement("input"); check.type = "checkbox"; check.checked = !!row.done; check.style.width = "auto"; check.style.marginRight = "8px";
    check.addEventListener("change", () => { const next=readLocal("planner"); next[index].done=check.checked; writeLocal("planner",next); renderPlanner(); });
    const text = document.createElement("span"); text.textContent = row.task + " — " + row.date;
    if (row.done) text.style.textDecoration = "line-through";
    label.append(check,text);
    const remove = document.createElement("button"); remove.type="button"; remove.textContent="हटाएँ";
    remove.addEventListener("click",()=>{const next=readLocal("planner");next.splice(index,1);writeLocal("planner",next);renderPlanner();});
    item.append(label,remove); list.appendChild(item);
  });
}

function renderResults(results) {
  const summary=byId("performanceSummary"), list=byId("performanceList");
  if (!summary || !list) return;
  summary.replaceChildren(); list.replaceChildren();
  if (!results.length) { showEmpty("performanceSummary",""); showEmpty("performanceList","अभी कोई सेव रिजल्ट नहीं है। Login करके टेस्ट पूरा करें।"); return; }
  const avg=Math.round(results.reduce((n,r)=>n+Number(r.percent||0),0)/results.length);
  const best=Math.max(...results.map(r=>Number(r.percent||0)));
  const stats=[["कुल टेस्ट",results.length],["औसत स्कोर",avg+"%"],["सबसे अच्छा",best+"%"]];
  stats.forEach(([label,value])=>{const box=document.createElement("div");box.className="hub-stat";const b=document.createElement("b");b.textContent=value;const s=document.createElement("small");s.textContent=label;box.append(b,s);summary.appendChild(box);});
  results.slice(0,12).forEach(r=>{
    const item=document.createElement("article");item.className="hub-item";
    const title=document.createElement("h3");title.textContent=r.examName||r.examId||"टेस्ट";
    const detail=document.createElement("p");detail.textContent="स्कोर "+(r.score??0)+"/"+(r.total??0)+" • "+(r.percent??0)+"% • "+(r.completedAt?new Date(r.completedAt).toLocaleString("hi-IN"):"तारीख उपलब्ध नहीं");
    const bar=document.createElement("div");bar.className="hub-bar";const fill=document.createElement("span");fill.style.width=Math.max(0,Math.min(100,Number(r.percent)||0))+"%";bar.appendChild(fill);
    item.append(title,detail,bar);list.appendChild(item);
  });
}

function renderCurrentAffairs(data) {
  const node=byId("currentAffairsList"); if(!node)return; node.replaceChildren();
  const rows=asArray(data).sort((a,b)=>String(b.date||"").localeCompare(String(a.date||"")));
  if(!rows.length){showEmpty("currentAffairsList","अभी Admin ने दैनिक सामग्री प्रकाशित नहीं की है।");return;}
  rows.forEach(row=>{
    const item=document.createElement("article");item.className="hub-item";
    const title=document.createElement("h3");title.textContent=row.title||"Current Affairs";
    const summary=document.createElement("p");summary.textContent=(row.date||"")+" • "+(row.summary||"");
    item.append(title,summary);
    asArray(row.questions).forEach((q,i)=>{
      const qbox=document.createElement("div");qbox.style.marginTop="12px";
      const question=document.createElement("b");question.textContent=(i+1)+". "+(q.q||"");
      const answer=document.createElement("p");const options=asArray(q.options);answer.textContent="सही उत्तर: "+(options[Number(q.answer)]||"उपलब्ध नहीं")+(q.explanation?" • "+q.explanation:"");
      qbox.append(question,answer);item.appendChild(qbox);
    });
    node.appendChild(item);
  });
}
function renderNotices(data) {
  const node=byId("noticeList"); if(!node)return; node.replaceChildren();
  const rows=asArray(data).sort((a,b)=>String(b.date||"").localeCompare(String(a.date||"")));
  if(!rows.length){showEmpty("noticeList","अभी कोई नया नोटिस प्रकाशित नहीं है। संबंधित आयोग की आधिकारिक वेबसाइट भी देखें।");return;}
  rows.forEach(row=>{
    const item=document.createElement("article");item.className="hub-item";
    const title=document.createElement("h3");title.textContent=row.title||"सूचना";
    const desc=document.createElement("p");desc.textContent=(row.date||"")+" • "+(row.description||"");
    item.append(title,desc);
    if(row.url && /^https:\/\//i.test(row.url)){const a=document.createElement("a");a.href=row.url;a.target="_blank";a.rel="noopener";a.textContent="आधिकारिक सूचना खोलें";item.appendChild(a);}
    node.appendChild(item);
  });
}
function renderLeaderboard(data) {
  const node=byId("leaderboardList"); if(!node)return; node.replaceChildren();
  const valid=asArray(data).filter(r=>r && typeof r==="object" && Number.isFinite(Number(r.percent)) && Number(r.percent)>=0 && Number(r.percent)<=100);
  const groups=new Map();
  valid.forEach(row=>{
    const exam=String(row.examName||"मॉक टेस्ट").trim()||"मॉक टेस्ट";
    if(!groups.has(exam))groups.set(exam,[]);
    groups.get(exam).push(row);
  });
  if(!groups.size){showEmpty("leaderboardList","अभी Admin ने सार्वजनिक रैंक सूची प्रकाशित नहीं की है।");return;}
  [...groups.entries()].sort((a,b)=>a[0].localeCompare(b[0],"hi")).forEach(([exam,rows])=>{
    rows.sort((a,b)=>Number(b.percent)-Number(a.percent)||Number(a.completedAt||0)-Number(b.completedAt||0));
    const section=document.createElement("section");section.className="hub-item leaderboard-exam";
    const heading=document.createElement("h3");heading.textContent=exam+" — मेरिट सूची";
    const note=document.createElement("p");note.className="hub-note";note.textContent="रैंक इसी परीक्षा के प्रकाशित परिणामों के आधार पर है। समान प्रतिशत पर समान रैंक दी गई है।";
    section.append(heading,note);
    let previousPercent=null,previousRank=0;
    rows.forEach((row,index)=>{
      const percent=Number(row.percent);
      const rank=previousPercent!==null && percent===previousPercent ? previousRank : index+1;
      previousPercent=percent;previousRank=rank;
      const item=document.createElement("div");item.className="hub-rank-row";
      const badge=document.createElement("strong");badge.className="hub-rank-number";badge.textContent="#"+rank;
      const details=document.createElement("div");details.className="hub-rank-details";
      const name=document.createElement("b");name.textContent=String(row.displayName||"विद्यार्थी").slice(0,60);
      const score=document.createElement("small");score.textContent=percent.toFixed(2)+"%"+(row.completedAt?" • "+new Date(Number(row.completedAt)).toLocaleDateString("hi-IN"):"");
      details.append(name,score);item.append(badge,details);section.appendChild(item);
    });
    node.appendChild(section);
  });
}

async function loadPublicContent(fb) {
  const tasks=[
    ["currentAffairs","renderCurrentAffairs","currentAffairsList"],
    ["notices","renderNotices","noticeList"],
    ["publicLeaderboard","renderLeaderboard","leaderboardList"]
  ];
  for(const [path,fn,target] of tasks){
    try{const data=await fb.getPublicContent(path);({renderCurrentAffairs,renderNotices,renderLeaderboard})[fn](data);}
    catch(e){showEmpty(target,"डेटा लोड नहीं हुआ। Firebase Rules में अनुमति जाँचें।");}
  }
}

function setupPlanner() {
  const form=byId("plannerForm"); if(!form)return;
  const date=byId("plannerDate"); if(date && !date.value)date.value=new Date().toISOString().slice(0,10);
  form.addEventListener("submit",event=>{
    event.preventDefault();
    const task=byId("plannerTask").value.trim(), day=date.value;
    if(!task||!day)return;
    const rows=readLocal("planner");rows.push({task,date:day,done:false});writeLocal("planner",rows);
    byId("plannerTask").value="";renderPlanner();
  });
}

async function setupAdmin(fb) {
  try {
    const admin=await fb.isAdmin();
    if(!admin)return;
    const panel=byId("admin-publisher");if(panel)panel.style.display="block";
    const demoButton=byId("loadKanisthDemo");
    if(demoButton){
      demoButton.addEventListener("click",()=>{
        const demoRows=[
          {displayName:"डेमो विद्यार्थी 01",examName:"UKSSSC कनिष्ठ सहायक — 1st Mock",percent:92,completedAt:Date.now()},
          {displayName:"डेमो विद्यार्थी 02",examName:"UKSSSC कनिष्ठ सहायक — 1st Mock",percent:86,completedAt:Date.now()},
          {displayName:"डेमो विद्यार्थी 03",examName:"UKSSSC कनिष्ठ सहायक — 1st Mock",percent:78,completedAt:Date.now()}
        ];
        byId("leaderboardJson").value=JSON.stringify(demoRows,null,2);
        byId("publisherStatus").textContent="काल्पनिक डेमो सूची भर दी गई है। इसे वास्तविक रैंक बताकर प्रकाशित न करें।";
      });
    }
    const addRank=byId("addRankEntry");
    if(addRank){
      addRank.addEventListener("click",()=>{
        const exam=byId("rankExamName").value.trim();
        const displayName=byId("rankDisplayName").value.trim();
        const percent=Number(byId("rankPercent").value);
        const dateValue=byId("rankDate").value;
        const status=byId("publisherStatus");
        if(!exam||!displayName||byId("rankPercent").value===""||!Number.isFinite(percent)||percent<0||percent>100){
          status.textContent="परीक्षा का नाम, प्रदर्शित नाम और 0–100 के बीच सही प्रतिशत भरें।";return;
        }
        const textarea=byId("leaderboardJson");
        let rows=[];
        try{rows=textarea.value.trim()?JSON.parse(textarea.value):[];}catch(e){status.textContent="पहले Rank List JSON की गलती ठीक करें।";return;}
        if(!Array.isArray(rows)){status.textContent="Rank List JSON में सूची (array) जरूरी है।";return;}
        const completedAt=dateValue?new Date(dateValue+"T12:00:00").getTime():Date.now();
        rows.push({displayName,examName:exam,percent:Number(percent.toFixed(2)),completedAt});
        textarea.value=JSON.stringify(rows,null,2);
        byId("rankExamName").value="";byId("rankDisplayName").value="";byId("rankPercent").value="";
        status.textContent="विद्यार्थी सूची में जुड़ गया है। Rank List प्रकाशित करने के लिए नीचे वाला बटन दबाएँ।";
      });
    }
    panel.querySelectorAll("[data-save-content]").forEach(button=>{
      button.addEventListener("click",async()=>{
        const path=button.dataset.saveContent;
        const textarea=byId(({currentAffairs:"affairsJson",notices:"noticesJson",publicLeaderboard:"leaderboardJson"})[path]);
        const status=byId("publisherStatus");
        try{
          const parsed=JSON.parse(textarea.value);
          if(!Array.isArray(parsed))throw new Error("JSON में सूची (array) जरूरी है।");
          await fb.saveAdminContent(path,parsed);
          status.textContent="प्रकाशित हो गया: "+path;
          await loadPublicContent(fb);
        }catch(e){status.textContent="सेव नहीं हुआ: "+e.message;}
      });
    });
  }catch(e){console.warn("Admin status जाँचा नहीं जा सका:",e);}
}

async function initHub() {
  const year=byId("year");if(year)year.textContent=new Date().getFullYear();
  setupPlanner();renderPlanner();renderSaved("bookmarks","bookmarkList");renderSaved("wrong","wrongList");
  let tries=0;
  while(!window.UKTS_FIREBASE && tries++<60) await new Promise(resolve=>setTimeout(resolve,100));
  const fb=window.UKTS_FIREBASE;
  if(!fb){byId("hubAuthStatus").textContent="Firebase कनेक्शन उपलब्ध नहीं है।";return;}
  await loadPublicContent(fb);
  fb.watchAuth(async user=>{
    activeUser=user||null;
    const status=byId("hubAuthStatus"),welcome=byId("hubWelcome");
    if(!user){
      if(status)status.textContent="आप Login नहीं हैं। अपनी रिपोर्ट देखने के लिए Login करें।";
      if(welcome)welcome.textContent="Login के बाद आपकी व्यक्तिगत रिपोर्ट और saved questions दिखेंगे।";
      renderResults([]);renderPlanner();renderSaved("bookmarks","bookmarkList");renderSaved("wrong","wrongList");
      return;
    }
    if(status)status.textContent="Login: "+(user.email||"सफल");
    try{
      const profile=await fb.getMyProfile();
      if(welcome)welcome.textContent="स्वागत है, "+(profile.name||"विद्यार्थी")+"। अपनी तैयारी की प्रगति यहाँ देखें।";
      const results=await fb.getMyResults();renderResults(results);
    }catch(e){renderResults([]);if(status)status.textContent="व्यक्तिगत डेटा नहीं खुला: "+e.message;}
    renderPlanner();renderSaved("bookmarks","bookmarkList");renderSaved("wrong","wrongList");
    await setupAdmin(fb);
  });
}
initHub();
