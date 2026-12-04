// Mandatory Firebase sign-in gate for UK Test Series pages.
import { initializeApp, getApp, getApps } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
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
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);
const page = location.pathname.split("/").pop() || "index.html";
const isHome = page === "" || page === "index.html";
onAuthStateChanged(auth, user => {
  window.UKTS_AUTH_USER = user || null;
  if (user) {
    document.body.classList.remove("ukts-auth-pending", "ukts-logged-out");
    document.body.classList.add("ukts-logged-in");
  } else if (isHome) {
    document.body.classList.remove("ukts-auth-pending", "ukts-logged-in");
    document.body.classList.add("ukts-logged-out");
  } else {
    location.replace("index.html#loginBox");
    return;
  }
  window.dispatchEvent(new CustomEvent("ukts-auth-state", { detail: { user: user || null } }));
});
