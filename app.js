(function () {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const C = typeof CONFIG !== "undefined" ? CONFIG : {};
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Fill in text ---------- */
  $("her-name").textContent = C.herName || "My Love";
  $("welcome-sub").textContent = C.welcomeSubtitle || "";
  document.title = "For " + (C.herName || "You") + " ♥";

  /* ---------- Floating hearts ---------- */
  const heartChars = ["♥", "❤", "♡", "💕"];
  function spawnHeart() {
    const h = document.createElement("span");
    h.className = "float-heart";
    h.textContent = heartChars[Math.floor(Math.random() * heartChars.length)];
    h.style.left = Math.random() * 100 + "vw";
    h.style.fontSize = 12 + Math.random() * 20 + "px";
    h.style.setProperty("--s", (0.7 + Math.random() * 0.8).toFixed(2));
    h.style.setProperty("--o", (0.25 + Math.random() * 0.4).toFixed(2));
    h.style.setProperty("--dx", (Math.random() * 80 - 40).toFixed(0) + "px");
    h.style.animationDuration = 9 + Math.random() * 9 + "s";
    $("hearts").appendChild(h);
    h.addEventListener("animationend", () => h.remove());
  }
  if (!reduceMotion) {
    for (let i = 0; i < 6; i++) setTimeout(spawnHeart, i * 400);
    setInterval(spawnHeart, 1100);
  }

  /* ---------- Welcome / open ---------- */
  $("open-btn").addEventListener("click", () => {
    $("welcome").classList.add("gone");
    document.body.classList.remove("locked");
    burst(window.innerWidth / 2, window.innerHeight / 2, 16);
    window.scrollTo(0, 0);
  });

  /* ---------- Heart burst effect ---------- */
  function burst(x, y, n) {
    if (reduceMotion) return;
    for (let i = 0; i < n; i++) {
      const b = document.createElement("span");
      b.className = "burst";
      b.textContent = "♥";
      const ang = (Math.PI * 2 * i) / n + Math.random() * 0.4;
      const dist = 60 + Math.random() * 70;
      b.style.left = x + "px";
      b.style.top = y + "px";
      b.style.fontSize = 12 + Math.random() * 14 + "px";
      b.style.setProperty("--bx", Math.cos(ang) * dist + "px");
      b.style.setProperty("--by", Math.sin(ang) * dist + "px");
      document.body.appendChild(b);
      b.addEventListener("animationend", () => b.remove());
    }
  }

  /* ---------- Days together counter ---------- */
  const start = parseDate(C.startDate);
  function parseDate(s) {
    const m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec((s || "").trim());
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : new Date();
  }
  $("since-line").textContent = C.startLabel ||
    "since " + start.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
  function tick() {
    const ms = Math.max(0, Date.now() - start.getTime());
    const totalSec = Math.floor(ms / 1000);
    $("days").textContent = Math.floor(totalSec / 86400).toLocaleString();
    $("hours").textContent = Math.floor((totalSec % 86400) / 3600);
    $("minutes").textContent = Math.floor((totalSec % 3600) / 60);
    $("seconds").textContent = totalSec % 60;
  }
  tick();
  setInterval(tick, 1000);

  /* ---------- Reasons ---------- */
  const reasons = (C.reasons || []).filter(Boolean);
  let order = [];
  let shown = 0;
  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  $("reason-heart").addEventListener("click", (e) => {
    if (!reasons.length) return;
    if (!order.length) order = shuffle(reasons.map((_, i) => i));
    const idx = order.shift();
    shown = shown >= reasons.length ? 1 : shown + 1;
    const t = $("reason-text");
    t.classList.add("fade");
    setTimeout(() => {
      t.textContent = reasons[idx];
      t.classList.remove("fade");
    }, 300);
    $("reason-count").textContent =
      shown === reasons.length && !order.length
        ? "reason " + shown + " of " + reasons.length + " · tap to start again"
        : "reason " + shown + " of " + reasons.length;
    const btn = e.currentTarget;
    btn.classList.remove("pop");
    void btn.offsetWidth;
    btn.classList.add("pop");
    const r = btn.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, 10);
  });

  /* ---------- Timeline ---------- */
  const tl = $("timeline");
  (C.timeline || []).forEach((item) => {
    const li = document.createElement("li");
    li.className = "reveal";
    li.innerHTML =
      '<div class="tl-dot"></div><div class="tl-card"><div class="tl-date"></div><div class="tl-title"></div><p class="tl-text"></p></div>';
    li.querySelector(".tl-dot").textContent = item.emoji || "♥";
    li.querySelector(".tl-date").textContent = item.date || "";
    li.querySelector(".tl-title").textContent = item.title || "";
    li.querySelector(".tl-text").textContent = item.text || "";
    tl.appendChild(li);
  });

  /* ---------- Gallery ---------- */
  const photos = C.photos || [];
  const gallery = $("gallery");
  photos.forEach((p, i) => {
    const btn = document.createElement("button");
    btn.className = "photo reveal";
    btn.setAttribute("aria-label", p.caption || "Photo " + (i + 1));
    const img = document.createElement("img");
    img.loading = "lazy";
    img.alt = p.caption || "";
    img.src = "photos/" + p.file;
    img.onerror = () => {
      btn.classList.add("missing");
      btn.disabled = true;
      btn.appendChild(document.createTextNode("Add photos/" + p.file));
    };
    btn.appendChild(img);
    btn.addEventListener("click", () => openLightbox(i));
    gallery.appendChild(btn);
  });
  if (!photos.length) $("gallery-section").hidden = true;

  let current = 0;
  const lb = $("lightbox");
  function openLightbox(i) {
    current = i;
    $("lb-img").src = "photos/" + photos[i].file;
    $("lb-img").alt = photos[i].caption || "";
    $("lb-cap").textContent = photos[i].caption || "";
    lb.hidden = false;
  }
  function step(d) {
    for (let k = 1; k <= photos.length; k++) {
      const j = (current + d * k + photos.length) % photos.length;
      if (!gallery.children[j].classList.contains("missing")) return openLightbox(j);
    }
  }
  lb.querySelector(".lb-close").onclick = () => (lb.hidden = true);
  lb.querySelector(".lb-prev").onclick = (e) => { e.stopPropagation(); step(-1); };
  lb.querySelector(".lb-next").onclick = (e) => { e.stopPropagation(); step(1); };
  lb.addEventListener("click", (e) => { if (e.target === lb) lb.hidden = true; });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") lb.hidden = true;
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });
  // swipe on phones
  let sx = null;
  lb.addEventListener("touchstart", (e) => (sx = e.touches[0].clientX), { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    sx = null;
  });

  /* ---------- Letter ---------- */
  $("letter-greeting").textContent = C.letterGreeting || "";
  const body = $("letter-body");
  (C.letter || []).forEach((para) => {
    const p = document.createElement("p");
    p.textContent = para;
    body.appendChild(p);
  });
  $("letter-closing").textContent = C.letterClosing || "";
  $("letter-sign").textContent = C.yourName || "";

  function openLetter() {
    const env = $("envelope");
    if (env.classList.contains("open")) return;
    env.classList.add("open");
    setTimeout(() => {
      env.hidden = true;
      $("letter").hidden = false;
      const r = $("letter").getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + 40, 14);
    }, 1000);
  }
  $("envelope").addEventListener("click", openLetter);
  $("envelope").addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLetter(); }
  });

  /* ---------- Install as an app ---------- */
  const standalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  if (standalone) document.body.classList.add("standalone");
  if ("serviceWorker" in navigator && location.protocol === "https:") {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
  const ua = navigator.userAgent;
  const isIOS = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const inSafari = isIOS && !/CriOS|FxiOS|EdgiOS|GSA|Instagram|FBAN|FBAV|Snapchat/.test(ua);
  let deferredPrompt = null;
  const install = $("install");
  const shareIcon = '<svg class="share-glyph" viewBox="0 0 20 22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14V2M6 6l4-4 4 4"/><path d="M6 9H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V10a1 1 0 0 0-1-1h-2"/></svg>';
  function showInstall() {
    if (standalone || localStorage.getItem("installDismissed")) return;
    if (isIOS) {
      $("install-steps").innerHTML = inSafari
        ? "Tap " + shareIcon + " below, then <b>Add to Home Screen</b>."
        : "Open this link in <b>Safari</b>, tap " + shareIcon + ", then <b>Add to Home Screen</b>.";
    } else if (deferredPrompt) {
      $("install-steps").textContent = "Add me to your home screen.";
      $("install-btn").hidden = false;
    } else {
      $("install-steps").innerHTML = "Tap your browser’s <b>⋮</b> menu, then <b>Add to Home screen</b>.";
    }
    install.hidden = false;
  }
  window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferredPrompt = e; });
  $("install-btn").addEventListener("click", async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    install.hidden = true;
  });
  $("install-close").addEventListener("click", () => {
    install.hidden = true;
    localStorage.setItem("installDismissed", "1");
  });
  $("open-btn").addEventListener("click", () => setTimeout(showInstall, 4000));

  /* ---------- Fade sections in on scroll ---------- */
  document.querySelectorAll(".section > h2, .section > p, .reason-card, .big-number, .ticker, .envelope")
    .forEach((el) => el.classList.add("reveal"));
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    }),
    { threshold: 0.15 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
})();
