// Firebase Authentication + Realtime Database connection for UK Test Series
const firebaseConfig = {
  apiKey: "AIzaSyBojognGkKdWAkeWwQlpQ-OMvvqaT5SGa4",
  authDomain: "uk-test-series-de95c.firebaseapp.com",
  databaseURL: "https://uk-test-series-de95c-default-rtdb.firebaseio.com",
  projectId: "uk-test-series-de95c",
  storageBucket: "uk-test-series-de95c.firebasestorage.app",
  messagingSenderId: "412802562581",
  appId: "1:412802562581:web:bfe8b572d1d7cec53a2c1c",
  measurementId: "G-RN8D2XW4XH"
};

import { initializeApp, getApp, getApps } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {
  getDatabase,
  ref,
  get,
  set,
  push
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-database.js";

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getDatabase(app);

const loginBox = document.getElementById("loginBox");
const dashboard = document.getElementById("studentDashboard");
const authMessage = document.getElementById("authMessage");

// Read-only helpers. Realtime Database Rules must still control who can read each path.
async function getDemoQuestions() {
  const snapshot = await get(ref(db, "demoQuestions"));
  return snapshot.exists() ? snapshot.val() : [];
}

async function getExamData(examId) {
  if (typeof examId !== "string" || !/^[a-zA-Z0-9_-]{1,100}$/.test(examId)) {
    throw new Error("मान्य exam ID नहीं मिला।");
  }

  // पहले पुराने सीधे पाथ पर टेस्ट खोजें।
  const directSnapshot = await get(ref(db, "exams/" + examId));
  if (directSnapshot.exists()) return directSnapshot.val();

  // नहीं मिलने पर नए nested पाथ पर खोजें।
  const match = examId.match(/^(.+)_test_(\d+)$/);
  if (!match) return null;

  const nestedPath =
    "exams/" + match[1] + "/tests/test_" + match[2];

  const nestedSnapshot = await get(ref(db, nestedPath));
  if (!nestedSnapshot.exists()) return null;

  const data = nestedSnapshot.val();
  if (!Array.isArray(data.questions)) return data;

  return {
    ...data,
    questions: data.questions.map(q => ({
      ...q,
      q: q.q || q.question || ""
    }))
  };
}

// Check access for a paid catalogue test.
async function hasTestAccess(testId) {
  const user = auth.currentUser;
  if (!user || typeof testId !== "string" || !/^[a-zA-Z0-9_-]{1,100}$/.test(testId)) return false;
  const adminSnapshot = await get(ref(db, "admins/" + user.uid));
  if (adminSnapshot.val() === true) return true;
  const accessSnapshot = await get(ref(db, "access/" + user.uid));
  const access = accessSnapshot.exists() ? accessSnapshot.val() : {};
  return access?.all === true || access?.[testId] === true;
}


// Save a student's completed Firebase test result under their own UID.
async function saveExamData(examId, data) {
  const user = auth.currentUser;
  if (!user) throw new Error("पहले Admin Login करें।");
  const adminSnapshot = await get(ref(db, "admins/" + user.uid));
  if (adminSnapshot.val() !== true) throw new Error("केवल Admin टेस्ट Firebase में सेव कर सकता है।");
  if (!examId || !/^[a-zA-Z0-9_-]+$/.test(examId)) throw new Error("Test ID सही नहीं है।");
  if (!data || !Array.isArray(data.questions) || data.questions.length !== 100) throw new Error("इस टेस्ट में ठीक 100 प्रश्न होने चाहिए।");
  const valid = data.questions.every(q => q && typeof q.q === "string" && q.q.trim() && Array.isArray(q.options) && q.options.length === 4 && q.options.every(x => typeof x === "string" && x.trim()) && Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4);
  if (!valid) throw new Error("किसी प्रश्न या सही उत्तर का प्रारूप गलत है।");
  await set(ref(db, "exams/" + examId), data);
  return true;
}

async function saveStudentResult(result) {
  const user = auth.currentUser;
  if (!user) throw new Error("रिजल्ट सेव करने के लिए Login जरूरी है।");
  if (!result || typeof result !== "object") throw new Error("रिजल्ट डेटा मान्य नहीं है।");
  const examId = String(result.examId || "");
  const examName = String(result.examName || "");
  const score = Number(result.score);
  const total = Number(result.total);
  const attempted = Number(result.attempted);
  const wrong = Number(result.wrong);
  const unanswered = Number(result.unanswered);
  const percent = Number(result.percent);
  const whole = n => Number.isInteger(n) && n >= 0;
  if (!/^[a-zA-Z0-9_-]{1,100}$/.test(examId) || !examName.trim() || examName.length > 160) {
    throw new Error("परीक्षा की जानकारी सही नहीं है।");
  }
  if (![total, attempted, wrong, unanswered].every(whole) ||
      !Number.isFinite(score) || score > total || score < -total * 0.25 ||
      Math.abs(score * 4 - Math.round(score * 4)) > 0.000001 ||
      total < 1 || attempted > total || wrong > attempted || unanswered > total || attempted + unanswered !== total ||
      !Number.isFinite(percent) || percent < -25 || percent > 100) {
    throw new Error("रिजल्ट के अंक या प्रश्नों की संख्या सही नहीं है।");
  }
  const resultRef = push(ref(db, "results/" + user.uid));
  await set(resultRef, {
    examId,
    examName: examName.trim(),
    score,
    total,
    attempted,
    wrong,
    unanswered,
    percent,
    completedAt: Date.now()
  });
  return resultRef.key;
}

async function getMyResults() {
  const user = auth.currentUser;
  if (!user) throw new Error("पहले Login करें।");
  const snapshot = await get(ref(db, "results/" + user.uid));
  if (!snapshot.exists()) return [];
  return Object.entries(snapshot.val() || {}).map(([id, value]) => ({ id, ...value }))
    .filter(item => item && typeof item === "object")
    .sort((a,b) => Number(b.completedAt || 0) - Number(a.completedAt || 0));
}

async function getMyProfile() {
  const user = auth.currentUser;
  if (!user) throw new Error("पहले Login करें।");
  const snapshot = await get(ref(db, "users/" + user.uid));
  return snapshot.exists() ? (snapshot.val() || {}) : { name: user.displayName || "", email: user.email || "" };
}

async function getPublicContent(path) {
  const allowed = ["currentAffairs", "notices", "publicLeaderboard"];
  if (!allowed.includes(path)) throw new Error("यह सार्वजनिक सामग्री पथ मान्य नहीं है।");
  const snapshot = await get(ref(db, path));
  return snapshot.exists() ? snapshot.val() : null;
}

async function saveAdminContent(path, value) {
  const allowed = ["currentAffairs", "notices", "publicLeaderboard"];
  const user = auth.currentUser;
  if (!user) throw new Error("पहले Admin Login करें।");
  if (!allowed.includes(path)) throw new Error("यह सामग्री पथ मान्य नहीं है।");
  const adminSnapshot = await get(ref(db, "admins/" + user.uid));
  if (adminSnapshot.val() !== true) throw new Error("केवल Admin सामग्री प्रकाशित कर सकता है।");
  if (!Array.isArray(value)) throw new Error("सामग्री JSON में सूची (array) होनी चाहिए।");
  await set(ref(db, path), value);
  return true;
}

function watchAuth(callback) {
  return onAuthStateChanged(auth, callback);
}

async function submitQuestionReport(data) {
  const user = auth.currentUser;
  if (!user) throw new Error("रिपोर्ट भेजने के लिए पहले Login करें।");
  if (!data || typeof data.question !== "string" || !data.question.trim()) throw new Error("प्रश्न की जानकारी अधूरी है।");
  const reportRef = push(ref(db, "questionReports/" + user.uid));
  await set(reportRef, {studentUid:user.uid,studentEmail:String(user.email || "").slice(0,160),examId:String(data.examId || "practice").slice(0,100),examName:String(data.examName || "Practice").slice(0,160),question:data.question.trim().slice(0,1000),options:Array.isArray(data.options)?data.options.slice(0,4).map(x=>String(x).slice(0,300)):[],answer:Number.isInteger(Number(data.answer))?Number(data.answer):null,questionNumber:Math.max(1,Number(data.questionNumber)||1),reason:String(data.reason||"अन्य").slice(0,120),details:String(data.details||"").slice(0,500),status:"open",createdAt:Date.now()});
  return true;
}

async function loadAdminQuestionReports() {
  const user=auth.currentUser, list=document.getElementById("questionReportsAdminList"), status=document.getElementById("questionReportsAdminStatus");
  if(!user||!list)return; list.replaceChildren(); if(status)status.textContent="Reports लोड हो रही हैं...";
  try {
    const admin=await get(ref(db,"admins/"+user.uid)); if(admin.val()!==true)throw new Error("केवल Admin reports देख सकता है।");
    const snap=await get(ref(db,"questionReports")), rows=[];
    if(snap.exists()) for(const [uid,reports] of Object.entries(snap.val()||{})) for(const [id,report] of Object.entries(reports||{})) rows.push({uid,id,...report});
    rows.sort((a,b)=>Number(b.createdAt||0)-Number(a.createdAt||0));
    if(!rows.length){if(status)status.textContent="अभी कोई Question Report नहीं आई है।";return;}
    rows.forEach(report=>{
      const card=document.createElement("article");card.style.cssText="padding:14px;margin:10px 0;border:1px solid #d5dee8;border-radius:10px;background:#fff";
      const heading=document.createElement("b");heading.textContent=report.examName+" · प्रश्न "+report.questionNumber;
      const question=document.createElement("p");question.textContent=report.question;
      const meta=document.createElement("p");meta.textContent="कारण: "+report.reason+" | विद्यार्थी: "+(report.studentEmail||report.uid)+" | स्थिति: "+(report.status==="resolved"?"हल हुआ":"लंबित");
      const details=document.createElement("p");details.textContent=report.details||"अतिरिक्त विवरण नहीं दिया गया।";card.append(heading,question,meta,details);
      if(report.status!=="resolved"){const done=document.createElement("button");done.type="button";done.textContent="हल हुआ चिह्नित करें";done.addEventListener("click",async()=>{try{const a=await get(ref(db,"admins/"+auth.currentUser.uid));if(a.val()!==true)throw new Error("Admin अनुमति नहीं है।");await set(ref(db,"questionReports/"+report.uid+"/"+report.id+"/status"),"resolved");loadAdminQuestionReports();}catch(e){if(status)status.textContent="स्थिति अपडेट नहीं हुई: "+e.message;}});card.appendChild(done);}
      list.appendChild(card);
    });
    if(status)status.textContent="कुल रिपोर्ट: "+rows.length+" | लंबित: "+rows.filter(x=>x.status!=="resolved").length;
  } catch(error){if(status)status.textContent="Reports नहीं खुलीं: "+error.message+" (Firebase Rules अनुमति जाँचें)";}
}
document.getElementById("refreshQuestionReportsBtn")?.addEventListener("click",loadAdminQuestionReports);
window.UKTS_FIREBASE = {
  auth,
  db,
  getDemoQuestions,
  getExamData,
  hasTestAccess,
  saveExamData,
  saveStudentResult,
  getMyResults,
  getMyProfile,
  getPublicContent,
  saveAdminContent,
  submitQuestionReport,
  watchAuth,
  async isAdmin() {
    const user = auth.currentUser;
    if (!user) return false;
    const snapshot = await get(ref(db, "admins/" + user.uid));
    return snapshot.val() === true;
  }
};

// Public student notices and exam updates.
function renderStudentUpdates(items) {
  const list = document.getElementById("studentUpdatesList");
  if (!list) return;
  list.replaceChildren();
  const rows = Array.isArray(items) ? items.filter(item => item && typeof item === "object") : [];
  if (!rows.length) {
    const empty = document.createElement("p");
    empty.className = "panel-note";
    empty.textContent = "अभी कोई नई सूचना प्रकाशित नहीं है।";
    list.appendChild(empty);
    return;
  }
  rows.slice().reverse().forEach(item => {
    const card = document.createElement("article");
    card.className = "update-card";
    const meta = document.createElement("div");
    meta.className = "update-meta";
    const category = document.createElement("span");
    category.textContent = String(item.category || "महत्वपूर्ण सूचना");
    const date = document.createElement("time");
    date.textContent = String(item.date || "");
    meta.append(category, date);
    const title = document.createElement("h3");
    title.textContent = String(item.title || "सूचना");
    const message = document.createElement("p");
    message.textContent = String(item.message || "");
    card.append(meta, title, message);
    list.appendChild(card);
  });
}
async function loadStudentUpdates() {
  const list = document.getElementById("studentUpdatesList");
  if (!list) return;
  try {
    const items = await getPublicContent("notices");
    renderStudentUpdates(items);
  } catch (error) {
    list.replaceChildren();
    const message = document.createElement("p");
    message.className = "panel-note";
    message.textContent = "सूचनाएँ अभी लोड नहीं हो सकीं। कृपया बाद में प्रयास करें।";
    list.appendChild(message);
    console.warn("Student notices load error:", error);
  }
}
loadStudentUpdates();

document.getElementById("publishNoticesBtn")?.addEventListener("click", async () => {
  const status = document.getElementById("noticeAdminStatus");
  const raw = document.getElementById("adminNoticeJson")?.value.trim() || "";
  try {
    const items = JSON.parse(raw);
    if (!Array.isArray(items)) throw new Error("JSON में सूची (array) होनी चाहिए।");
    if (items.length > 50) throw new Error("एक बार में अधिकतम 50 सूचनाएँ प्रकाशित करें।");
    const valid = items.every(item =>
      item && typeof item === "object" &&
      typeof item.title === "string" && item.title.trim() &&
      typeof item.message === "string" && item.message.trim()
    );
    if (!valid) throw new Error("हर सूचना में title और message लिखना जरूरी है।");
    await saveAdminContent("notices", items);
    if (status) status.textContent = "सूचनाएँ सफलतापूर्वक प्रकाशित हो गईं।";
    renderStudentUpdates(items);
  } catch (error) {
    if (status) status.textContent = "प्रकाशित नहीं हुआ: " + error.message;
  }
});

let latestStudentResults = [];

function escapePrintText(value) {
  return String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
}

function openStudentPrintPage(title, bodyHtml) {
  const win = window.open("", "_blank");
  if (!win) {
    const status = document.getElementById("myResultsStatus");
    if (status) status.textContent = "प्रिंट पेज नहीं खुला। Browser में Pop-ups की अनुमति दें और फिर प्रयास करें।";
    return;
  }
  win.document.open();
  win.document.write(`<!doctype html><html lang="hi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapePrintText(title)}</title><style>
  *{box-sizing:border-box}body{font-family:Arial,"Noto Sans Devanagari",sans-serif;color:#18324d;margin:0;padding:28px;background:#f3f6fa}.sheet{max-width:850px;margin:0 auto;background:white;border:8px double #1c6480;padding:38px;text-align:center;min-height:520px}.brand{font-size:13px;letter-spacing:3px;color:#16765a;font-weight:bold}.title{font-size:30px;margin:24px 0 8px}.subtitle{color:#64748b}.student{font-size:27px;font-weight:bold;margin:25px 0 12px;color:#123b60}.exam{font-size:20px;font-weight:bold;margin:12px}.score{font-size:19px;margin:18px}.meta{color:#526579;line-height:1.8}.foot{margin-top:36px;border-top:1px solid #d9e2eb;padding-top:16px;font-size:11px;color:#64748b}.report{text-align:left;min-height:0}.report h1{text-align:center}.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:22px 0}.stat{padding:15px;border:1px solid #dbe5ee;border-radius:10px;text-align:center}.stat b{display:block;font-size:23px;margin-top:7px}.report table{width:100%;border-collapse:collapse;margin-top:18px}.report th,.report td{border:1px solid #dbe5ee;padding:9px;text-align:left;font-size:13px}.report th{background:#edf4f8}@media print{body{background:white;padding:0}.sheet{max-width:none;margin:0;min-height:0;break-inside:avoid}@page{size:A4;margin:12mm}}@media(max-width:600px){.sheet{padding:20px}.stats{grid-template-columns:1fr}.title{font-size:24px}}
  </style></head><body>${bodyHtml}<script>window.onload=()=>setTimeout(()=>window.print(),350)<\/script></body></html>`);
  win.document.close();
}

function printStudentCertificate(result) {
  const user = auth.currentUser;
  const name = document.getElementById("studentProfileName")?.textContent || user?.displayName || "विद्यार्थी";
  const exam = result.examName || result.examId || "अभ्यास टेस्ट";
  const date = result.completedAt ? new Date(result.completedAt).toLocaleDateString("hi-IN") : new Date().toLocaleDateString("hi-IN");
  const html = `<main class="sheet"><div class="brand">UK TEST SERIES</div><h1 class="title">अभ्यास सहभागिता प्रमाणपत्र</h1><p class="subtitle">CERTIFICATE OF PRACTICE PARTICIPATION</p><p>यह प्रमाणित किया जाता है कि</p><div class="student">${escapePrintText(name)}</div><p>ने निम्नलिखित ऑनलाइन अभ्यास टेस्ट पूरा किया है:</p><div class="exam">${escapePrintText(exam)}</div><div class="score">प्राप्त अंक: <b>${escapePrintText(result.score)} / ${escapePrintText(result.total)}</b> &nbsp; | &nbsp; स्कोर: <b>${escapePrintText(Number(result.percent ?? 0).toFixed(2))}%</b></div><p class="meta">टेस्ट पूरा करने की तारीख: ${escapePrintText(date)}</p><div class="foot">यह UK Test Series द्वारा जारी अभ्यास सहभागिता प्रमाणपत्र है। यह सरकारी प्रमाणपत्र, परीक्षा उत्तीर्ण होने का प्रमाण या किसी भर्ती/पात्रता का दस्तावेज़ नहीं है।</div></main>`;
  openStudentPrintPage("Practice Certificate - " + exam, html);
}

function printStudentPerformanceReport() {
  const records = latestStudentResults;
  if (!records.length) return;
  const user = auth.currentUser;
  const name = document.getElementById("studentProfileName")?.textContent || user?.displayName || "विद्यार्थी";
  const valid = records.map(r => Number(r.percent)).filter(n => Number.isFinite(n) && n >= 0);
  const average = valid.length ? valid.reduce((a,b)=>a+b,0)/valid.length : 0;
  const best = valid.length ? Math.max(...valid) : 0;
  const attempted = records.reduce((s,r)=>s+Math.max(0,Number(r.attempted)||0),0);
  const rows = records.map(r => `<tr><td>${escapePrintText(r.examName || r.examId || "टेस्ट")}</td><td>${escapePrintText(r.score)} / ${escapePrintText(r.total)}</td><td>${escapePrintText(Number(r.percent ?? 0).toFixed(2))}%</td><td>${escapePrintText(r.completedAt ? new Date(r.completedAt).toLocaleDateString("hi-IN") : "—")}</td></tr>`).join("");
  const html = `<main class="sheet report"><div class="brand" style="text-align:center">UK TEST SERIES</div><h1>Student Performance Report</h1><p><b>विद्यार्थी:</b> ${escapePrintText(name)}<br><b>तैयार करने की तारीख:</b> ${new Date().toLocaleDateString("hi-IN")}</p><div class="stats"><div class="stat">कुल टेस्ट<b>${records.length}</b></div><div class="stat">औसत स्कोर<b>${average.toFixed(1)}%</b></div><div class="stat">सर्वश्रेष्ठ स्कोर<b>${best.toFixed(1)}%</b></div></div><p><b>कुल हल किए गए प्रश्न:</b> ${attempted}</p><table><thead><tr><th>टेस्ट</th><th>अंक</th><th>प्रतिशत</th><th>तारीख</th></tr></thead><tbody>${rows}</tbody></table><div class="foot">यह रिपोर्ट Student Dashboard में सेव किए गए टेस्ट परिणामों पर आधारित है। यह केवल व्यक्तिगत प्रगति रिपोर्ट है, आधिकारिक शैक्षिक/भर्ती प्रमाणपत्र नहीं।</div></main>`;
  openStudentPrintPage("Student Performance Report", html);
}

function renderStudentStudyActivity(records) {
  const streakValue = document.getElementById("studyStreakValue");
  const activeValue = document.getElementById("studyActiveDays");
  const weekList = document.getElementById("studyWeekActivity");
  if (!weekList) return;
  const dayKey = date => [date.getFullYear(), String(date.getMonth()+1).padStart(2,"0"), String(date.getDate()).padStart(2,"0")].join("-");
  const counts = new Map();
  (Array.isArray(records) ? records : []).forEach(record => {
    const time = Number(record.completedAt);
    if (!Number.isFinite(time) || time <= 0) return;
    const key = dayKey(new Date(time));
    counts.set(key, (counts.get(key) || 0) + 1);
  });
  const today = new Date();
  const todayKey = dayKey(today);
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate()-1);
  let cursor = counts.has(todayKey) ? new Date(today) : yesterday;
  let streak = 0;
  while (counts.has(dayKey(cursor))) {
    streak++;
    cursor.setDate(cursor.getDate()-1);
  }
  if (streakValue) streakValue.textContent = String(streak) + " दिन";
  if (activeValue) activeValue.textContent = String(counts.size) + " दिन";
  weekList.replaceChildren();
  const names = ["रवि","सोम","मंगल","बुध","गुरु","शुक्र","शनि"];
  for (let offset=6; offset>=0; offset--) {
    const date = new Date(today);
    date.setDate(today.getDate()-offset);
    const count = counts.get(dayKey(date)) || 0;
    const item = document.createElement("div");
    item.className = "study-day" + (count ? " is-active" : "");
    const bar = document.createElement("span");
    bar.className = "study-day-bar";
    bar.style.height = (count ? Math.min(46, 14 + count*8) : 8) + "px";
    bar.setAttribute("aria-label", count + " टेस्ट");
    const label = document.createElement("small");
    label.textContent = names[date.getDay()];
    const total = document.createElement("b");
    total.textContent = count ? String(count) : "—";
    item.append(bar, total, label);
    weekList.appendChild(item);
  }
}

