(function () {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const C = typeof CONFIG !== "undefined" ? CONFIG : {};
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const SVGNS = "http://www.w3.org/2000/svg";
  const her = C.herName || "My Love";
  const me = C.yourName || "";
  const wait = (ms) => new Promise((r) => setTimeout(r, reduceMotion ? 0 : ms));

  /* ---------- Names ---------- */
  $("her-name").textContent = her;
  $("welcome-sub").textContent = C.welcomeSubtitle || "";
  $$(".js-initial").forEach((el) => (el.textContent = her.charAt(0)));
  $$(".js-her").forEach((el) => (el.textContent = her));
  $$(".js-me").forEach((el) => (el.textContent = me || "me"));
  $$(".js-greeting").forEach((el) => (el.textContent = C.letterGreeting || "My love,"));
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

  /* ---------- Petals: a gentle shower only at special moments ---------- */
  const petalColors = [["#ecc9c4", "#d9a3a1"], ["#f3dcd6", "#e2b4ae"], ["#e7c3bf", "#c98c8c"], ["#f4e7cf", "#e3cfa6"]];
  function petal() {
    const p = document.createElement("div");
    p.className = "petal";
    const inner = document.createElement("span");
    const size = 10 + Math.random() * 11;
    const isHeart = Math.random() < 0.2;
    const [c1, c2] = petalColors[Math.floor(Math.random() * petalColors.length)];
    const gid = "pg" + Math.random().toString(36).slice(2, 8);
    inner.innerHTML = isHeart
      ? `<svg width="${size * 0.8}" height="${size * 0.75}" viewBox="0 0 32 30"><path fill="#c98c8c" fill-opacity=".75" d="M16 28C7 21.5 2 16.6 2 10.4 2 6 5.4 2.6 9.6 2.6c2.8 0 5 1.5 6.4 3.8 1.4-2.3 3.6-3.8 6.4-3.8C26.6 2.6 30 6 30 10.4 30 16.6 25 21.5 16 28z"/></svg>`
      : `<svg width="${size}" height="${size * 1.25}" viewBox="0 0 20 25"><defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><path d="M10 1C15 5 19 11 17 17c-1.5 4.5-5 7-7 7s-5.5-2.5-7-7C1 11 5 5 10 1z" fill="url(#${gid})" opacity=".9"/><path d="M10 4c.5 6 .3 12-.5 18" stroke="${c2}" stroke-width=".6" fill="none" opacity=".6"/></svg>`;
    p.style.left = Math.random() * 100 + "vw";
    p.style.animationDuration = 13 + Math.random() * 7 + "s";
    inner.style.setProperty("--sw", 10 + Math.random() * 14 + "px");
    inner.style.setProperty("--r0", -20 + Math.random() * 20 + "deg");
    inner.style.setProperty("--r1", 10 + Math.random() * 50 + "deg");
    inner.style.animationDuration = 3.5 + Math.random() * 2 + "s";
    p.style.opacity = (0.6 + Math.random() * 0.35).toFixed(2);
    p.appendChild(inner);
    $("petals").appendChild(p);
    p.addEventListener("animationend", (e) => { if (e.target === p) p.remove(); });
  }
  function shower(n) {
    if (reduceMotion) return;
    for (let i = 0; i < n; i++) setTimeout(petal, i * 260 + Math.random() * 200);
  }

  /* ---------- Open the book ---------- */
  let opened = false;
  $("open-btn").addEventListener("click", async () => {
    if (opened) return;
    opened = true;
    $("open-btn").classList.add("cracked");
    await wait(550);
    $("book").classList.add("opening");
    await wait(1900);
    $("welcome").classList.add("gone");
    document.body.classList.remove("locked");
    window.scrollTo(0, 0);
    shower(12);
    setTimeout(showInstall, 6000);
  });

  /* ---------- Days together (counts up when the hoop swings in) ---------- */
  const start = (function (s) {
    const m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec((s || "").trim());
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : new Date();
  })(C.startDate);
  $("since-line").textContent = C.startLabel ||
    "since " + start.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
  let counting = true;
  const totalDays = () => Math.floor(Math.max(0, Date.now() - start.getTime()) / 86400000);
  $("days").textContent = "0";
  function tick() {
    const s = Math.floor(Math.max(0, Date.now() - start.getTime()) / 1000);
    if (!counting) $("days").textContent = Math.floor(s / 86400).toLocaleString();
    $("hours").textContent = Math.floor((s % 86400) / 3600);
    $("minutes").textContent = Math.floor((s % 3600) / 60);
    $("seconds").textContent = s % 60;
  }
  tick();
  setInterval(tick, 1000);
  function countUp() {
    const target = totalDays();
    if (reduceMotion) { counting = false; tick(); return; }
    const dur = 2200, t0 = performance.now();
    (function frame(now) {
      const t = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - t, 4);
      $("days").textContent = Math.round(target * eased).toLocaleString();
      if (t < 1) requestAnimationFrame(frame); else { counting = false; tick(); }
    })(t0);
  }

  /* ---------- Reasons: recipe cards that flip over ---------- */
  const reasons = (C.reasons || []).filter(Boolean);
  const total = reasons.length;
  let order = [], shown = 0, busy = false, rot = 0;
  const faces = [$$(".face-a")[0], $$(".face-b")[0]];
  function fill(face, no, text, intro) {
    face.querySelector(".recipe-no").textContent = no;
    const t = face.querySelector(".reason-text");
    t.textContent = text;
    t.classList.toggle("intro", !!intro);
  }
  fill(faces[0], "No. —", total + " little reasons, written down for you. Tap the heart to turn the first card.", true);
  function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  $("reason-heart").addEventListener("click", () => {
    if (!total || busy) return;
    busy = true;
    if (!order.length) { order = shuffle(reasons.map((_, i) => i)); shown = 0; }
    const idx = order.shift();
    shown++;
    rot += 180;
    const back = faces[(rot / 180) % 2];
    fill(back, "No. " + shown, reasons[idx]);
    $("flipper").style.transform = `rotateY(${rot}deg)`;
    const stack = $("recipe-stack");
    stack.classList.remove("lift"); void stack.offsetWidth; stack.classList.add("lift");
    $("reason-count").textContent = shown === total ? "all " + total + " · tap to start again" : shown + " of " + total;
    setTimeout(() => (busy = false), reduceMotion ? 0 : 900);
  });

  /* ---------- Us: a little film of real photos ---------- */
  $("scene-sub").textContent = "you & me · " + (C.startLabel || "").replace(/^since\s*/i, "since ");
  const film = $("film"), track = $("film-track"), cap = $("film-cap");
  const drift = [["-1%","1%","1.5%","-1.5%"],["1%","0","-1.5%","1%"],["0","-1%","0","1.5%"],["1.5%","1%","-1%","-1%"]];
  const shots = [{ title: true, t1: "a little film", t2: "about us", dur: 4200 }]
    .concat((C.film || []).map((f) => ({ ...f, dur: 6200 })))
    .concat([{ title: true, end: true, dur: 5200 }]);
  shots.forEach((shot, i) => {
    const el = document.createElement("div");
    if (shot.title) {
      el.className = "film-slide film-title";
      el.innerHTML = '<div class="t1"></div><div class="t2"></div>';
      el.querySelector(".t1").textContent = shot.end ? "still you." : shot.t1;
      el.querySelector(".t2").textContent = shot.end ? "" : shot.t2;
    } else {
      el.className = "film-slide";
      const img = new Image();
      img.alt = shot.caption || "";
      img.decoding = "async";
      img.src = "photos/" + shot.file;
      img.style.objectPosition = shot.focus || "50% 50%";
      const d = drift[i % drift.length];
      el.style.setProperty("--x0", d[0]); el.style.setProperty("--y0", d[1]);
      el.style.setProperty("--x1", d[2]); el.style.setProperty("--y1", d[3]);
      el.style.setProperty("--dur", (shot.dur + 1800) / 1000 + "s");
      el.appendChild(img);
    }
    track.appendChild(el);
    const bar = document.createElement("span");
    bar.appendChild(document.createElement("i"));
    $("film-bars").appendChild(bar);
  });
  const slides = Array.from(track.children), bars = Array.from($("film-bars").children).map((b) => b.firstChild);
  let idx = -1, elapsed = 0, playing = false, last = 0, userPaused = false;
  function show(i) {
    idx = i;
    slides.forEach((el, k) => {
      const on = k === i;
      if (on) { el.classList.remove("active"); void el.offsetWidth; }
      el.classList.toggle("active", on);
    });
    bars.forEach((b, k) => (b.style.width = k < i ? "100%" : "0"));
    const shot = shots[i];
    if (shot.end) {
      slides[i].querySelector(".t2").textContent = totalDays().toLocaleString() + " days · " + her;
    }
    cap.classList.add("hide");
    if (!shot.title && shot.caption) setTimeout(() => { if (idx === i) { cap.textContent = shot.caption; cap.classList.remove("hide"); } }, 900);
  }
  function loop(now) {
    if (!playing) return;
    elapsed += now - last; last = now;
    const dur = shots[idx].dur;
    bars[idx].style.width = Math.min(100, (elapsed / dur) * 100) + "%";
    if (elapsed >= dur) { elapsed = 0; show((idx + 1) % shots.length); if (idx === 0) $("us").classList.add("shown"); }
    requestAnimationFrame(loop);
  }
  function play() {
    if (playing) return;
    if (idx < 0) show(0);
    playing = true; film.classList.remove("paused"); film.classList.add("started");
    last = performance.now(); requestAnimationFrame(loop);
  }
  function pause() { playing = false; film.classList.add("paused"); }
  film.addEventListener("click", () => { if (playing) { userPaused = true; pause(); } else { userPaused = false; play(); } });
  film.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); film.click(); } });
  new IntersectionObserver((en) => {
    if (en[0].isIntersecting) { if (!userPaused) play(); setTimeout(() => $("us").classList.add("shown"), 2500); }
    else pause();
  }, { threshold: 0.5 }).observe(film);
  document.addEventListener("visibilitychange", () => { if (document.hidden) pause(); });

  /* ---------- Gallery: photos lift off the page when tapped ---------- */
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

  const lb = $("lightbox"), frame = lb.querySelector(".lb-frame"), lbImg = $("lb-img");
  if (!lb.querySelector(".lb-bg")) { const bg = document.createElement("div"); bg.className = "lb-bg"; lb.prepend(bg); }
  const lbBg = lb.querySelector(".lb-bg");
  let current = 0;
  const anim = (el, kf, opts) => (el.animate && !reduceMotion ? el.animate(kf, opts).finished : Promise.resolve());
  function flipFrom(thumb, reverse) {
    const a = thumb.getBoundingClientRect(), b = frame.getBoundingClientRect();
    const dx = a.left + a.width / 2 - (b.left + b.width / 2), dy = a.top + a.height / 2 - (b.top + b.height / 2);
    const s = a.width / b.width;
    const from = `translate(${dx}px, ${dy}px) scale(${s}) rotate(${getComputedStyle(thumb).getPropertyValue("--rot") || "0deg"})`;
    const kf = [{ transform: from, boxShadow: "0 10px 20px rgba(0,0,0,.2)" }, { transform: "translate(0,0) scale(1.04) rotateX(6deg)", offset: .7 }, { transform: "none", boxShadow: "0 30px 60px rgba(0,0,0,.45)" }];
    return anim(frame, reverse ? kf.slice().reverse() : kf, { duration: reverse ? 450 : 650, easing: "cubic-bezier(.22,.7,.2,1)", fill: "both" });
  }
  async function openLightbox(i) {
    current = i;
    const p = photos[i], thumb = gallery.children[i];
    lbImg.src = "photos/" + p.file;
    lbImg.alt = p.caption || "";
    $("lb-cap").textContent = p.caption || "";
    try { await lbImg.decode(); } catch (e) {}
    lb.hidden = false;
    thumb.classList.add("lifted");
    anim(lbBg, [{ opacity: 0 }, { opacity: 1 }], { duration: 400, fill: "both" });
    await flipFrom(thumb);
  }
  async function closeLightbox() {
    const thumb = gallery.children[current];
    thumb.scrollIntoView({ block: "nearest" });
    anim(lbBg, [{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: "both" });
    await flipFrom(thumb, true);
    lb.hidden = true;
    thumb.classList.remove("lifted");
  }
  async function step(d) {
    for (let k = 1; k <= photos.length; k++) {
      const j = (current + d * k + photos.length) % photos.length;
      if (gallery.children[j].classList.contains("missing")) continue;
      gallery.children[current].classList.remove("lifted");
      await anim(frame, [{ transform: "none", opacity: 1 }, { transform: `translateX(${-d * 40}px) rotateY(${d * 25}deg)`, opacity: 0 }], { duration: 220, easing: "ease-in", fill: "both" });
      current = j;
      gallery.children[j].classList.add("lifted");
      lbImg.src = "photos/" + photos[j].file;
      $("lb-cap").textContent = photos[j].caption || "";
      try { await lbImg.decode(); } catch (e) {}
      await anim(frame, [{ transform: `translateX(${d * 40}px) rotateY(${-d * 25}deg)`, opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 320, easing: "cubic-bezier(.22,.7,.2,1)", fill: "both" });
      return;
    }
  }
  lb.querySelector(".lb-close").onclick = closeLightbox;
  lbBg.onclick = closeLightbox;
  lb.querySelector(".lb-prev").onclick = (e) => { e.stopPropagation(); step(-1); };
  lb.querySelector(".lb-next").onclick = (e) => { e.stopPropagation(); step(1); };
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLightbox();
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

  function deckle() { // hand-torn paper edges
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

  let letterOpen = false;
  async function openLetter() {
    if (letterOpen) return;
    letterOpen = true;
    const scene = $("env-scene");
    scene.querySelector(".env-seal").classList.add("cracked");  // 1. seal cracks
    scene.classList.add("open");                                // 2. flap swings open, 3. card slides out
    await wait(2700);
    scene.classList.add("leave");                               // 4. envelope sinks away
    await wait(700);
    scene.hidden = true;
    const ns = $("note-scene"), note = $("note");
    ns.hidden = false;                                          // 5. folded note floats up
    ns.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    await wait(1100);
    note.classList.add("unfold1");                              // 6. top fold opens
    await wait(950);
    note.classList.add("unfold2");                              // 7. bottom fold opens
    await wait(1500);
    note.classList.add("done");                                 // 8. the full letter unfurls
    await wait(500);
    ns.hidden = true;
    const wrap = $("letter-wrap");
    wrap.hidden = false;
    deckle();
    wrap.classList.add("unfurl");
    wrap.addEventListener("animationend", (e) => { if (e.target === wrap) { wrap.classList.remove("unfurl"); } }, { once: false });
    wrap.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    shower(14);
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

  /* ---------- Reveal on scroll (each plays once) ---------- */
  $$(".sec-head, .hoop-wrap, .since, .ticker, .recipe-stack, .stitch-btn, .env-scene").forEach((el) => el.classList.add("reveal"));
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target;
      el.classList.add("in");
      if (el.classList.contains("hoop-wrap")) setTimeout(countUp, 500);
      io.unobserve(el);
    }),
    { threshold: 0.18 }
  );
  $$(".reveal").forEach((el) => io.observe(el));

})();
