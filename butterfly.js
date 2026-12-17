/* A glass butterfly, drawn live with the browser's own 3D (no library, no image).
   Four thin wings hinge on a small body. Each is clear in the middle and catches light at its rim, with fine lines
   that follow the wing's edge and a soft film of colour that shifts as the wing turns.
   It rests at the end of the title, flies off a different way on each visit, and then takes itself off the page. */
(() => {
  "use strict";
  const VS = `
    attribute vec2 a; attribute vec2 b;              /* a: flat place on the wing, b: along the edge, out from the hinge */
    uniform vec2 uC, uR; uniform float uS, uFlap, uLag, uSide, uBody; uniform mat3 uM;
    varying vec3 vN, vP; varying vec2 vB, vA;
    vec3 wing(vec2 p) {
      if (uBody > .5) return vec3(p, 0.);
      float r = length(p), th = uFlap - uLag * r * r;                 /* the tips follow a little late, so the wing bends */
      float z = .10 * sin(p.x * 2.6) * (1. - .3 * p.y) - .05 * p.y * p.y;
      return vec3(uSide * (p.x * cos(th) - z * sin(th)), p.y, p.x * sin(th) + z * cos(th));
    }
    void main() {
      vec3 p = wing(a), dx = wing(a + vec2(.01, 0.)) - p, dy = wing(a + vec2(0., .01)) - p;
      vN = uM * normalize(cross(dx, dy) * uSide); p = uM * p; vP = p; vB = b; vA = a;
      vec2 s = uC + p.xy * uS * (4.5 / (4.5 - p.z));
      gl_Position = vec4(s / uR * 2. - 1., 0., 1.);
    }`;
  const FS = `
    precision highp float;
    varying vec3 vN, vP; varying vec2 vB, vA; uniform float uT, uA, uBody, uLine;
    vec3 film(float d, float c) { return vec3(.86, .66, .40) + vec3(.14, .20, .24) * cos(6.2832 * (d * c * 3.1 + vec3(0., .06, .12))); } /* pale gold to deep gold and back */
    float soft(float x, float a, float b, float f) { return smoothstep(a - f, a, x) * (1. - smoothstep(b, b + f, x)); }
    void main() {
      vec3 n = normalize(vN), v = normalize(vec3(0., 0., 4.5) - vP); if (dot(n, v) < 0.) n = -n;
      float nv = dot(n, v), fr = pow(1. - nv, 2.2); vec3 r = reflect(-v, n);
      /* the light in the room: a tall window, a low strip, a faint glow from above */
      float win = soft(r.x * .8 + r.y * .45, .30, .62, .22), strip = soft(r.y, -.42, -.30, .16), top = smoothstep(.1, 1., r.y);
      if (uBody > .5) { float k = 1. - vB.x * vB.x; vec3 c = vec3(.09, .062, .03) * k + vec3(1., .86, .60) * (soft(vB.x, -.5, -.25, .16) * .75 + soft(vB.x, .62, .74, .1) * .35); float al = smoothstep(0., .18, k) * .92; gl_FragColor = vec4(c * al, al) * uA; return; }
      float o = vB.y, u = vB.x, e = 1. - o;
      float thick = .34 + .30 * o + .10 * sin(u * 9. + o * 3.) + .05 * sin(uT * .35 + vA.y * 2.);
      vec3 f = film(thick, sqrt(1. - (1. - nv * nv) / 1.77));
      f = mix(vec3(dot(f, vec3(.33))), f, .8);
      /* lines that echo the wing's outline, closer and clearer toward the rim */
      float g = (o + .045 * sin(u * 11.) * (1. - o)) * uLine, w = fwidth(g), ln = abs(fract(g) - .5);
      ln = (1. - smoothstep(.10, .10 + w * 1.3, ln)) * smoothstep(.40, .95, o) * (1. - smoothstep(.3, 1.1, w));
      /* veins fan out from the hinge */
      float s = u * 7., vw = fwidth(s), vn = (1. - smoothstep(0., vw * 1.5 + .012, abs(fract(s) - .5))) * smoothstep(.04, .2, o) * (1. - smoothstep(.88, .97, o));
      float ew = fwidth(o), rim = 1. - smoothstep(ew * .8, ew * 2.2 + .006, e), rim2 = exp(-e * 16.);
      vec3 c = f * (.045 + .42 * fr + .16 * rim2);
      c += vec3(1., .91, .74) * (win * .40 + strip * .24 + top * .07) * (.35 + .65 * o);
      c += f * ln * (.15 + .34 * fr) + vec3(1., .88, .64) * vn * .26;
      c += mix(vec3(1., .92, .74), f, .45) * rim * .80;
      float al = clamp(.10 + .30 * fr + .25 * win + .5 * rim + .16 * vn, 0., .9);
      gl_FragColor = vec4(c, al) * uA;
    }`.replace("precision", "#extension GL_OES_standard_derivatives : enable\nprecision");

  const FORE = [[.015, .07], [.16, .40], [.46, .86], [.86, 1.17], [1.16, 1.22], [1.27, 1.05], [1.19, .74], [1.10, .44], [.98, .18], [.70, .03], [.34, -.01], [.015, -.01]];
  const HIND = [[.015, .0], [.34, -.02], [.70, -.04], [.94, -.20], [1.00, -.47], [.90, -.74], [.72, -.95], [.56, -1.13], [.44, -1.10], [.31, -.84], [.14, -.42], [.015, -.09]];
  const curve = (P, t) => { const n = P.length - 1, x = Math.min(t * n, n - 1e-6), i = Math.floor(x), f = x - i, g = (k) => P[Math.max(0, Math.min(n, k))];
    return [0, 1].map((d) => { const a = g(i - 1)[d], b = g(i)[d], c = g(i + 1)[d], e = g(i + 2)[d]; return .5 * (2 * b + (c - a) * f + (2 * a - 5 * b + 4 * c - e) * f * f + (3 * b - a - 3 * c + e) * f * f * f); }); };
  const mesh = (P) => { const U = 96, O = 28, v = [], at = (i, j) => { const u = i / U, o = j / O, p = curve(P, u); v.push(p[0] * o, p[1] * o, u, o); };
    for (let i = 0; i < U; i++) for (let j = 0; j < O; j++) { at(i, j); at(i + 1, j); at(i + 1, j + 1); at(i, j); at(i + 1, j + 1); at(i, j + 1); } return v; };
  const ribbon = (pts, wid) => { const v = [], N = pts.length - 1; for (let i = 0; i < N; i++) { const q4 = []; for (const k of [i, i + 1]) { const a = pts[Math.max(0, k - 1)], c = pts[Math.min(N, k + 1)], l = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1, nx = -(c[1] - a[1]) / l, ny = (c[0] - a[0]) / l, w = wid(k / N); q4.push([pts[k][0] - nx * w, pts[k][1] - ny * w, -1, k / N], [pts[k][0] + nx * w, pts[k][1] + ny * w, 1, k / N]); } for (const k of [0, 1, 3, 0, 3, 2]) v.push(...q4[k]); } return v; };
  const line = (f, n) => Array.from({ length: n + 1 }, (_, i) => f(i / n));
  const BODY = [
    ...ribbon(line((t) => [0, .20 - .80 * t], 40), (t) => .05 * Math.pow(Math.sin(Math.PI * Math.min(1, t * .93 + .04)), .6) * (.62 + .5 * Math.exp(-Math.pow((t - .27) / .15, 2)) + .22 * Math.exp(-Math.pow((t - .06) / .05, 2)))),
    ...[-1, 1].flatMap((d) => ribbon(line((t) => [d * (.015 + .30 * t * t + .05 * t), .17 + .50 * t - .10 * t * t], 26), (t) => .013 + .010 * Math.max(0, (t - .86) / .14)))];

  function make(canvas) {
    const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: true }); if (!gl || !gl.getExtension("OES_standard_derivatives")) return null;
    const sh = (t, src) => { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s)); return s; };
    const prog = (v, f) => { const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, v)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, f)); gl.bindAttribLocation(p, 0, "a"); gl.bindAttribLocation(p, 1, "b"); gl.linkProgram(p); return p; };
    const pr = prog(VS, FS); gl.useProgram(pr);
    const buf = [mesh(FORE), mesh(HIND), BODY].map((d) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d), gl.STATIC_DRAW); return [b, d.length / 4]; });
    const L = {}; for (const n of ["uC", "uR", "uS", "uFlap", "uLag", "uSide", "uBody", "uM", "uT", "uA", "uLine"]) L[n] = gl.getUniformLocation(pr, n);
    const A = 0, B = 1; gl.enableVertexAttribArray(A); gl.enableVertexAttribArray(B);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const draw = ([b, n]) => { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.vertexAttribPointer(A, 2, gl.FLOAT, false, 16, 0); gl.vertexAttribPointer(B, 2, gl.FLOAT, false, 16, 8); gl.drawArrays(gl.TRIANGLES, 0, n); };
    return (s) => {
      const d = Math.min(2, devicePixelRatio || 1), w = Math.round(canvas.clientWidth * d), h = Math.round(canvas.clientHeight * d); if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      if (s.a <= 0) return;
      const [cx, sx, cy, sy, cz, sz] = [s.pitch, s.yaw, s.roll].flatMap((k) => [Math.cos(k), Math.sin(k)]);
      /* roll after yaw after pitch, column by column */
      const X = [1, 0, 0, 0, cx, sx, 0, -sx, cx], Y = [cy, 0, -sy, 0, 1, 0, sy, 0, cy], Z = [cz, sz, 0, -sz, cz, 0, 0, 0, 1];
      const mul = (a, b) => { const o = []; for (let c = 0; c < 3; c++) for (let r = 0; r < 3; r++) o.push(a[r] * b[c * 3] + a[3 + r] * b[c * 3 + 1] + a[6 + r] * b[c * 3 + 2]); return o; };
      gl.uniformMatrix3fv(L.uM, false, mul(Z, mul(Y, X))); gl.uniform2f(L.uR, w, h); gl.uniform2f(L.uC, s.x * d, h - s.y * d); gl.uniform1f(L.uS, s.size * d);
      gl.uniform1f(L.uT, s.t); gl.uniform1f(L.uA, s.a); gl.uniform1f(L.uLag, s.lag); gl.uniform1f(L.uLine, 9);
      const far = s.yaw > 0 ? 1 : -1;
      for (const side of [far, -far]) { gl.uniform1f(L.uBody, 0); gl.uniform1f(L.uSide, side); gl.uniform1f(L.uFlap, s.flap * .86 + .06); draw(buf[1]); gl.uniform1f(L.uFlap, s.flap); draw(buf[0]); }
      gl.uniform1f(L.uBody, 1); draw(buf[2]);
    };
  }

  const mix = (a, b, t) => a + (b - a) * t, ease = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
  const REST = 2.6, FLY = 6.2; /* seconds sitting, seconds in the air */
  /* It always rests in the same spot; only the flight differs. Each way is where it ends up across and down the first screen,
     then how far out and how high it swings on the way there, so it goes round the words. Never the same way twice in a row. */
  const WAYS = [[.90, .10, .06, .30], [.95, .40, .08, .26], [.74, .06, .01, .20], [.93, .68, .07, .14], [.14, .19, .04, .31], [.42, .17, .05, .27]],
    PHONE = [[1.06, .20, .05, .15], [.80, .15, .05, .15], [.56, .15, .06, .16], [.32, .15, .07, .16], [.04, .16, .08, .17], [1.10, .30, .08, .08]];
  const pick = () => { let last = -1, n; try { last = +(sessionStorage.getItem("butterfly-way") ?? -1); } catch (_) {} do n = (Math.random() * WAYS.length) | 0; while (n === last); try { sessionStorage.setItem("butterfly-way", n); } catch (_) {} return n; };
  /* where it is at a given moment, and how its wings are held */
  const at = (t, W, H, p) => { const k = Math.max(0, (t - REST) / FLY), g = k * k * (2.2 - 1.2 * k), m = W < 700;
    if (k >= 1) return null;
    const [tx, ty, out, lift] = p.to, ex = W * tx, ey = H * ty, mx = p.x + W * out, my = p.y - H * lift, u = Math.min(1, g), d = ex < p.x ? -1 : 1;
    const bx = (1 - u) * (1 - u) * p.x + 2 * u * (1 - u) * mx + u * u * ex, by = (1 - u) * (1 - u) * p.y + 2 * u * (1 - u) * my + u * u * ey;
    const up = ease(k * 7), beat = up * Math.sin((t - REST) * 7.4) * (.72 + .28 * Math.sin((t - REST) * 1.3)), perch = .95 + .36 * Math.sin(t * 1.5 - .6), turn = d > 0 ? up : ease(k * 2.6);
    return { x: bx + Math.sin(t * 2.1) * 9 * up, y: by - beat * 5 + Math.sin(t * 1.4) * 7 * up, size: mix(m ? 23 : 34, m ? 34 : 54, ease(k * 1.6)), yaw: mix(.75, .35 * d, turn), pitch: mix(-.35, -.5, up), roll: mix(-.30, -.62 * d, turn) + .10 * Math.sin(t * 1.1) * up, flap: mix(perch, .52 + .62 * beat, up), lag: mix(0, .13 * Math.cos((t - REST) * 7.4), up), a: ease(t / .9) * (1 - ease((k - .66) / .34)), t }; };

  const hero = document.querySelector(".hero"), gold = hero?.querySelector(".gold"); if (!gold) return;
  const c = document.createElement("canvas"); c.className = "fly"; c.setAttribute("aria-hidden", "true"); hero.prepend(c);
  const draw = make(c); if (!draw) return c.remove();
  const way = pick(), nudge = [0, 0].map(() => (Math.random() - .5) * .06);
  /* it rests on the gold line; where that line wraps (phones), on the title's top line instead, so it lifts off into empty space */
  const perch = () => { const r = document.createRange(), n = gold.offsetHeight > parseFloat(getComputedStyle(gold).fontSize) * 1.8 ? gold.previousSibling : gold.firstChild, e = n.data.trimEnd().length; r.setStart(n, e - 1); r.setEnd(n, e);
    const b = r.getBoundingClientRect(), h = hero.getBoundingClientRect(); return { to: (innerWidth < 700 ? PHONE : WAYS)[way].map((v, i) => v + (nudge[i] || 0)), x: b.right - h.left + 2, y: b.top - h.top + b.height * .26 }; };
  const paint = (t) => { const W = c.clientWidth, H = c.clientHeight, s = at(t, W, H, perch()); if (s) draw(s); return !!s; };
  const start = () => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("still")) { const sit = () => paint(1.6); sit(); document.fonts.ready.then(sit); addEventListener("resize", sit); return; }
    let t = 0, last = 0, on = false, raf = 0;
    const tick = (now) => { raf = 0; if (!on) return; if (last) t += Math.min(.05, (now - last) / 1000); last = now; if (paint(t)) raf = requestAnimationFrame(tick); else { io.disconnect(); c.remove(); } };
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; last = 0; if (on && !raf) raf = requestAnimationFrame(tick); }); io.observe(hero);
  };
  /* wait for the title's own font, so the perch is right, but never for long */
  Promise.race([document.fonts.load("600 60px Figtree"), new Promise((r) => setTimeout(r, 1500))]).then(start, start);
})();