function renderStudentAchievements(records) {
  const panel = document.getElementById("studentAchievementsList");
  const summary = document.getElementById("achievementSummary");
  if (!panel) return;
  const safe = Array.isArray(records) ? records : [];
  const percentages = safe.map(r => Number(r.percent)).filter(n => Number.isFinite(n));
  const count = safe.length;
  const best = percentages.length ? Math.max(...percentages) : null;
  const badges = [
    { id: "first", icon: "🌱", title: "पहला कदम", detail: "अपना पहला टेस्ट पूरा किया", earned: count >= 1 },
    { id: "five", icon: "⭐", title: "नियमित अभ्यास", detail: "5 टेस्ट पूरे किए", earned: count >= 5 },
    { id: "ten", icon: "🏅", title: "लगातार सीखना", detail: "10 टेस्ट पूरे किए", earned: count >= 10 },
    { id: "twenty", icon: "🏆", title: "समर्पित अभ्यासी", detail: "20 टेस्ट पूरे किए", earned: count >= 20 },
    { id: "eighty", icon: "🎯", title: "मजबूत प्रदर्शन", detail: "किसी टेस्ट में 80% या अधिक", earned: best !== null && best >= 80 },
    { id: "perfect", icon: "💯", title: "पूर्ण अंक", detail: "किसी टेस्ट में 100% प्राप्त किए", earned: best !== null && best >= 100 }
  ];
  const earned = badges.filter(b => b.earned).length;
  if (summary) summary.textContent = earned + " / " + badges.length + " उपलब्धियाँ हासिल";
  panel.replaceChildren();
  badges.forEach(badge => {
    const card = document.createElement("article");
    card.className = "achievement-card" + (badge.earned ? " is-earned" : " is-locked");
    const icon = document.createElement("span");
    icon.className = "achievement-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = badge.icon;
    const title = document.createElement("b");
    title.textContent = badge.title;
    const detail = document.createElement("small");
    detail.textContent = badge.detail;
    const state = document.createElement("span");
    state.className = "achievement-state";
    state.textContent = badge.earned ? "✓ हासिल" : "अभी बाकी";
    card.append(icon, title, detail, state);
    panel.appendChild(card);
  });
}

