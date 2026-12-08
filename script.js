/* =====================================================================
   إعدادات الموقع
   ===================================================================== */

const SITE = {
  eventStart: "2027-01-03T19:00:00+02:00",
  audio: "zaffet-alnoor.m4a",
  mapUrl: "https://maps.app.goo.gl/PvEfDdrye2hraa8w7",
  mapEmbed: "https://www.google.com/maps?q=30.0809383,31.3822155&z=17&output=embed",
  debug: true,
  scrollSpeed: 38,

  schedule: [
    { time: "٦:٣٨ مساءً تقريبًا", title: "صلاة العشاء", icon: "prayer" },
    { time: "٦:٤٥ مساءً", title: "استقبال الضيوف", icon: "guests" },
    { time: "١١:٠٠ مساءً", title: "ختام الحفل", icon: "end" }
  ],

  socials: [
    { type: "instagram", url: "" },
    { type: "facebook", url: "" },
    { type: "whatsapp", url: "" }
  ]
};

/* ===================== أدوات ===================== */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ar = n => Number(n).toLocaleString("ar-EG");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ===================== الأيقونات ===================== */

const ICONS = {
  prayer: `<svg viewBox="0 0 150 150"><path d="M30 140V70a45 45 0 0 1 90 0v70" fill="#fffaf0" stroke="#b8934f" stroke-width="2"/><path d="M92 62a22 22 0 1 0 0 40 17 17 0 1 1 0-40z" fill="#d9bf86" stroke="#8c6b34"/><path d="M96 70l3 6 6 1-5 4 1 6-5-3-5 3 1-6-5-4 6-1z" fill="#b8934f"/><use href="#flower" x="12" y="108" width="36" height="36"/><use href="#flower" x="102" y="108" width="36" height="36"/></svg>`,

  buffet: `<svg viewBox="0 0 150 150"><path d="M25 100a50 46 0 0 1 100 0z" fill="#fffaf0" stroke="#b8934f" stroke-width="2"/><circle cx="75" cy="52" r="6" fill="#d9bf86" stroke="#8c6b34"/><path d="M15 100h120v10H15z" fill="#d9bf86" stroke="#8c6b34"/><use href="#flower" x="8" y="96" width="36" height="36"/><use href="#flower" x="106" y="96" width="36" height="36"/><use href="#flower" x="57" y="104" width="36" height="36"/></svg>`,

  end: `<svg viewBox="0 0 150 150"><path d="M75 112C30 84 36 40 62 40c10 0 13 7 13 7s3-7 13-7c26 0 32 44-13 72z" fill="#fffaf0" stroke="#b8934f" stroke-width="2"/><use href="#flower" x="55" y="56" width="40" height="40"/><use href="#flower" x="10" y="100" width="36" height="36"/><use href="#flower" x="104" y="100" width="36" height="36"/></svg>`,

  guests: `<svg viewBox="0 0 150 150"><path d="M30 140V70a45 45 0 0 1 90 0v70" fill="#fffaf0" stroke="#b8934f" stroke-width="2"/><path d="M42 140V72a33 33 0 0 1 66 0v68" fill="none" stroke="#d9bf86"/><use href="#flower" x="55" y="45" width="40" height="40"/><use href="#flower" x="12" y="108" width="36" height="36"/><use href="#flower" x="102" y="108" width="36" height="36"/></svg>`,

  couple: `<svg viewBox="0 0 150 150"><circle cx="62" cy="72" r="30" fill="none" stroke="#b8934f" stroke-width="4"/><circle cx="90" cy="72" r="30" fill="none" stroke="#d9bf86" stroke-width="4"/><path d="M75 36l6 8-6 8-6-8z" fill="#b8934f"/><use href="#flower" x="10" y="104" width="38" height="38"/><use href="#flower" x="102" y="104" width="38" height="38"/><use href="#flower" x="58" y="108" width="34" height="34"/></svg>`
};

