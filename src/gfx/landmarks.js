// Landmarks in the level backgrounds (data in src/data/landmarks.js).
// Each level gets its own spread of landmarks across its whole length, so they scroll past
// once rather than looping, shuffled per adventure. Level 1 opens with a landmark from
// Zoe's home country, Level 7 ends near one from Chloe's, Red Flag District always has
// Genex Tower. The Pontiff's Palace hangs them as framed paintings.
(function () {
  const PARALLAX = 0.22;            // between the far skyline and the mid layer

  // Per level look: silhouette, lit windows, where the base sits, label colour.
  // Bodies are mid-tones: darker than the sky, lighter than the skylines in front, so they
  // read as distant sights. Bases sit just under the mid layer's rooftops.
  const STYLE = {
    // Out of Office shows landmarks in their real colours (lm.colors), paled toward the sky
    street: { body: '#6f93c4', light: '#e6f3ff', horizon: 58, label: '#fff8e7', real: { to: '#dfe4f1', t: 0.25 } },
    avenue: { body: '#6a4690', light: '#ffd56b', base: 138, label: '#ffd0e4', veil: { to: '#6a4690', t: 0.35 } },
    // The Long Way Round shows real colours too (green hills, grey rock, snow), paled by distance
    country: { body: '#5a6eb2', light: '#f4f6ff', base: 134, label: '#fff8e7', real: { to: '#dcefff', t: 0.25 } },
    industrial: { body: '#5c3c44', light: '#ffb060', base: 138, label: '#ffd2a8', veil: { to: '#a8705a', t: 0.3 } },
    train: { body: '#52307a', light: '#e0c0ff', horizon: 84, label: '#f0d0ff' },
    // Almost There also shows real colours (lm.colors / painted landmarks), warmed by the sunset
    sunset: { body: '#8a3a6a', light: '#ffd56b', base: 142, label: '#ffe0b0', real: { to: '#f4a8a8', t: 0.3 } },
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
    if (st.real && lm.colors) {
      st.body = mix(lm.colors.body, st.real.to, st.real.t);
      st.light = mix(lm.colors.light || '#ffffff', st.real.to, st.real.t);
      st.rim = mix(st.body, '#ffffff', 0.3);
    }
    // every landmark gets darker tones of its body for detail (shade = recesses, dark = openings)
    if (!st.shade) st.shade = mix(st.body, '#000000', 0.16);
    if (!st.dark) st.dark = mix(st.body, '#000000', 0.34);
    if (!st.rim) st.rim = mix(st.body, st.light, 0.22);
    const c = LW.makeCanvas(lm.w, lm.h), x = c.getContext('2d');
    let mode = 'B', own = null;
    const veil = st.real || st.veil || { to: st.body, t: 0.45 };
    const COL = { B: 'body', L: 'light', S: 'shade', D: 'dark' };
    const set = () => {
      x.globalCompositeOperation = mode === 'X' ? 'destination-out' : 'source-over';
      // painted landmarks (lm.paint) use real colours, paled toward the level's sky
      x.fillStyle = mode === 'F' ? (lm.paint ? mix(own, veil.to, veil.t) : own) : (st[COL[mode]] || st.body);
    };
    const path = (fn) => { set(); x.beginPath(); fn(); x.closePath(); x.fill(); };
    const g = {
      B() { mode = 'B'; }, L() { mode = 'L'; }, X() { mode = 'X'; }, S() { mode = 'S'; }, D() { mode = 'D'; },
      F(col) { mode = 'F'; own = col; },                 // a fixed colour (for full-colour landmarks)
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
    if (!lm.flat) {
      // light from the left: a lit rim on left edges and shade on right edges of the body
      const W = lm.w, [br, bg, bb] = LW.hexToRgb(st.body), rim = LW.hexToRgb(st.rim), sh = LW.hexToRgb(st.shade);
      const isBody = i => d[i * 4 + 3] === 255 && Math.abs(d[i * 4] - br) + Math.abs(d[i * 4 + 1] - bg) + Math.abs(d[i * 4 + 2] - bb) < 12;
      const empty = i => d[i * 4 + 3] === 0;
      const put = [];
      for (let yy = 0; yy < lm.h; yy++) for (let xx = 0; xx < W; xx++) {
        const i = yy * W + xx; if (!isBody(i)) continue;
        if (xx === 0 || empty(i - 1)) put.push([i, rim]);
        else if (xx === W - 1 || empty(i + 1) || (xx < W - 2 && empty(i + 2))) put.push([i, sh]);
      }
      for (const [i, col] of put) { d[i * 4] = col[0]; d[i * 4 + 1] = col[1]; d[i * 4 + 2] = col[2]; }
    }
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

  function mix(a, b, t) {
    const A = LW.hexToRgb(a), B = LW.hexToRgb(b);
    return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('');
  }

  // ---------------------------------------------------------------- choosing
  function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function shuffle(arr, rnd) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  // Returns the landmarks for one level, with their x positions in the landmark layer.
  // One landmark per level. Level 1 shows Zoe's home country, the last level Chloe's, Red Flag
  // District shows Genex Tower; every other level draws one at random from its theme's pool.
  // No landmark repeats between the levels of one adventure.
  function choose(def, adv) {
    const all = LW.LANDMARKS || [];
    const seed = (adv && adv.countries ? adv.countries.hunter.name + adv.countries.chloe.name : 'x') + def.id;
    const rnd = LW.rng(hash(seed) || 1);
    const used = new Set();
    for (const k of (LW.LEVEL_ORDER || [])) {
      const d = LW.LEVELS[k];
      if (d && d.order < def.order) { const c = choose(d, adv); if (c) used.add(c.id); }
    }
    const free = list => shuffle(list.filter(l => !used.has(l.id)), rnd);
    const last = LW.LEVEL_ORDER ? LW.LEVEL_ORDER.length - 1 : 6;
    const home = adv && adv.countries && (def.order === 0 ? adv.countries.hunter.name : def.order === last ? adv.countries.chloe.name : null);
    let lm = home && free(all.filter(l => l.country === home))[0];
    if (!lm && def.theme === 'industrial') lm = free(all.filter(l => l.id === 'genex'))[0];
    return lm || free(all.filter(l => l.themes.includes(def.theme)))[0] || null;
  }

  function pick(def, adv, levelPw) {
    const lm = choose(def, adv);
    if (!lm) return [];
    const span = (levelPw || 4000) * PARALLAX + LW.VIEW_W;
    const last = LW.LEVEL_ORDER ? LW.LEVEL_ORDER.length - 1 : 6;
    // Home landmark greets Zoe on the first screen, Chloe's waits near the end, others mid-level.
    let x = def.order === 0 ? Math.round(LW.VIEW_W * 0.65) : def.order === last ? Math.round(span - LW.VIEW_W * 0.6) : Math.round(span * 0.5);
    if (def.theme === 'palace') {
      // paintings hang in the gaps between the stained-glass windows
      const k = Math.max(0, Math.round((x - 212) / 330)); x = 102 + 110 * (1 + k * 3);
    }
    return [{ lm, x }];
  }

  // ---------------------------------------------------------------- drawing
  // Each label is pinned to its landmark and scrolls with it. Labels are drawn after the
  // background haze so they stay crisp. align: 'center' (above the landmark) or 'left'
  // (beside the top of a very tall one).
  let pending = [];
  function label(ctx, lm, x, y, color, align) { pending.push({ lm, x, y, color, align: align || 'center' }); }
  function drawLabels(ctx) {
    for (const { lm, x, y, color, align } of pending) {
      const o = { color, align, outline: '#1a1423' };
      LW.Font.draw(ctx, lm.name, Math.round(x), Math.round(y), o);
      LW.Font.draw(ctx, lm.city, Math.round(x), Math.round(y) + 9, Object.assign({}, o, { color: '#c9cad6', font: 'small' }));
    }
    pending = [];
  }

  // The Great Wall: a continuous wall along a rolling ridge across the whole level, with
  // crenellations and a watchtower every ~100px. Drawn column by column in layer space so it
  // scrolls with the other landmarks; labelled once, at its entry's x.
  function ridge(X) { return 15 + 7 * Math.sin(X / 53) + 4 * Math.sin(X / 19 + 2) + 3 * Math.sin(X / 131 + 1); }
  function drawWall(ctx, e, cam, theme, p, st) {
    const v = st.real || st.veil || { to: st.body, t: 0.45 }, c = col => mix(col, v.to, v.t);
    const hill = c('#5e8a52'), hillDk = c('#4a7244'), stone = c('#c0ac84'), sh = c('#9a8662'), lit = c('#e0d4b4'), dk = c('#5a4a3a');
    const base = st.horizon != null ? st.horizon + 14 : st.base, off = cam * p, W = LW.VIEW_W;
    for (let col = 0; col < W; col++) {
      const X = col + off, top = Math.round(base - ridge(X));
      ctx.fillStyle = hill; ctx.fillRect(col, top, 1, base - top + 6);
      if (Math.floor(X) % 9 < 2) { ctx.fillStyle = hillDk; ctx.fillRect(col, top + 3, 1, 2); }
      ctx.fillStyle = stone; ctx.fillRect(col, top - 4, 1, 4);
      ctx.fillStyle = lit; ctx.fillRect(col, top - 4, 1, 1);
      ctx.fillStyle = sh; ctx.fillRect(col, top - 1, 1, 1);
      if (Math.floor(X) % 3 === 0) { ctx.fillStyle = stone; ctx.fillRect(col, top - 6, 1, 2); }
    }
    for (let k = Math.floor((off - 60) / 101); k <= Math.ceil((off + W + 60) / 101); k++) {
      const TX = k * 101 + 40, sx = Math.round(TX - off), top = Math.round(base - ridge(TX));
      ctx.fillStyle = stone; ctx.fillRect(sx - 4, top - 14, 8, 14);
      for (let i = 0; i < 4; i++) ctx.fillRect(sx - 4 + i * 2.5, top - 16, 1, 2);
      ctx.fillStyle = sh; ctx.fillRect(sx + 2, top - 14, 2, 14);
      ctx.fillStyle = lit; ctx.fillRect(sx - 4, top - 14, 8, 1);
      ctx.fillStyle = dk; ctx.fillRect(sx - 2, top - 10, 1, 3); ctx.fillRect(sx + 1, top - 10, 1, 3); ctx.fillRect(sx - 1, top - 5, 2, 5);
    }
    const lx = Math.round(e.x - off);
    if (lx > -80 && lx < W + 80) label(ctx, e.lm, lx, Math.round(base - ridge(e.x)) - 37, st.label);
  }

  // front: the mid layer ({p, y}) when drawing landmarks that stand in its row of houses
  // (lm.front), otherwise the normal pass behind it. A front landmark keeps its x meaning: it
  // is centred on screen at the same camera position a back landmark would be.
  function draw(ctx, placed, cam, theme, t, front) {
    if (!front) pending = [];
    if (!placed || !placed.length) return;
    const st = STYLE[theme] || STYLE.street;
    const p = theme === 'palace' ? 0.2 : PARALLAX;
    if (!front) for (const e of placed) if (e.lm.span) drawWall(ctx, e, cam, theme, p, st);
    for (const { lm, x } of placed) {
      if (lm.span) continue;
      if (!!lm.front !== !!front) continue;
      if (front) {
        const half = LW.VIEW_W / 2, sx = Math.round(half + (x - half) * front.p / p - cam * front.p);
        if (sx + lm.w < -60 || sx - lm.w > LW.VIEW_W + 60) continue;
        const base = 180 + front.y, top = base - lm.h;
        ctx.drawImage(sprite(lm, theme), sx - Math.round(lm.w / 2), top);
        label(ctx, lm, sx, Math.max(LW.HUD_H + 3, top - 19), st.label);
        continue;
      }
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
      // lm.sink: sit lower (or, negative, higher) than usual, e.g. to hide a road at its foot
      // behind rooftops, or to lift a fjord's water above the level's hills
      const base = (st.horizon != null ? st.horizon + Math.round(lm.h * 0.25) : st.base) + (lm.sink || 0);
      const top = base - lm.h;
      ctx.drawImage(img, sx - Math.round(lm.w / 2), top);
      // label just above the landmark; very tall ones (reaching the HUD) get it beside their top
      if (top - 19 >= LW.HUD_H + 3) label(ctx, lm, sx, top - 19, st.label);
      else label(ctx, lm, sx + Math.round(lm.w / 2) + 4, Math.max(LW.HUD_H + 3, top + 12), st.label, 'left');
    }
  }

  LW.Landmarks = { pick, draw, drawLabels, sprite, STYLE, PARALLAX };
})();