function renderPerformanceAnalytics(records) {
  const ids = {
    tests: document.getElementById("analyticsTests"),
    average: document.getElementById("analyticsAverage"),
    best: document.getElementById("analyticsBest"),
    attempted: document.getElementById("analyticsAttempted"),
    progress: document.getElementById("examProgressList")
  };
  if (!ids.progress) return;
  const safe = Array.isArray(records) ? records : [];
  latestStudentResults = safe.slice();
  renderStudentAchievements(safe);
  renderStudentStudyActivity(safe);
  const reportButton = document.getElementById("downloadPerformanceReportBtn");
  if (reportButton) reportButton.disabled = safe.length === 0;
  const percentages = safe.map(r => Number(r.percent)).filter(n => Number.isFinite(n) && n >= 0);
  const average = percentages.length ? percentages.reduce((a,b) => a+b, 0) / percentages.length : null;
  const best = percentages.length ? Math.max(...percentages) : null;
  const attempted = safe.reduce((sum, r) => sum + Math.max(0, Number(r.attempted) || 0), 0);
  if (ids.tests) ids.tests.textContent = String(safe.length);
  if (ids.average) ids.average.textContent = average === null ? "—" : average.toFixed(1) + "%";
  if (ids.best) ids.best.textContent = best === null ? "—" : best.toFixed(1) + "%";
  if (ids.attempted) ids.attempted.textContent = String(attempted);
  ids.progress.replaceChildren();
  if (!safe.length) {
    const empty = document.createElement("p");
    empty.className = "panel-note";
    empty.textContent = "पहला टेस्ट पूरा होने के बाद परीक्षा-वार प्रगति यहाँ दिखाई देगी।";
    ids.progress.appendChild(empty);
    return;
  }
  const groups = new Map();
  safe.forEach(r => {
    const name = String(r.examName || r.examId || "अन्य टेस्ट");
    if (!groups.has(name)) groups.set(name, []);
    groups.get(name).push(r);
  });
  [...groups.entries()].sort((a,b) => a[0].localeCompare(b[0], "hi")).forEach(([name, items]) => {
    const values = items.map(r => Number(r.percent)).filter(n => Number.isFinite(n) && n >= 0);
    const avg = values.length ? values.reduce((a,b) => a+b, 0) / values.length : 0;
    const row = document.createElement("article");
    row.className = "exam-progress-row";
    const top = document.createElement("div");
    top.className = "exam-progress-top";
    const label = document.createElement("b");
    label.textContent = name;
    const meta = document.createElement("span");
    meta.textContent = items.length + " टेस्ट • औसत " + avg.toFixed(1) + "%";
    const track = document.createElement("div");
    track.className = "exam-progress-track";
    const bar = document.createElement("span");
    bar.style.width = Math.max(0, Math.min(100, avg)) + "%";
    track.appendChild(bar);
    top.append(label, meta);
    row.append(top, track);
    ids.progress.appendChild(row);
  });
}

