/* Gesto website: the hero. A whole Mac desktop built in HTML (1440 × 900), scaled to fit.
   A pointer acts out four gestures on it, one after another. Nothing here is a recording. */

(() => {
const DESK_W = 1440, DESK_H = 900;

const svg = (vb, body, cls = "") => `<svg class="${cls}" viewBox="${vb}" aria-hidden="true">${body}</svg>`;
const ICON = {
  apple: svg("0 0 14 17", `<path d="M11.6 9c0-2 1.6-2.9 1.7-3a3.7 3.7 0 0 0-2.9-1.6c-1.2-.1-2.4.7-3 .7s-1.6-.7-2.6-.7A3.9 3.9 0 0 0 1.5 6.4c-1.4 2.4-.4 6 1 8 .7.9 1.4 2 2.5 2 1 0 1.4-.7 2.6-.7s1.6.7 2.6.6c1.1 0 1.8-1 2.4-2a8 8 0 0 0 1.1-2.3A3.4 3.4 0 0 1 11.6 9ZM9.7 3.1A3.5 3.5 0 0 0 10.5.5 3.6 3.6 0 0 0 8.2 1.7a3.3 3.3 0 0 0-.8 2.5 3 3 0 0 0 2.3-1.1Z" fill="currentColor"/>`),
  hand: svg("0 0 24 24", `<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11m0-1.5a1.5 1.5 0 0 1 3 0V11m0-.5a1.5 1.5 0 0 1 3 0v4.5a6 6 0 0 1-6 6h-.6a6 6 0 0 1-4.6-2.2L4.4 16a1.5 1.5 0 0 1 2.3-1.9L8 15.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`),
  battery: svg("0 0 28 14", `<rect x="1" y="1.5" width="23" height="11" rx="3.2" fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width="1.2"/><rect x="3" y="3.5" width="15" height="7" rx="1.6" fill="currentColor"/><path d="M25.8 5.5v3" stroke="currentColor" stroke-opacity=".45" stroke-width="1.6" stroke-linecap="round"/>`),
  wifi: svg("0 0 20 15", `<path d="M10 13.2l2.1-2.4a3 3 0 0 0-4.2 0zM4.6 7.6a7.6 7.6 0 0 1 10.8 0l-1.6 1.8a5.2 5.2 0 0 0-7.6 0zM1.2 4.1a12.4 12.4 0 0 1 17.6 0l-1.6 1.8a10 10 0 0 0-14.4 0z" fill="currentColor"/>`),
  search: svg("0 0 16 16", `<circle cx="6.8" cy="6.8" r="4.8" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M10.4 10.4l4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>`),
  cc: svg("0 0 18 16", `<rect x="1" y="1.5" width="16" height="5.5" rx="2.75" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="13.8" cy="4.25" r="1.6" fill="currentColor"/><rect x="1" y="9" width="16" height="5.5" rx="2.75" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="4.2" cy="11.75" r="1.6" fill="currentColor"/>`),
  sidebar: svg("0 0 20 16", `<rect x="1.5" y="1.5" width="17" height="13" rx="3" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M7.5 2v12" stroke="currentColor" stroke-width="1.5"/>`),
  back: svg("0 0 12 18", `<path d="M9 2.5 3 9l6 6.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`),
  fwd: svg("0 0 12 18", `<path d="m3 2.5 6 6.5-6 6.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`),
  share: svg("0 0 16 20", `<path d="M8 12.5V2M4.5 5.5 8 2l3.5 3.5M5 8.5H3.5a1.5 1.5 0 0 0-1.5 1.5v7a1.5 1.5 0 0 0 1.5 1.5h9a1.5 1.5 0 0 0 1.5-1.5v-7a1.5 1.5 0 0 0-1.5-1.5H11" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`),
  plus: svg("0 0 16 16", `<path d="M8 2v12M2 8h12" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>`),
  tabs: svg("0 0 18 18", `<rect x="1.5" y="4.5" width="12" height="12" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M5 1.5h8.5a3 3 0 0 1 3 3V13" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>`),
  lock: svg("0 0 10 13", `<rect x="1" y="5.5" width="8" height="6.5" rx="1.6" fill="currentColor"/><path d="M2.8 5.5V4a2.2 2.2 0 0 1 4.4 0v1.5" fill="none" stroke="currentColor" stroke-width="1.4"/>`),
  compose: svg("0 0 18 18", `<path d="M8 3H4.5A1.5 1.5 0 0 0 3 4.5v9A1.5 1.5 0 0 0 4.5 15h9a1.5 1.5 0 0 0 1.5-1.5V10M7 11l.5-2.5L14 2l2 2-6.5 6.5z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>`),
  folder: svg("0 0 64 52", `<path d="M4 8a4 4 0 0 1 4-4h15l5 5h28a4 4 0 0 1 4 4v3H4z" fill="#3f9cf0"/><rect x="4" y="13" width="56" height="35" rx="4" fill="#5db4fa"/><rect x="4" y="13" width="56" height="2" fill="#8ccbff" opacity=".7"/>`),
  doc: svg("0 0 48 60", `<path d="M6 2h26l12 12v42a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" fill="#fff" stroke="#d6d6dc"/><path d="M32 2v10a2 2 0 0 0 2 2h10" fill="#eef0f4" stroke="#d6d6dc"/><path d="M11 26h26M11 32h26M11 38h20M11 44h24" stroke="#c9ccd6" stroke-width="2" stroke-linecap="round"/>`),
};

/* Dock icons, drawn here so no real app icon or brand is copied. */
const tile = (bg, body) => svg("0 0 64 64", `<rect x="2" y="2" width="60" height="60" rx="14" fill="${bg[0]}"/><rect x="2" y="32" width="60" height="30" rx="14" fill="${bg[1]}" opacity=".55"/>${body}`);
const DOCK = [
  ["finder", tile(["#7cc7ff", "#2d8cf0"], `<path d="M32 2v60" stroke="#fff" stroke-opacity=".5" stroke-width="2"/><path d="M2 16a14 14 0 0 1 14-14h16v60H16A14 14 0 0 1 2 48z" fill="#e8f3ff"/><path d="M22 22v6M42 22v6" stroke="#1d3c66" stroke-width="3" stroke-linecap="round"/><path d="M18 42c8 7 20 7 28 0" fill="none" stroke="#1d3c66" stroke-width="3" stroke-linecap="round"/>`)],
  ["safari", tile(["#ffffff", "#e9edf3"], `<circle cx="32" cy="32" r="23" fill="#2f8af5"/><circle cx="32" cy="32" r="20" fill="#4aa6ff"/><path d="M32 32 44 20 35 35z" fill="#ff4b4b"/><path d="M32 32 20 44l9-15z" fill="#fff"/>`)],
  ["mail", tile(["#5ab4ff", "#1f7ae8"], `<rect x="13" y="20" width="38" height="25" rx="3" fill="#fff"/><path d="m14 22 18 13 18-13" fill="none" stroke="#1f7ae8" stroke-width="2.4" stroke-linejoin="round"/>`)],
  ["notes", tile(["#ffffff", "#f3f1ea"], `<rect x="2" y="2" width="60" height="16" rx="14" fill="#ffd54a"/><rect x="2" y="12" width="60" height="6" fill="#ffd54a"/><path d="M12 30h40M12 39h40M12 48h28" stroke="#d9d6cc" stroke-width="2"/>`)],
  ["photos", tile(["#ffffff", "#f1f1f4"], [["#ff9f1c", 0], ["#ffd23f", 45], ["#7bd88f", 90], ["#34c3eb", 135], ["#4a6cf7", 180], ["#a46cf7", 225], ["#f75c8f", 270], ["#ff6b3d", 315]].map(([c, a]) => `<ellipse cx="32" cy="20" rx="6.5" ry="11" fill="${c}" opacity=".85" transform="rotate(${a} 32 32)"/>`).join(""))],
  ["music", tile(["#ff6b81", "#f0284a"], `<path d="M27 42V20l16-4v22" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><circle cx="23" cy="42" r="5" fill="#fff"/><circle cx="39" cy="38" r="5" fill="#fff"/>`)],
  ["cal", tile(["#ffffff", "#f3f3f5"], `<text x="32" y="22" text-anchor="middle" font-size="10" font-weight="700" fill="#f0284a" font-family="-apple-system,system-ui">MON</text><text x="32" y="50" text-anchor="middle" font-size="27" font-weight="400" fill="#222" font-family="-apple-system,system-ui">14</text>`)],
  ["settings", tile(["#a9b0bb", "#6f7682"], `<circle cx="32" cy="32" r="17" fill="none" stroke="#e9ecf1" stroke-width="7" stroke-dasharray="4.6 3.3"/><circle cx="32" cy="32" r="12" fill="#5d636d"/><circle cx="32" cy="32" r="5" fill="#c9ced6"/>`)],
  ["sep"],
  ["trash", svg("0 0 64 64", `<path d="M15 16h34l-3 42a3 3 0 0 1-3 3H21a3 3 0 0 1-3-3z" fill="rgba(255,255,255,.55)" stroke="rgba(255,255,255,.9)" stroke-width="1.5"/><path d="M24 24v30M32 24v30M40 24v30" stroke="rgba(120,120,140,.45)" stroke-width="1.5"/><rect x="12" y="12" width="40" height="5" rx="2.5" fill="rgba(255,255,255,.75)"/>`)],
];

const pic = (p) => `<div class="dm-pic">${art(p)}</div>`;
const SITE_HEAD = `<header class="dm-site"><b>Field Notes</b><nav>Trails<span>Cities</span><span>About</span></nav></header>`;
const LIST = () => `<div class="dm-page dm-list" data-list>${SITE_HEAD}
  <h2>Small trips, written slowly.</h2>
  <article><div><em class="o">Mornings</em><h3><u data-peek>Mirror Lake at first light</u></h3><p>Get there before seven. The water is perfectly still, and for twenty minutes it's all yours.</p><small>6 min read</small></div>${pic(LAKE)}</article>
  <article><div><em class="g">Trails</em><h3><u>The Old Ridge Loop, taken slowly</u></h3><p>It starts behind the library, climbs for an hour through pines, and ends at a bench above the valley.</p><small>9 min read</small></div>${pic(RIDGE)}</article>
</div>`;
const POST = (p, kick, cls, title, text) => `<div class="dm-page dm-post">${SITE_HEAD}
  <em class="${cls}">${kick}</em><h1>${title}</h1>${pic(p)}<p>${text}</p><p>Bring water and take your time. The best part is the last ten minutes, when the trees open up and the whole valley is below you.</p>
</div>`;
const RIDGE_POST = () => POST(RIDGE, "Trails", "g", "The Old Ridge Loop, taken slowly", "It starts behind the library, climbs for an hour through pines, and ends at a bench with the whole valley below.");
const LAKE_POST = () => POST(LAKE, "Mornings", "o", "Mirror Lake at first light", "Get there before seven. The water is perfectly still, and for twenty minutes it's all yours. Start at the Old Ridge Loop car park.");

const DESK_HTML = () => `
<div class="dm-desk" data-desk><div class="dm-cam" data-cam>
  <div class="dm-wall"></div>

  <div class="dm-win dm-notes" data-win="notes">
    <div class="dm-side"><span class="dm-lights"><i></i><i></i><i></i></span><h6>iCloud</h6><p class="on">All iCloud<span>4</span></p><p>Notes<span>3</span></p><p>Trips<span>1</span></p></div>
    <div class="dm-nlist"><div class="dm-ntb">${ICON.compose}</div><h5>Today</h5>
      <p class="on"><b>Weekend</b><span>9:12 AM&nbsp; Mirror Lake at sunrise</span></p><p><b>Groceries</b><span>8:40 AM&nbsp; Oat milk, coffee</span></p><h5>Yesterday</h5><p><b>Books to read</b><span>Mon&nbsp; The Overstory</span></p></div>
    <div class="dm-nbody"><small>December 14 at 9:12 AM</small><h4>Weekend</h4><p>Mirror Lake at sunrise, then the Old Ridge Loop.</p><p>☐ Pack the thermos<br>☐ Charge the camera<br>☐ Leave by 6:15</p></div>
  </div>

  <div class="dm-win dm-finder" data-win="finder">
    <div class="dm-side"><span class="dm-lights"><i></i><i></i><i></i></span><h6>Favorites</h6><p>Recents</p><p>Applications</p><p class="on">Desktop</p><p>Documents</p><p>Downloads</p></div>
    <div class="dm-fmain"><div class="dm-ftb">${ICON.back}${ICON.fwd}<b>Desktop</b></div>
      <div class="dm-fgrid"><figure>${ICON.folder}<figcaption>Trips</figcaption></figure><figure>${ICON.folder}<figcaption>Photos</figcaption></figure><figure>${ICON.doc}<figcaption>Route.pdf</figcaption></figure><figure>${ICON.folder}<figcaption>Work</figcaption></figure><figure>${ICON.doc}<figcaption>Packing.txt</figcaption></figure><figure>${ICON.folder}<figcaption>Archive</figcaption></figure></div>
    </div>
  </div>

  <div class="dm-win dm-safari" data-win="safari">
    <div class="dm-tb" data-title>
      <span class="dm-lights"><i></i><i></i><i></i></span><span class="dm-ic">${ICON.sidebar}</span>
      <span class="dm-ic dm-arrows"><i data-back>${ICON.back}</i><i>${ICON.fwd}</i></span>
      <div class="dm-url">${ICON.lock}<span>fieldnotes.blog</span></div>
      <span class="dm-ic">${ICON.share}</span><span class="dm-ic">${ICON.plus}</span><span class="dm-ic">${ICON.tabs}</span>
    </div>
    <div class="dm-view"><div class="dm-pages" data-pages>${LIST()}${RIDGE_POST()}</div></div>
  </div>

  <div class="dm-zone" data-zone></div>

  <div class="dm-peek" data-peek-win>
    <div class="dm-ptb"><div><b>Mirror Lake at first light</b><span>fieldnotes.blog</span></div><i>Open in Safari</i></div>
    <div class="dm-pv">${LAKE_POST()}</div>
  </div>

  <div class="dm-mc" data-mc><div class="dm-spaces"><span class="on">Desktop 1</span><span>Desktop 2</span><b>+</b></div></div>

  <div class="dm-menubar" data-menubar>
    <span class="dm-apple">${ICON.apple}</span><b data-app>Safari</b><span>File</span><span>Edit</span><span>View</span><span>History</span><span>Bookmarks</span><span>Window</span><span>Help</span>
    <span class="dm-status"><span class="dm-gesto">${ICON.hand}</span>${ICON.battery}${ICON.wifi}${ICON.search}${ICON.cc}<span>Mon Dec 14&nbsp;&nbsp;9:41 AM</span></span>
  </div>

  <div class="dm-dock" data-dock>${DOCK.map(([n, s]) => n === "sep" ? `<b></b>` : `<span class="dm-app dm-${n}">${s}${["finder", "safari", "notes"].includes(n) ? "<i></i>" : ""}</span>`).join("")}</div>

  <div class="dm-bubble" data-bubble>${ICON.back}</div>
  <div class="dm-pull" data-pull></div>
  <svg class="dm-cursor" data-cursor viewBox="0 0 22 30" aria-hidden="true"><path d="M2 2v22.5l5.6-5.3 3.6 8.4 3.6-1.5-3.5-8.3h7.9z" fill="#111" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>
</div></div>`;

/* The windows' resting places, in desktop pixels. */
const HOME = {
  notes: { left: 70, top: 168, width: 600, height: 470 },
  finder: { left: 900, top: 120, width: 480, height: 380 },
  safari: { left: 300, top: 76, width: 900, height: 640 },
};

function makeMac(host) {
  host.innerHTML = DESK_HTML();
  const q = (s) => host.querySelector(s);
  const desk = q("[data-desk]"), cam = q("[data-cam]"), cursor = q("[data-cursor]");
  const win = { notes: q("[data-win=notes]"), finder: q("[data-win=finder]"), safari: q("[data-win=safari]") };
  const pages = q("[data-pages]"), list = q("[data-list]"), zone = q("[data-zone]"), peekWin = q("[data-peek-win]");
  const mc = q("[data-mc]"), bubble = q("[data-bubble]"), pull = q("[data-pull]"), link = q("[data-peek]");

  // Fit the 1440 × 900 desktop into the frame, whatever its size.
  const fit = () => desk.style.setProperty("--s", host.clientWidth / DESK_W);
  new ResizeObserver(fit).observe(host); fit();

  let token = 0;
  const wait = (ms) => { const t = token; return new Promise((ok, no) => setTimeout(() => (t === token ? ok() : no("stop")), ms)); };
  const ease = "cubic-bezier(.45,0,.2,1)";
  let pos = { x: 1100, y: 600 };

  function point(x, y, ms = 700) {
    cursor.style.transition = ms ? `transform ${ms}ms ${ease}` : "none";
    cursor.style.transform = `translate(${x}px, ${y}px)`;
    pos = { x, y };
    return wait(ms);
  }
  const press = (on) => cursor.classList.toggle("down", on);
  /* Camera: zoom in on a point, staying inside the desktop. z = 1 shows everything. */
  function camera(x, y, z, ms = 900) {
    const vw = DESK_W / z, vh = DESK_H / z;
    const l = Math.min(Math.max(x - vw / 2, 0), DESK_W - vw), t = Math.min(Math.max(y - vh / 2, 0), DESK_H - vh);
    cam.style.transition = ms ? `transform ${ms}ms ${ease}` : "none";
    cam.style.transform = `scale(${z}) translate(${-l}px, ${-t}px)`;
  }
  function place(name, r, ms = 0, curve = ease) {
    const el = win[name];
    el.style.transition = ms ? ["left", "top", "width", "height"].map((p) => `${p} ${ms}ms ${curve}`).join(",") : "none";
    Object.entries(r).forEach(([k, v]) => (el.style[k] = v + "px"));
  }
  const rect = (name) => ["left", "top", "width", "height"].reduce((o, k) => ((o[k] = parseFloat(win[name].style[k])), o), {});
  // Where an element sits, in desktop pixels (undoing the scale and camera).
  function spot(el) {
    const r = el.getBoundingClientRect(), d = cam.getBoundingClientRect(), k = d.width / DESK_W;
    return { x: (r.left + r.width / 2 - d.left) / k, y: (r.top + r.height / 2 - d.top) / k };
  }

  function reset() {
    Object.keys(win).forEach((n) => { place(n, HOME[n]); win[n].style.transform = ""; });
    win.notes.style.zIndex = 1; win.finder.style.zIndex = 2; win.safari.style.zIndex = 4;
    show("list");
    host.classList.remove("mc-on", "peek-on", "zone-on", "armed");
    zone.style.cssText = ""; bubble.style.cssText = ""; pull.style.cssText = ""; link.classList.remove("held");
    press(false); camera(0, 0, 1, 0); point(1100, 600, 0);
    void host.offsetWidth;
  }

  /* Show a Safari page: "list" or "post". Going back slides like Safari does. */
  function show(page, dir = 0) {
    const [a, b] = [list, list.nextElementSibling];
    if (!dir) { pages.dataset.at = page; a.style.transition = b.style.transition = "none"; a.style.transform = page === "list" ? "" : "translateX(-30%)"; b.style.transform = page === "post" ? "" : "translateX(100%)"; return; }
    a.style.transition = b.style.transition = `transform 520ms cubic-bezier(.2,.8,.2,1)`;
    pages.dataset.at = page;
    a.style.transform = page === "list" ? "" : "translateX(-30%)";
    b.style.transform = page === "post" ? "" : "translateX(100%)";
  }

  const RUN = {
    /* Swipe from the left edge: the back bubble follows, Safari goes back. */
    async edge() {
      show("post"); place("safari", { left: 0, top: 33, width: 1080, height: 780 });
      await wait(500);
      camera(300, 430, 1.45, 1100);
      await point(180, 430, 1100);
      await point(3, 430, 700);
      press(true); await wait(150);
      bubble.style.transition = "transform 650ms cubic-bezier(.2,.8,.2,1), background .2s, color .2s";
      host.classList.add("bubble-on");
      bubble.style.transform = "translate(96px, 0) scale(1)";
      await point(150, 430, 650);
      host.classList.add("armed"); await wait(350);
      press(false);
      bubble.style.transform = "translate(0, 0) scale(.6)"; host.classList.remove("bubble-on", "armed");
      show("list", -1);
      await wait(900);
      camera(0, 0, 1, 1000); await point(560, 560, 1000);
    },

    /* Hold a link: a preview opens. Let go: it closes. */
    async peek() {
      await wait(300);
      const l = spot(link);
      camera(l.x + 300, l.y + 150, 1.3, 1100);
      await point(l.x + 30, l.y + 4, 1100);
      press(true); link.classList.add("held");
      await wait(650);
      peekWin.style.left = l.x + 70 + "px"; peekWin.style.top = l.y - 40 + "px";
      host.classList.add("peek-on");
      await wait(2200);
      host.classList.remove("peek-on"); press(false); link.classList.remove("held");
      await wait(500);
      camera(0, 0, 1, 900); await point(l.x + 140, l.y + 160, 900);
    },

    /* Drag a window to the left edge: it fills the left half. */
    async half() {
      const r = rect("safari"), grabX = r.left + 450, grabY = r.top + 26;
      await wait(250);
      await point(grabX, grabY, 900);
      press(true); await wait(200);
      const dx = 4 - grabX, dy = 420 - grabY;
      place("safari", { ...r, left: r.left + dx, top: r.top + dy }, 1000);
      await point(4, 420, 1000);
      zone.style.cssText = "left:8px;top:38px;width:712px;height:770px";
      host.classList.add("zone-on");
      await wait(600);
      press(false); host.classList.remove("zone-on");
      place("safari", { left: 0, top: 33, width: 720, height: 780 }, 420, "cubic-bezier(.2,.9,.25,1.05)");
      await wait(500);
      await point(360, 460, 700);
      await wait(1100);
    },

    /* Pull down the middle of the menu bar: Mission Control shows every window. */
    async cc() {
      await wait(250);
      await point(720, 8, 1000);
      press(true); await wait(150);
      pull.style.transition = "none"; pull.style.transform = "translate(720px, 0)"; host.classList.add("pull-on");
      await point(720, 150, 600);
      press(false); host.classList.remove("pull-on");
      host.classList.add("mc-on");
      const T = { notes: "translate(-40px, 110px) scale(.6)", finder: "translate(10px, 250px) scale(.66)", safari: "translate(40px, 30px) scale(.62)" };
      Object.entries(T).forEach(([n, t]) => { win[n].style.transition = "transform 600ms cubic-bezier(.2,.8,.2,1)"; win[n].style.transform = t; });
      await wait(900);
      await point(760, 360, 800);
      await wait(700);
      press(true); await wait(120); press(false);
      host.classList.remove("mc-on");
      Object.keys(T).forEach((n) => (win[n].style.transform = ""));
      await wait(900);
    },
  };

  reset();
  async function once(id) { reset(); await RUN[id](); await wait(500); }
  function stop() { token++; }
  return { once, stop, reset, camera, point };
}

/* The hero screen plays four gestures in turn; the chips below show which one. */
window.setupHero = function setupHero() {
  const host = $("[data-scene=hero]");
  if (!host) return;
  host.classList.add("dm");
  const mac = (host.mac = makeMac(host)), chips = $$("[data-chips] .chip");
  const DUR = { edge: 6900, peek: 6300, half: 6400, cc: 6500 };
  let i = 0, on = false, token = 0;
  function mark(k) {
    chips.forEach((c, j) => {
      c.classList.remove("on"); c.setAttribute("aria-pressed", j === k);
      if (j === k) { c.style.setProperty("--dur", DUR[c.dataset.id] + "ms"); void c.offsetWidth; c.classList.add("on"); }
    });
  }
  async function loop() {
    const t = ++token;
    while (on && t === token) {
      mark(i);
      try { await mac.once(chips[i].dataset.id); } catch (e) { if (e !== "stop") console.error(e); return; }
      i = (i + 1) % chips.length;
    }
  }
  const stopAll = () => { token++; mac.stop(); };
  chips.forEach((c, j) => c.addEventListener("click", () => { stopAll(); i = j; if (on) setTimeout(loop, 0); else mark(j); }));
  if (reduceMotion) { mark(0); return; }
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !on) { on = true; loop(); }
    else if (!e.isIntersecting && on) { on = false; stopAll(); }
  }, { threshold: 0.3 }).observe(host);
}

})();
