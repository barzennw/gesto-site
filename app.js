/* Gesto website: small looping gesture demos, the list of all 25, and the page-edge swipe. No libraries. */

// ---- Edit these before launch --------------------------------------------
const CONFIG = {
  price: "$6.99",
  // Kelviq static checkout link: Kelviq dashboard → Product catalog → Products → your product →
  // Set up checkout → Link → Copy checkout link. Looks like https://www.kelviq.com/buy/<product-id>/
  // While testing, use the sandbox link (https://www.kelviq.com/sandbox/buy/<product-id>/).
  // Empty = the Buy buttons say checkout opens at launch.
  checkoutUrl: "https://www.kelviq.com/buy/75a55287-871c-40ce-9516-1014d026a41b/?enabled=gesto&plan_identifier=gesto&charge_period=ONE_TIME",
  // The Mac download. build.sh copies the newest dist/Gesto.dmg next to index.html.
  downloadUrl: "Gesto.dmg",
  supportEmail: "support@trygesto.com",
};
// ---------------------------------------------------------------------------

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
// Google Analytics events (the tag is in each page's <head>). Does nothing if it is blocked.
const track = (name, params = {}) => { if (typeof window.gtag === "function") gtag("event", name, params); };
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const coarse = matchMedia("(pointer: coarse)").matches;

/* Two small landscapes in SVG, for the pretend web page: a lake before sunrise and a ridge at dusk. Both are dark and low in colour so they sit on the night page. */
let artId = 0;
const n1 = (n) => +n.toFixed(1);
const pine = (x, y, h, c) => [0, 1, 2].map((i) => { const w = h * (.15 + i * .07); return `<path d="M${x} ${n1(y - h + i * h * .26)}l${n1(-w)} ${n1(h * .42)}h${n1(2 * w)}z" fill="${c}"/>`; }).join("") + `<rect x="${n1(x - h * .03)}" y="${n1(y - h * .08)}" width="${n1(h * .06)}" height="${n1(h * .08)}" fill="${c}"/>`;
const glow = (id, x, y, r, c) => `<radialGradient id="${id}g"><stop offset="0" stop-color="${c}" stop-opacity=".95"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
const SCENES = {
  lake(id) {
    const far = `<path d="M0 160C40 140 70 128 110 140S170 165 215 150 300 112 340 128 385 150 400 146V172H0Z" fill="#59616c"/>`;
    const near = `<path d="M0 172V150C28 140 62 138 96 150S150 170 188 172Z" fill="#353b45"/><path d="M232 172C268 162 300 138 344 142S388 158 400 156V172Z" fill="#2c323b"/>`;
    const streaks = [[178, 54, .85], [186, 36, .7], [194, 48, .6], [203, 28, .5], [212, 40, .4], [222, 22, .3], [232, 30, .22]].map(([y, w, o]) => `<rect x="${206 - w / 2}" y="${y}" width="${w}" height="3" rx="1.5" fill="#f3e6cc" opacity="${o}"/>`).join("");
    return `<defs><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#15181d"/><stop offset=".55" stop-color="#3a414b"/><stop offset="1" stop-color="#8d8a82"/></linearGradient><linearGradient id="${id}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7f7d77"/><stop offset=".35" stop-color="#434a55"/><stop offset="1" stop-color="#12151a"/></linearGradient>${glow(id, 206, 140, 90, "#e9dcc0")}</defs>
<rect width="400" height="172" fill="url(#${id}s)"/><circle cx="206" cy="140" r="90" fill="url(#${id}g)"/><circle cx="206" cy="140" r="24" fill="#f6ecd6"/>
<path d="M286 86q6-6 11 0q5-6 11 0M312 100q4-4 8 0q4-4 8 0" fill="none" stroke="#c9ccd2" stroke-opacity=".5" stroke-width="1.6" stroke-linecap="round"/>
${far}${near}<rect y="172" width="400" height="128" fill="url(#${id}w)"/><g transform="translate(0 344) scale(1 -1)" opacity=".3">${far}${near}</g>${streaks}
<path d="M40 200h38M300 214h46M92 232h30M250 190h24" stroke="#fff" stroke-opacity=".16" stroke-width="1.5" stroke-linecap="round"/>
<path d="M0 232C36 224 84 228 120 244S166 276 176 300H0Z" fill="#0b0d10"/><path d="M400 252C372 250 344 262 330 300H400Z" fill="#0b0d10"/>${pine(28, 240, 74, "#0b0d10")}${pine(58, 244, 96, "#0b0d10")}${pine(92, 246, 62, "#0b0d10")}${pine(368, 262, 72, "#0b0d10")}${pine(390, 258, 50, "#0b0d10")}`;
  },
  ridge(id) {
    return `<defs><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#13181a"/><stop offset=".5" stop-color="#2f3c3a"/><stop offset=".8" stop-color="#7c8a7c"/></linearGradient>${glow(id, 118, 98, 80, "#d9e2cf")}</defs>
<rect width="400" height="300" fill="url(#${id}s)"/><circle cx="118" cy="98" r="80" fill="url(#${id}g)"/><circle cx="118" cy="98" r="22" fill="#eef1e4"/>
<g fill="#fff" opacity=".14"><rect x="238" y="96" width="64" height="14" rx="7"/><circle cx="258" cy="96" r="11"/><circle cx="278" cy="92" r="14"/><rect x="24" y="72" width="40" height="10" rx="5"/><circle cx="38" cy="72" r="8"/><circle cx="50" cy="70" r="9"/></g>
<path d="M326 74q5-5 9 0q4-5 9 0M350 88q3-3 6 0q3-3 6 0" fill="none" stroke="#cfd6cf" stroke-opacity=".5" stroke-width="1.6" stroke-linecap="round"/>
<path d="M0 170C50 140 100 150 150 138S250 120 300 140 370 150 400 132V300H0Z" fill="#4e6158"/>
<path d="M0 192C60 168 110 186 170 172S270 150 320 168 380 180 400 170V300H0Z" fill="#3c4d45"/>
${pine(150, 208, 40, "#1c2a23")}${pine(168, 207, 52, "#1c2a23")}${pine(188, 206, 36, "#1c2a23")}${pine(300, 201, 44, "#1c2a23")}${pine(318, 203, 56, "#1c2a23")}${pine(338, 204, 38, "#1c2a23")}${pine(356, 206, 46, "#1c2a23")}
<path d="M0 214C70 196 120 214 190 202S290 186 340 200 385 208 400 202V300H0Z" fill="#2a3830"/>
<path d="M0 246C60 226 130 244 200 232S310 208 400 228V300H0Z" fill="#18231d"/>
<path d="M214 300C200 276 262 266 244 250S236 236 262 228" fill="none" stroke="#b9bfae" stroke-width="5" stroke-linecap="round" opacity=".8"/>
<path d="M272 214h16M272 218h16M274 218v5M286 218v5" fill="none" stroke="#c4cabb" stroke-width="2" stroke-linecap="round"/>
${pine(40, 250, 80, "#0c120f")}${pine(72, 254, 58, "#0c120f")}${pine(362, 238, 70, "#0c120f")}${pine(386, 240, 48, "#0c120f")}`;
  },
};
function art(kind) {
  return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">${SCENES[kind]("a" + ++artId)}</svg>`;
}
const LAKE = "lake";
const RIDGE = "ridge";