document.getElementById("downloadPerformanceReportBtn")?.addEventListener("click", printStudentPerformanceReport);

async function loadMyResults() {
  const user = auth.currentUser;
  const list = document.getElementById("myResultsList");
  const status = document.getElementById("myResultsStatus");
  if (!user || !list) return;
  list.replaceChildren();
  if (status) status.textContent = "आपके रिजल्ट लोड हो रहे हैं...";
  try {
    const snapshot = await get(ref(db, "results/" + user.uid));
    if (!snapshot.exists()) {
      renderPerformanceAnalytics([]);
      if (status) status.textContent = "अभी कोई टेस्ट रिजल्ट सेव नहीं है।";
      return;
    }
    const records = Object.values(snapshot.val() || {}).filter(Boolean).sort((a,b) => Number(b.completedAt || 0) - Number(a.completedAt || 0));
    if (!records.length) {
      renderPerformanceAnalytics([]);
      if (status) status.textContent = "अभी कोई टेस्ट रिजल्ट सेव नहीं है।";
      return;
    }
    renderPerformanceAnalytics(records);
    records.forEach(result => {
      const card = document.createElement("article");
      card.className = "my-result-card";
      const title = document.createElement("b");
      title.textContent = result.examName || result.examId || "टेस्ट";
      const score = document.createElement("strong");
      score.textContent = String(result.score ?? 0) + " / " + String(result.total ?? 0);
      const detail = document.createElement("p");
      const date = result.completedAt ? new Date(result.completedAt).toLocaleString("hi-IN") : "समय उपलब्ध नहीं";
      detail.textContent = "स्कोर: " + String(result.percent ?? 0) + "% • प्रयास: " + String(result.attempted ?? 0) + " • " + date;
      const certificate = document.createElement("button");
      certificate.type = "button";
      certificate.className = "certificate-button";
      certificate.textContent = "प्रमाणपत्र प्रिंट करें";
      certificate.addEventListener("click", () => printStudentCertificate(result));
      card.append(title, score, detail, certificate);
      list.appendChild(card);
    });
    if (status) status.textContent = "कुल रिजल्ट: " + records.length;
  } catch (e) {
    renderPerformanceAnalytics([]);
    if (status) status.textContent = "रिजल्ट नहीं खुल पाए: " + e.message + " (Firebase Rules जाँचें)";
  }
}

