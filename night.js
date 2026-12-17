/* Gesto website: the page's own motion. The button sheen, the light the pointer leaves,
   the line that reads in word by word, the field of light in the footer, and the burst after a purchase.
   No libraries. Everything here is decoration: the page reads and works without it. */

const night = () => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const still = document.documentElement.classList.contains("still");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches || still;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  // Colours come from the tokens in styles.css, so the canvas effects follow the palette.
  const css = getComputedStyle(document.documentElement);
  const tok = (name) => css.getPropertyValue(name).trim();
  const WHITE = tok("--white-rgb"), TEXT = tok("--text-rgb"), GOLD = tok("--gold-200-rgb");
  const PURE = tok("--white"), SOFT = tok("--text");
  const rand = (a = 1, b) => (b === undefined ? Math.random() * a : a + Math.random() * (b - a));
  const seen = (el, fn, opts) => { const io = new IntersectionObserver((es) => es.forEach((e) => fn(e.isIntersecting, e)), opts); io.observe(el); return io; };

  /* ---------- The main button's sheen follows the pointer ---------- */
  function setupSheen() {
    if (!fine) return;
    $$("[data-lm]").forEach((b) => b.addEventListener("pointermove", (e) => {
      const r = b.getBoundingClientRect();
      b.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100).toFixed(1) + "%");
      b.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100).toFixed(1) + "%");
    }, { passive: true }));
  }

  /* ---------- Cards light up under the pointer ---------- */
  function setupSpotlight() {
    if (!fine) return;
    $("main").addEventListener("pointermove", (e) => {
      const c = e.target.closest(".card, .gc, .mice li, .steps li"); if (!c) return;
      const r = c.getBoundingClientRect();
      c.style.setProperty("--mx", (e.clientX - r.left).toFixed(0) + "px");
      c.style.setProperty("--my", (e.clientY - r.top).toFixed(0) + "px");
    }, { passive: true });
  }

  /* ---------- Loops only run where they can be seen ---------- */
  function setupAway() {
    $$("main > *, .footer").forEach((el) => seen(el, (on) => el.classList.toggle("away", !on), { rootMargin: "120px 0px" }));
  }

  /* ---------- The demo chips tell assistive tech which one is showing, not only the eye ---------- */
  function setupChipState() {
    $$("[data-chips] .chip").forEach((chip) => {
      const sync = () => chip.setAttribute("aria-pressed", String(chip.classList.contains("on")));
      sync(); new MutationObserver(sync).observe(chip, { attributes: true, attributeFilter: ["class"] });
    });
  }

  /* ---------- One line reads in word by word; headings and blocks rise in once ---------- */
  function setupReveals() {
    $$("[data-words]").forEach((p) => {
      const words = p.textContent.trim().split(/\s+/);
      p.innerHTML = words.map((w, i) => `<span class="w${/iPhone|Windows|mouse/.test(w) ? " hi" : ""}" style="--i:${i}">${w}</span>`).join(" ");
      seen(p, (on, e) => { if (on) { p.classList.add("in"); } }, { rootMargin: "0px 0px -25% 0px" });
    });
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.15 });
    $$("[data-rise]").forEach((el) => io.observe(el));
  }

  /* ---------- The nav shows which section you are in ---------- */
  function setupNavSpy() {
    const links = new Map($$(".nav-links a[href^='#']").map((a) => [a.getAttribute("href").slice(1), a]));
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      const a = links.get(e.target.id); if (!a) return;
      if (e.isIntersecting) { links.forEach((l) => l.removeAttribute("aria-current")); a.setAttribute("aria-current", "true"); }
      else a.removeAttribute("aria-current");
    }), { rootMargin: "-45% 0px -50% 0px" });
    links.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  }

  /* ---------- Footer: a field of fine light strands. They lean away from the pointer and let go of
     small glowing pointer arrows that drift up. ---------- */
  function setupField() {
    const host = $("[data-field]"); if (!host) return;
    const cv = $("canvas", host), ctx = cv.getContext("2d");
    const ARROW = new Path2D("M0 0V11.5L3 8.9l2.2 4.6 2-.9-2.2-4.5h4.1z");
    let W = 0, H = 0, strands = [], sparks = [], raf = 0, live = false, last = 0, grad;
    // the pointer is followed, not tracked: gx/gy is where it is, px/py glides after it, inf fades its pull in and out
    let gx = 0, gy = 0, px = 0, py = 0, pvx = 0, inf = 0, over = false;
    const build = () => {
      const d = Math.min(devicePixelRatio || 1, 2); W = host.clientWidth; H = host.clientHeight;
      cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
      grad = ctx.createLinearGradient(0, H, 0, H * 0.15);
      grad.addColorStop(0, `rgba(${tok("--grass-rgb")},.55)`); grad.addColorStop(0.55, `rgba(${tok("--grass-tip-rgb")},.8)`); grad.addColorStop(1, `rgba(${WHITE},.95)`);
      const n = Math.round(W / (W < 700 ? 3.4 : 5)); // closer together on a phone, where the field is short
      strands = Array.from({ length: n }, (_, i) => {
        // heights follow a soft rolling line, so the field reads as ground and not as bars
        const u = (i + 0.5) / n, roll = 0.5 + 0.26 * Math.sin(u * 6.1 + 0.7) + 0.15 * Math.sin(u * 14.3 + 2) + 0.07 * Math.sin(u * 41);
        const bright = Math.random() < 0.14;
        return { x: u * W + rand(-3, 3), h: H * clamp(roll, 0.38, 1) * rand(0.55, 0.9), bias: rand(-9, 9) + 7 * Math.sin(u * 9), lean: 0, v: 0, ph: rand(6.28), k: rand(0.026, 0.046),
          w: bright ? rand(1.2, 1.9) : rand(0.5, 1.1), a: bright ? rand(0.75, 1) : rand(0.14, 0.5), bright };
      });
      if (reduce) frame(0);
    };
    function frame(now) {
      raf = 0; const dt = Math.min(now - last, 50) || 16, k = dt / 16.7; last = now;
      if (over) { const ox = px, e = 1 - Math.pow(0.84, k); px += (gx - px) * e; py += (gy - py) * e; pvx += ((px - ox) / k - pvx) * 0.18; } else pvx *= Math.pow(0.9, k);
      inf += ((over ? 1 : 0) - inf) * (1 - Math.pow(over ? 0.9 : 0.95, k));
      ctx.clearRect(0, 0, W, H); ctx.lineCap = "round"; ctx.shadowBlur = 0;
      // light rises from the ground under the pointer; it is rooted at the bottom edge and kept shorter than the
      // field, so it can never be cut off by the top of the canvas
      const lift = inf * clamp((py - H * 0.12) / (H * 0.4), 0, 1);
      if (lift > 0.01) {
        const R = Math.min(240, H * 0.6), pool = ctx.createRadialGradient(px, H, 0, px, H, R);
        pool.addColorStop(0, `rgba(${GOLD},${(0.26 * lift).toFixed(3)})`); pool.addColorStop(0.5, `rgba(${GOLD},${(0.09 * lift).toFixed(3)})`); pool.addColorStop(1, `rgba(${GOLD},0)`);
        ctx.globalAlpha = 1; ctx.fillStyle = pool; ctx.fillRect(px - R, H - R, R * 2, R);
      }
      ctx.strokeStyle = grad;
      const wind = clamp(pvx, -12, 12) * 2.6;
      for (const s of strands) {
        const idle = reduce ? 0 : Math.sin(now * 0.0007 + s.x * 0.008) * 4 + Math.sin(now * 0.0013 + s.ph) * 2;
        // the pull is a smooth bell around the pointer: nothing at the pointer itself, most a little to each side,
        // so strands part gently and also lean the way the pointer is moving
        const u = (s.x - px) / 130, f = inf * Math.exp(-u * u) * clamp((py - (H - s.h - 140)) / 140, 0, 1);
        const push = f * (u * 62 + wind) * clamp(s.h / 240, 0.3, 1); // short strands bend less
        s.v += (idle + push - s.lean) * s.k * k; s.v *= Math.pow(0.86, k); s.lean += s.v * k;
        const tx = s.x + s.bias + s.lean, ty = H - s.h + Math.abs(s.bias + s.lean) * 0.3;
        ctx.globalAlpha = Math.min(1, s.a + f * 0.45); ctx.lineWidth = s.w + f * 0.5;
        ctx.beginPath(); ctx.moveTo(s.x, H + 2); ctx.quadraticCurveTo(s.x + s.lean * 0.12, H - s.h * 0.55, tx, ty); ctx.stroke();
        if (s.bright) { ctx.fillStyle = PURE; ctx.beginPath(); ctx.arc(tx, ty, s.w * 0.95 + f * 1.2, 0, 6.3); ctx.fill(); }
        if (s.bright && f > 0.3 && Math.abs(s.v) > 0.9 && sparks.length < 7 && Math.random() < 0.05)
          sparks.push({ x: tx, y: ty, vx: Math.sign(s.v) * rand(0.05, 0.35), vy: -rand(0.25, 0.6), life: 1, rot: rand(-0.5, 0.2), sc: rand(0.7, 1.2) });
      }
      ctx.shadowColor = `rgba(${WHITE},.7)`; ctx.shadowBlur = 10;
      sparks = sparks.filter((p) => p.life > 0);
      for (const p of sparks) {
        p.x += p.vx; p.y += p.vy; p.vx *= 0.985; p.life -= dt / 2600;
        ctx.globalAlpha = Math.sin(Math.PI * clamp(p.life, 0, 1)) * 0.75; ctx.fillStyle = SOFT; // fades in, then out
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.scale(p.sc, p.sc); ctx.fill(ARROW); ctx.restore();
      }
      ctx.globalAlpha = 1; ctx.shadowBlur = 0;
      if (live && !reduce) raf = requestAnimationFrame(frame);
    }
    build(); new ResizeObserver(build).observe(host);
    seen(host, (on) => { live = on; if (on && !raf && !reduce) { last = performance.now(); raf = requestAnimationFrame(frame); } });
    host.addEventListener("pointermove", (e) => {
      const r = host.getBoundingClientRect(); gx = e.clientX - r.left; gy = e.clientY - r.top;
      if (!over && inf < 0.05) { px = gx; py = gy; pvx = 0; } // arriving fresh: start under the pointer, don't sweep across
      over = true;
    }, { passive: true });
    host.addEventListener("pointerleave", () => { over = false; });
  }

  /* ---------- After a purchase: a burst from the Buy button. Only ever seen once per order. ---------- */
  function burst(from) {
    if (reduce) return;
    const cv = document.createElement("canvas"); cv.className = "confetti"; cv.setAttribute("aria-hidden", "true"); document.body.append(cv);
    const d = Math.min(devicePixelRatio || 1, 2), ctx = cv.getContext("2d"); cv.width = innerWidth * d; cv.height = innerHeight * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    const r = from.getBoundingClientRect(), ox = r.left + r.width / 2, oy = r.top + r.height / 2;
    const COLORS = ["--white", "--gold-50", "--gold-200", "--gold-300", "--gold-400", "--gold-50"].map(tok);
    const bits = Array.from({ length: 110 }, () => {
      const a = rand(-Math.PI * 0.92, -Math.PI * 0.08), sp = rand(6, 19);
      return { x: ox, y: oy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, rot: rand(6.28), vr: rand(-0.3, 0.3), s: rand(5, 11), c: COLORS[(Math.random() * COLORS.length) | 0], round: Math.random() < 0.3, life: 1 };
    });
    const t0 = performance.now();
    (function step(now) {
      const age = now - t0; ctx.clearRect(0, 0, innerWidth, innerHeight);
      for (const b of bits) {
        b.vy += 0.34; b.vx *= 0.985; b.vy *= 0.985; b.x += b.vx; b.y += b.vy; b.rot += b.vr;
        ctx.globalAlpha = clamp(1 - (age - 1700) / 900, 0, 1); ctx.fillStyle = b.c;
        ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.rot);
        if (b.round) { ctx.beginPath(); ctx.arc(0, 0, b.s / 2.4, 0, 6.3); ctx.fill(); } else ctx.fillRect(-b.s / 2, -b.s / 4, b.s, b.s / 2 * (0.6 + 0.4 * Math.cos(b.rot * 3)));
        ctx.restore();
      }
      if (age < 2600) requestAnimationFrame(step); else cv.remove();
    })(t0);
  }
  function setupPaid() {
    const box = $("#buy .buy"), host = $("#buy"); if (!host) return;
    // The checkout code marks the section as paid; that is the cue.
    new MutationObserver(() => { if (host.classList.contains("paid") && !host.dataset.cheered) { host.dataset.cheered = "1"; box.classList.add("paid"); burst($("[data-buy]", box) || box); } })
      .observe(host, { attributes: true, attributeFilter: ["class"] });
  }

  /* ---------- Each gesture card gets a real switch: off dims the card, on brings it back ---------- */
  /* ---------- The glass bar: steps back while you scroll down, returns when you scroll up; its lit edge follows the pointer ---------- */
  function setupNavGlass() {
    const nav = $(".nav"); if (!nav) return;
    let last = scrollY, run = 0, tick = 0;
    addEventListener("scroll", () => {
      if (tick) return;
      tick = requestAnimationFrame(() => {
        tick = 0; const y = scrollY, d = y - last; last = y;
        if (y < innerHeight * 0.6) { nav.classList.remove("mini"); run = 0; return; }
        run = Math.sign(d) === Math.sign(run) ? run + d : d; // distance travelled in the current direction
        if (run > 48) nav.classList.add("mini"); else if (run < -48) nav.classList.remove("mini");
      });
    }, { passive: true });
    setupLens(nav);
    if (!fine || reduce) return;
    let lit = 0, mx = 0;
    addEventListener("pointermove", (e) => {
      mx = e.clientX; if (lit) return;
      lit = requestAnimationFrame(() => { lit = 0; nav.style.setProperty("--glass-ang", `${Math.round(105 + 90 * (mx / innerWidth))}deg`); });
    }, { passive: true });
  }

  /* The bar's rim bends what is behind it, the way a thick glass edge does. Only some browsers can run a filter
     on what is behind an element, so this is an extra: everywhere else the bar is the same glass with a straight rim. */
  function setupLens(nav) {
    const bar = $(".nav-inner", nav), engine = navigator.userAgentData && navigator.userAgentData.brands.some((b) => b.brand === "Chromium");
    if (!bar || !engine || still || matchMedia("(prefers-reduced-transparency: reduce), (prefers-contrast: more)").matches) return;
    const NS = "http://www.w3.org/2000/svg", svg = document.createElementNS(NS, "svg");
    svg.setAttribute("aria-hidden", "true"); svg.style.cssText = "position:absolute;width:0;height:0";
    svg.innerHTML = `<filter id="bar-lens" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feImage result="map" x="0" y="0" preserveAspectRatio="none"/><feDisplacementMap in="SourceGraphic" in2="map" scale="44" xChannelSelector="R" yChannelSelector="G"/></filter>`;
    document.body.append(svg);
    const img = $("feImage", svg), cv = document.createElement("canvas"), RIM = 13;
    let t = 0;
    const build = () => {
      const w = Math.round(bar.offsetWidth), h = Math.round(bar.offsetHeight); if (!w || !h) return;
      cv.width = w; cv.height = h;
      const ctx = cv.getContext("2d"), px = ctx.createImageData(w, h), r = Math.min(h / 2, parseFloat(getComputedStyle(bar).borderTopLeftRadius) || h / 2);
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        // distance from this point to the edge of the pill, and the direction pointing out of it
        const cx = clamp(x + 0.5, r, w - r), dx = x + 0.5 - cx, dy = y + 0.5 - clamp(y + 0.5, r, h - r), len = Math.hypot(dx, dy) || 1, edge = r - len;
        const m = edge < RIM ? (1 - Math.max(edge, 0) / RIM) ** 2 : 0, i = (y * w + x) * 4;
        px.data[i] = 128 - (dx / len) * m * 127; px.data[i + 1] = 128 - (dy / len) * m * 127; px.data[i + 2] = 128; px.data[i + 3] = 255;
      }
      ctx.putImageData(px, 0, 0);
      img.setAttribute("width", w); img.setAttribute("height", h); img.setAttribute("href", cv.toDataURL());
      nav.classList.add("lens");
    };
    build(); new ResizeObserver(() => { clearTimeout(t); t = setTimeout(build, 90); }).observe(bar);
  }

  /* ---------- Sound: soft music and small notes, all generated, so there are no audio files. A browser only
     allows sound after the visitor's own click, tap or key press, so it fades in at that first touch.
     The speaker button in the bar turns it off, and the choice is remembered. ---------- */
  function setupSound() {
    const btn = $("[data-sound]"), AC = window.AudioContext || window.webkitAudioContext; if (!btn) return;
    if (!AC) { btn.hidden = true; return; }
    let ac = null, out = null, music = null, on = true;
    try { on = localStorage.getItem("gesto-sound") !== "off"; } catch (_) {}
    const paint = () => { btn.setAttribute("aria-pressed", String(on)); };
    const CHORD = [73.42, 110, 146.83, 185, 220, 329.63]; // low to high
    const STARS = [587.33, 659.25, 739.99, 880, 987.77, 1174.66];
    const fade = (slow = 1.8) => { if (music) music.gain.setTargetAtTime(on ? 0.6 : 0, ac.currentTime, on ? slow : 0.35); };
    // the music: one held chord inside a long echo. Its notes breathe only a little and never change pitch:
    // a sliding note, or one left alone by the others, sounds like a wail
    const startMusic = (slow) => {
      music = ac.createGain(); music.gain.value = 0;
      const len = Math.round(ac.sampleRate * 3.2), imp = ac.createBuffer(2, len, ac.sampleRate);
      for (let c = 0; c < 2; c++) { const d = imp.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); }
      const room = ac.createConvolver(), wet = ac.createGain(), soft = ac.createBiquadFilter();
      room.buffer = imp; wet.gain.value = 0.5; soft.type = "lowpass"; soft.frequency.value = 1500;
      music.connect(soft); soft.connect(out); soft.connect(room); room.connect(wet); wet.connect(out);
      CHORD.forEach((f, i) => {
        const g = ac.createGain(), swell = ac.createOscillator(), depth = ac.createGain();
        g.gain.value = 0.05; swell.frequency.value = 0.03 + i * 0.011; depth.gain.value = 0.012; swell.connect(depth); depth.connect(g.gain); swell.start();
        g.connect(music);
        [-5, 5].forEach((cents) => { const o = ac.createOscillator(); o.type = i < 2 ? "triangle" : "sine"; o.frequency.value = f; o.detune.value = cents; o.connect(g); o.start(); });
      });
      // now and then one high note, struck softly and left to ring
      const star = () => {
        setTimeout(star, rand(3500, 8000));
        if (!on || ac.state !== "running" || document.hidden) return;
        const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
        o.frequency.value = STARS[(Math.random() * STARS.length) | 0];
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.06, t + 0.04); g.gain.exponentialRampToValueAtTime(0.0001, t + 3.2);
        o.connect(g); g.connect(music); o.start(t); o.stop(t + 3.3);
      };
      setTimeout(star, 5000);
      fade(slow);
    };
    // only ever called from a click, tap or key press, which is when a browser allows sound to start
    const wake = (slow) => {
      if (!ac) { ac = new AC(); out = ac.createGain(); out.gain.value = 0.5; out.connect(ac.destination); startMusic(slow); }
      if (ac.state !== "running" && !document.hidden) return ac.resume().catch(() => {});
      return Promise.resolve();
    };
    // one soft glass note: a sine and a quieter overtone, struck fast and left to ring out
    const note = (f, len = 0.09, vol = 0.07, at = 0) => {
      if (!on || !ac || ac.state !== "running" || document.hidden) return;
      const t = ac.currentTime + at;
      for (const [m, v, l] of [[1, 1, 1], [2.76, 0.28, 0.6]]) {
        const o = ac.createOscillator(), g = ac.createGain();
        o.type = "sine"; o.frequency.value = f * m;
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol * v, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + len * l);
        o.connect(g); g.connect(out); o.start(t); o.stop(t + len + 0.03);
      }
    };
    const PRESS = "a.lm, a.btn, a.ghost, .buy button, [data-buy], summary, .menu-btn, .nav-links a";
    const press = (e) => {
      if (!on) return;
      const el = e.target.closest && e.target.closest(PRESS), ready = wake();
      if (el && !el.closest("[data-sound]")) ready.then(() => note(2100, 0.07, 0.05)); // the very first press has to wait for the sound to start
    };
    addEventListener("pointerdown", press, { passive: true, capture: true });
    addEventListener("pointerup", () => { if (on) wake(); }, { passive: true, capture: true }); // a tap only counts once the finger lifts
    addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") press(e); }, { capture: true });
    document.addEventListener("visibilitychange", () => { if (!ac) return; if (document.hidden) ac.suspend(); else if (on) wake(); });
    // from one page to the next the music carries on: the page being left makes a note that it was playing, and the next
    // one starts by itself if the browser lets it, or at the first touch if not
    addEventListener("pagehide", () => { try { sessionStorage.setItem("gesto-playing", on && ac && ac.state !== "closed" && music ? "1" : ""); } catch (_) {} });
    addEventListener("pageshow", (e) => {
      if (e.persisted) { try { on = localStorage.getItem("gesto-sound") !== "off"; } catch (_) {} paint(); if (ac) { fade(0.5); if (on) wake(); } return; }
      try { if (on && sessionStorage.getItem("gesto-playing")) wake(0.5); } catch (_) {}
    });
    btn.addEventListener("click", () => {
      on = !on; paint();
      try { localStorage.setItem("gesto-sound", on ? "on" : "off"); } catch (_) {}
      if (!on) { fade(); setTimeout(() => { if (!on && ac) ac.suspend(); }, 1500); return; }
      wake(); fade(); const go = () => { note(1320, 0.16, 0.07); note(1980, 0.24, 0.06, 0.09); };
      if (ac.state === "running") go(); else ac.resume().then(go, () => {});
    });
    // each demo gesture gets one low note as it starts, while the demo is on screen
    const chips = $("[data-chips]");
    if (chips) {
      let near = false, cur = null; seen(chips, (v) => { near = v; });
      new MutationObserver(() => {
        const c = $(".chip.on", chips); if (c === cur) return; cur = c;
        if (c && near) { note(880, 0.22, 0.05); note(1320, 0.3, 0.035, 0.07); }
      }).observe(chips, { attributes: true, attributeFilter: ["class"], subtree: true });
    }
    paint();
  }

  /* ---------- The app icon tilts with the pointer. The outer element stays still and is the one measured,
     so the tilt never changes the numbers it is worked out from. ---------- */
  function setupTilt() {
    if (!fine || reduce) return;
    document.querySelectorAll("[data-tilt]").forEach((el) => {
      let raf = 0, ev = null;
      el.addEventListener("pointermove", (e) => {
        ev = e; if (raf) return;
        raf = requestAnimationFrame(() => {
          raf = 0;
          const r = el.getBoundingClientRect(), x = clamp((ev.clientX - r.left) / r.width, 0, 1), y = clamp((ev.clientY - r.top) / r.height, 0, 1);
          el.classList.add("live");
          el.style.setProperty("--ry", `${((x - 0.5) * 30).toFixed(2)}deg`); el.style.setProperty("--rx", `${((0.5 - y) * 30).toFixed(2)}deg`);
          el.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`); el.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`); el.style.setProperty("--g", "1");
        });
      }, { passive: true });
      el.addEventListener("pointerleave", () => {
        cancelAnimationFrame(raf); raf = 0; el.classList.remove("live");
        el.style.setProperty("--rx", "0deg"); el.style.setProperty("--ry", "0deg"); el.style.setProperty("--g", "0");
      });
    });
  }

  setupNavGlass(); setupSheen(); setupSpotlight(); setupReveals(); setupNavSpy(); setupField(); setupPaid(); setupSound(); setupTilt(); setupChipState(); setupAway();
};
/* Safari can run this before styles.css has arrived, when every colour still reads as empty, so wait for it */
{
  const sheet = document.querySelector('link[href^="styles.css"]');
  if (sheet.sheet) night(); else sheet.addEventListener("load", night, { once: true });
}