/* ======================= The demo scene ======================= */
const SCENE_HTML = () => `
<div class="pv-world" data-pv-world>
  <div class="pv-wall"></div>
  <div class="pv-file" data-pv-file><i></i><span>Trip.pdf</span></div>
  <div class="pv-win pv-win2" data-pv-win2><div class="pv-bar"><span class="lights"><i></i><i></i><i></i></span></div><div class="pv-body"><b>Groceries</b><i></i><i></i><i></i><i></i></div></div>
  <div class="pv-win" data-pv-win>
    <div class="pv-bar"><span class="lights"><i></i><i></i><i></i></span><span class="pv-tabs" data-pv-tabs><b></b><b></b><b></b></span></div>
    <div class="pv-view"><div class="pv-c" data-pv-c>
      <div class="pv-site"><b>Field Notes</b><span>Trails&nbsp;&nbsp;Cities&nbsp;&nbsp;About</span></div>
      <div class="pv-post a1"><div><em style="color:#c2410c">Mornings</em><h5>Mirror Lake at first light</h5><p>Get there before seven. The water is perfectly still, and for twenty minutes it's all yours. Start at the <u class="pv-link">Old Ridge Loop</u> car park and grab something warm on the way.</p><p>The path is flat and shady all day. Halfway round there's a jetty, the best spot to watch the mist lift.</p></div><div class="pv-img">${art(LAKE)}</div></div>
      <div class="pv-post a2"><div><em style="color:#15803d">Trails</em><h5>The Old Ridge Loop, taken slowly</h5><p>It starts behind the library, climbs for an hour through pines, and ends at a bench with the whole valley below.</p><p>Bring water and take your time. The best part is the last ten minutes, when the trees open up.</p></div><div class="pv-img">${art(RIDGE)}</div></div>
    </div></div>
  </div>
</div>
<div class="pv-mb"><span></span><span></span><span></span><span class="mb-fill"></span><span></span></div>
<div class="pv-ghost" data-pv-ghost></div>
<div class="pv-panel" data-pv-panel></div>
<div class="pv-card" data-pv-card><div class="pv-img">${art(RIDGE)}</div><b data-pv-ctitle>The Old Ridge Loop</b><span data-pv-chost>fieldnotes.blog</span></div>
<div class="pv-hud" data-pv-hud><svg viewBox="0 0 24 24"><path d="M3.5 9.5h3.6L12 5.6v12.8l-4.9-3.9H3.5z" fill="currentColor"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg><span><i data-pv-hudfill></i></span></div>
<div class="pv-dock" data-pv-dock><i class="on"></i><i class="on"></i><i class="on"></i><i></i><b></b><i class="trash"></i></div>
<div class="pv-bubble" data-pv-bubble><svg viewBox="0 0 24 24"><path d="M14.5 5.5L8 12l6.5 6.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
<div class="pv-anchor" data-pv-anchor></div>
<div class="pv-label" data-pv-label></div>
<svg class="pv-cursor" data-pv-cursor viewBox="0 0 22 30"><path d="M2 2v22.5l5.6-5.3 3.6 8.4 3.6-1.5-3.5-8.3h7.9z" fill="#111" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>
<div class="pv-mouse" data-pv-mouse>
  <svg viewBox="0 0 40 60">
    <rect x="4" y="2" width="32" height="56" rx="16" fill="#fff" stroke="#c9d0de" stroke-width="1.5"/>
    <path class="m-l" d="M20 3 A16 16 0 0 0 4.75 18 V22 H20 Z" fill="#eef1f7"/>
    <path class="m-r" d="M20 3 A16 16 0 0 1 35.25 18 V22 H20 Z" fill="#eef1f7"/>
    <path d="M20 3V22M4.75 22H35.25" stroke="#c9d0de" stroke-width="1.2"/>
    <rect class="m-w" x="17" y="7" width="6" height="11" rx="3" fill="#b7bfd0"/>
    <rect class="m-s" x="1" y="25" width="4" height="9" rx="2" fill="#b7bfd0"/>
  </svg>
  <span class="m-arrows"><i></i><i></i></span>
</div>`;