const SOCIAL_SVG = {
  instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor"/></svg>`,

  facebook: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8V6.5c0-.7.3-1 1-1h2V2h-3c-3 0-4 2-4 4v2H7v3.5h3V22h4v-10.5h3L17.5 8z"/></svg>`,

  whatsapp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 20l1.2-4A8 8 0 1 1 8 18.8z"/><path d="M9 8.5c.5 3 2.5 5 6 6l1-1.5-2-1-1 .8c-1-.5-2-1.5-2.5-2.5l.8-1-1-2z" fill="currentColor"/></svg>`
};

/* ===================== بناء المحتوى ===================== */

$("#timeline").innerHTML = SITE.schedule.map((e, i) => `
  <div class="tl-item" style="transition-delay:${i * 0.15}s">
    <div class="tl-icon">${ICONS[e.icon] || ICONS.guests}</div>
    <div class="tl-text">
      <p class="tl-time">${e.time}</p>
      <p class="tl-title">${e.title}</p>
    </div>
  </div>
`).join("");

$("#mapFrame").src = SITE.mapEmbed;
$("#mapBtn").href = SITE.mapUrl;

$("#socials").innerHTML = SITE.socials.filter(s => s.url)
  .map(s => `<a href="${s.url}" target="_blank" rel="noopener" aria-label="${s.type}">${SOCIAL_SVG[s.type] || ""}</a>`).join("");

/* ===================== ظهور العناصر ===================== */

const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      en.target.classList.add("in");
      io.unobserve(en.target);
    }
  });
}, { threshold: 0.2 });

$$(".reveal, .tl-item").forEach(el => io.observe(el));

/* ===================== العد التنازلي ===================== */

const target = new Date(SITE.eventStart).getTime();

function tick() {
  let d = Math.max(0, target - Date.now());
  const s = Math.floor(d / 1000);

  $("#cdDays").textContent = ar(Math.floor(s / 86400));
  $("#cdHours").textContent = ar(Math.floor(s % 86400 / 3600));
  $("#cdMins").textContent = ar(Math.floor(s % 3600 / 60));
  $("#cdSecs").textContent = ar(s % 60);
}

tick();
setInterval(tick, 1000);

/* ===================== الموسيقى ===================== */

const bgm = $("#bgm");
const musicBtn = $("#musicBtn");

bgm.src = SITE.audio;
bgm.load();

const syncMusic = () => {
  musicBtn.classList.toggle("on", !bgm.paused);
  musicBtn.setAttribute("aria-pressed", String(!bgm.paused));
};

bgm.addEventListener("play", syncMusic);
bgm.addEventListener("pause", syncMusic);

musicBtn.addEventListener("click", async () => {
  if (bgm.paused) {
    try {
      await bgm.play();
    } catch (error) {
      console.error("Music error:", error);
      alert("تعذر تشغيل الموسيقى: " + error.message);
    }
  } else {
    bgm.pause();
  }
});
/* ===================== التمرير التلقائي ===================== */

const scrollBtn = $("#scrollBtn");

let auto = false;
let raf = 0;
let last = 0;
let acc = 0;

function step(t) {
  if (!auto) return;

  acc += SITE.scrollSpeed * Math.min(t - last, 64) / 1000;
  last = t;

  const n = Math.floor(acc);

  if (n > 0) {
    window.scrollBy(0, n);
    acc -= n;
  }

  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) {
    return setAuto(false);
  }

  raf = requestAnimationFrame(step);
}

function setAuto(v) {
  auto = v;
  scrollBtn.classList.toggle("on", v);
  scrollBtn.setAttribute("aria-pressed", String(v));

  cancelAnimationFrame(raf);

  if (v) {
    last = performance.now();
    acc = 0;
    raf = requestAnimationFrame(step);
  }
}

["wheel", "touchstart", "mousedown", "keydown"].forEach(ev =>
  addEventListener(ev, e => {
    if (auto && !(e.target.closest && e.target.closest(".controls"))) {
      setAuto(false);
    }
  }, { passive: true })
);

scrollBtn.addEventListener("click", () => setAuto(!auto));

/* ===================== لمعان الظرف ===================== */

const sp = $("#sparkles");