async function loadMyProfile(user) {
  const fields = {
    name: document.getElementById("studentProfileName"),
    email: document.getElementById("studentProfileEmail"),
    uid: document.getElementById("studentProfileUid"),
    welcome: document.getElementById("studentWelcomeName"),
    welcomeEmail: document.getElementById("studentWelcomeEmail")
  };
  let profile = {};
  try {
    const snapshot = await get(ref(db, "users/" + user.uid));
    if (snapshot.exists()) profile = snapshot.val() || {};
  } catch (e) {
    console.warn("Student profile read नहीं हो सकी:", e);
  }
  const name = profile.name || user.displayName || "विद्यार्थी";
  const email = profile.email || user.email || "—";
  if (fields.name) fields.name.textContent = name;
  if (fields.email) fields.email.textContent = email;
  if (fields.uid) fields.uid.textContent = user.uid;
  if (fields.welcome) fields.welcome.textContent = name;
  if (fields.welcomeEmail) fields.welcomeEmail.textContent = email;
}

async function showUser(user) {
  if (dashboard) dashboard.style.display = user ? "block" : "none";
  if (loginBox) loginBox.style.display = user ? "none" : "block";
  const adminPanel = document.getElementById("adminPanel");
  if (adminPanel) adminPanel.style.display = "none";
  if (!user) return;
  if (authMessage) authMessage.innerText = "Login सफल!";
  await loadMyProfile(user);
  await loadMyResults();
  try {
    const adminSnapshot = await get(ref(db, "admins/" + user.uid));
    if (adminPanel && adminSnapshot.val() === true) adminPanel.style.display = "block";
  } catch (e) {
    console.warn("Admin status जाँचा नहीं जा सका:", e);
  }
}