function makeScene(pv) {
  pv.innerHTML = SCENE_HTML();
  const world = $("[data-pv-world]", pv);
  const win = $("[data-pv-win]", pv), win2 = $("[data-pv-win2]", pv), c = $("[data-pv-c]", pv), tabs = $$("[data-pv-tabs] b", pv);
  const ghost = $("[data-pv-ghost]", pv), panel = $("[data-pv-panel]", pv), card = $("[data-pv-card]", pv);
  const hud = $("[data-pv-hud]", pv), hudFill = $("[data-pv-hudfill]", pv), dockIcons = $$("[data-pv-dock] i", pv), dockSep = $("[data-pv-dock] b", pv);
  const bubble = $("[data-pv-bubble]", pv), anchor = $("[data-pv-anchor]", pv), label = $("[data-pv-label]", pv);
  const cursor = $("[data-pv-cursor]", pv), mouseEl = $("[data-pv-mouse]", pv), file = $("[data-pv-file]", pv);
  const link = $(".pv-link", c);

  let token = 0;
  const W = (ms) => { const t = token; return new Promise((res, rej) => setTimeout(() => (t === token ? res() : rej("stop")), ms)); };
  const WIN = { left: 16, top: 13, width: 58, height: 62 };
  const WIN2 = { left: 34, top: 20, width: 52, height: 50 };
  const VIS = { left: 0, top: 5.5, width: 100, height: 80 };
  const setRect = (el, r) => Object.entries(r).forEach(([k, v]) => (el.style[k] = v + "%"));
  const getRect = (el) => ["left", "top", "width", "height"].reduce((o, k) => ((o[k] = parseFloat(el.style[k])), o), {});
  function moveWin(el, r, ms) {
    el.style.transition = ms ? ["left", "top", "width", "height"].map((p) => `${p} ${ms}ms var(--ease)`).join(", ") : "none";
    setRect(el, r);
  }
  function cur(x, y, ms = 650) {
    cursor.style.transition = `left ${ms}ms var(--ease), top ${ms}ms var(--ease), transform .12s`;
    cursor.style.left = x + "%"; cursor.style.top = y + "%";
    return W(ms);
  }
  const down = (on) => cursor.classList.toggle("down", on);
  function click() {
    const r = document.createElement("span"); r.className = "pv-click";
    r.style.left = cursor.style.left; r.style.top = cursor.style.top;
    pv.appendChild(r); setTimeout(() => r.remove(), 500);
    down(true); setTimeout(() => down(false), 130);
  }
  function mouse(btn, scroll) {
    if (btn) mouseEl.dataset.btn = btn; else delete mouseEl.dataset.btn;
    if (scroll) mouseEl.dataset.scroll = scroll; else delete mouseEl.dataset.scroll;
  }
  const say = (t) => { if (t) { label.textContent = t; label.classList.add("show"); } else label.classList.remove("show"); };
  function slideC(y, ms, easing = "var(--ease)") { c.style.transition = `transform ${ms}ms ${easing}`; c.style.transform = `translateY(${y}%)`; return W(ms); }
  async function flip(dir) {
    c.animate([{ transform: "translateX(0)", opacity: 1 }, { transform: `translateX(${dir < 0 ? 40 : -40}%)`, opacity: 0 }], { duration: 240, easing: "ease-in" });
    await W(230);
    c.classList.toggle("alt");
    c.animate([{ transform: `translateX(${dir < 0 ? -30 : 30}%)`, opacity: 0 }, { transform: "translateX(0)", opacity: 1 }], { duration: 380, easing: "cubic-bezier(.2,.8,.2,1)" });
    await W(380);
  }
  function at(el) {
    const r = el.getBoundingClientRect(), p = pv.getBoundingClientRect();
    return [((r.left + r.width / 2 - p.left) / p.width) * 100, ((r.top + r.height / 2 - p.top) / p.height) * 100];
  }
  const titleAt = () => { const r = getRect(win); return [r.left + r.width * 0.45, r.top + 3.6]; };
  async function dragWin(x, y, ms) {
    const [cx, cy] = titleAt(), r = getRect(win);
    moveWin(win, { left: r.left + (x - cx), top: r.top + (y - cy), width: r.width, height: r.height }, ms);
    await cur(x, y, ms);
  }
  function showGhost(r) { setRect(ghost, { left: r.left + 0.8, top: r.top + 1.2, width: r.width - 1.6, height: r.height - 2.4 }); ghost.style.opacity = 1; }
  function shrinkInto(el, icon) {
    const w = el.getBoundingClientRect(), i = icon.getBoundingClientRect();
    el.style.transition = "transform .5s var(--ease), opacity .45s";
    el.style.transform = `translate(${i.left + i.width / 2 - (w.left + w.width / 2)}px, ${i.top + i.height / 2 - w.bottom}px) scale(.06)`;
    el.style.opacity = 0;
  }
  function unshrink(el) { el.style.transition = "transform .5s var(--ease), opacity .4s"; el.style.transform = ""; el.style.opacity = 1; }
  function showPanel(kind, html) { panel.innerHTML = `<div class="dim"></div>${html}`; panel.dataset.kind = kind; void panel.offsetWidth; panel.classList.add("on"); }
  async function snapTo(x, y, r) {
    const [tx, ty] = titleAt(); await cur(tx, ty); down(true); await W(150);
    await dragWin(x, y, 900); showGhost(r); await W(450); down(false);
    ghost.style.opacity = 0; moveWin(win, r, 350); await W(1100);
  }

  function reset() {
    [win, win2].forEach((el) => { el.style.transition = "none"; el.style.transform = ""; el.style.opacity = 1; });
    setRect(win, WIN); setRect(win2, WIN2); win.style.zIndex = 2; win2.style.zIndex = 1;
    c.style.transition = "none"; c.style.transform = ""; c.classList.remove("alt");
    pv.classList.remove("tabs", "space2");
    tabs.forEach((t, i) => t.classList.toggle("on", i === 0));
    ghost.style.opacity = 0; panel.className = "pv-panel"; panel.innerHTML = "";
    card.className = "pv-card"; $("[data-pv-ctitle]", pv).textContent = "The Old Ridge Loop"; $("[data-pv-chost]", pv).textContent = "fieldnotes.blog"; hud.classList.remove("show"); hudFill.style.transition = "none"; hudFill.style.width = "30%";
    dockIcons.forEach((d, i) => { d.classList.toggle("on", i < 3); d.style.transform = ""; d.style.opacity = ""; });
    bubble.style.transition = "none"; bubble.style.opacity = 0; bubble.style.left = "-6%"; bubble.style.transform = "";
    anchor.style.opacity = 0; say(); mouse(); down(false);
    file.style.display = "none"; link.style.background = "";
    world.style.transition = "none"; world.style.transform = "";
    cursor.style.transition = "none"; cursor.style.left = "64%"; cursor.style.top = "66%";
    void pv.offsetWidth;
  }

  /* one short script per gesture */
  const RUN = {
    async side() { await cur(48, 52); mouse("side"); click(); say("Side button: Back"); await W(250); await flip(-1); await W(900); mouse(); say(); },
    async smooth() { await cur(45, 55); mouse("wheel", "down"); await slideC(-26, 1500); await W(300); mouse("wheel", "up"); await slideC(0, 1500); mouse(); },
    async reverse() { c.style.transform = "translateY(-26%)"; say("Reversed for the mouse only"); await cur(45, 55); mouse("wheel", "down"); await slideC(0, 1500); await W(500); mouse(); say(); },
    async zoom() { say("Hold ⌃ Control"); await cur(40, 45); mouse("wheel", "up"); c.style.transition = "transform 1000ms var(--ease)"; c.style.transform = "scale(1.45)"; await W(1300); mouse("wheel", "down"); c.style.transform = "scale(1)"; await W(1100); mouse(); say(); },
    async tabs() { pv.classList.add("tabs"); await cur(45, 50); mouse("right", "down"); down(true); for (const i of [1, 2]) { await W(650); tabs.forEach((t, j) => t.classList.toggle("on", j === i)); c.classList.toggle("alt"); } await W(700); down(false); mouse(); },
    async rdrag() { await cur(62, 50); mouse("right"); down(true); await W(250); await cur(40, 50, 450); await flip(-1); down(false); mouse(); await W(400); },
    async auto() { await cur(45, 48); mouse("wheel"); click(); anchor.style.left = "45%"; anchor.style.top = "48%"; anchor.style.opacity = 1; await W(300); mouse(); await slideC(-30, 2600, "linear"); anchor.style.opacity = 0; click(); await W(400); },
    async edge() {
      await cur(0.6, 50, 800); down(true);
      bubble.style.top = "50%"; bubble.style.opacity = 0.5; void bubble.offsetWidth;
      bubble.style.transition = "left 650ms var(--ease), opacity .2s, transform 650ms var(--ease)";
      bubble.style.left = "3%"; bubble.style.opacity = 1; bubble.style.transform = "none";
      await cur(14, 50, 650); await W(150); down(false);
      bubble.style.opacity = 0; say("Back"); await flip(-1); await W(700); say();
    },
    async peek() { const [x, y] = at(link); await cur(x, y, 750); down(true); link.style.background = "rgba(116,69,240,.2)"; await W(550); card.className = "pv-card show"; await W(1700); card.classList.remove("show"); down(false); link.style.background = ""; await W(300); },
    async top() { c.style.transform = "translateY(-30%)"; await cur(50, 2.6, 800); click(); await W(220); click(); await slideC(0, 800); await W(300); },
    async ql() { file.style.display = ""; moveWin(win, { left: 5, top: 13, width: 52, height: 62 }, 0); win2.style.opacity = 0; const [x, y] = at($("i", file)); await cur(x, y, 800); down(true); await W(550); $("[data-pv-ctitle]", pv).textContent = "Trip.pdf"; $("[data-pv-chost]", pv).textContent = "PDF document · 2 pages"; card.className = "pv-card doc show"; await W(1500); card.classList.remove("show"); down(false); await W(300); },
    async mission() { await cur(50, 2.6, 800); down(true); await W(150); showPanel("mc", '<div class="mc"><i></i><i></i><i></i><i></i></div>'); await cur(50, 24, 600); down(false); await W(1300); panel.classList.remove("on"); },
    async cc() { await cur(86, 2.6, 800); down(true); await W(150); showPanel("cc", '<div class="cc glass"><b></b><b></b><b class="w"></b><b class="w"></b></div>'); await cur(86, 24, 600); down(false); say("Control Center"); await W(1500); panel.classList.remove("on"); say(); await W(300); },
    async nc() { await cur(14, 2.6, 800); down(true); await W(150); showPanel("nc", '<div class="nc"><i class="glass"></i><i class="glass"></i></div>'); await cur(14, 24, 600); down(false); await W(1300); panel.classList.remove("on"); },
    async home() {
      await cur(12, 99, 800); down(true); await W(150);
      [[win, "translate(-60%, -12%) scale(.9)"], [win2, "translate(60%, -12%) scale(.9)"]].forEach(([el, t]) => { el.style.transition = "transform .6s var(--ease), opacity .5s"; el.style.transform = t; el.style.opacity = 0; });
      say("Desktop"); await cur(12, 78, 500); down(false); await W(1200);
      [win, win2].forEach((el) => { el.style.transform = ""; el.style.opacity = 1; }); say(); await W(600);
    },
    async vol() { await cur(55, 2.6, 800); mouse("wheel", "up"); hud.classList.add("show"); hudFill.style.transition = ""; await W(150); hudFill.style.width = "85%"; await W(1100); mouse("wheel", "down"); hudFill.style.width = "45%"; await W(1000); hud.classList.remove("show"); mouse(); },
    async shake() {
      const [x, y] = titleAt(); await cur(x, y); down(true); await W(200);
      const k = [0, -3, 3, -3, 3, -2, 0].map((v) => ({ translate: `${v}cqw 0` }));
      win.animate(k, { duration: 700 }); cursor.animate(k, { duration: 700 });
      await W(400); win2.style.transition = "opacity .4s"; win2.style.opacity = 0; say("Others hidden"); await W(1300); down(false); say();
    },
    half: () => snapTo(0.8, 45, { left: 0, top: VIS.top, width: 50, height: VIS.height }),
    full: () => snapTo(50, 6.5, VIS),
    quarter: () => snapTo(0.8, 7, { left: 0, top: VIS.top, width: 50, height: VIS.height / 2 }),
    async mini() { const [x, y] = titleAt(); await cur(x, y); mouse("wheel"); click(); await W(250); shrinkInto(win, dockIcons[0]); await W(1300); mouse(); unshrink(win); await W(600); },
    async dhide() { const [x, y] = at(dockIcons[0]); await cur(x, y - 1, 800); click(); await W(200); shrinkInto(win, dockIcons[0]); say("Hidden"); await W(1300); click(); unshrink(win); say(); await W(800); },
    async dquit() { const ic = dockIcons[2], [x, y] = at(ic); await cur(x, y - 1, 800); mouse("wheel"); click(); await W(200); ic.classList.remove("on"); ic.style.transform = "scale(.85)"; ic.style.opacity = ".6"; say("Quit"); await W(350); ic.style.transform = ""; await W(1100); mouse(); say(); },
    async dwin() {
      const [x, y] = at(dockIcons[0]); await cur(x, y - 1, 800); mouse("wheel", "down");
      for (let i = 0; i < 2; i++) {
        await W(750);
        const front = win.style.zIndex === "2" ? win2 : win, back = front === win ? win2 : win;
        front.style.zIndex = 2; back.style.zIndex = 1;
        front.animate([{ transform: "scale(.96)" }, { transform: "scale(1)" }], { duration: 260, easing: "cubic-bezier(.2,.8,.2,1)" });
      }
      await W(700); mouse();
    },
    async dspace() {
      const [x, y] = at(dockSep); await cur(x, y, 800); mouse("wheel", "down"); await W(350);
      world.style.transition = "transform .45s cubic-bezier(.6,0,.4,1)"; world.style.transform = "translateX(-100%)"; await W(450);
      pv.classList.add("space2"); win.style.opacity = 0; win2.style.opacity = 0;
      world.style.transition = "none"; world.style.transform = "translateX(100%)"; void world.offsetWidth;
      world.style.transition = "transform .45s cubic-bezier(.6,0,.4,1)"; world.style.transform = ""; say("Desktop 2");
      await W(1500); say(); mouse();
    },
  };

  /* play one gesture once; resolves when done, rejects with "stop" when interrupted */
  async function once(id) { reset(); await W(350); await RUN[id](); await W(700); }
  function stop() { token++; }
  return { once, stop, reset };
}

