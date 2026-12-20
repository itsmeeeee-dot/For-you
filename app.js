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

  /* ---------- Real viewport height (older iOS has no dvh) ---------- */
  const setVh = () => document.documentElement.style.setProperty("--vh", window.innerHeight / 100 + "px");
  setVh();
  window.addEventListener("resize", setVh);

  /* ---------- Names ---------- */
  $("her-name").textContent = her;
  $("welcome-sub").textContent = C.welcomeSubtitle || "";
  $$(".js-initial").forEach((el) => (el.textContent = her.charAt(0)));
  $$(".js-her").forEach((el) => (el.textContent = her));
  $$(".js-me").forEach((el) => (el.textContent = me || "me"));
  $$(".js-greeting").forEach((el) => (el.textContent = C.letterGreeting || "My love,"));
  document.title = "For " + her + " ♥";

  /* ---------- Gold-foil wreath on the book cover ---------- */
  (function buildWreath() {
    const svg = $("wreath");
    const cx = 150, cy = 150, R = 118;
    const leafPath = "M0 0C3-4.2 10-5.4 17 0 10 5.4 3 4.2 0 0Z";
    for (const side of [-1, 1]) {
      const a0 = (90 - side * 168) * Math.PI / 180, a1 = (90 - side * 8) * Math.PI / 180;
      const stem = document.createElementNS(SVGNS, "path");
      stem.setAttribute("d", `M${cx + Math.cos(a0) * R} ${cy + Math.sin(a0) * R} A${R} ${R} 0 0 ${side < 0 ? 0 : 1} ${cx + Math.cos(a1) * R} ${cy + Math.sin(a1) * R}`);
      stem.setAttribute("fill", "none");
      stem.setAttribute("stroke", "url(#gold)");
      stem.setAttribute("stroke-width", "1.6");
      svg.appendChild(stem);
      let n = 0;
      for (let deg = 14; deg <= 170; deg += 6.5) {
        const a = (90 - side * (180 - deg)) * Math.PI / 180;
        const x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R;
        const travel = (a * 180 / Math.PI) + (side < 0 ? -90 : 90);
        const k = n++ % 2 ? 1 : -1;
        const scale = (0.8 + ((n * 37) % 10) / 25) * (deg > 150 ? 0.8 : 1);
        const g = document.createElementNS(SVGNS, "g");
        g.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(travel + 180 + k * 42).toFixed(0)}) scale(${scale.toFixed(2)})`);
        const leaf = document.createElementNS(SVGNS, "path");
        leaf.setAttribute("d", leafPath);
        leaf.setAttribute("fill", "url(#gold)");
        g.appendChild(leaf);
        const vein = document.createElementNS(SVGNS, "path");
        vein.setAttribute("d", "M1 0H15");
        vein.setAttribute("stroke", "rgba(70,50,20,.45)");
        vein.setAttribute("stroke-width", ".6");
        g.appendChild(vein);
        svg.appendChild(g);
        if (n % 4 === 0) { // little gold berries
          const b = document.createElementNS(SVGNS, "circle");
          const bx = x + Math.cos(a) * -k * 9, by = y + Math.sin(a) * -k * 9;
          b.setAttribute("cx", bx.toFixed(1)); b.setAttribute("cy", by.toFixed(1)); b.setAttribute("r", "2.6");
          b.setAttribute("fill", "url(#gold)");
          svg.appendChild(b);
        }
      }
    }
    // a small foil heart where the vines meet
    const h = document.createElementNS(SVGNS, "use");
    h.setAttribute("href", "#heart");
    h.setAttribute("x", cx - 9); h.setAttribute("y", cy + R - 9);
    h.setAttribute("width", 18); h.setAttribute("height", 17);
    h.setAttribute("fill", "url(#gold)");
    svg.appendChild(h);
  })();

  /* ---------- Petals: only at the two special moments ---------- */
  const petalColors = [["#ecc9c4", "#d9a3a1"], ["#f3dcd6", "#e2b4ae"], ["#e7c3bf", "#c98c8c"], ["#f4e7cf", "#e3cfa6"]];
  function petal() {
    const p = document.createElement("div");
    p.className = "petal";
    const inner = document.createElement("span");
    const size = 10 + Math.random() * 11;
    const [c1, c2] = petalColors[Math.floor(Math.random() * petalColors.length)];
    const gid = "pg" + Math.random().toString(36).slice(2, 8);
    inner.innerHTML = `<svg width="${size}" height="${size * 1.25}" viewBox="0 0 20 25"><defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><path d="M10 1C15 5 19 11 17 17c-1.5 4.5-5 7-7 7s-5.5-2.5-7-7C1 11 5 5 10 1z" fill="url(#${gid})" opacity=".92"/><path d="M10 4c.5 6 .3 12-.5 18" stroke="${c2}" stroke-width=".6" fill="none" opacity=".6"/></svg>`;
    p.style.left = Math.random() * 100 + "vw";
    p.style.animationDuration = 11 + Math.random() * 6 + "s";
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
    if (reduceMotion || !C.petals) return;
    for (let i = 0; i < n; i++) setTimeout(petal, i * 240 + Math.random() * 200);
  }

  /* ---------- No zooming: it's an app, not a web page ---------- */
  ["gesturestart", "gesturechange", "gestureend"].forEach((ev) => document.addEventListener(ev, (e) => e.preventDefault(), { passive: false }));
  let lastTouchEnd = 0;
  document.addEventListener("touchend", (e) => {
    const now = Date.now();
    if (now - lastTouchEnd < 320 && !e.target.closest("a, button, [role=button], #env, .seal, #screen, #reason-heart")) e.preventDefault();
    lastTouchEnd = now;
  }, { passive: false });
  document.addEventListener("touchmove", (e) => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });

  /* ================= Scene manager ================= */
  /* ---------- New pages: each appears only once its words are filled in ---------- */
  $$(".scene[data-needs]").forEach((s) => {
    const v = C[s.dataset.needs];
    if (!v || (Array.isArray(v) && !v.filter(Boolean).length)) s.parentNode.removeChild(s);
  });
  // the envelope letter can be left out of the flow without touching its words
  if (C.hideLetter && $("s-letter")) { const L = $("s-letter"); L.classList.remove("scene"); L.style.display = "none"; }
  (function fillPages() {
    const tilts = [-1.2, 0.9, -0.5, 1.3, -0.9, 0.6];
    (C.littleThings || []).filter(Boolean).forEach((item, i) => {
      const slip = document.createElement("div");
      slip.className = "slip";
      slip.style.setProperty("--i", i);
      slip.style.setProperty("--tilt", tilts[i % tilts.length] + "deg");
      const p = document.createElement("p");
      p.textContent = typeof item === "string" ? item : item.text;
      slip.appendChild(p);
      if (item.note) { const n = document.createElement("p"); n.className = "note"; n.textContent = item.note; slip.appendChild(n); }
      if ($("slips")) $("slips").appendChild(slip);
    });
    const flowers = ["rose", "forget", "bud", "sprig"];
    (C.thingsILike || []).filter(Boolean).forEach((text, i) => {
      const row = document.createElement("div");
      row.className = "press";
      row.style.setProperty("--i", i);
      row.innerHTML = `<svg viewBox="0 0 40 40"><use href="#${flowers[i % flowers.length]}"/></svg><p></p>`;
      row.querySelector("p").textContent = text;
      if ($("pressed")) $("pressed").appendChild(row);
    });
    if (C.whatIHeard && $("heard-body")) { // the note, exactly as written: blank lines make paragraphs, "- " lines make a list
      C.whatIHeard.trim().split(/\n\s*\n/).forEach((block) => {
        let para = null, list = null;
        block.split("\n").forEach((line) => {
          if (/^\s*-\s+/.test(line)) {
            para = null;
            if (!list) { list = document.createElement("ul"); $("heard-body").appendChild(list); }
            const li = document.createElement("li");
            li.textContent = line.replace(/^\s*-\s+/, "");
            list.appendChild(li);
          } else {
            list = null;
            if (!para) { para = document.createElement("p"); $("heard-body").appendChild(para); para.textContent = line; }
            else para.textContent += " " + line;
          }
        });
      });
    }
    if (C.ending && $("end-line")) $("end-line").textContent = C.ending;
    if (C.endingNote && $("end-note")) {
      C.endingNote.trim().split(/\n\s*\n/).forEach((t) => { const q = document.createElement("p"); q.textContent = t.trim(); $("end-note").appendChild(q); });
      $("end-note").hidden = false;
    }
    const all = $$(".scene");
    all.forEach((s, i) => {
      const nx = all[i + 1];
      if (s.id === "s-letter") s.dataset.next = nx ? "last page" : "";
      else if (nx && nx.id === "s-letter") s.dataset.next = "one last thing";
    });
  })();

  const scenes = $$(".scene");
  const nav = $("scene-nav");
  let cur = 0, moving = false, opened = false;
  scenes.forEach((s, i) => { if (i) { const d = document.createElement("i"); $("dots").appendChild(d); } });
  const dots = Array.from($("dots").children);
  const hooks = {
    "s-days": { enter: () => countUpOnce() },
    "s-theater": { enter: () => theaterEnter(), leave: () => theaterLeave() },
    "s-letter": { enter: () => {}, leave: () => {} },
  };
  function updateNav() {
    const s = scenes[cur];
    $("nav-label").textContent = s.dataset.next || "continue";
    nav.classList.toggle("hide-next", !s.dataset.next || cur === scenes.length - 1);
    $("nav-back").style.visibility = cur <= 1 ? "hidden" : "visible";
    dots.forEach((d, k) => d.classList.toggle("on", k === cur - 1));
    nav.classList.toggle("on-light", /\b(plain|linen)\b/.test(s.className));
  }
  function go(i) {
    if (!opened || moving || i < 1 || i >= scenes.length || i === cur) return;
    moving = true;
    const from = scenes[cur], to = scenes[i];
    (hooks[from.id] || {}).leave && hooks[from.id].leave();
    from.classList.remove("active");
    from.classList.toggle("past", i > cur);
    to.classList.remove("past");
    to.classList.add("active");
    cur = i;
    updateNav();
    (hooks[to.id] || {}).enter && hooks[to.id].enter();
    setTimeout(() => (moving = false), reduceMotion ? 50 : 900);
  }
  $("nav-next").addEventListener("click", () => go(cur + 1));
  $("nav-back").addEventListener("click", () => go(cur - 1));
  const reading = () => !$("reading").hidden;
  const scrollerOf = (el) => (el && el.closest ? el.closest(".scroll-y, .reading-scroll") : null);
  const blocked = (el) => el && el.closest && el.closest(".ticket-layer");
  let swipeOk = null; // inside a scrolling page, only change scenes from its very top or bottom
  // swipe up / down to change scenes
  let ty = null, tx = null, tStart = 0;
  document.addEventListener("touchstart", (e) => {
    if (e.touches.length !== 1) { ty = null; return; }
    ty = e.touches[0].clientY; tx = e.touches[0].clientX; tStart = Date.now();
    const sc = scrollerOf(e.target);
    swipeOk = blocked(e.target) ? { up: false, down: false }
      : sc ? { down: sc.scrollTop <= 1, up: sc.scrollTop + sc.clientHeight >= sc.scrollHeight - 2 } : { up: true, down: true };
  }, { passive: true });
  document.addEventListener("touchend", (e) => {
    if (ty === null || reading()) { ty = null; return; }
    const dy = e.changedTouches[0].clientY - ty, dx = e.changedTouches[0].clientX - tx;
    ty = null;
    if (Math.abs(dy) < 60 || Math.abs(dy) < Math.abs(dx) * 1.3 || Date.now() - tStart > 900) return;
    if (dy < 0 ? !swipeOk.up : !swipeOk.down) return;
    go(cur + (dy < 0 ? 1 : -1));
  }, { passive: true });
  document.addEventListener("touchmove", (e) => { if (!reading() && !scrollerOf(e.target)) e.preventDefault(); }, { passive: false });
  let wheelLock = 0;
  window.addEventListener("wheel", (e) => {
    if (reading() || scrollerOf(e.target) || blocked(e.target) || Math.abs(e.deltaY) < 25 || Date.now() < wheelLock) return;
    wheelLock = Date.now() + 1200;
    go(cur + (e.deltaY > 0 ? 1 : -1));
  }, { passive: true });
  document.addEventListener("keydown", (e) => {
    if (reading()) return;
    if (e.key === "ArrowDown" || e.key === "PageDown") go(cur + 1);
    if (e.key === "ArrowUp" || e.key === "PageUp") go(cur - 1);
  });

  /* ---------- Scene 0: open the book ---------- */
  $("open-btn").addEventListener("click", async () => {
    if (opened) return;
    opened = true;
    startSong(); // right on the tap, while the phone still counts it as her tapping "play"
    $("open-btn").classList.add("cracked");
    const hint = document.querySelector("#s-cover .hint");
    hint.style.transition = "opacity .5s"; hint.style.opacity = "0";
    await wait(600);
    $("book").classList.add("opening");
    await wait(2300);
    $("book").classList.add("zoom");
    await wait(700);
    nav.hidden = false;
    cur = 0;
    moving = false;
    go(1);
    shower(12);
  });

  /* ---------- Scene 1: days together ---------- */
  const start = (function (s) {
    const m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec((s || "").trim());
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : new Date();
  })(C.startDate);
  $("since-line").textContent = C.startLabel ||
    "since " + start.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
  let counting = true, counted = false;
  const totalDays = () => Math.floor(Math.max(0, Date.now() - start.getTime()) / 86400000);
  function tick() {
    const s = Math.floor(Math.max(0, Date.now() - start.getTime()) / 1000);
    if (!counting) $("days").textContent = Math.floor(s / 86400).toLocaleString();
    $("hours").textContent = Math.floor((s % 86400) / 3600);
    $("minutes").textContent = Math.floor((s % 3600) / 60);
    $("seconds").textContent = s % 60;
  }
  tick();
  setInterval(tick, 1000);
  function countUpOnce() {
    if (counted) return;
    counted = true;
    const target = totalDays();
    if (reduceMotion) { counting = false; tick(); return; }
    setTimeout(() => {
      const dur = 2400, t0 = performance.now();
      (function frame(now) {
        const t = Math.min(1, (now - t0) / dur);
        $("days").textContent = Math.round(target * (1 - Math.pow(1 - t, 4))).toLocaleString();
        if (t < 1) requestAnimationFrame(frame); else { counting = false; tick(); }
      })(t0);
    }, 1100);
  }

  /* ---------- Scene 2: reasons on recipe cards ---------- */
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
    fill(faces[(rot / 180) % 2], "No. " + shown, reasons[idx]);
    $("flipper").style.transform = `rotateY(${rot}deg)`;
    const stack = $("recipe-stack");
    stack.classList.remove("lift"); void stack.offsetWidth; stack.classList.add("lift");
    $("reason-count").textContent = shown === total ? "all " + total + " · tap to start again" : shown + " of " + total;
    setTimeout(() => (busy = false), reduceMotion ? 0 : 900);
  });

  /* ================= Scene 3: the theater ================= */
  const theater = $("s-theater"), screen = $("screen"), proj = $("proj");
  const filmFocus = {};
  (C.film || []).forEach((f) => (filmFocus[f.file] = f.focus));
  const photos = (C.photos || []).concat(C.extraPhotos || []).filter((p) => p && p.file);
  const reel = [{ kind: "leader", dur: 3000 }, { kind: "card", t1: "a little film", t2: "starring " + her + (me ? " & " + me : ""), dur: 4200 }]
    .concat(photos.map((p, n) => ({ kind: "photo", file: p.file, focus: p.focus, caption: p.caption || "", n: n + 1, dur: 3500 })))
    .concat(C.filmPlaceholder ? [{ kind: "card", t1: "more of us", t2: C.filmPlaceholder, dur: 4000 }] : [])
    .concat([{ kind: "card", end: true, t1: "still you.", t2: "", dur: 6500 }]);
  const avg = {};
  reel.forEach((shot) => {
    const el = document.createElement("div");
    el.className = "frame " + shot.kind;
    if (shot.kind === "leader") {
      el.innerHTML = '<div class="sweep"></div><div class="ring"></div><div class="num">3</div>';
    } else if (shot.kind === "card") {
      el.innerHTML = '<div class="t1"></div><div class="t2"></div>';
      el.querySelector(".t1").textContent = shot.t1;
      el.querySelector(".t2").textContent = shot.t2;
    } else {
      const img = new Image();
      img.alt = shot.caption;
      img.decoding = "async";
      img.src = "photos/" + shot.file;
      img.style.objectPosition = shot.focus || filmFocus[shot.file] || "50% 42%";
      img.addEventListener("load", () => {
        if (img.naturalWidth > img.naturalHeight * 1.1) img.classList.add("wide");
        try { // average color, for the light the screen throws on the room
          const c = document.createElement("canvas"); c.width = c.height = 6;
          const g = c.getContext("2d"); g.drawImage(img, 0, 0, 6, 6);
          const d = g.getImageData(0, 0, 6, 6).data; let r = 0, gg = 0, b = 0;
          for (let k = 0; k < d.length; k += 4) { r += d[k]; gg += d[k + 1]; b += d[k + 2]; }
          const m = d.length / 4, lift = (v) => Math.round(150 + (v / m) * 0.42);
          avg[shot.file] = lift(r) + ", " + lift(gg) + ", " + lift(b);
        } catch (e) {}
      });
      el.appendChild(img);
    }
    proj.appendChild(el);
    shot.el = el;
  });
  let fi = -1, elapsed = 0, playing = false, last = 0, userPaused = false, started = false;
  function showFrame(i) {
    fi = (i + reel.length) % reel.length;
    elapsed = 0;
    const shot = reel[fi];
    const prevEl = reel.find((s) => s.el.classList.contains("on"));
    reel.forEach((s) => s.el.classList.remove("under"));
    if (prevEl && prevEl !== shot) { prevEl.el.classList.remove("on"); prevEl.el.classList.add("under"); }
    shot.el.classList.remove("on"); void shot.el.offsetWidth; shot.el.classList.add("on");
    clearTimeout(showFrame.t);
    showFrame.t = setTimeout(() => reel.forEach((s) => { if (s !== shot) s.el.classList.remove("under"); }), 1300);
    if (shot.end) { shot.el.querySelector(".t2").textContent = totalDays().toLocaleString() + " days · and counting"; ticketAfterFilm(); }
    const sub = $("subtitle");
    sub.classList.remove("on");
    if (shot.caption) setTimeout(() => { if (fi === reel.indexOf(shot)) { sub.textContent = shot.caption; sub.classList.add("on"); } }, 1000);
    $("reel-count").textContent = shot.kind === "photo" ? "reel " + shot.n + " of " + photos.length : "";
    const sp = [$("screen-spill"), $("screen-spill-2")], nxt = sp[showFrame.sp = (showFrame.sp ? 0 : 1)];
    nxt.style.backgroundImage = shot.kind === "photo" ? `url("photos/${shot.file}")` : "none";
    nxt.classList.add("lit"); sp[showFrame.sp ? 0 : 1].classList.remove("lit");
    theater.style.setProperty("--glow", (shot.kind === "photo" && avg[shot.file]) || "255, 236, 205");
  }
  function loop(now) {
    if (!playing) return;
    elapsed += now - last; last = now;
    const shot = reel[fi];
    if (shot.kind === "leader") {
      const left = Math.max(1, 3 - Math.floor(elapsed / 1000));
      const num = shot.el.querySelector(".num");
      if (num.textContent !== String(left)) num.textContent = left;
      shot.el.querySelector(".sweep").style.setProperty("--a", ((elapsed % 1000) / 1000) * 360 + "deg");
    }
    if (elapsed >= shot.dur) showFrame(fi + 1 === reel.length ? 1 : fi + 1); // after the end card, loop (skip the countdown)
    requestAnimationFrame(loop);
  }
  function play() {
    if (playing) return;
    if (fi < 0) showFrame(0);
    playing = true;
    theater.classList.remove("paused");
    last = performance.now();
    requestAnimationFrame(loop);
  }
  function pause() { playing = false; theater.classList.add("paused"); }
  function layoutBeam() {
    const sr = theater.getBoundingClientRect();
    if (!sr.width) return;
    const k = sr.width / theater.offsetWidth; // undo the scene's scale while it fades in
    const rel = (r) => ({ l: (r.left - sr.left) / k, t: (r.top - sr.top) / k, r: (r.right - sr.left) / k, b: (r.bottom - sr.top) / k, w: r.width / k, h: r.height / k });
    const s = rel(screen.getBoundingClientRect());
    const p = rel($("projector").getBoundingClientRect());
    const lx = p.l + p.w * (102 / 200), ly = p.t + p.h * (85 / 170);
    const pct = (x, y) => (x / theater.offsetWidth * 100).toFixed(2) + "% " + (y / theater.offsetHeight * 100).toFixed(2) + "%";
    $("beam").style.clipPath = `polygon(${pct(lx - 5, ly)}, ${pct(s.l, s.b)}, ${pct(s.l, s.t)}, ${pct(s.r, s.t)}, ${pct(s.r, s.b)}, ${pct(lx + 5, ly)})`;
    [$("screen-spill"), $("screen-spill-2")].forEach((spill) => {
      spill.style.left = s.l - s.w * 0.45 + "px"; spill.style.top = s.t - s.h * 0.25 + "px";
      spill.style.width = s.w * 1.9 + "px"; spill.style.height = s.h * 1.5 + "px";
    });
  }
  function buildSeats() {
    const box = $("seats");
    box.innerHTML = "";
    const W = theater.offsetWidth;
    const rows = [
      { bottom: 0.56, w: 44, h: 50, gap: 6, off: 0, couple: true },
      { bottom: 0.28, w: 60, h: 68, gap: 8, off: 0.5 },
      { bottom: -0.04, w: 82, h: 96, gap: 10, off: 0 },
    ];
    const H = box.offsetHeight || window.innerHeight * 0.4;
    rows.forEach((row) => {
      const step = row.w + row.gap;
      const n = Math.ceil(W / step) + 2;
      const x0 = W / 2 - (n / 2) * step + row.off * step;
      for (let i = 0; i < n; i++) {
        const x = x0 + i * step;
        if (row.couple && (i === Math.floor(n / 2) - 3 || i === Math.floor(n / 2) - 2)) {
          const him = i === Math.floor(n / 2) - 3;
          const head = document.createElement("div");
          head.className = "head " + (him ? "him" : "her");
          const hw = row.w * (him ? 0.6 : 0.55), hh = hw * (him ? 1.22 : 1.18);
          head.style.width = hw + "px"; head.style.height = hh + "px";
          head.style.left = x + (row.w - hw) / 2 + (him ? row.w * 0.2 : -row.w * 0.2) + "px";
          head.style.bottom = H * row.bottom + row.h * 0.86 + "px";
          box.appendChild(head);
          const neck = document.createElement("div");
          neck.className = "head";
          neck.style.cssText = `width:${row.w * 0.86}px;height:${row.h * 0.5}px;left:${x + row.w * 0.07 + (him ? row.w * 0.12 : -row.w * 0.12)}px;bottom:${H * row.bottom + row.h * 0.62}px;border-radius:45% 45% 10% 10%;box-shadow:inset 0 3px 4px -2px rgba(var(--glow),.4)`;
          box.appendChild(neck);
        }
        const seat = document.createElement("div");
        seat.className = "seat";
        seat.style.cssText = `left:${x}px;bottom:${H * row.bottom}px;width:${row.w}px;height:${row.h}px`;
        box.appendChild(seat);
      }
    });
  }
  function theaterEnter() {
    songVolume(0.6);
    buildSeats();
    layoutBeam();
    setTimeout(layoutBeam, 1300);
    setTimeout(() => {
      if (!theater.classList.contains("active")) return;
      theater.classList.add("on");
      if (C.dateTicket) $("ticket-pill").hidden = false;
      if (!userPaused) setTimeout(play, started ? 200 : 900);
      started = true;
    }, reduceMotion ? 0 : 1100);
  }
  function theaterLeave() { pause(); theater.classList.remove("on"); songVolume(1); }
  window.addEventListener("resize", () => { if (theater.classList.contains("active")) { buildSeats(); layoutBeam(); } });
  screen.addEventListener("click", (e) => {
    if (!theater.classList.contains("on")) return;
    const r = screen.getBoundingClientRect(), x = (e.clientX - r.left) / r.width;
    if (x < 0.3 && fi > 0) { showFrame(fi - 1); if (!playing && !userPaused) play(); }
    else if (x > 0.7) { showFrame(fi + 1); if (!playing && !userPaused) play(); }
    else if (playing) { userPaused = true; pause(); }
    else { userPaused = false; play(); }
  });
  screen.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); playing ? pause() : play(); } });
  document.addEventListener("visibilitychange", () => { if (document.hidden) pause(); else if (theater.classList.contains("on") && !userPaused) play(); });

  /* ---------- A ticket for a real date ---------- */
  const T = C.dateTicket;
  let ticketSeen = false, filmWasPlaying = false;
  function openTicket() {
    if (!T) return;
    ticketSeen = true;
    filmWasPlaying = playing;
    pause();
    const layer = $("ticket-layer");
    layer.hidden = false;
    theater.classList.add("ticket-open");
    void layer.offsetWidth;
    layer.classList.add("on");
  }
  function closeTicket() {
    const layer = $("ticket-layer");
    layer.classList.remove("on");
    theater.classList.remove("ticket-open");
    setTimeout(() => { layer.hidden = true; }, reduceMotion ? 0 : 600);
    if (filmWasPlaying && theater.classList.contains("on")) play();
  }
  function ticketAfterFilm() { // the first time the film reaches the end, the ticket slides up once
    if (!T || ticketSeen) return;
    const at = fi;
    setTimeout(() => { if (fi === at && theater.classList.contains("on") && !ticketSeen) openTicket(); }, reduceMotion ? 0 : 3800);
  }
  if (T) {
    $("tk-movie").textContent = T.movie || "";
    $("tk-when").textContent = [T.night, T.time].filter(Boolean).join(" · ");
    $("tk-where").textContent = T.theater || "";
    $("tk-note").textContent = T.note || "";
    $("ticket-pill").addEventListener("click", openTicket);
    $("tk-close").addEventListener("click", closeTicket);
    $("tk-yes").addEventListener("click", function () {
      // opens her Messages app with the words filled in; she picks who it goes to and taps send herself
      const body = encodeURIComponent(T.message || "I'm in 🍿");
      const apple = /iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent);
      this.href = (apple ? "sms:&body=" : "sms:?body=") + body;
    });
    $("tk-no").addEventListener("click", () => {
      $("tk-actions").hidden = true;
      const r = $("tk-reply");
      r.textContent = T.noWorries || "No worries at all, truly. There's no pressure either way.";
      r.hidden = false;
    });
  }

  /* ================= Scene 4: the letter ================= */
  $("letter-greeting").textContent = C.letterGreeting || "";
  (C.letter || []).forEach((para) => {
    const p = document.createElement("p");
    p.textContent = para;
    $("letter-body").appendChild(p);
  });
  $("letter-closing").textContent = C.letterClosing || "";
  $("letter-sign").textContent = me;
  let letterOpen = false;
  async function openLetter() {
    if (letterOpen) return;
    letterOpen = true;
    const env = $("env");
    $("env-hint").style.opacity = "0";
    document.querySelector("#s-letter .sec-head").style.transition = "opacity .8s";
    document.querySelector("#s-letter .sec-head").style.opacity = "0";
    env.querySelector(".env-seal").classList.add("cracked"); // 1. the seal breaks
    await wait(500);
    env.classList.add("open");                                 // 2. flap lifts, 3. the card slides out
    await wait(3900);
    document.querySelector(".env-table").classList.add("gone");
    document.querySelector("#s-letter .sec-head").style.opacity = "0";
    await wait(500);
    const rd = $("reading");
    rd.hidden = false;
    void rd.offsetWidth;
    rd.classList.add("on");
    shower(14);
    setTimeout(showInstall, 25000);
  }
  $("env").addEventListener("click", openLetter);
  $("env").addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLetter(); } });

  /* ---------- Our song, softly in the background ---------- */
  var song = C.song || {}, yt = null, ytReady = false, wantSong = false, userMuted = false, resumeSong = false;
  const mbtn = $("music-btn"), ytWrap = $("yt-wrap");
  if (!song.youtubeId) ytWrap.remove();
  else {
    window.onYouTubeIframeAPIReady = function () {
      yt = new YT.Player("yt", {
        width: 200, height: 200, videoId: song.youtubeId,
        playerVars: { autoplay: 0, controls: 0, playsinline: 1, loop: 1, playlist: song.youtubeId, rel: 0, modestbranding: 1, disablekb: 1, fs: 0 },
        events: {
          onReady: function () { ytReady = true; songVolume(1); if (wantSong) startSong(); },
          onStateChange: function () { updateMusic(); },
        },
      });
    };
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    tag.async = true;
    tag.onerror = function () { mbtn.remove(); ytWrap.remove(); };
    document.head.appendChild(tag);
  }
  function songPlaying() { try { return ytReady && yt.getPlayerState() === 1; } catch (e) { return false; } }
  function songVolume(k) { try { if (ytReady) yt.setVolume(Math.round((song.volume || 22) * k)); } catch (e) {} }
  function updateMusic() {
    const on = songPlaying();
    mbtn.classList.toggle("on", on && !userMuted);
    mbtn.classList.remove("ask");
    mbtn.setAttribute("aria-label", on ? (userMuted ? "Turn our song back on" : "Mute our song") : "Play our song");
    // while it isn't playing, a tap on the button lands on YouTube's own player, which iPhones always allow
    ytWrap.classList.toggle("tap", !on && !mbtn.hidden);
  }
  function startSong() {
    if (!song.youtubeId || !mbtn.isConnected) return;
    wantSong = true;
    mbtn.hidden = false;
    if (!ytReady) return;
    try { yt.unMute(); songVolume(theater.classList.contains("active") ? 0.6 : 1); yt.playVideo(); } catch (e) {}
    setTimeout(function () {
      updateMusic();
      if (!songPlaying() && !userMuted) { mbtn.classList.add("ask"); setTimeout(() => mbtn.classList.remove("ask"), 7000); }
    }, 2500);
  }
  function retrySong(e) {
    if (!wantSong || userMuted || !ytReady || songPlaying()) return;
    if (e && mbtn.contains(e.target)) return;
    try { yt.unMute(); songVolume(theater.classList.contains("active") ? 0.6 : 1); yt.playVideo(); } catch (err) {}
    setTimeout(updateMusic, 1200);
  }
  ["touchend", "click", "keydown"].forEach((ev) => document.addEventListener(ev, retrySong, { passive: true, capture: true }));
  mbtn.addEventListener("click", function () {
    if (!songPlaying()) { userMuted = false; startSong(); return; }
    userMuted = !userMuted;
    try { userMuted ? yt.mute() : yt.unMute(); } catch (e) {}
    updateMusic();
  });
  document.addEventListener("visibilitychange", function () {
    if (!ytReady) return;
    if (document.hidden) { resumeSong = songPlaying(); try { yt.pauseVideo(); } catch (e) {} }
    else if (resumeSong) { try { yt.playVideo(); } catch (e) {} setTimeout(updateMusic, 1500); }
  });

  /* ---------- Install as an app ---------- */
  const standalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  if (standalone) document.body.classList.add("standalone");
  if ("serviceWorker" in navigator && location.protocol === "https:") {
    navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then((reg) => reg.update()).catch(() => {});
    let reloaded = false;
    const hadController = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (!hadController || reloaded || opened) return; // never yank the page out from under her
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
    if (standalone || localStorage.getItem("installDismissed") ) return;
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
})();