onAuthStateChanged(auth, showUser);
document.getElementById("refreshMyResultsBtn")?.addEventListener("click", loadMyResults);


// Admin: सभी विद्यार्थियों के सेव किए गए टेस्ट रिजल्ट देखें।
async function loadAdminResults() {
  const user = auth.currentUser;
  const list = document.getElementById("adminResultsList");
  const status = document.getElementById("adminResultsStatus");
  if (!user || !list) return;
  list.replaceChildren();
  if (status) status.innerText = "रिजल्ट लोड हो रहे हैं...";
  try {
    const adminCheck = await get(ref(db, "admins/" + user.uid));
    if (adminCheck.val() !== true) throw new Error("Admin अनुमति नहीं है।");
    const snapshot = await get(ref(db, "results"));
    if (!snapshot.exists()) {
      if (status) status.innerText = "अभी कोई टेस्ट रिजल्ट सेव नहीं है।";
      return;
    }
    let count = 0;
    for (const [studentUid, records] of Object.entries(snapshot.val())) {
      for (const [resultId, result] of Object.entries(records || {})) {
        const row = document.createElement("div");
        row.style.cssText = "padding:12px;margin:10px 0;border:1px solid #ddd;border-radius:8px;background:white";
        const title = document.createElement("b");
        title.textContent = (result.examName || result.examId || "टेस्ट") + " — " + (result.score ?? 0) + "/" + (result.total ?? 0);
        row.appendChild(title);
        const detail = document.createElement("p");
        const date = result.completedAt ? new Date(result.completedAt).toLocaleString("hi-IN") : "समय उपलब्ध नहीं";
        const profileSnapshot = await get(ref(db, "users/" + studentUid));
        const profile = profileSnapshot.exists() ? profileSnapshot.val() : {};
        detail.textContent = "नाम: " + (profile.name || "नाम उपलब्ध नहीं") + " | Email: " + (profile.email || "Email उपलब्ध नहीं") + " | UID: " + studentUid + " | स्कोर: " + (result.percent ?? 0) + "% | प्रयास: " + (result.attempted ?? 0) + " | " + date;
        detail.style.cssText = "font-size:13px;overflow-wrap:anywhere";
        row.appendChild(detail);
        list.appendChild(row);
        count++;
      }
    }
    if (status) status.innerText = "कुल सेव रिजल्ट: " + count;
  } catch (e) {
    if (status) status.innerText = "रिजल्ट नहीं खुले: " + e.message + " (Firebase Rules जाँचें)";
  }
}
document.getElementById("refreshResultsBtn")?.addEventListener("click", loadAdminResults);


// Admin-only tools. Firebase Rules must enforce admin permissions on the server.

