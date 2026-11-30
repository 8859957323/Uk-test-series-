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

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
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
  set
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-database.js";

const app = initializeApp(firebaseConfig);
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
  if (!examId || typeof examId !== "string") {
    throw new Error("मान्य exam ID नहीं मिला।");
  }
  const snapshot = await get(ref(db, "exams/" + examId));
  return snapshot.exists() ? snapshot.val() : null;
}

window.UKTS_FIREBASE = {
  auth,
  db,
  getDemoQuestions,
  getExamData
};

async function showUser(user) {
  if (dashboard) dashboard.style.display = user ? "block" : "none";
  if (loginBox) loginBox.style.display = user ? "none" : "block";
  const adminPanel = document.getElementById("adminPanel");
  if (adminPanel) adminPanel.style.display = "none";
  if (!user) return;
  if (authMessage) authMessage.innerText = "Login सफल!";
  try {
    const adminSnapshot = await get(ref(db, "admins/" + user.uid));
    if (adminPanel && adminSnapshot.val() === true) adminPanel.style.display = "block";
  } catch (e) {
    console.warn("Admin status जाँचा नहीं जा सका:", e);
  }
}

onAuthStateChanged(auth, showUser);

// Admin-only tools. Firebase Rules must enforce admin permissions on the server.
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
  const examId = document.getElementById("accessExamId")?.value.trim();
  if (!user || !studentUid || !examId || !/^[a-zA-Z0-9_-]+$/.test(examId)) {
    if (status) status.innerText = "Student UID और सही Test ID भरें।";
    return;
  }
  try {
    const adminCheck = await get(ref(db, "admins/" + user.uid));
    if (adminCheck.val() !== true) throw new Error("Admin अनुमति नहीं है।");
    await set(ref(db, "access/" + studentUid + "/" + examId), true);
    if (status) status.innerText = "इस विद्यार्थी को टेस्ट की अनुमति मिल गई।";
  } catch (e) {
    if (status) status.innerText = "Access नहीं दिया गया: " + e.message;
  }
});

document.getElementById("signupBtn")?.addEventListener("click", async () => {
  const email = document.getElementById("loginEmail")?.value.trim();
  const password = document.getElementById("loginPassword")?.value || "";
  if (!email || !password) {
    if (authMessage) authMessage.innerText = "Email और Password भरें।";
    return;
  }
  try {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    // Admin panel से access देने के लिए email सेव करें।
    try {
      await set(ref(db, "users/" + cred.user.uid), { email: email });
    } catch (saveError) {
      console.warn("User email save नहीं हुई:", saveError);
    }
    if (authMessage) authMessage.innerText = "Registration सफल!";
  } catch (e) {
    if (authMessage) authMessage.innerText = e.message;
  }
});

document.getElementById("loginBtn")?.addEventListener("click", async () => {
  const email = document.getElementById("loginEmail")?.value.trim();
  const password = document.getElementById("loginPassword")?.value || "";
  if (!email || !password) {
    if (authMessage) authMessage.innerText = "Email और Password भरें।";
    return;
  }
  try {
    await signInWithEmailAndPassword(auth, email, password);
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
