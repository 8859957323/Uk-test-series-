import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { get, ref } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-database.js";

const waitForFirebase = () => new Promise(resolve => {
  const check = () => {
    if (window.UKTS_FIREBASE?.auth && window.UKTS_FIREBASE?.db) resolve(window.UKTS_FIREBASE);
    else setTimeout(check, 100);
  };
  check();
});

const { auth, db } = await waitForFirebase();
const list = document.getElementById("availableFirebaseTests");

onAuthStateChanged(auth, async user => {
  if (!list) return;
  list.replaceChildren();
  if (!user) return;
  try {
    const snapshot = await get(ref(db, "access/" + user.uid));
    const access = snapshot.exists() ? snapshot.val() : {};
    const examIds = Object.keys(access || {}).filter(id =>
      id !== "all" && access[id] === true && /^[a-zA-Z0-9_-]+$/.test(id)
    ).sort();
    const heading = document.createElement("h3");
    heading.textContent = "आपके उपलब्ध टेस्ट";
    list.appendChild(heading);
    if (examIds.length === 0) {
      const empty = document.createElement("p");
      empty.textContent = "अभी आपके खाते में कोई टेस्ट Access नहीं है।";
      list.appendChild(empty);
      return;
    }
    examIds.forEach(examId => {
      const row = document.createElement("div");
      row.style.margin = "8px 0";
      const label = document.createElement("span");
      label.textContent = examId + " ";
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = "टेस्ट खोलें";
      button.addEventListener("click", () => window.startFirebaseExam?.(examId));
      row.append(label, button);
      list.appendChild(row);
    });
  } catch (error) {
    const message = document.createElement("p");
    message.textContent = "टेस्ट सूची नहीं खुली: " + error.message;
    list.appendChild(message);
  }
});