/* Each feature card loops its own gesture while it's on screen. */
function setupCards() {
  $$(".card [data-scene]").forEach((pv) => {
    const scene = makeScene(pv), id = pv.dataset.scene;
    if (reduceMotion) return;
    let on = false;
    async function loop() {
      for (;;) { try { await scene.once(id); } catch (e) { if (e !== "stop") console.error(e); return; } }
    }
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !on) { on = true; loop(); }
      else if (!e.isIntersecting && on) { on = false; scene.stop(); }
    }, { threshold: 0.3 }).observe(pv);
  });
}

/* ======================= All 25 ======================= */
/* All 25 gestures: a small drawing for each. Point at a card and its arrow plays again. */
const GESTURES = [
  ["side", "Side buttons", "Back and forward"], ["smooth", "Smooth scrolling", "Like a trackpad"], ["reverse", "Reverse scroll", "Mouse only"],
  ["zoom", "Control + scroll", "Zoom in and out"], ["tabs", "Right-click + scroll", "Switch tabs"],
  ["rdrag", "Right-click + drag", "Back and forward"], ["auto", "Middle-click", "Autoscroll"], ["edge", "Swipe from edge", "Back and forward"],
  ["peek", "Hold a link", "Preview it"], ["top", "Double-click menu bar", "Jump to top"],
  ["ql", "Hold a file", "Quick Look"], ["mission", "Pull down menu bar", "All windows"], ["cc", "Pull down top right", "Control Center"],
  ["nc", "Pull down top left", "Notifications"], ["home", "Swipe up from bottom", "Show desktop"],
  ["vol", "Scroll menu bar", "Volume"], ["shake", "Shake a window", "Hide the others"], ["half", "Drag to side", "Half screen"],
  ["full", "Drag to top", "Full screen"], ["quarter", "Drag to corner", "Quarter screen"],
  ["mini", "Middle-click title bar", "Minimize"], ["dhide", "Click Dock icon", "Hide app"], ["dquit", "Middle-click Dock icon", "Quit app"],
  ["dwin", "Scroll on Dock icon", "Switch windows"], ["dspace", "Scroll on Dock", "Switch desktops"],
];