// Admin: कनिष्ठ सहायक के 18 Firebase mock IDs प्रकाशित करें.
// यह समान 100-प्रश्न pool को अलग क्रम में रखता है; मौजूदा Firebase टेस्ट overwrite नहीं होते.
document.getElementById("publishJuniorMocksBtn")?.addEventListener("click", async () => {
  const status = document.getElementById("juniorMocksPublishStatus");
  const user = auth.currentUser;
  if (!user) {
    if (status) status.textContent = "पहले Admin Login करें।";
    return;
  }
  try {
    const adminCheck = await get(ref(db, "admins/" + user.uid));
    if (adminCheck.val() !== true) throw new Error("केवल Admin यह काम कर सकता है।");
    const source = window.UKTS_JUNIOR_ASSISTANT_QUESTIONS;
    if (!Array.isArray(source) || source.length !== 100) {
      throw new Error("100 प्रश्नों वाला कनिष्ठ सहायक प्रश्न-बैंक लोड नहीं हुआ।");
    }
    const valid = source.every(q =>
      q && typeof q.q === "string" && q.q.trim() &&
      Array.isArray(q.options) && q.options.length === 4 &&
      Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4 &&
      typeof q.explanation === "string" && q.explanation.trim()
    );
    if (!valid) throw new Error("प्रश्न-बैंक की जाँच सफल नहीं हुई।");
    if (!window.confirm("कनिष्ठ सहायक के टेस्ट 03 से 20 तक Firebase में प्रकाशित करें? पहले से मौजूद टेस्ट नहीं बदले जाएँगे।")) return;
    if (status) status.textContent = "Firebase में टेस्ट प्रकाशित हो रहे हैं...";
    let created = 0, skipped = 0;
    for (let n = 3; n <= 20; n++) {
      const examId = "uksssc_junior_asst_test_" + n;
      const examRef = ref(db, "exams/" + examId);
      const existing = await get(examRef);
      if (existing.exists()) { skipped++; continue; }
      const questions = source.map(q => ({
        q: q.q, options: q.options.slice(), answer: q.answer,
        explanation: q.explanation, section: q.section
      }));
      let seed = 20261130 + n * 997;
      for (let i = questions.length - 1; i > 0; i--) {
        seed = (seed * 9301 + 49297) % 233280;
        const j = seed % (i + 1);
        [questions[i], questions[j]] = [questions[j], questions[i]];
      }
      await set(examRef, {
        examName: "UKSSSC कनिष्ठ सहायक — पूर्ण मॉक टेस्ट " + String(n).padStart(2, "0"),
        durationMinutes: 120, totalQuestions: 100, totalMarks: 100,
        syllabusPattern: {hindi:20, generalStudies:40, uttarakhandGK:40},
        questions, publishedAt: Date.now(),
        questionPoolNote: "वर्तमान 100 प्रश्नों के साझा अभ्यास-बैंक का अलग क्रम; अलग प्रश्न-बैंक नहीं।"
      });
      created++;
      if (status) status.textContent = "प्रगति: " + created + " प्रकाशित, " + skipped + " पहले से मौजूद छोड़े गए...";
    }
    if (status) status.textContent = "काम पूरा: " + created + " नए टेस्ट प्रकाशित, " + skipped + " पहले से मौजूद टेस्ट नहीं बदले। प्रत्येक टेस्ट में 100 प्रश्न और 120 मिनट हैं।";
  } catch (error) {
    if (status) status.textContent = "प्रकाशित नहीं हो सके: " + (error.message || "Firebase अनुमति/Rules जाँचें।");
  }
});
document.getElementById("publishScalerMocksBtn")?.addEventListener("click", async () => {
  const status = document.getElementById("scalerMocksPublishStatus");
  const user = auth.currentUser;
  if (!user) {
    if (status) status.textContent = "पहले Admin Login करें।";
    return;
  }
  try {
    const adminCheck = await get(ref(db, "admins/" + user.uid));
    if (adminCheck.val() !== true) throw new Error("केवल Admin यह काम कर सकता है।");
    const source = window.UKTS_SCALER_QUESTIONS;
    if (!Array.isArray(source) || source.length !== 100) {
      throw new Error("100 प्रश्नों वाला Scaler प्रश्न-बैंक लोड नहीं हुआ।");
    }
    const valid = source.every(q =>
      q && typeof q.q === "string" && q.q.trim() &&
      Array.isArray(q.options) && q.options.length === 4 &&
      Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4 &&
      typeof q.explanation === "string" && q.explanation.trim()
    );
    if (!valid) throw new Error("Scaler प्रश्न-बैंक की जाँच सफल नहीं हुई।");
    if (!window.confirm("UKSSSC Scaler के टेस्ट 03 से 20 तक Firebase में प्रकाशित करें? पहले से मौजूद टेस्ट नहीं बदले जाएँगे।")) return;
    if (status) status.textContent = "Scaler टेस्ट प्रकाशित हो रहे हैं...";
    let created = 0, skipped = 0;
    for (let n = 3; n <= 20; n++) {
      const examId = "uksssc_scaler_test_" + n;
      const examRef = ref(db, "exams/" + examId);
      const existing = await get(examRef);
      if (existing.exists()) { skipped++; continue; }
      const questions = source.map(q => ({
        q: q.q, options: q.options.slice(), answer: q.answer,
        explanation: q.explanation, section: q.section
      }));
      let seed = 20261201 + n * 991;
      for (let i = questions.length - 1; i > 0; i--) {
        seed = (seed * 9301 + 49297) % 233280;
        const j = seed % (i + 1);
        [questions[i], questions[j]] = [questions[j], questions[i]];
      }
      await set(examRef, {
        examName: "UKSSSC Scaler — पूर्ण मॉक टेस्ट " + String(n).padStart(2, "0"),
        durationMinutes: 120, totalQuestions: 100, totalMarks: 100,
        syllabusPattern: {generalScience:50, mathematics:50},
        questions, publishedAt: Date.now(),
        questionPoolNote: "100 प्रश्नों के साझा Scaler अभ्यास-बैंक का अलग क्रम; 18 अलग प्रश्न-बैंक नहीं।"
      });
      created++;
      if (status) status.textContent = "प्रगति: " + created + " प्रकाशित, " + skipped + " पहले से मौजूद छोड़े गए...";
    }
    if (status) status.textContent = "काम पूरा: " + created + " नए Scaler टेस्ट प्रकाशित, " + skipped + " पहले से मौजूद टेस्ट नहीं बदले। प्रत्येक टेस्ट में 100 प्रश्न और 120 मिनट हैं।";
  } catch (error) {
    if (status) status.textContent = "प्रकाशित नहीं हो सके: " + (error.message || "Firebase अनुमति/Rules जाँचें।");
  }
});

document.getElementById("saveExamBtn")?.addEventListener("click", async () => {
  const user = auth.currentUser;
  const status = document.getElementById("adminStatus");
  const examId = document.getElementById("adminExamId")?.value.trim();
  const raw = document.getElementById("adminExamJson")?.value.trim();
  if (!user || !examId || !/^[a-zA-Z0-9_-]+$/.test(examId) || !raw) {
    if (status) status.innerText = "Login करें और सही Test ID तथा प्रश्न JSON भरें।";
    return;
  }
  try {
    const adminCheck = await get(ref(db, "admins/" + user.uid));
    if (adminCheck.val() !== true) throw new Error("Admin अनुमति नहीं है।");
    const data = JSON.parse(raw);
    if (!Array.isArray(data.questions) || data.questions.length === 0) {
      throw new Error("JSON में questions की non-empty सूची जरूरी है।");
    }
    await set(ref(db, "exams/" + examId), data);
    if (status) status.innerText = "टेस्ट Firebase में सेव हो गया।";
  } catch (e) {
    if (status) status.innerText = "सेव नहीं हुआ: " + e.message;
  }
});

document.getElementById("grantAccessBtn")?.addEventListener("click", async () => {
  const user = auth.currentUser;
  const status = document.getElementById("adminStatus");
  const studentUid = document.getElementById("studentUid")?.value.trim();
  const rawTestIds = document.getElementById("accessExamId")?.value || "";
  const examIds = [...new Set(rawTestIds.split(/[\n,;]+/).map(id => id.trim()).filter(Boolean))];
  if (!user || !studentUid || !examIds.length || examIds.some(id => !/^[a-zA-Z0-9_-]+$/.test(id))) {
    if (status) status.innerText = "Student UID और एक या अधिक सही Test ID भरें।";
    return;
  }
  try {
    const adminCheck = await get(ref(db, "admins/" + user.uid));
    if (adminCheck.val() !== true) throw new Error("Admin अनुमति नहीं है।");
    for (const examId of examIds) {
      await set(ref(db, "access/" + studentUid + "/" + examId), true);
    }
    if (status) status.innerText = examIds.length + " टेस्ट का Access इस विद्यार्थी को दे दिया गया।";
    await loadAdminStudents();
  } catch (e) {
    if (status) status.innerText = "Access पूरा नहीं दिया जा सका: " + e.message + "। सूची Refresh करके जाँचें।";
  }
});


 // Admin: विद्यार्थी सूची और उनके टेस्ट Access देखें/हटाएँ।