if (!reduceMotion) {
  for (let i = 0; i < 18; i++) {
    const d = document.createElement("i");

    d.style.cssText = `
      left:${8 + Math.random() * 84}%;
      top:${18 + Math.random() * 64}%;
      --t:${2.4 + Math.random() * 2.6}s;
      --d:${(Math.random() * 3).toFixed(2)}s;
      width:${4 + Math.random() * 6}px;
      height:${4 + Math.random() * 6}px
    `;

    sp.append(d);
  }
}

/* ===================== فتح الظرف ===================== */

let opened = false;

function openInvitation() {
  if (opened) return;

  opened = true;

  $("#envelope").classList.add("opening");
  $("#envelopeScreen").classList.add("go");

  bgm.play().catch(() => {});

  setTimeout(() => {
    $("#invitation").hidden = false;
    $("#controls").hidden = false;

    // إخبار كود الشخبطة أن الدعوة أصبحت ظاهرة
    document.dispatchEvent(new Event("invitation:opened"));

    document.body.classList.remove("locked");
    window.scrollTo(0, 0);

    $("#envelopeScreen").classList.add("gone");

    if (!reduceMotion) {
      setTimeout(() => setAuto(true), 3500);
    }
  }, reduceMotion ? 300 : 2100);
}

$("#sealBtn").addEventListener("click", openInvitation);
$("#openBtn").addEventListener("click", openInvitation);

/* ===================== تأكيد الحضور Firebase ===================== */

const form = $("#rsvpForm");
const msg = $("#formMsg");
const btn = $("#rsvpBtn");

const setMsg = (t, cls) => {
  msg.textContent = t;
  msg.className = "form-msg " + (cls || "");
};

let sending = false;

if (localStorage.getItem("rsvpSent")) {
  setMsg("وصلنا تأكيدك، شكرًا لك ❤️", "ok");
  btn.disabled = true;
}

form.addEventListener("submit", async e => {
  e.preventDefault();

  if (sending || btn.disabled) return;

  const name = form.elements.namedItem("name").value.trim();

  if (!name) {
    setMsg("برجاء كتابة الاسم أولاً ❤️", "err");
    form.elements.namedItem("name").focus();
    return;
  }

  sending = true;
  btn.disabled = true;
  setMsg("جارٍ الإرسال…");

  try {
    const { firebaseConfig } = await import("./firebase-config.js");

    if (firebaseConfig.apiKey.startsWith("YOUR_")) {
      throw new Error("no-config");
    }

    const [
      { initializeApp },
      { getFirestore, collection, addDoc, serverTimestamp }
    ] = await Promise.all([
      import("https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js"),
      import("https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js")
    ]);

    const db = getFirestore(initializeApp(firebaseConfig));

    await addDoc(collection(db, "rsvps"), {
      name,
      attending: form.elements.namedItem("attending").value === "yes",
      message: form.elements.namedItem("message").value.trim(),
      createdAt: serverTimestamp()
    });

    localStorage.setItem("rsvpSent", "1");
    form.reset();

    setMsg("تم استلام ردك بنجاح، شكرًا لك ❤️", "ok");

  } catch (err) {
    console.error("RSVP ERROR:", err.code, err.message, err);

    let t = "الخطأ: " + (err.code || err.message || "غير معروف");

    if (SITE.debug) {
      if (err.message === "no-config") {
        t = "لم يتم ربط Firebase بعد، راجع ملف firebase-config.js";
      } else if (location.protocol === "file:") {
        t = "افتح الموقع من رابط الاستضافة وليس من الملف مباشرة";
      } else if (err.code === "permission-denied") {
        t = "قواعد Firestore ترفض الإرسال، راجع قواعد Firestore";
      } else if (err.code === "failed-precondition" || err.code === "not-found") {
        t = "قاعدة Firestore غير مُنشأة بعد في المشروع";
      }

      if (err.code) t += ` (${err.code})`;
    }

    setMsg(t, "err");
    btn.disabled = false;

  } finally {
    sending = false;
  }
});

/* ===================== الشخبطة الذهبية على التاريخ ===================== *//* ===================== الشخبطة المستقلة على كروت التاريخ ===================== */

