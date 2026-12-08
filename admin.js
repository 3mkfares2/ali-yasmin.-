import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getAuth,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
  getFirestore,
  collection,
  query,
  orderBy,
  getDocs
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

import { firebaseConfig } from "./firebase-config.js";

// حساب المدير المصرح له
const ADMIN_UID = "ESsplgbd06PerOwmdXpLW8V738h1";

const $ = selector => document.querySelector(selector);

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

let all = [];
let loading = false;

// تسجيل الدخول
$("#loginForm").addEventListener("submit", async e => {
  e.preventDefault();

  $("#loginMsg").textContent = "جاري تسجيل الدخول...";

  try {
    const result = await signInWithEmailAndPassword(
      auth,
      $("#email").value.trim(),
      $("#password").value
    );

    if (result.user.uid !== ADMIN_UID) {
      await signOut(auth);
      $("#loginMsg").textContent =
        "هذا الحساب غير مصرح له بالدخول.";
    }

  } catch (error) {
    console.error("Login error:", error);
    $("#loginMsg").textContent =
      "بيانات الدخول غير صحيحة أو تعذر تسجيل الدخول.";
  }
});

// تسجيل الخروج
$("#logoutBtn").addEventListener("click", async () => {
  try {
    await signOut(auth);
  } catch (error) {
    console.error(error);
    $("#dashMsg").textContent = "تعذر تسجيل الخروج.";
  }
});

// متابعة تسجيل الدخول
onAuthStateChanged(auth, async user => {
  const isAdmin = !!user && user.uid === ADMIN_UID;

  $("#loginView").hidden = isAdmin;
  $("#dashView").hidden = !isAdmin;

  if (!isAdmin) {
    all = [];
    $("#rows").replaceChildren();
    $("#stats").textContent = "";

    if (user) {
      $("#loginMsg").textContent =
        "هذا الحساب غير مصرح له بالدخول.";
      await signOut(auth);
    }

    return;
  }

  await loadRsvps();
});

// تحميل ردود الضيوف
async function loadRsvps() {
  if (loading) return;

  loading = true;
  $("#refreshBtn").disabled = true;
  $("#dashMsg").textContent = "جاري تحميل الردود...";

  try {
    const rsvpQuery = query(
      collection(db, "rsvps"),
      orderBy("createdAt", "desc")
    );

    const snapshot = await getDocs(rsvpQuery);

    all = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    render();

    $("#dashMsg").textContent =
      all.length ? "" : "لا توجد ردود حتى الآن.";

  } catch (error) {
    console.error("Firestore error:", error);

    all = [];
    render();

    $("#dashMsg").textContent =
      error.code === "permission-denied"
        ? "ليس لديك صلاحية قراءة الردود. راجع قواعد Firestore."
        : "تعذر تحميل الردود. حاول مرة أخرى.";

  } finally {
    loading = false;
    $("#refreshBtn").disabled = false;
  }
}

// تحديث الردود
$("#refreshBtn").addEventListener("click", loadRsvps);

// عرض الردود
function render() {
  const searchText = $("#search").value.trim().toLowerCase();
  const filterValue = $("#filter").value;

  const list = all.filter(guest => {
    const name = String(guest.name || "").toLowerCase();

    const matchesSearch = name.includes(searchText);

    const matchesFilter =
      filterValue === "all" ||
      (filterValue === "yes" && guest.attending === true) ||
      (filterValue === "no" && guest.attending === false);

    return matchesSearch && matchesFilter;
  });

  const body = $("#rows");
  body.replaceChildren();

  list.forEach(guest => {
    const tr = document.createElement("tr");

    const nameCell = document.createElement("td");
    nameCell.textContent = guest.name || "بدون اسم";

    const statusCell = document.createElement("td");
    const tag = document.createElement("span");

    tag.className =
      "tag " + (guest.attending ? "yes" : "no");

    tag.textContent =
      guest.attending ? "سيحضر" : "معتذر";

    statusCell.appendChild(tag);

    const messageCell = document.createElement("td");
    messageCell.textContent = guest.message || "—";

    const dateCell = document.createElement("td");
    const date = guest.createdAt?.toDate?.();

    dateCell.textContent = date
      ? date.toLocaleString("ar-EG")
      : "—";

    tr.append(
      nameCell,
      statusCell,
      messageCell,
      dateCell
    );

    body.appendChild(tr);
  });

  const yes = all.filter(g => g.attending === true).length;
  const no = all.filter(g => g.attending === false).length;

  $("#stats").textContent =
    `إجمالي الردود: ${all.length} — سيحضر: ${yes} — معتذر: ${no} — المعروض: ${list.length}`;
}

// البحث والفلترة
$("#search").addEventListener("input", render);
$("#filter").addEventListener("change", render);