async function loadAdminStudents() {
  const user = auth.currentUser;
  const list = document.getElementById("adminStudentList");
  const status = document.getElementById("studentListStatus");
  if (!user || !list) return;
  list.replaceChildren();
  if (status) status.innerText = "विद्यार्थियों की सूची लोड हो रही है...";
  try {
    const adminCheck = await get(ref(db, "admins/" + user.uid));
    if (adminCheck.val() !== true) throw new Error("Admin अनुमति नहीं है।");
    const usersSnapshot = await get(ref(db, "users"));
    if (!usersSnapshot.exists()) {
      if (status) status.innerText = "अभी कोई विद्यार्थी पंजीकृत नहीं है।";
      return;
    }
    const students = usersSnapshot.val();
    const entries = Object.entries(students);
    for (const [uid, profile] of entries) {
      const row = document.createElement("div");
      row.style.cssText = "padding:12px;margin:10px 0;border:1px solid #ddd;border-radius:8px;background:white";
      const heading = document.createElement("b");
      heading.textContent = profile?.name || "नाम उपलब्ध नहीं";
      row.appendChild(heading);
      const emailLine = document.createElement("p");
      emailLine.textContent = "Email: " + (profile?.email || "उपलब्ध नहीं");
      row.appendChild(emailLine);
      const uidLine = document.createElement("p");
      uidLine.textContent = "UID: " + uid;
      uidLine.style.cssText = "font-size:12px;overflow-wrap:anywhere";
      row.appendChild(uidLine);
      const accessSnapshot = await get(ref(db, "access/" + uid));
      const access = accessSnapshot.exists() ? accessSnapshot.val() : {};
      const testIds = Object.entries(access).filter(([id, allowed]) => id !== "all" && allowed === true).map(([id]) => id);
      const hasAllAccess = access?.all === true;
      const accessLine = document.createElement("p");
      accessLine.textContent = hasAllAccess
        ? "Access: सभी टेस्ट (All Access)" + (testIds.length ? " | अतिरिक्त टेस्ट: " + testIds.join(", ") : "")
        : testIds.length ? "Access वाले टेस्ट: " + testIds.join(", ") : "कोई टेस्ट Access नहीं";
      row.appendChild(accessLine);
      if (hasAllAccess) {
        const revokeAll = document.createElement("button");
        revokeAll.type = "button";
        revokeAll.textContent = "सभी टेस्ट का Access हटाएँ";
        revokeAll.style.margin = "4px";
        revokeAll.addEventListener("click", async () => {
          try {
            const check = await get(ref(db, "admins/" + auth.currentUser.uid));
            if (check.val() !== true) throw new Error("Admin अनुमति नहीं है।");
            await set(ref(db, "access/" + uid + "/all"), null);
            if (status) status.innerText = "सभी टेस्ट का Access हटा दिया गया।";
            await loadAdminStudents();
          } catch (e) {
            if (status) status.innerText = "Access नहीं हटाया गया: " + e.message;
          }
        });
        row.appendChild(revokeAll);
      }
      for (const examId of testIds) {
        const revoke = document.createElement("button");
        revoke.type = "button";
        revoke.textContent = examId + " का Access हटाएँ";
        revoke.style.margin = "4px";
        revoke.addEventListener("click", async () => {
          try {
            const check = await get(ref(db, "admins/" + auth.currentUser.uid));
            if (check.val() !== true) throw new Error("Admin अनुमति नहीं है।");
            await set(ref(db, "access/" + uid + "/" + examId), null);
            if (status) status.innerText = examId + " का Access हटा दिया गया।";
            await loadAdminStudents();
          } catch (e) {
            if (status) status.innerText = "Access नहीं हटाया गया: " + e.message;
          }
        });
        row.appendChild(revoke);
      }
      list.appendChild(row);
    }
    if (status) status.innerText = "कुल विद्यार्थी: " + entries.length;
  } catch (e) {
    if (status) status.innerText = "सूची नहीं खुली: " + e.message;
  }
}

document.getElementById("refreshStudentsBtn")?.addEventListener("click", loadAdminStudents);

// Admin search: loaded student and result cards can be filtered by name or email.
function filterAdminList(inputId, listId) {
  const input = document.getElementById(inputId);
  const list = document.getElementById(listId);
  if (!input || !list) return;
  input.addEventListener("input", () => {
    const query = input.value.trim().toLocaleLowerCase();
    Array.from(list.children).forEach(row => {
      row.style.display = row.textContent.toLocaleLowerCase().includes(query) ? "" : "none";
    });
  });
}
filterAdminList("adminStudentSearch", "adminStudentList");
filterAdminList("adminResultsSearch", "adminResultsList");


document.getElementById("signupBtn")?.addEventListener("click", async () => {
  const name = document.getElementById("loginName")?.value.trim();
  const email = document.getElementById("loginEmail")?.value.trim();
  const password = document.getElementById("loginPassword")?.value || "";
  if (!name || !email || !password) {
    if (authMessage) authMessage.innerText = "नाम, Email और Password तीनों भरें।";
    return;
  }
  try {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    // Admin panel से access देने के लिए email सेव करें।
    try {
      await set(ref(db, "users/" + cred.user.uid), { name: name, email: email });
    } catch (saveError) {
      console.warn("User email save नहीं हुई:", saveError);
    }
    if (authMessage) authMessage.innerText = "Registration सफल!";
  } catch (e) {
    if (authMessage) authMessage.innerText = e.message;
  }
});

document.getElementById("loginBtn")?.addEventListener("click", async () => {
  const name = document.getElementById("loginName")?.value.trim();
  const email = document.getElementById("loginEmail")?.value.trim();
  const password = document.getElementById("loginPassword")?.value || "";
  if (!email || !password) {
    if (authMessage) authMessage.innerText = "Email और Password भरें।";
    return;
  }
  try {
    await signInWithEmailAndPassword(auth, email, password);
    if (name) await set(ref(db, "users/" + auth.currentUser.uid), { name: name, email: email });
    if (authMessage) authMessage.innerText = "Login सफल!";
  } catch (e) {
    if (authMessage) authMessage.innerText = e.message;
  }
});

document.getElementById("logoutBtn")?.addEventListener("click", async () => {
  try {
    await signOut(auth);
    if (authMessage) authMessage.innerText = "आप Logout हो गए हैं।";
  } catch (e) {
    if (authMessage) authMessage.innerText = e.message;
  }
});
