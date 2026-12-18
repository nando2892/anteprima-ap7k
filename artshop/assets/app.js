/* Art Shop — interazioni e animazioni (nessuna libreria esterna) */
(() => {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const lerp = (a, b, t) => a + (b - a) * t;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(pointer: fine)").matches;
  const OPERE = window.OPERE || [];
  const CFG = window.ARTSHOP || {};
  const euro = (n) => n == null ? null : "€ " + n.toLocaleString("it-IT");
  const info = (o) => [o.tecnica, o.misure].filter(Boolean).join(" · ");
  const wa = (txt) => `https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(txt)}`;

  /* ---------- dati di contatto ---------- */
  $("#year").textContent = new Date().getFullYear();
  $("#telTxt").textContent = CFG.telefono;
  $("#telLink").href = "tel:" + CFG.telefono.replace(/\s/g, "");
  $("#waBtn").href = wa(`Ciao ${CFG.artista}, ho visto il sito Art Shop e vorrei qualche informazione sui tuoi quadri.`);
  $("#placeCard").href = CFG.mappa;

  /* ---------- griglia opere ---------- */
  const grid = $("#grid");
  grid.innerHTML = OPERE.map((o, i) => `
    <article class="card ${o.stato === "venduto" ? "sold" : ""}" data-i="${i}" data-stato="${o.stato}">
      <button class="card__btn" data-cursor="Entra" aria-label="Apri ${o.titolo}">
        <div class="card__media"><img src="${o.img}" alt="${o.titolo}, ${info(o).toLowerCase()}" loading="${i < 2 ? "eager" : "lazy"}"></div>
        <div class="card__cap">
          <div><h3 class="card__t"><span class="card__n">${String(i + 1).padStart(2, "0")}</span>${o.titolo}</h3>
          <p class="card__s">${info(o)}</p></div>
          <p class="card__p"><span class="dot"></span>${o.stato === "venduto" ? "Venduto" : (euro(o.prezzo) || "Su richiesta")}</p>
        </div>
      </button>
    </article>`).join("");
  const cards = $$(".card", grid);
  $("#cTutte").textContent = OPERE.length;
  $("#cDisp").textContent = OPERE.filter(o => o.stato !== "venduto").length;
  $("#cVend").textContent = OPERE.filter(o => o.stato === "venduto").length;
  if (!OPERE.some(o => o.stato === "venduto")) $(".filters").remove();
  const countEl = $("[data-count]"); if (countEl) countEl.dataset.count = OPERE.length;

  $$(".filters button").forEach(b => b.addEventListener("click", () => {
    $$(".filters button").forEach(x => x.classList.toggle("is-on", x === b));
    const f = b.dataset.f;
    cards.forEach(c => {
      const show = f === "tutte" || c.dataset.stato === f;
      c.classList.toggle("is-hidden", !show);
      if (show) { c.classList.remove("in"); requestAnimationFrame(() => requestAnimationFrame(() => c.classList.add("in"))); }
    });
  }));

  // hover: le altre opere si spengono
  cards.forEach(c => {
    c.addEventListener("mouseenter", () => cards.forEach(x => x !== c && x.classList.add("dim")));
    c.addEventListener("mouseleave", () => cards.forEach(x => x.classList.remove("dim")));
  });

  /* ---------- testo diviso in parole ---------- */
  $$(".reveal-words").forEach(el => {
    const walk = (node) => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            const w = document.createElement("span"); w.className = "rw";
            const s = document.createElement("span"); s.textContent = part; w.appendChild(s); frag.appendChild(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) walk(n);
      });
    };
    walk(el);
    $$(".rw > span", el).forEach((s, i) => s.style.transitionDelay = (i * 0.07) + "s");
  });
  const scrub = $("#scrub");
  scrub.innerHTML = scrub.textContent.split(" ").map(w => `<span class="sw">${w}</span>`).join(" ");
  const scrubWords = $$(".sw", scrub);
  $$(".steps .step").forEach((s, i) => s.style.setProperty("--i", i));

  /* ---------- comparsa allo scroll ---------- */
  const io = new IntersectionObserver((ents) => ents.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); if (e.target.dataset.count) countUp(e.target); }
  }), { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
  const observeAll = () => $$(".reveal,.reveal-words,.reveal-clip,.card,.place,[data-count]").forEach(el => io.observe(el));

  function countUp(el) {
    const to = +el.dataset.count, t0 = performance.now();
    const step = (t) => { const p = Math.min(1, (t - t0) / 1400); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }

  /* ---------- loader ---------- */
  const loader = $(".loader"), num = $("#loadNum");
  const imgs = $$("img").filter(i => i.loading !== "lazy");
  let loaded = 0, shown = 0;
  const target = () => imgs.length ? loaded / imgs.length : 1;
  imgs.forEach(i => { if (i.complete) loaded++; else { i.addEventListener("load", () => loaded++); i.addEventListener("error", () => loaded++); } });
  const tStart = performance.now();
  (function tick(t) {
    const minT = Math.min(1, (t - tStart) / 1500);
    shown = lerp(shown, Math.min(target(), minT), 0.12);
    num.textContent = Math.round(shown * 100);
    if (shown > 0.995 || t - tStart > 6000) return finish();
    requestAnimationFrame(tick);
  })(tStart);
  function finish() {
    num.textContent = 100;
    loader.classList.add("is-out");
    setTimeout(() => { document.body.classList.add("ready"); document.body.classList.remove("is-loading"); loader.classList.add("is-gone"); observeAll(); }, 650);
    setTimeout(() => loader.remove(), 1700);
  }
  if (reduce) { document.body.classList.add("ready"); document.body.classList.remove("is-loading"); loader.remove(); observeAll(); }

  /* ---------- cursore ---------- */
  const cur = $(".cursor"), dot = $(".cursor__dot"), ring = $(".cursor__ring"), label = $(".cursor__label");
  let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
  if (finePointer && !reduce) {
    document.documentElement.classList.add("has-cursor");
    addEventListener("pointermove", e => { mx = e.clientX; my = e.clientY; }, { passive: true });
    (function loop() {
      rx = lerp(rx, mx, 0.16); ry = lerp(ry, my, 0.16);
      dot.style.transform = `translate(${mx}px,${my}px)`;
      ring.style.transform = `translate(${rx}px,${ry}px)`;
      requestAnimationFrame(loop);
    })();
    document.addEventListener("mouseover", e => {
      const t = e.target.closest("[data-cursor],a,button,input,select,textarea");
      const darkZone = e.target.closest(".buy,.foot,.room,.listenmode,.place__info,.marquee");
      cur.classList.toggle("on-dark", !!darkZone);
      cur.classList.remove("is-big", "is-link");
      if (!t) return;
      if (t.dataset.cursor) { label.textContent = t.dataset.cursor; cur.classList.add("is-big"); }
      else cur.classList.add("is-link");
    });
    // pulsanti magnetici
    $$("[data-magnet]").forEach(el => {
      el.addEventListener("pointermove", e => {
        const r = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px,${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
      });
      el.addEventListener("pointerleave", () => { el.style.transition = "transform .6s cubic-bezier(.16,1,.3,1)"; el.style.transform = ""; setTimeout(() => el.style.transition = "", 600); });
    });
  }

  /* ---------- nav: si nasconde scendendo, torna salendo ---------- */
  const nav = $(".nav"); let lastY = 0;
  addEventListener("scroll", () => {
    const y = scrollY;
    nav.classList.toggle("hide", y > 200 && y > lastY && !document.body.classList.contains("menu-open"));
    lastY = y;
  }, { passive: true });

  /* ---------- menu mobile ---------- */
  const burger = $(".nav__burger");
  burger.addEventListener("click", () => {
    const open = document.body.classList.toggle("menu-open");
    burger.setAttribute("aria-expanded", open);
  });
  $$(".mmenu a").forEach(a => a.addEventListener("click", () => document.body.classList.remove("menu-open")));

  /* ---------- HERO: tela dipinta dal mouse ---------- */
  const hero = $(".hero"), cv = $(".hero__paint"), ctx = cv.getContext("2d");
  const PAL = ["#D7262E", "#1F4FA8", "#F2B705", "#2FA36B", "#E85D9A", "#2BB3D6", "#16130F", "#F08A24"];
  let W, H, DPR = Math.min(1.5, devicePixelRatio || 1);
  function size() { W = hero.clientWidth; H = hero.clientHeight; cv.width = W * DPR; cv.height = H * DPR; ctx.setTransform(DPR, 0, 0, DPR, 0, 0); }
  size(); addEventListener("resize", size);
  const brush = { x: W * .3, y: H * .5, px: W * .3, py: H * .5, ci: 0, hueT: 0 };
  let lastUser = -1e9, heroVisible = true, frame = 0, hintGone = false;
  const toHero = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  hero.addEventListener("pointermove", e => {
    const [x, y] = toHero(e);
    if (performance.now() - lastUser > 400) { brush.px = x; brush.py = y; }
    brush.x = x; brush.y = y; lastUser = performance.now();
    if (!hintGone && e.pointerType === "mouse") { hintGone = true; setTimeout(() => $(".hero__hint").classList.add("gone"), 2500); }
  }, { passive: true });
  new IntersectionObserver(([e]) => heroVisible = e.isIntersecting).observe(hero);

  function hexA(h, a) { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; }
  function dab(x0, y0, x1, y1, speed) {
    const dist = Math.hypot(x1 - x0, y1 - y0); if (dist < 0.5) return;
    const steps = Math.ceil(dist / 2.5);
    const width = Math.max(6, 34 - speed * 0.55);
    const ang = Math.atan2(y1 - y0, x1 - x0), nx = -Math.sin(ang), ny = Math.cos(ang);
    brush.hueT += dist * 0.0016;
    const c = PAL[Math.floor(brush.hueT) % PAL.length], c2 = PAL[(Math.floor(brush.hueT) + 1) % PAL.length];
    for (let s = 0; s < steps; s++) {
      const t = s / steps, x = lerp(x0, x1, t), y = lerp(y0, y1, t);
      for (let b = 0; b < 9; b++) {
        const off = (b / 8 - 0.5) * width + (Math.random() - .5) * 2.2;
        ctx.fillStyle = hexA(Math.random() < (brush.hueT % 1) ? c2 : c, 0.22 + Math.random() * 0.35);
        ctx.beginPath(); ctx.arc(x + nx * off, y + ny * off, 0.8 + Math.random() * 1.8, 0, 6.283); ctx.fill();
      }
    }
  }
  (function paint(t) {
    requestAnimationFrame(paint);
    if (!heroVisible || reduce) return;
    frame++;
    if (frame % 3 === 0) { ctx.globalCompositeOperation = "destination-out"; ctx.fillStyle = "rgba(0,0,0,.045)"; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = "source-over"; }
    if (performance.now() - lastUser > 2200) {
      // pennello automatico quando nessuno dipinge (e su telefono)
      const k = t * 0.00022;
      brush.x = W * (0.5 + 0.42 * Math.sin(k * 2.1 + 1) * Math.cos(k * 0.7));
      brush.y = H * (0.52 + 0.36 * Math.sin(k * 3.3));
    }
    const sp = Math.hypot(brush.x - brush.px, brush.y - brush.py);
    dab(brush.px, brush.py, brush.x, brush.y, sp);
    brush.px = brush.x; brush.py = brush.y;
  })(0);

  /* ---------- parallasse ---------- */
  const stack = $$(".hs"), parImgs = $$("[data-parallax]");
  let pmx = 0, pmy = 0, spx = 0, spy = 0;
  addEventListener("pointermove", e => { pmx = e.clientX / innerWidth - .5; pmy = e.clientY / innerHeight - .5; }, { passive: true });
  const base = ["translate(-38%,8%) rotate(-9deg)", "rotate(3deg)", "translate(30%,30%) rotate(-3deg)"];
  (function par() {
    requestAnimationFrame(par);
    if (reduce) return;
    spx = lerp(spx, pmx, .06); spy = lerp(spy, pmy, .06);
    const sy = scrollY;
    if (sy < innerHeight * 1.2 && document.body.classList.contains("ready")) stack.forEach((el, i) => {
      const d = +el.dataset.depth;
      el.style.transform = `translate3d(${spx * 40 * d}px,${spy * 30 * d - sy * 0.12 * d}px,0) ${base[i]}`;
    });
    parImgs.forEach(img => {
      const r = img.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      img.style.transform = `translate3d(0,${(r.top + r.height / 2 - innerHeight / 2) * +img.dataset.parallax}px,0)`;
    });
    // testo che si accende scorrendo
    const sr = scrub.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight * 0.85 - sr.top) / (sr.height + innerHeight * 0.35)));
    const n = Math.floor(p * scrubWords.length);
    scrubWords.forEach((w, i) => w.classList.toggle("on", i < n));
  })();

  /* ---------- SCHEDA OPERA ---------- */
  const room = $("#room"), roomImg = $("#roomImg"), frameEl = $(".room__frame");
  let cur_i = -1, closing = false;

  function palette(img) {
    try {
      const c = document.createElement("canvas"), s = 24; c.width = c.height = s;
      const x = c.getContext("2d"); x.drawImage(img, 0, 0, s, s);
      const d = x.getImageData(0, 0, s, s).data, px = [];
      for (let i = 0; i < d.length; i += 4) px.push([d[i], d[i + 1], d[i + 2]]);
      const avg = px.reduce((a, p) => [a[0] + p[0], a[1] + p[1], a[2] + p[2]], [0, 0, 0]).map(v => v / px.length);
      // 5 colori: ordina per luminosità e prendi quantili
      px.sort((a, b) => (a[0] * .3 + a[1] * .59 + a[2] * .11) - (b[0] * .3 + b[1] * .59 + b[2] * .11));
      const sw = [0.08, 0.3, 0.5, 0.7, 0.92].map(q => px[Math.floor(q * (px.length - 1))]);
      return { avg, sw };
    } catch (e) { return { avg: [30, 26, 22], sw: [] }; }
  }
  const rgb = (c, k = 1) => `rgb(${c.map(v => Math.round(v * k)).join(",")})`;

  function fill(i) {
    const o = OPERE[i];
    roomImg.src = o.img; roomImg.alt = o.titolo;
    $("#roomIdx").textContent = `Opera ${String(i + 1).padStart(2, "0")} / ${String(OPERE.length).padStart(2, "0")}`;
    $("#roomTitle").textContent = o.titolo;
    [["#roomYear", o.anno], ["#roomTech", o.tecnica], ["#roomSize", o.misure]].forEach(([id, v]) => {
      $(id).textContent = v ?? ""; $(id).parentElement.hidden = v == null;
    });
    $("#roomFeel").textContent = o.sentire;
    $("#roomMood").innerHTML = o.umore.map(m => `<li>${m}</li>`).join("");
    const sold = o.stato === "venduto";
    $("#roomPrice").innerHTML = `<small>${sold ? "Stato" : "Prezzo"}</small>${sold ? "Venduto" : (euro(o.prezzo) || "Su richiesta")}`;
    const btn = $("#roomWa");
    btn.textContent = sold ? "Chiedi un'opera simile" : "Lo voglio";
    btn.href = wa(sold
      ? `Ciao ${CFG.artista}, ho visto "${o.titolo}" su Art Shop (venduto). Hai opere simili o potresti dipingerne una su commissione?`
      : `Ciao ${CFG.artista}, mi interessa il quadro "${o.titolo}" che ho visto su Art Shop. È ancora disponibile?`);
  }
  function applyPalette() {
    const p = palette(roomImg);
    room.style.setProperty("--room", rgb(p.avg, 0.32));
    $("#roomPal").innerHTML = p.sw.map((c, k) => `<i style="background:${rgb(c)};transition-delay:${0.5 + k * 0.06}s"></i>`).join("");
  }

  function openRoom(i, fromEl) {
    cur_i = i; fill(i); $(".room__inner").scrollTop = 0;
    const r = fromEl.getBoundingClientRect();
    room.style.setProperty("--cx", (r.left + r.width / 2) + "px");
    room.style.setProperty("--cy", (r.top + r.height / 2) + "px");
    document.body.classList.add("no-scroll");
    room.setAttribute("aria-hidden", "false");
    const go = () => {
      applyPalette();
      room.classList.add("open");
      // FLIP: l'immagine parte dalla miniatura e vola al centro
      roomImg.style.transition = "none"; roomImg.style.transform = "none";
      const to = roomImg.getBoundingClientRect();
      const sx = r.width / to.width, sy = r.height / to.height;
      roomImg.style.transform = `translate(${r.left - to.left}px,${r.top - to.top}px) scale(${sx},${sy})`;
      fromEl.style.visibility = "hidden";
      requestAnimationFrame(() => requestAnimationFrame(() => {
        roomImg.style.transition = "transform 1.15s cubic-bezier(.77,0,.18,1)";
        roomImg.style.transform = "none";
        if (Music.on) Music.setChord(OPERE[cur_i].accordo);
        setTimeout(() => { room.classList.add("show-info"); fromEl.style.visibility = ""; $(".room__close").focus({ preventScroll: true }); }, reduce ? 0 : 650);
      }));
    };
    if (roomImg.complete && roomImg.naturalWidth) go(); else roomImg.onload = () => { roomImg.onload = null; go(); };
  }
  function closeRoom() {
    if (closing || cur_i < 0) return; closing = true;
    room.classList.remove("show-info");
    const card = cards[cur_i], target = card && $(".card__media img", card);
    if (target && !card.classList.contains("is-hidden")) {
      // torna nella griglia
      const r = target.getBoundingClientRect(), to = roomImg.getBoundingClientRect();
      roomImg.style.transition = "transform .9s cubic-bezier(.77,0,.18,1)";
      roomImg.style.transform = `translate(${r.left - to.left}px,${r.top - to.top}px) scale(${r.width / to.width},${r.height / to.height})`;
      room.style.setProperty("--cx", (r.left + r.width / 2) + "px");
      room.style.setProperty("--cy", (r.top + r.height / 2) + "px");
    }
    setTimeout(() => room.classList.remove("open"), 250);
    setTimeout(() => {
      room.setAttribute("aria-hidden", "true"); document.body.classList.remove("no-scroll"); if (Music.on) Music.setChord(null);
      roomImg.style.transition = "none"; roomImg.style.transform = "none"; closing = false; cards[cur_i] && $(".card__btn", cards[cur_i]).focus({ preventScroll: true }); cur_i = -1;
    }, 1150);
  }
  function swap(dir) {
    if (cur_i < 0) return;
    const i = (cur_i + dir + OPERE.length) % OPERE.length;
    room.classList.remove("show-info");
    roomImg.style.transition = "transform .5s cubic-bezier(.77,0,.18,1), opacity .4s";
    roomImg.style.transform = `translateX(${-dir * 60}px) rotate(${-dir * 2}deg)`; roomImg.style.opacity = 0;
    setTimeout(() => {
      cur_i = i; fill(i); $(".room__inner").scrollTo({ top: 0 });
      const done = () => {
        applyPalette();
        roomImg.style.transition = "none"; roomImg.style.transform = "none";
        requestAnimationFrame(() => requestAnimationFrame(() => {
          brushReveal(); roomImg.style.opacity = 1;
          room.classList.add("show-info");
          if (Music.on) Music.setChord(OPERE[cur_i].accordo);
        }));
      };
      if (roomImg.complete && roomImg.naturalWidth) done(); else roomImg.onload = () => { roomImg.onload = null; done(); };
    }, 420);
  }
  cards.forEach((c, i) => $(".card__btn", c).addEventListener("click", () => openRoom(i, $(".card__media img", c))));
  $(".room__close").addEventListener("click", closeRoom);
  $("#prevBtn").addEventListener("click", () => swap(-1));
  $("#nextBtn").addEventListener("click", () => swap(1));
  addEventListener("keydown", e => {
    if (lm.classList.contains("open")) { if (e.key === "Escape") exitListen(); return; }
    if (cur_i < 0) return;
    if (e.key === "Escape") closeRoom();
    if (e.key === "ArrowRight") swap(1);
    if (e.key === "ArrowLeft") swap(-1);
  });
  // lente: vedi le pennellate da vicino
  const loupe = $("#loupe"), ZOOM = 2.6;
  frameEl.addEventListener("pointermove", e => {
    if (!finePointer || !room.classList.contains("show-info")) return;
    const r = roomImg.getBoundingClientRect(), fr = frameEl.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    if (x < 0 || y < 0 || x > r.width || y > r.height) { loupe.classList.remove("on"); return; }
    loupe.style.backgroundImage = `url("${roomImg.src}")`;
    loupe.style.backgroundSize = `${r.width * ZOOM}px ${r.height * ZOOM}px`;
    loupe.style.backgroundPosition = `${-(x * ZOOM - 95)}px ${-(y * ZOOM - 95)}px`;
    loupe.style.left = (e.clientX - fr.left) + "px"; loupe.style.top = (e.clientY - fr.top) + "px";
    loupe.classList.add("on"); cur.style.opacity = 0;
  });
  frameEl.addEventListener("pointerleave", () => { loupe.classList.remove("on"); cur.style.opacity = ""; });

  // rivelazione a pennello: il quadro si "dipinge" davanti a te
  const rv = $("#reveal"), rctx = rv.getContext("2d");
  function brushReveal() {
    if (reduce) return;
    const r = roomImg.getBoundingClientRect(); if (!r.width) return;
    const d = Math.min(2, devicePixelRatio || 1);
    rv.width = r.width * d; rv.height = r.height * d; rctx.setTransform(d, 0, 0, d, 0, 0);
    rctx.globalCompositeOperation = "source-over";
    rctx.fillStyle = getComputedStyle(room).getPropertyValue("--room") || "#1b1712";
    rctx.fillRect(0, 0, r.width, r.height);
    rv.classList.add("on");
    rctx.globalCompositeOperation = "destination-out";
    const rows = 7, bw = r.height / rows * 1.5, t0 = performance.now(), dur = 1300;
    let last = 0;
    (function step(t) {
      const p = Math.min(1, (t - t0) / dur), tot = p * rows;
      for (let k = Math.floor(last); k <= Math.min(rows - 1, Math.floor(tot)); k++) {
        const a = k === Math.floor(last) ? last - k : 0, b = Math.min(1, tot - k);
        if (b <= a) continue;
        const y = (k + .5) * r.height / rows, dir = k % 2 ? -1 : 1;
        for (let s2 = a; s2 < b; s2 += 0.006) {
          const x = dir > 0 ? s2 * (r.width + 80) - 40 : r.width + 40 - s2 * (r.width + 80);
          for (let j = 0; j < 14; j++) {
            rctx.beginPath();
            rctx.arc(x + (Math.random() - .5) * 10, y + (j / 13 - .5) * bw + Math.sin(s2 * 9 + k) * 12, 3 + Math.random() * 7, 0, 6.283);
            rctx.fill();
          }
        }
      }
      last = tot;
      if (p < 1) requestAnimationFrame(step); else { rctx.fillRect(0, 0, r.width, r.height); setTimeout(() => rv.classList.remove("on"), 50); }
    })(t0);
  }
  // swipe su telefono
  let tx0 = null;
  room.addEventListener("touchstart", e => tx0 = e.touches[0].clientX, { passive: true });
  room.addEventListener("touchend", e => { if (tx0 == null) return; const dx = e.changedTouches[0].clientX - tx0; if (Math.abs(dx) > 70) swap(dx < 0 ? 1 : -1); tx0 = null; });

  /* ---------- ASCOLTA IL QUADRO ---------- */
  const lm = $("#lm"), lmImg = $("#lmImg"), lmLine = $("#lmLine"), lmBar = $("#lmBar"), lmWrap = $("#lmImgWrap");
  let lmTimer = null, lmRaf = null;
  function showLine(txt) {
    lmLine.classList.remove("on"); lmLine.classList.add("off");
    setTimeout(() => {
      lmLine.innerHTML = txt.split(" ").map(w => `<span class="ch">${w}</span>`).join(" ");
      $$(".ch", lmLine).forEach((c, k) => c.style.transitionDelay = (k * 0.09) + "s");
      lmLine.classList.remove("off");
      requestAnimationFrame(() => requestAnimationFrame(() => lmLine.classList.add("on")));
    }, 700);
  }
  function enterListen() {
    const o = OPERE[cur_i]; if (!o) return;
    lmImg.src = o.img; lm.classList.add("open"); lm.setAttribute("aria-hidden", "false");
    const lines = o.guida, per = 5200, total = per * lines.length, t0 = performance.now();
    let k = 0; showLine(lines[0]);
    lmTimer = setInterval(() => { k++; if (k >= lines.length) { clearInterval(lmTimer); setTimeout(exitListen, 3500); return; } showLine(lines[k]); }, per);
    let ox = 0, oy = 0;
    (function bar(t) {
      lmBar.style.width = Math.min(100, (t - t0) / total * 100) + "%";
      ox = lerp(ox, pmx, .03); oy = lerp(oy, pmy, .03);
      lmWrap.style.transform = `translate3d(${-ox * 50}px,${-oy * 40}px,0)`;
      lmRaf = requestAnimationFrame(bar);
    })(t0);
    if (!Music.on) { Music.start(o.accordo); syncMusicUI(); } else Music.setChord(o.accordo);
  }
  function exitListen() {
    clearInterval(lmTimer); cancelAnimationFrame(lmRaf);
    lm.classList.remove("open"); lm.setAttribute("aria-hidden", "true");
    lmLine.classList.remove("on");
  }
  $("#listenBtn").addEventListener("click", enterListen);
  $("#lmExit").addEventListener("click", exitListen);
  function syncMusicUI() {
    const on = Music.on;
    $("#musicBtn").setAttribute("aria-pressed", on);
    $("#musicBtn").setAttribute("aria-label", on ? "Spegni la musica" : "Accendi la musica");
    $("#lmSound").setAttribute("aria-pressed", on);
    $("#lmSound").textContent = "Musica: " + (on ? "on" : "off");
  }
  const toggleMusic = () => {
    Music.on ? Music.stop() : Music.start(cur_i >= 0 ? OPERE[cur_i].accordo : null);
    syncMusicUI();
  };
  $("#lmSound").addEventListener("click", toggleMusic);
  $("#musicBtn").addEventListener("click", toggleMusic);

  /* ---------- MUSICA generativa: pad lento + note di pianoforte morbide, sempre diverse ---------- */
  const Music = (() => {
    const PROG = [ // Do maj9, La m9, Fa maj7, Sol 6/9: accordi lenti e luminosi
      [130.81, 196.0, 246.94, 293.66], [110.0, 164.81, 246.94, 261.63],
      [87.31, 174.61, 220.0, 329.63], [98.0, 146.83, 246.94, 329.63]
    ];
    const PENTA = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];
    let ac, master, wet, voices = [], timers = [], chord = null, step = 0, api = { on: false };
    function impulse(sec) {
      const len = ac.sampleRate * sec, b = ac.createBuffer(2, len, ac.sampleRate);
      for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); }
      return b;
    }
    function build() {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
      ac = new AC();
      master = ac.createGain(); master.gain.value = 0;
      const comp = ac.createDynamicsCompressor(); master.connect(comp); comp.connect(ac.destination);
      const rev = ac.createConvolver(); rev.buffer = impulse(3.2);
      wet = ac.createGain(); wet.gain.value = 0.55; wet.connect(rev); rev.connect(master);
      const lp = ac.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 750; lp.Q.value = 0.5;
      const padGain = ac.createGain(); padGain.gain.value = 0.16; lp.connect(padGain); padGain.connect(master); padGain.connect(wet);
      const lfo = ac.createOscillator(), lg = ac.createGain(); lfo.frequency.value = 0.05; lg.gain.value = 300; lfo.connect(lg); lg.connect(lp.frequency); lfo.start();
      for (let i = 0; i < 4; i++) {
        const g = ac.createGain(); g.gain.value = 0.22 / (1 + i * 0.4); g.connect(lp);
        const pair = [-5, 5].map(det => { const o = ac.createOscillator(); o.type = i ? "triangle" : "sine"; o.detune.value = det; o.connect(g); o.start(); return o; });
        voices.push(pair);
      }
      return true;
    }
    function setPad(fr) {
      const t = ac.currentTime;
      voices.forEach((pair, i) => pair.forEach(o => o.frequency.setTargetAtTime(fr[i % fr.length], t, 1.2)));
    }
    function pluck() {
      if (!api.on) return;
      const base = chord || PROG[step % PROG.length];
      const pool = chord ? chord.map(f => f * 4).concat(chord.map(f => f * 2)) : PENTA;
      const f = pool[Math.floor(Math.random() * pool.length)], t = ac.currentTime;
      [1, 2.01].forEach((m, k) => {
        const o = ac.createOscillator(), g = ac.createGain();
        o.type = k ? "sine" : "triangle"; o.frequency.value = f * m;
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(k ? 0.018 : 0.07, t + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 2.8);
        o.connect(g); g.connect(master); g.connect(wet); o.start(t); o.stop(t + 3);
      });
      timers.push(setTimeout(pluck, 700 + Math.random() * 2200 * (Math.random() < .2 ? 2 : 1)));
      if (timers.length > 40) timers = timers.slice(-5);
    }
    function advance() {
      if (!api.on) return;
      if (!chord) { step++; setPad(PROG[step % PROG.length]); }
      timers.push(setTimeout(advance, 9000));
    }
    api.start = (c) => {
      if (api.on) return;
      if (!ac && !build()) return;
      ac.resume && ac.resume();
      api.on = true; chord = c || null;
      setPad(chord || PROG[step % PROG.length]);
      master.gain.cancelScheduledValues(ac.currentTime);
      master.gain.setTargetAtTime(0.85, ac.currentTime, 1.5);
      timers.push(setTimeout(pluck, 1200), setTimeout(advance, 9000));
    };
    api.stop = () => {
      if (!api.on) return; api.on = false;
      timers.forEach(clearTimeout); timers = [];
      master.gain.setTargetAtTime(0, ac.currentTime, 0.6);
      setTimeout(() => { if (!api.on) ac.suspend && ac.suspend(); }, 3000);
    };
    api.setChord = (c) => { chord = c || null; if (api.on) setPad(chord || PROG[step % PROG.length]); };
    return api;
  })();
  /* ---------- modulo contatti → WhatsApp ---------- */
  $("#form").addEventListener("submit", e => {
    e.preventDefault();
    const f = e.target, nome = f.nome.value.trim();
    f.nome.closest(".field").classList.toggle("err", !nome);
    if (!nome) { f.nome.focus(); return; }
    const txt = `Ciao ${CFG.artista}, sono ${nome}. Mi interessa: ${f.interesse.value.toLowerCase()}.${f.msg.value.trim() ? "\n\n" + f.msg.value.trim() : ""}`;
    const url = wa(txt), link = $("#formOpen");
    link.href = url;
    let w = null; try { w = window.open(url, "_blank", "noopener"); } catch (_) {}
    if (!w) link.hidden = false;
  });
})();