(() => {
  const canvases = [...document.querySelectorAll(".date-scratch")];
  const revealBtn = document.getElementById("revealDate");

  if (!canvases.length || !revealBtn) return;

  let invitationReady = false;

  const states = canvases.map(canvas => ({
    canvas,
    ctx: canvas.getContext("2d"),
    drawing: false,
    revealed: false,
    started: false,
    moveCount: 0
  }));

  /* رسم طبقة الكارت الكريمية الذهبية */
  function drawScratch(state) {
    if (!invitationReady || state.revealed || state.started) return;

    const { canvas, ctx } = state;
    const rect = canvas.getBoundingClientRect();

    if (!rect.width || !rect.height) return;

    const dpr = window.devicePixelRatio || 1;

    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;

    const gradient = ctx.createLinearGradient(
      0, 0, rect.width, rect.height
    );

    gradient.addColorStop(0, "#fffdf5");
    gradient.addColorStop(0.28, "#f5e8cd");
    gradient.addColorStop(0.58, "#d9bf86");
    gradient.addColorStop(0.82, "#f1dfba");
    gradient.addColorStop(1, "#fffaf0");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, rect.width, rect.height);

    /* لمسات ذهبية ناعمة */
    for (let i = 0; i < 35; i++) {
      const x = Math.random() * rect.width;
      const y = Math.random() * rect.height;
      const radius = 0.5 + Math.random() * 1.4;

      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${0.15 + Math.random() * 0.4})`;
      ctx.fill();
    }

    /* خطوط لامعة خفيفة */
    ctx.strokeStyle = "rgba(255,255,255,0.22)";
    ctx.lineWidth = 1;

    for (let i = 0; i < 5; i++) {
      const y = 12 + i * 22;

      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(rect.width, y - 8);
      ctx.stroke();
    }

    console.log("Scratch ready:", canvas.id);
  }

  /* تحديد مكان اللمس أو الماوس */
  function getPosition(canvas, e) {
    const rect = canvas.getBoundingClientRect();

    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  }

  /* مسح الطبقة */
  function erase(state, e) {
    if (!state.drawing || state.revealed) return;

    const { canvas, ctx } = state;
    const pos = getPosition(canvas, e);

    ctx.globalCompositeOperation = "destination-out";

    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 22, 0, Math.PI * 2);
    ctx.fill();

    state.moveCount++;

    if (state.moveCount % 12 === 0) {
      checkProgress(state);
    }
  }

  /* حساب نسبة الجزء الممسوح من الكارت نفسه */
  function checkProgress(state) {
    if (state.revealed) return;

    const { canvas, ctx } = state;

    const pixels = ctx.getImageData(
      0, 0, canvas.width, canvas.height
    ).data;

    let transparent = 0;
    const total = pixels.length / 4;

    for (let i = 3; i < pixels.length; i += 4) {
      if (pixels[i] < 20) transparent++;
    }

    const erasedPercentage = transparent / total;

    if (erasedPercentage >= 0.45) {
      revealCard(state);
    }
  }

  /* كشف كارت واحد */
  function revealCard(state) {
    if (state.revealed) return;

    state.revealed = true;
    state.drawing = false;
    state.canvas.classList.add("revealed");
  }

  /* كشف الكروت الثلاثة */
  function revealAll() {
    states.forEach(state => revealCard(state));
  }

  /* إعداد أحداث كل كارت بشكل مستقل */
  states.forEach(state => {
    const { canvas } = state;

    canvas.addEventListener("pointerdown", e => {
      if (state.revealed || !invitationReady) return;

      state.drawing = true;
      state.started = true;

      canvas.setPointerCapture(e.pointerId);
      erase(state, e);
    });

    canvas.addEventListener("pointermove", e => {
      erase(state, e);
    });

    canvas.addEventListener("pointerup", () => {
      state.drawing = false;
      checkProgress(state);
    });

    canvas.addEventListener("pointercancel", () => {
      state.drawing = false;
    });

    canvas.addEventListener("lostpointercapture", () => {
      state.drawing = false;
    });
  });

  /* زر كشف التاريخ بالكامل */
  revealBtn.addEventListener("click", revealAll);

  /* تشغيل الشخبطة بعد فتح الظرف */
  document.addEventListener("invitation:opened", () => {
    invitationReady = true;

    requestAnimationFrame(() => {
      states.forEach(drawScratch);
    });
  });

})();
