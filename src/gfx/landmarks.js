// Landmarks in the level backgrounds (data in src/data/landmarks.js).
// Each level gets its own spread of landmarks across its whole length, so they scroll past
// once rather than looping, shuffled per adventure. Level 1 opens with a landmark from
// Zoe's home country, Level 7 ends near one from Chloe's, Red Flag District always has
// Genex Tower. The Pontiff's Palace hangs them as framed paintings.
(function () {
  const PARALLAX = 0.22;            // between the far skyline and the mid layer
  const GAP = 200;                  // spacing between landmarks in layer pixels

  // Per level look: silhouette, lit windows, where the base sits, label colour.
  // Bodies are mid-tones: darker than the sky, lighter than the skylines in front, so they
  // read as distant sights. Bases sit just under the mid layer's rooftops.
  const STYLE = {
    street: { body: '#6f93c4', light: '#e6f3ff', horizon: 58, label: '#fff8e7' },
    avenue: { body: '#6a4690', light: '#ffd56b', base: 138, label: '#ffd0e4' },
    country: { body: '#5a6eb2', light: '#f4f6ff', base: 134, label: '#fff8e7' },
    industrial: { body: '#5c3c44', light: '#ffb060', base: 138, label: '#ffd2a8' },
    train: { body: '#52307a', light: '#e0c0ff', horizon: 84, label: '#f0d0ff' },
    sunset: { body: '#8a3a6a', light: '#ffd56b', base: 142, label: '#ffe0b0' },
    palace: { body: '#3a1c30', light: '#ffd23f', base: 66, label: '#ffe9a8' }
  };

  // ---------------------------------------------------------------- rasterising
  const cache = {};
  function sprite(lm, theme) {
    const key = lm.id + '|' + theme;
    if (cache[key]) return cache[key];
    // A landmark can bring its own palette (e.g. Genex's concrete) to stand out; otherwise
    // it is a silhouette in the level's colours. S = shade, D = dark windows.
    const st = Object.assign({}, STYLE[theme] || STYLE.street, lm.palette || {});
    const c = LW.makeCanvas(lm.w, lm.h), x = c.getContext('2d');
    let mode = 'B';
    const COL = { B: 'body', L: 'light', S: 'shade', D: 'dark' };
    const set = () => {
      x.globalCompositeOperation = mode === 'X' ? 'destination-out' : 'source-over';
      x.fillStyle = st[COL[mode]] || st.body;
    };
    const path = (fn) => { set(); x.beginPath(); fn(); x.closePath(); x.fill(); };
    const g = {
      B() { mode = 'B'; }, L() { mode = 'L'; }, X() { mode = 'X'; }, S() { mode = 'S'; }, D() { mode = 'D'; },
      r(a, b, w, h) { set(); x.fillRect(a, b, w, h); },
      p(pts) { path(() => { x.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) x.lineTo(pts[i], pts[i + 1]); }); },
      c(cx, cy, r) { path(() => x.arc(cx, cy, r, 0, Math.PI * 2)); },
      e(cx, cy, rx, ry) { path(() => x.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2)); },
      d(cx, by, rx, ry) { path(() => x.ellipse(cx, by, rx, ry, 0, Math.PI, Math.PI * 2)); }
    };
    lm.draw(g);
    x.globalCompositeOperation = 'source-over';
    // crisp pixels: snap every edge pixel to fully on or off
    const img = x.getImageData(0, 0, lm.w, lm.h), d = img.data;
    for (let i = 3; i < d.length; i += 4) d[i] = d[i] > 100 ? 255 : 0;
    if (st.outline) {
      // a 1px dark outline so a featured landmark separates from busy backgrounds
      const [orr, og, ob] = LW.hexToRgb(st.outline), W = lm.w, Hh = lm.h, solid = i => d[i * 4 + 3] === 255;
      const mark = [];
      for (let yy = 0; yy < Hh; yy++) for (let xx = 0; xx < W; xx++) {
        const i = yy * W + xx; if (solid(i)) continue;
        if ((xx > 0 && solid(i - 1)) || (xx < W - 1 && solid(i + 1)) || (yy > 0 && solid(i - W)) || (yy < Hh - 1 && solid(i + W))) mark.push(i);
      }
      for (const i of mark) { d[i * 4] = orr; d[i * 4 + 1] = og; d[i * 4 + 2] = ob; d[i * 4 + 3] = 255; }
    }
    x.putImageData(img, 0, 0);
    return (cache[key] = c);
  }

  // ---------------------------------------------------------------- choosing
  function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function shuffle(arr, rnd) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  // Returns the landmarks for one level, with their x positions in the landmark layer.
  function pick(def, adv, levelPw) {
    const all = LW.LANDMARKS || [];
    const theme = def.theme;
    const seed = (adv && adv.countries ? adv.countries.hunter.name + adv.countries.chloe.name : 'x') + def.id;
    const rnd = LW.rng(hash(seed) || 1);
    const fromCountry = name => all.filter(l => l.country === name);
    let first = [], last = [];
    if (adv && adv.countries) {
      if (def.order === 0) first = shuffle(fromCountry(adv.countries.hunter.name), rnd).slice(0, 1);
      if (def.order === 6) last = shuffle(fromCountry(adv.countries.chloe.name), rnd).slice(0, 1);
    }
    if (theme === 'industrial') first = first.concat(all.filter(l => l.id === 'genex'));
    const fixed = new Set(first.concat(last).map(l => l.id));
    const pool = shuffle(all.filter(l => l.themes.includes(theme) && !fixed.has(l.id)), rnd);
    const span = (levelPw || 4000) * PARALLAX + LW.VIEW_W;
    const n = Math.max(3, Math.min(10, Math.floor((span - 160) / GAP) + 1));
    const chosen = first.concat(pool.slice(0, Math.max(0, n - first.length - last.length)), last);
    if (theme === 'palace') {
      // paintings hang in the gaps between the stained-glass windows
      return chosen.map((lm, i) => ({ lm, x: 102 + 110 * (1 + i * 3) }));
    }
    const step = chosen.length > 1 ? (span - 220) / (chosen.length - 1) : 0;
    return chosen.map((lm, i) => ({ lm, x: Math.round(150 + i * step + (rnd() - 0.5) * 30) }));
  }

  // ---------------------------------------------------------------- drawing
  // Labels are drawn after the background haze (crisp and readable), and only while the
  // landmark is near the middle of the screen, fading out towards the edges.
  let pending = [];
  function label(ctx, lm, cx, y, color) { pending.push({ lm, cx, y, color }); }
  function drawLabels(ctx) {
    for (let { lm, cx, y, color } of pending) {
      const edge = Math.abs(cx - LW.VIEW_W / 2) / (LW.VIEW_W / 2);
      const a = Math.max(0, Math.min(1, (0.8 - edge) * 4));
      if (a <= 0) continue;
      const ly = Math.max(LW.HUD_H + 3, Math.round(y));
      const half = Math.ceil(LW.Font.width(lm.name) / 2) + 3;          // keep long names on screen
      cx = Math.max(half, Math.min(LW.VIEW_W - half, cx));
      ctx.globalAlpha = a;
      LW.Font.draw(ctx, lm.name, Math.round(cx), ly, { color, align: 'center', outline: '#1a1423' });
      LW.Font.draw(ctx, lm.city, Math.round(cx), ly + 9, { color: '#c9cad6', align: 'center', font: 'small', outline: '#1a1423' });
      ctx.globalAlpha = 1;
    }
    pending = [];
  }

  function draw(ctx, placed, cam, theme, t) {
    pending = [];
    if (!placed || !placed.length) return;
    const st = STYLE[theme] || STYLE.street;
    const p = theme === 'palace' ? 0.2 : PARALLAX;
    for (const { lm, x } of placed) {
      const sx = Math.round(x - cam * p);
      if (sx + lm.w < -60 || sx - lm.w > LW.VIEW_W + 60) continue;
      const img = sprite(lm, theme);
      if (theme === 'palace') {
        // a gilded frame with a warm painted sky behind the silhouette
        const fw = lm.w + 8, fh = lm.h + 8, fx = sx - Math.round(fw / 2), fy = st.base - Math.round(fh / 2);
        ctx.fillStyle = '#1a1423'; ctx.fillRect(fx - 1, fy - 1, fw + 2, fh + 2);
        ctx.fillStyle = '#c9971c'; ctx.fillRect(fx, fy, fw, fh);
        ctx.fillStyle = '#ffd23f'; ctx.fillRect(fx, fy, fw, 1); ctx.fillRect(fx, fy, 1, fh);
        ctx.fillStyle = '#f2b48a'; ctx.fillRect(fx + 3, fy + 3, fw - 6, fh - 6);
        ctx.fillStyle = '#ffd9a0'; ctx.fillRect(fx + 3, fy + 3, fw - 6, Math.round((fh - 6) / 2));
        ctx.drawImage(img, fx + 4, fy + 4);
        label(ctx, lm, sx, fy + fh + 3, st.label);
        continue;
      }
      // levels with a high skyline in front: every landmark shows ~3/4 of itself above it
      const base = st.horizon != null ? st.horizon + Math.round(lm.h * 0.25) : st.base;
      const top = base - lm.h;
      ctx.drawImage(img, sx - Math.round(lm.w / 2), top);
      // tall landmarks reach the HUD: put their label beside them instead of on top
      if (top - 19 < LW.HUD_H + 3) label(ctx, lm, sx + Math.round(lm.w / 2) + Math.ceil(LW.Font.width(lm.name) / 2) + 6, top + 26, st.label);
      else label(ctx, lm, sx, top - 19, st.label);
    }
  }

  LW.Landmarks = { pick, draw, drawLabels, sprite, STYLE, PARALLAX };
})();