const V = "#7445f0", VL = "#e9e1ff", LN = "#ddd3f8", FILL = "#f6f3fe";
const MB = `<rect x="8" y="8" width="144" height="10" fill="#efe9fd"/><circle cx="16" cy="13" r="1.8" fill="#b8a9e8"/><rect x="22" y="11.5" width="12" height="3" rx="1.5" fill="#d3c8f4"/><rect x="38" y="11.5" width="10" height="3" rx="1.5" fill="#d3c8f4"/><rect x="128" y="11.5" width="16" height="3" rx="1.5" fill="#d3c8f4"/>`;
const DOCK = (hi = -1, extra = "") => `<rect x="40" y="81" width="80" height="11" rx="4.5" fill="#fff" stroke="${LN}"/>` +
  ["#ff9f43", "#4dabf7", V, "#ff6b8b", "#20c997"].map((c, i) => `<rect x="${46 + i * 14.5}" y="83.5" width="9" height="6" rx="2" fill="${c}"${i === hi ? ` stroke="${V}" stroke-width="0"` : ""}/>`).join("") + extra;
const W = (x, y, w, h, o = {}) => `<g${o.cls ? ` class="${o.cls}"` : ""}${o.op ? ` opacity="${o.op}"` : ""}><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4.5" fill="#fff" stroke="${o.stroke || LN}"${o.dash ? ' stroke-dasharray="3 3"' : ""}/>` +
  `<path d="M${x + 0.5} ${y + 8}h${w - 1}" stroke="${LN}"/><circle cx="${x + 5}" cy="${y + 4}" r="1.3" fill="#ff8a80"/><circle cx="${x + 9.5}" cy="${y + 4}" r="1.3" fill="#ffd166"/><circle cx="${x + 14}" cy="${y + 4}" r="1.3" fill="#7bd88f"/>` +
  (o.blank ? "" : `<rect x="${x + 6}" y="${y + 13}" width="${w * 0.55}" height="3" rx="1.5" fill="#e3dafc"/>` + (h > 26 ? `<rect x="${x + 6}" y="${y + 19}" width="${w * 0.75}" height="2.5" rx="1.25" fill="#efeafc"/><rect x="${x + 6}" y="${y + 24}" width="${w * 0.45}" height="2.5" rx="1.25" fill="#efeafc"/>` : "")) +
  (o.inner || "") + `</g>`;
const CUR = (x, y) => `<path class="cur" transform="translate(${x} ${y})" d="M0 0v11.5l3-2.6 2.2 4.6 2-0.9-2.2-4.5h4.1z" fill="#14121c" stroke="#fff" stroke-width="1.1" stroke-linejoin="round"/>`;
const AR = (d) => `<path class="ar" d="${d}" pathLength="1" fill="none" stroke="${V}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path class="ah" style="offset-path:path('${d}')" d="M-3.1-3.1L0 0l-3.1 3.1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const MOUSE = (x, y, hl, s = 1) => {
  const b = `<rect x="0" y="0" width="22" height="34" rx="11" fill="#fff" stroke="#c9bcf2" stroke-width="1.4"/><path d="M11 0.5v13M0.6 13.5h20.8" stroke="#e1d9fa" stroke-width="1.2"/>`;
  const h = { left: `<path d="M11 0.7A10.3 10.3 0 0 0 0.7 11v2.5H11z" fill="${VL}"/>`, right: `<path d="M11 0.7A10.3 10.3 0 0 1 21.3 11v2.5H11z" fill="${VL}"/>`,
    mid: `<rect x="9" y="4" width="4" height="7" rx="2" fill="${V}"/>`, side: `<rect x="-2.2" y="15" width="3.2" height="8" rx="1.4" fill="${V}"/>` }[hl] || "";
  const wheel = hl === "mid" ? "" : `<rect x="9.4" y="4.5" width="3.2" height="6" rx="1.6" fill="#cdbff5"/>`;
  return `<g class="mouse" transform="translate(${x} ${y}) scale(${s})">${b}${h}${wheel}</g>`;
};
const ZONE = (x, y, w, h) => `<rect class="zone" x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${VL}" stroke="${V}" stroke-width="1.2" stroke-dasharray="3 3"/>`;
const KEY = (x, y, t) => `<rect x="${x}" y="${y}" width="16" height="14" rx="3.5" fill="#fff" stroke="#c9bcf2"/><text x="${x + 8}" y="${y + 10.5}" text-anchor="middle" font-size="9" font-weight="700" fill="${V}" font-family="system-ui">${t}</text>`;

