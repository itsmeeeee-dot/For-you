(function () {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const C = typeof CONFIG !== "undefined" ? CONFIG : {};
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const SVGNS = "http://www.w3.org/2000/svg";
  const her = C.herName || "My Love";
  const me = C.yourName || "";

  /* ---------- Names ---------- */
  $("her-name").textContent = her;
  $("welcome-sub").textContent = C.welcomeSubtitle || "";
  $("seal-letter").textContent = her.charAt(0);
  $("env-letter").textContent = her.charAt(0);
  $("env-name").textContent = her;
  $("kitchen-name").textContent = me || "me";
  $("footer-line").textContent = "made by hand for " + her + (me ? " · with all my love, " + me : "");
  document.title = "For " + her + " ♥";

  /* ---------- Wreath on the cover ---------- */
  (function buildWreath() {
    const svg = $("wreath");
    const cx = 150, cy = 150, R = 118;
    const leafColors = ["#8c9a76", "#7d8c68", "#a1ae8b", "#6f7f5c"];
    let delay = 0.5;
    const add = (el) => { el.setAttribute("class", "lf"); el.style.animationDelay = (delay += 0.018).toFixed(2) + "s"; svg.appendChild(el); };
    // two vines that meet at the bottom, open at the top
    const leafPath = "M0 0C3-4.2 10-5.4 17 0 10 5.4 3 4.2 0 0Z";
    for (let side of [-1, 1]) {
      const a0 = (90 - side * 168) * Math.PI / 180, a1 = (90 - side * 8) * Math.PI / 180;
      const stem = document.createElementNS(SVGNS, "path");
      stem.setAttribute("d", `M${cx + Math.cos(a0) * R} ${cy + Math.sin(a0) * R} A${R} ${R} 0 0 ${side < 0 ? 0 : 1} ${cx + Math.cos(a1) * R} ${cy + Math.sin(a1) * R}`);
      stem.setAttribute("class", "stem");
      svg.appendChild(stem);
      let n = 0;
      for (let deg = 14; deg <= 170; deg += 6.5) {
        const a = (90 - side * (180 - deg)) * Math.PI / 180;
        const x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R;
        // direction the vine travels (from top toward the bottom)
        const travel = (a * 180 / Math.PI) + (side < 0 ? -90 : 90);
        const k = n++ % 2 ? 1 : -1; // alternate outside / inside
        const g = document.createElementNS(SVGNS, "g");
        const leaf = document.createElementNS(SVGNS, "path");
        const scale = (0.75 + Math.random() * 0.45) * (deg > 150 ? 0.8 : 1);
        g.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(travel + 180 + k * 42).toFixed(0)}) scale(${scale.toFixed(2)})`);
        leaf.setAttribute("d", leafPath);
        leaf.setAttribute("fill", leafColors[Math.floor(Math.random() * leafColors.length)]);
        svg.appendChild(g);
        leaf.setAttribute("class", "lf");
        leaf.style.animationDelay = (delay += 0.018).toFixed(2) + "s";
        g.appendChild(leaf);
      }
    }
    // flowers clustered at the bottom, a few scattered up the sides
    const blooms = [
      ["rose", 90, 34], ["rose", 72, 26], ["rose", 108, 26], ["bud", 58, 18], ["bud", 122, 18],
      ["daisy", 82, 20], ["forget", 99, 16], ["forget", 40, 15], ["forget", 140, 15],
      ["bud", 25, 14], ["bud", 155, 14], ["daisy", 205, 16], ["daisy", -25, 16],
    ];
    blooms.forEach(([id, deg, size]) => {
      const a = deg * Math.PI / 180;
      const u = document.createElementNS(SVGNS, "use");
      u.setAttribute("href", "#" + id);
      u.setAttribute("width", size); u.setAttribute("height", size);
      u.setAttribute("x", (cx + Math.cos(a) * R - size / 2).toFixed(1));
      u.setAttribute("y", (cy + Math.sin(a) * R - size / 2).toFixed(1));
      add(u);
    });
  })();

  /* ---------- Falling petals (and the odd little heart) ---------- */
  const petalColors = [["#ecc9c4", "#d9a3a1"], ["#f3dcd6", "#e2b4ae"], ["#e7c3bf", "#c98c8c"], ["#f4e7cf", "#e3cfa6"]];
  let live = 0;
  function spawnPetal() {
    if (live > 12 || document.hidden) return;
    live++;
    const p = document.createElement("div");
    p.className = "petal";
    const inner = document.createElement("span");
    const size = 10 + Math.random() * 12;
    const isHeart = Math.random() < 0.18;
    const [c1, c2] = petalColors[Math.floor(Math.random() * petalColors.length)];
    const gid = "pg" + Math.random().toString(36).slice(2, 8);
    inner.innerHTML = isHeart
      ? `<svg width="${size * 0.8}" height="${size * 0.75}" viewBox="0 0 32 30"><path fill="#c98c8c" fill-opacity=".75" d="M16 28C7 21.5 2 16.6 2 10.4 2 6 5.4 2.6 9.6 2.6c2.8 0 5 1.5 6.4 3.8 1.4-2.3 3.6-3.8 6.4-3.8C26.6 2.6 30 6 30 10.4 30 16.6 25 21.5 16 28z"/></svg>`
      : `<svg width="${size}" height="${size * 1.25}" viewBox="0 0 20 25"><defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><path d="M10 1C15 5 19 11 17 17c-1.5 4.5-5 7-7 7s-5.5-2.5-7-7C1 11 5 5 10 1z" fill="url(#${gid})" opacity=".9"/><path d="M10 4c.5 6 .3 12-.5 18" stroke="${c2}" stroke-width=".6" fill="none" opacity=".6"/></svg>`;
    p.style.left = Math.random() * 100 + "vw";
    p.style.animationDuration = 11 + Math.random() * 9 + "s";
    inner.style.setProperty("--sw", 18 + Math.random() * 30 + "px");
    inner.style.setProperty("--r0", -40 + Math.random() * 40 + "deg");
    inner.style.setProperty("--r1", 20 + Math.random() * 120 + "deg");
    inner.style.animationDuration = 2.4 + Math.random() * 2.2 + "s";
    p.style.opacity = (0.55 + Math.random() * 0.4).toFixed(2);
    p.appendChild(inner);
    $("petals").appendChild(p);
    p.addEventListener("animationend", (e) => { if (e.target === p) { p.remove(); live--; } });
  }
  if (!reduceMotion) {
    for (let i = 0; i < 5; i++) setTimeout(spawnPetal, 300 + i * 700);
    setInterval(spawnPetal, 1500);
  }

  /* ---------- Open the cover ---------- */
  $("open-btn").addEventListener("click", () => {
    $("open-btn").classList.add("cracked");
    setTimeout(() => {
      $("welcome").classList.add("gone");
      document.body.classList.remove("locked");
      window.scrollTo(0, 0);
      for (let i = 0; i < 8; i++) setTimeout(spawnPetal, i * 120);
    }, 450);
    setTimeout(showInstall, 5000);
  });

  /* ---------- Days together ---------- */
  const start = (function (s) {
    const m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec((s || "").trim());
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : new Date();
  })(C.startDate);
  $("since-line").textContent = C.startLabel ||
    "since " + start.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
  function tick() {
    const s = Math.floor(Math.max(0, Date.now() - start.getTime()) / 1000);
    $("days").textContent = Math.floor(s / 86400).toLocaleString();
    $("hours").textContent = Math.floor((s % 86400) / 3600);
    $("minutes").textContent = Math.floor((s % 3600) / 60);
    $("seconds").textContent = s % 60;
  }
  tick();
  setInterval(tick, 1000);

  /* ---------- Reasons (recipe cards) ---------- */
  const reasons = (C.reasons || []).filter(Boolean);
  const total = reasons.length;
  let order = [], shown = 0, busy = false;
  const card = $("recipe"), rText = $("reason-text");
  rText.textContent = total + " little reasons, written down for you. Tap the heart to draw the first.";
  rText.classList.add("intro");
  function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  $("reason-heart").addEventListener("click", () => {
    if (!total || busy) return;
    busy = true;
    if (!order.length) { order = shuffle(reasons.map((_, i) => i)); shown = 0; }
    const idx = order.shift();
    shown++;
    card.classList.add("out");
    setTimeout(() => {
      rText.classList.remove("intro");
      rText.textContent = reasons[idx];
      $("reason-no").textContent = "No. " + shown;
      card.classList.remove("out");
      card.classList.add("pre");
      void card.offsetWidth;
      card.classList.remove("pre");
      $("reason-count").textContent = shown === total ? "all " + total + " · tap to start again" : shown + " of " + total;
      setTimeout(() => (busy = false), 450);
    }, reduceMotion ? 0 : 420);
  });

  /* ---------- Timeline ---------- */
  const motifs = ["sprig", "rose", "daisy", "forget", "bud"];
  (C.timeline || []).forEach((item, i) => {
    const li = document.createElement("li");
    li.className = "reveal";
    li.innerHTML = `<div class="tl-node"><svg><use href="#${motifs[i % motifs.length]}"/></svg></div>
      <div class="tl-card"><div class="tl-date"></div><div class="tl-title"></div><p class="tl-text"></p></div>`;
    li.querySelector(".tl-date").textContent = item.date || "";
    li.querySelector(".tl-title").textContent = item.title || "";
    li.querySelector(".tl-text").textContent = item.text || "";
    $("timeline").appendChild(li);
  });

  /* ---------- Gallery ---------- */
  const photos = C.photos || [];
  const gallery = $("gallery");
  photos.forEach((p, i) => {
    const fig = document.createElement("button");
    fig.className = "photo reveal";
    fig.setAttribute("aria-label", p.caption || "Photo " + (i + 1));
    fig.innerHTML = `<span class="ph"><img loading="lazy" alt=""></span><figcaption></figcaption>`;
    const img = fig.querySelector("img");
    img.alt = p.caption || "";
    img.src = "photos/" + p.file;
    img.onerror = () => { fig.classList.add("missing"); fig.disabled = true; fig.querySelector(".ph").append("Add photos/" + p.file); };
    fig.querySelector("figcaption").textContent = p.caption || "";
    fig.addEventListener("click", () => openLightbox(i));
    gallery.appendChild(fig);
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
    const f = lb.querySelector(".lb-frame");
    f.style.animation = "none"; void f.offsetWidth; f.style.animation = "";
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
  (C.letter || []).forEach((para) => {
    const p = document.createElement("p");
    p.textContent = para;
    $("letter-body").appendChild(p);
  });
  $("letter-closing").textContent = C.letterClosing || "";
  $("letter-sign").textContent = me;

  // deckled (hand-torn) paper edges
  function deckle() {
    const el = $("letter");
    const w = el.offsetWidth, h = el.offsetHeight;
    if (!w) return;
    const pts = [], j = () => (Math.random() * 3.2).toFixed(1);
    for (let x = 0; x <= w; x += 7) pts.push(`${x}px ${j()}px`);
    for (let y = 0; y <= h; y += 9) pts.push(`calc(100% - ${j()}px) ${y}px`);
    for (let x = w; x >= 0; x -= 7) pts.push(`${x}px calc(100% - ${j()}px)`);
    for (let y = h; y >= 0; y -= 9) pts.push(`${j()}px ${y}px`);
    el.style.clipPath = `polygon(${pts.join(",")})`;
  }
  window.addEventListener("resize", () => { if (!$("letter-wrap").hidden) deckle(); });

  function openLetter() {
    const env = $("envelope");
    if (env.classList.contains("opening")) return;
    env.classList.add("opening");
    $("env-hint").style.opacity = 0;
    setTimeout(() => env.classList.add("gone"), 1100);
    setTimeout(() => {
      env.hidden = true;
      $("env-hint").hidden = true;
      $("letter-wrap").hidden = false;
      deckle();
      for (let i = 0; i < 10; i++) setTimeout(spawnPetal, i * 150);
    }, 1700);
  }
  $("envelope").addEventListener("click", openLetter);
  $("envelope").addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLetter(); }
  });

  /* ---------- Install as an app ---------- */
  const standalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  if (standalone) document.body.classList.add("standalone");
  if ("serviceWorker" in navigator && location.protocol === "https:") {
    navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then((reg) => reg.update()).catch(() => {});
    // when a newer version takes over, reload once so she sees it right away
    let reloaded = false;
    const hadController = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (!hadController || reloaded) return;
      reloaded = true;
      location.reload();
    });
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
        ? "Tap " + shareIcon + " below, then <i>Add to Home Screen</i>."
        : "Open this in <i>Safari</i>, tap " + shareIcon + ", then <i>Add to Home Screen</i>.";
    } else if (deferredPrompt) {
      $("install-steps").textContent = "Add me to your home screen.";
      $("install-btn").hidden = false;
    } else {
      $("install-steps").innerHTML = "Tap your browser’s <i>⋮</i> menu, then <i>Add to Home screen</i>.";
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

  /* ---------- Reveal on scroll ---------- */
  document.querySelectorAll(".sec-head, .hoop-wrap, .since, .ticker, .recipe-stack, .stitch-btn, .envelope")
    .forEach((el) => el.classList.add("reveal"));
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    }),
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
})();