const ART = {
  side: MOUSE(22, 46, "side", 1.15) + W(62, 26, 82, 56) + AR("M128 62H84"),
  smooth: W(22, 22, 92, 66) + AR("M132 28c9 9-8 18 0 28s0 16 0 28"),
  reverse: MOUSE(69, 30, "mid", 1.1) + AR("M40 74V34") + AR("M122 34V74"),
  zoom: KEY(16, 70, "⌃") + W(40, 22, 104, 66, { blank: true, inner: `<circle class="pulse" cx="90" cy="54" r="15" fill="${FILL}" stroke="${V}" stroke-width="2.2"/><path d="M101 65l9 9" stroke="${V}" stroke-width="3" stroke-linecap="round"/><path d="M84 54h12M90 48v12" stroke="${V}" stroke-width="2.2" stroke-linecap="round"/>` }),
  tabs: W(14, 24, 106, 64, { inner: `<rect x="20" y="40" width="26" height="8" rx="2.5" fill="${FILL}" stroke="${LN}"/><rect x="50" y="40" width="26" height="8" rx="2.5" fill="${V}"/><rect x="80" y="40" width="26" height="8" rx="2.5" fill="${FILL}" stroke="${LN}"/>` }) + AR("M44 68H92") + MOUSE(128, 46, "right"),
  rdrag: W(14, 24, 106, 64) + AR("M100 66H36") + MOUSE(128, 46, "right"),
  auto: W(20, 20, 120, 70, { inner: `<circle cx="80" cy="56" r="10" fill="#fff" stroke="${V}" stroke-width="1.8"/><path d="M80 49.5l3 3.5h-6zM80 62.5l3-3.5h-6z" fill="${V}"/><circle cx="80" cy="56" r="1.6" fill="${V}"/>` }) + AR("M80 70V84"),
  edge: MB + W(34, 26, 104, 60) + `<rect x="8" y="18" width="5" height="78" fill="${V}" opacity=".3"/>` + AR("M14 56H46") + CUR(10, 46),
  peek: W(12, 24, 76, 64, { inner: `<rect x="18" y="58" width="34" height="3" rx="1.5" fill="${V}"/>` }) + W(66, 30, 82, 58, { cls: "pop", stroke: V, inner: `<path d="M72 80l14-14 10 9 8-6 14 11z" fill="${VL}"/><circle cx="130" cy="50" r="5" fill="#ffd166"/>` }) + CUR(44, 56),
  top: MB + W(30, 26, 100, 62) + `<circle class="pulse" cx="80" cy="13" r="6" fill="none" stroke="${V}" stroke-width="1.5"/>` + AR("M80 80V40") + CUR(78, 10),
  ql: `<g><path d="M22 34h16l7 7v27H22z" fill="#fff" stroke="#c9bcf2"/><path d="M38 34v7h7" fill="none" stroke="#c9bcf2"/><rect x="26" y="48" width="14" height="2.5" rx="1.2" fill="#e3dafc"/><rect x="26" y="54" width="11" height="2.5" rx="1.2" fill="#e3dafc"/></g>` + W(64, 20, 84, 70, { cls: "pop", stroke: V, blank: true, inner: `<path d="M70 84l20-22 13 12 10-8 29 18z" fill="${VL}"/><circle cx="130" cy="42" r="6" fill="#ffd166"/>` }) + CUR(34, 52),
  mission: MB + AR("M80 15V38") + W(12, 48, 40, 30, { op: 1 }) + W(60, 44, 40, 34) + W(108, 48, 40, 30),
  cc: MB + AR("M128 15V30") + `<g class="pop"><rect x="92" y="34" width="56" height="54" rx="8" fill="#fff" stroke="${V}"/><rect x="98" y="40" width="21" height="21" rx="6" fill="${V}"/><rect x="122" y="40" width="20" height="21" rx="6" fill="${VL}"/><rect x="98" y="65" width="44" height="8" rx="4" fill="${VL}"/><rect x="98" y="65" width="28" height="8" rx="4" fill="${V}" opacity=".7"/><rect x="98" y="77" width="44" height="6" rx="3" fill="${VL}"/></g>` + W(14, 30, 64, 52, { op: 0.6 }),
  nc: MB + AR("M30 15V26") + `<g class="pop"><rect x="14" y="30" width="76" height="20" rx="7" fill="#fff" stroke="${V}"/><rect x="19" y="35" width="10" height="10" rx="3" fill="${V}"/><rect x="33" y="36" width="34" height="3" rx="1.5" fill="#d3c8f4"/><rect x="33" y="42" width="48" height="2.5" rx="1.2" fill="#ece6fb"/><rect x="14" y="54" width="76" height="20" rx="7" fill="#fff" stroke="${LN}"/><rect x="19" y="59" width="10" height="10" rx="3" fill="#ff9f43"/><rect x="33" y="60" width="30" height="3" rx="1.5" fill="#d3c8f4"/></g>` + W(98, 34, 48, 50, { op: 0.6 }),
  home: W(-20, 22, 46, 44, { op: 0.8 }) + W(134, 30, 46, 44, { op: 0.8 }) + `<g><rect x="58" y="32" width="14" height="11" rx="2.5" fill="#4dabf7"/><rect x="86" y="32" width="14" height="11" rx="2.5" fill="#ff9f43"/><rect x="72" y="50" width="14" height="11" rx="2.5" fill="${V}"/></g>` + `<rect x="8" y="91" width="144" height="5" fill="${V}" opacity=".3"/>` + AR("M80 92V68"),
  vol: MB + `<path d="M64 46h7l9-7v26l-9-7h-7z" fill="${V}"/><path class="wave1" d="M86 45a10 10 0 0 1 0 14" fill="none" stroke="${V}" stroke-width="2.2" stroke-linecap="round"/><path class="wave2" d="M91 40a17 17 0 0 1 0 24" fill="none" stroke="${V}" stroke-width="2.2" stroke-linecap="round"/><rect x="52" y="74" width="56" height="5" rx="2.5" fill="${VL}"/><rect class="vbar" x="52" y="74" width="38" height="5" rx="2.5" fill="${V}"/>` + CUR(118, 10),
  shake: W(14, 26, 44, 34, { op: 0.35, dash: true }) + W(108, 52, 42, 34, { op: 0.35, dash: true }) + `<g class="shake">` + W(54, 30, 56, 46) + `</g><path d="M42.5 49.5L38 54l4.5 4.5M121.5 49.5L126 54l-4.5 4.5" fill="none" stroke="${V}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
  half: ZONE(12, 12, 66, 80) + W(66, 34, 64, 44) + AR("M68 56H36") + CUR(94, 36),
  full: ZONE(12, 12, 136, 80) + W(48, 44, 64, 40) + AR("M80 44V22") + CUR(76, 46),
  quarter: ZONE(12, 12, 66, 38) + W(70, 46, 64, 40) + AR("M72 48L40 28") + CUR(96, 48),
  mini: W(28, 16, 104, 50, { inner: `<rect x="70" y="19" width="20" height="2.5" rx="1.2" fill="#d3c8f4"/>` }) + AR("M80 62V78") + DOCK() + MOUSE(138, 22, "mid", 0.6) + CUR(86, 18),
  dhide: W(40, 18, 80, 50, { op: 0.35, dash: true }) + AR("M80 52V74") + DOCK(2, `<circle cx="80.5" cy="94.5" r="1.2" fill="${V}"/>`) + CUR(80, 86),
  dquit: DOCK(2) + `<g class="pop"><circle cx="86" cy="80" r="6" fill="#ff5f57"/><path d="M83.6 77.6l4.8 4.8M88.4 77.6l-4.8 4.8" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></g>` + MOUSE(68, 26, "mid", 0.9) + AR("M80 60V72"),
  dwin: W(26, 20, 52, 38, { op: 0.5 }) + W(54, 16, 52, 42, { stroke: V }) + W(82, 20, 52, 38, { op: 0.5 }) + AR("M60 68c10 6 30 6 40 0") + DOCK(2),
  dspace: `<g><rect x="20" y="22" width="52" height="40" rx="5" fill="#fff" stroke="${LN}"/><rect x="88" y="22" width="52" height="40" rx="5" fill="#fff" stroke="${V}"/><rect x="26" y="30" width="24" height="16" rx="3" fill="#efeafc"/><rect x="94" y="30" width="30" height="20" rx="3" fill="${VL}"/></g>` + AR("M60 70H100") + DOCK(),
};

function setupGallery() {
  const grid = $("[data-gallery]");
  if (!grid) return;
  grid.innerHTML = GESTURES.map(([id, g, r], i) => `<li class="gc" style="--i:${i}">
    <svg viewBox="0 0 160 104" aria-hidden="true"><defs><clipPath id="sc${i}"><rect x="8" y="8" width="144" height="88" rx="9"/></clipPath></defs>
      <rect x="8" y="8" width="144" height="88" rx="9" fill="#fff"/><g clip-path="url(#sc${i})">${ART[id]}</g><rect x="8.5" y="8.5" width="143" height="87" rx="8.5" fill="none" stroke="#e4dcf8"/></svg>
    <b>${g}</b><span>${r}</span></li>`).join("");
  const io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { io.disconnect(); grid.classList.add("shown"); } }, { rootMargin: "0px 0px -20% 0px" });
  io.observe(grid);
  /* a class, not :hover, so an arrow that has set off always finishes, even when the pointer has already left */
  grid.addEventListener("pointerover", (e) => { const c = e.target.closest(".gc"); if (c && $(".ah", c) && e.pointerType === "mouse" && !c.contains(e.relatedTarget)) c.classList.add("play"); });
  grid.addEventListener("animationend", (e) => { if (e.animationName === "relead") e.target.closest(".gc").classList.remove("play"); });
}

/* ======================= The page itself can be swiped back ======================= */
function setupPageEdge() {
  if (coarse) return;
  const b = $("[data-page-bubble]"), t = $("[data-page-toast]");
  const NAMES = new Map([[".hero", "the top"], ["#features", "Features"], ["#all", "All gestures"], ["#buy", "Pricing"], ["#faq", "Questions"]]);
  const ZONE = 14, TRIGGER = 90, SIZE = 54;
  let s = null, tt;
  const toast = (m) => { t.textContent = m; t.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 1600); };
  const place = (x, y, sc, o) => { b.style.transform = `translate(${x}px, ${y - SIZE / 2}px) scale(${sc})`; b.style.opacity = o; };
  addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    if (s) {
      const dx = Math.max(0, e.clientX - s.x), p = dx / TRIGGER;
      const travel = -SIZE + (SIZE + 18) * Math.min(p < 1 ? p : 1 + Math.log(p) * 0.2, 1.3);
      place(travel, s.y, 0.72 + 0.28 * Math.min(p, 1), Math.min(1, 0.5 + p));
      const armed = p >= 1;
      if (armed !== s.armed) { s.armed = armed; b.classList.toggle("armed", armed); }
      return;
    }
    if (e.clientX <= ZONE) { b.style.transition = "transform .25s var(--ease), opacity .2s"; place(-SIZE + 14, e.clientY, 0.7, 0.85); }
    else if (b.style.opacity !== "0") { b.style.transition = "transform .25s var(--ease), opacity .2s"; b.style.opacity = 0; }
  });
  addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0 || e.clientX > ZONE) return;
    e.preventDefault();
    s = { x: e.clientX, y: e.clientY, armed: false };
    b.style.transition = "none";
  });
  addEventListener("pointerup", () => {
    if (!s) return;
    const armed = s.armed; s = null;
    b.style.transition = "transform .3s var(--ease), opacity .25s"; b.style.opacity = 0; b.classList.remove("armed");
    if (!armed) return;
    const tops = [...NAMES.keys()].map((sel) => [sel, $(sel)]).filter(([, el]) => el).map(([sel, el]) => [sel, el.getBoundingClientRect().top + scrollY]);
    const prev = tops.filter(([, top]) => top < scrollY - 40).pop();
    if (!prev) { toast("You're already at the top"); return; }
    scrollTo({ top: prev[0] === ".hero" ? 0 : prev[1] - 64, behavior: reduceMotion ? "auto" : "smooth" });
    toast(`Back to ${NAMES.get(prev[0])}`);
  });
}

/* ======================= Checkout (Kelviq) ======================= */
function setupCheckout() {
  // Works on the home page (#buy) and the install page (#key).
  const box = $("#buy") || $("#key");
  const note = $("[data-buy-note]"), noteText = note.textContent;
  const say = (msg) => { note.textContent = msg; note.hidden = !msg; };
  const toPricing = () => box.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
  // Kelviq's checkout downloads ~0.5 MB of its own files the first time (about 5 s).
  // Once the page is idle, load Kelviq's checkout app in a hidden frame so those files are
  // cached when Buy is clicked. The frame points at a dummy checkout address, so it creates
  // no checkout session in Kelviq; it's removed as soon as it has loaded.
  let warm = null;
  const unwarm = () => { if (warm) { warm.remove(); warm = null; } };
  const warmUp = () => {
    if (!CONFIG.checkoutUrl || navigator.connection?.saveData) return;
    warm = document.createElement("iframe");
    warm.src = "https://www.kelviq.com/checkout/warmup/";
    warm.title = "";
    warm.tabIndex = -1;
    warm.setAttribute("aria-hidden", "true");
    warm.style.cssText = "position:absolute;width:1px;height:1px;left:-9999px;top:0;border:0;opacity:0;pointer-events:none";
    warm.addEventListener("load", () => setTimeout(unwarm, 4000));
    document.body.appendChild(warm);
  };
  const whenIdle = () => (window.requestIdleCallback ? requestIdleCallback(warmUp, { timeout: 4000 }) : setTimeout(warmUp, 1500));
  if (document.readyState === "complete") setTimeout(whenIdle, 800);
  else addEventListener("load", () => setTimeout(whenIdle, 800), { once: true });
  $$("[data-buy]").forEach((btn) => btn.addEventListener("click", (e) => {
    e.preventDefault();
    unwarm();
    track("begin_checkout", { currency: "USD", value: 6.99, items: [{ item_id: "gesto", item_name: "Gesto", price: 6.99, quantity: 1 }] });
    if (!CONFIG.checkoutUrl) { toPricing(); say("Checkout opens at launch. Check back soon."); return; }
    // No script (blocked or offline)? Fall back to Kelviq's hosted checkout page.
    if (!window.Kelviq) { location.href = CONFIG.checkoutUrl; return; }
    Kelviq.open({
      url: CONFIG.checkoutUrl,
      theme: "light",
      size: "md",
      title: "Buy Gesto",
      onSuccess: (order) => {
        track("purchase", { currency: "USD", value: 6.99, transaction_id: (order && (order.id || order.order_id)) || "kelviq-" + Date.now(), items: [{ item_id: "gesto", item_name: "Gesto", price: 6.99, quantity: 1 }] });
        toPricing();
        say(`Thank you${order && order.email ? ", " + order.email : ""}! Your license key is on its way to your email. Paste it into Gesto to turn every gesture on.`);
        box.classList.add("paid");
      },
      onError: () => say("Checkout couldn't load. Please try again in a moment."),
      onClose: () => { if (!box.classList.contains("paid")) say(noteText); },
    });
  }));
}

/* ======================= Clean URLs ======================= */
// Sections live at /features, /gestures, /pricing and /faq instead of #names.
// A visit straight to /pricing lands on a tiny page in pricing/ that sends it to /?to=pricing;
// the home page then puts /pricing back in the address bar and scrolls there.
const ROUTES = { features: "#features", gestures: "#all", pricing: "#buy", faq: "#faq" };
const routeOf = (path) => path.replace(/^\/+|\/+$/g, "");
function setupRoutes(home) {
  const smooth = () => (reduceMotion ? "auto" : "smooth");
  const go = (name, anim) => {
    const el = ROUTES[name] && $(ROUTES[name]);
    if (el) el.scrollIntoView({ behavior: anim ? smooth() : "auto" });
    else scrollTo({ top: 0, behavior: anim ? smooth() : "auto" });
  };
  if (home) {
    const q = new URLSearchParams(location.search), hash = "#" + location.hash.slice(1);
    let name = q.get("to") || Object.keys(ROUTES).find((k) => ROUTES[k] === hash) || routeOf(location.pathname);
    if (!ROUTES[name]) name = "";
    q.delete("to");
    const rest = q.toString();
    history.replaceState(null, "", "/" + name + (rest ? "?" + rest : ""));
    if (name) { history.scrollRestoration = "manual"; requestAnimationFrame(() => go(name, false)); }
    addEventListener("popstate", () => go(routeOf(location.pathname), true));
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target) return;
    const raw = a.getAttribute("href");
    // In-page jumps (Skip to content, the key box): scroll without putting # in the address bar.
    if (raw.startsWith("#")) {
      const el = raw.length > 1 && $(raw);
      if (!el) return;
      e.preventDefault();
      el.scrollIntoView({ behavior: smooth() });
      if (a.classList.contains("skip")) { el.setAttribute("tabindex", "-1"); el.focus({ preventScroll: true }); }
      return;
    }
    const url = new URL(a.href);
    if (url.origin !== location.origin) return;
    const name = routeOf(url.pathname);
    if (name !== "" && !ROUTES[name]) return; // other pages, the download
    e.preventDefault();
    if (home) {
      if (routeOf(location.pathname) !== name || location.search) history.pushState(null, "", "/" + name);
      go(name, true);
    } else location.href = name ? "/?to=" + name : "/";
  });
}

/* ======================= Basics ======================= */
function setupBasics() {
  const [whole, cents = "00"] = CONFIG.price.replace(/[^0-9.]/g, "").split(".");
  $$("[data-price]").forEach((el) => (el.textContent = CONFIG.price));
  $$("[data-price-whole]").forEach((el) => (el.textContent = whole));
  $$("[data-price-cents]").forEach((el) => (el.textContent = "." + cents));
  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
  setupCheckout();
  $$("[data-download]").forEach((a) => { a.href = CONFIG.downloadUrl; a.addEventListener("click", () => track("download_gesto", { page: location.pathname })); });
  if (CONFIG.supportEmail) { $$("[data-contact]").forEach((el) => (el.hidden = false)); $$("[data-contact-link]").forEach((a) => (a.href = "mailto:" + CONFIG.supportEmail)); }
  // The app's "Buy Gesto…" opens install.html?buy: open checkout right away.
  if (new URLSearchParams(location.search).has("buy")) setTimeout(() => $("[data-buy]").click(), 600);
  const nav = $(".nav");
  // Phone menu: the button opens the links; a tap on a link, outside, or Esc closes it.
  const menu = $("[data-menu]");
  const openMenu = (on) => { nav.classList.toggle("open", on); menu.setAttribute("aria-expanded", on); };
  menu.addEventListener("click", (e) => { e.stopPropagation(); openMenu(!nav.classList.contains("open")); });
  $$(".nav-links a").forEach((a) => a.addEventListener("click", () => openMenu(false)));
  document.addEventListener("click", (e) => { if (!nav.contains(e.target)) openMenu(false); });
  addEventListener("keydown", (e) => { if (e.key === "Escape") openMenu(false); });
  const onScroll = () => nav.classList.toggle("scrolled", scrollY > 4);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 });
  $$(".card, .promises > div").forEach((el) => io.observe(el));
}

if (document.body.classList.contains("install")) {
  setupRoutes(false);
  setupBasics();          // the install page: prices, download link, checkout
} else {
  setupRoutes(true);
  setupGallery();
  setupBasics();
  setupHero();
  setupCards();
  setupPageEdge();
}
