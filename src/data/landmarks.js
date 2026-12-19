// Real-world landmarks that drift by in the level backgrounds, so players spot places they
// know. Each is a small silhouette drawn with simple shapes (coordinates in pixels, origin
// top-left, the landmark's base on its bottom edge) and rendered in each level's colours.
//
//   themes: which levels it can appear in (street, avenue, country, industrial, train,
//           palace, sunset). Level 1 also shows Zoe's home country, Level 7 Chloe's.
//   draw(g): g.r rect, g.p polygon [x,y,...], g.c circle, g.e ellipse, g.d dome (half
//           ellipse sitting on y), g.L() switches to window/highlight colour, g.B() back to
//           the silhouette colour, g.X() cuts holes (arches, gaps).
window.LW = window.LW || {};

LW.LANDMARKS = [
  // ---------------------------------------------------------------- Europe
  // Genex Tower (Western City Gate): tall residential slab between two round shafts, a lower
  // office slab, and the central shaft carrying the two-storey bridge and the revolving
  // restaurant. Drawn in its own concrete palette with an outline so it stands out.
  // Proportions measured from photos: two equally wide slabs (the east one ~10% lower), each
  // with round shafts on its outer sides, a gap a third of a slab wide under the bridge, and
  // the central shaft rising above both to the revolving restaurant and antenna.
  { id: 'genex', name: 'GENEX TOWER', city: 'BELGRADE', country: 'Serbia', themes: ['industrial'], w: 80, h: 120,
    palette: { body: '#a89490', shade: '#8c7874', dark: '#4a3e54', light: '#ffb060', outline: '#3a2630' },
    draw(g) {
      // residential tower (west): slab with a slightly arched roof between two round shafts
      g.r(7, 34, 23, 85); g.d(18.5, 35, 11.5, 2);
      g.S(); g.r(2, 33, 5, 86); g.r(1, 32, 7, 3); g.r(30, 33, 6, 86);
      // office tower (east): a little lower, round shaft on its outer side
      g.B(); g.r(51, 41, 21, 78); g.d(61.5, 42, 10.5, 2);
      g.S(); g.r(72, 37, 6, 82); g.r(71, 36, 8, 3);
      // central shaft between the two, carrying the bridge and the revolving restaurant
      g.r(45, 31, 6, 88); g.r(46, 26, 4, 6);
      g.B(); g.r(36, 33, 9, 10);                                   // two-storey bridge
      g.r(41, 20, 15, 8); g.e(48.5, 21, 9, 2); g.r(43, 14, 8, 7);    // restaurant drum, rim, top deck
      g.r(46.5, 2, 1, 13); g.r(45.5, 6, 3, 1);                       // antenna
      // windows: blue bands of flats and offices, a few lit
      g.D();
      for (let y = 38; y < 116; y += 3) for (let x = 9; x < 28; x += 4) g.r(x, y, 3, 2);
      for (let y = 45; y < 116; y += 3) for (let x = 53; x < 70; x += 4) g.r(x, y, 3, 2);
      g.r(37, 36, 7, 1); g.r(37, 40, 7, 1); g.r(42, 23, 13, 1); g.r(44, 16, 6, 1);
      g.L();
      for (const [x, y] of [[13, 44], [21, 59], [9, 77], [25, 92], [17, 107], [57, 52], [65, 71], [53, 89], [61, 104]]) g.r(x, y, 3, 2);
    } },
  // Eiffel Tower: four legs curving in from a wide base (one big arch between them), the legs
  // joining at the second platform, then the long slender top. Lattice shown as dark bands.
  { id: 'eiffel', name: 'EIFFEL TOWER', city: 'PARIS', country: 'France', themes: ['street', 'sunset'], w: 42, h: 104,
    colors: { body: '#8a6a4e', light: '#d8c0a0' },
    draw(g) {
      const hw = h => 19.5 * Math.exp(-h / 28) + 0.8, cx = 21, Y = h => 104 - h;
      const hs = [0, 4, 8, 12, 18, 24, 30, 36, 44, 54, 64, 76, 88, 94], L = [], R = [];
      for (const h of hs) { L.push(cx - hw(h), Y(h)); R.unshift(cx + hw(h), Y(h)); }
      g.p(L.concat(R));
      g.r(cx - 1.5, 6, 3, 6); g.r(cx - 0.5, 0, 1, 7);                     // top lantern and antenna
      g.r(cx - hw(18) - 1.5, Y(20), 2 * hw(18) + 3, 3);                       // first platform
      g.r(cx - hw(36) - 1, Y(37), 2 * hw(36) + 2, 2);                         // second platform
      g.r(cx - 2.5, Y(88), 5, 2);                                            // top platform
      g.X(); g.e(cx, 104, 11, 12);                                           // the great arch
      g.p([cx - 4.5, Y(20.5), cx + 4.5, Y(20.5), cx + 0.6, Y(34), cx - 0.6, Y(34)]);
      g.D();                                                                  // lattice bands
      for (let h = 3; h < 17; h += 4) { g.r(cx - hw(h) + 1, Y(h), 3, 1); g.r(cx + hw(h) - 4, Y(h), 3, 1); }
      for (let h = 24; h < 34; h += 4) { g.r(cx - hw(h) + 1, Y(h), 3, 1); g.r(cx + hw(h) - 4, Y(h), 3, 1); }
      for (let h = 41; h < 86; h += 5) g.r(cx - hw(h) + 1, Y(h), Math.max(1, 2 * hw(h) - 2), 1);
      g.L(); g.r(cx - hw(18) - 1, Y(20), 2 * hw(18) + 2, 1); g.r(cx - hw(36), Y(37), 2 * hw(36), 1); g.r(cx - 0.5, 0, 1, 1);
    } },
  // Mont-Saint-Michel: the tidal island rock crowned by the abbey and its needle spire.
  { id: 'montstmichel', name: 'MONT-SAINT-MICHEL', city: 'NORMANDY', country: 'France', themes: ['palace'], w: 64, h: 58,
    draw(g) {
      g.p([0, 58, 8, 48, 16, 42, 22, 34, 42, 34, 48, 42, 56, 48, 64, 58]);
      g.r(16, 36, 32, 10); g.r(21, 24, 22, 14); g.r(26, 16, 12, 10); g.p([25, 17, 39, 17, 32, 11]);
      g.p([30.5, 14, 33.5, 14, 32, 1]);
      g.D(); for (let x = 18; x < 46; x += 4) g.r(x, 40, 2, 3); for (let x = 23; x < 42; x += 4) g.r(x, 28, 1, 4);
      g.L(); g.r(31.5, 0, 1, 2); g.r(0, 56, 64, 1); for (const x of [10, 52]) g.r(x, 50, 2, 1);
    } },
  // Big Ben (the Elizabeth Tower) in its faded honey-coloured stone: panelled shaft, the clock
  // stage with its big white dial, the belfry, and the steep iron spire with corner pinnacles.
  { id: 'bigben', name: 'BIG BEN', city: 'LONDON', country: 'UK', themes: ['street'], w: 22, h: 96,
    colors: { body: '#c8a87c', light: '#f6ecd4' },
    draw(g) {
      g.r(5, 46, 12, 50); g.r(4, 89, 14, 7);                                 // shaft and base
      g.r(4, 30, 14, 16); g.r(3, 28, 2, 5); g.r(17, 28, 2, 5);               // clock stage + pinnacles
      g.r(6, 22, 10, 8);                                                     // belfry
      g.p([5, 23, 17, 23, 11, 5]); g.p([3, 29, 5, 29, 4, 20]); g.p([17, 29, 19, 29, 18, 20]);
      g.r(10, 3, 2, 4); g.r(10.5, 0, 1, 4);                                  // lantern and finial
      g.S(); g.p([11, 5, 17, 23, 11, 23]); g.r(14, 46, 3, 43); g.r(15, 30, 3, 16);
      g.D();
      for (const x of [8, 11, 14]) for (let y = 49; y < 87; y += 6) g.r(x, y, 1, 4);   // panels and windows
      g.r(4, 46, 14, 1); g.r(4, 88, 14, 1); g.r(8, 24, 2, 5); g.r(12, 24, 2, 5);
      g.c(11, 38, 5.6);
      g.L(); g.c(11, 38, 4.4);
      g.D(); g.r(10.5, 34.5, 1, 4); g.r(10.5, 37.5, 3, 1); g.r(10.5, 34, 1, 1);
      g.L(); g.r(10.5, 0, 1, 1);
    } },
  // Zollverein Shaft XII: the double-legged steel winding tower with its two wheels on top,
  // the coal-mine landmark of the Ruhr, with the engine halls at its feet.
  { id: 'zollverein', name: 'ZOLLVEREIN SHAFT XII', city: 'ESSEN', country: 'Germany', themes: ['industrial'], w: 56, h: 80,
    draw(g) {
      g.r(14, 16, 3, 64); g.r(29, 16, 3, 64); g.r(13, 14, 20, 4);
      for (const y of [34, 52]) g.r(14, y, 18, 2);
      g.p([29, 18, 32, 18, 50, 80, 46, 80]); g.p([16, 34, 18, 34, 31, 52, 29, 52]);
      g.c(19, 9, 6); g.c(28, 9, 6);
      g.r(0, 62, 14, 18); g.r(32, 66, 16, 14); g.r(4, 56, 6, 7);
      g.X(); g.c(19, 9, 4); g.c(28, 9, 4);
      g.B(); g.r(18.5, 5, 1, 9); g.r(14, 8.5, 10, 1); g.r(27.5, 5, 1, 9); g.r(23, 8.5, 10, 1);
      g.D(); g.p([17, 18, 18.5, 18, 29, 33, 27.5, 33]);
      g.L(); for (let x = 2; x < 12; x += 3) g.r(x, 68, 2, 4); for (let x = 34; x < 46; x += 3) g.r(x, 71, 2, 3);
    } },
  // Taipei 101: eight flared, stacked sections like a bamboo stalk on a tapering base.
  { id: 'taipei101', name: 'TAIPEI 101', city: 'TAIPEI', country: 'Taiwan', themes: ['avenue'], w: 30, h: 112,
    draw(g) {
      g.p([5, 112, 25, 112, 23, 78, 7, 78]);
      for (let i = 0; i < 8; i++) { const yb = 78 - i * 8; g.p([9, yb, 21, yb, 24, yb - 8, 6, yb - 8]); }
      g.r(10, 10, 10, 5); g.r(12, 6, 6, 5); g.r(14.5, 0, 1, 7);
      g.S(); for (let i = 0; i < 8; i++) { const yb = 78 - i * 8; g.p([17, yb, 21, yb, 24, yb - 8, 18, yb - 8]); }
      g.D(); for (let i = 0; i < 8; i++) g.r(8, 78 - i * 8 - 1, 14, 1);
      g.L(); g.c(15, 82, 2); for (let i = 0; i < 8; i++) for (let x = 10; x < 20; x += 3) g.r(x, 78 - i * 8 - 5, 1, 2);
    } },
  // Leaning Tower of Pisa: a white marble cylinder of eight storeys (blind arcade, six open
  // galleries, the narrower bell chamber), tilted, with cornices between the storeys.
  { id: 'pisa', name: 'LEANING TOWER', city: 'PISA', country: 'Italy', themes: ['street'], w: 34, h: 68,
    colors: { body: '#ece4d4', light: '#ffffff' },
    draw(g) {
      const a = 5.5 * Math.PI / 180, sn = Math.sin(a), cs = Math.cos(a), cx = 12, by = 67;
      const P = (u, h) => [cx + u * cs + h * sn, by - h * cs + u * sn];
      const box = (u0, h0, u1, h1) => g.p([...P(u0, h0), ...P(u1, h0), ...P(u1, h1), ...P(u0, h1)]);
      box(-8.5, 0, 8.5, 2); box(-7.5, 2, 7.5, 52); box(-5.5, 52, 5.5, 61); box(-6, 61, 6, 62.2);
      g.S(); box(4.5, 2, 7.5, 52); box(3, 52, 5.5, 61);                        // the round side in shade
      g.S(); for (let u = -6; u < 6; u += 3) box(u, 3.5, u + 1.6, 10);          // blind arcade
      g.D();
      for (let i = 0; i < 6; i++) { const h = 12 + i * 6.7; for (let u = -6.3; u < 6.5; u += 2.6) box(u, h + 1.6, u + 1.3, h + 5.4); }
      for (let u = -4.2; u < 4.5; u += 2.8) box(u, 53.6, u + 1.4, 59);
      g.L();
      box(-8, 11.4, 8, 12.4); for (let i = 1; i <= 6; i++) box(-8, 11.6 + i * 6.7, 8, 12.4 + i * 6.7);
      box(-6, 60, 6, 61);
    } },
  // Colosseum (proportions from a photo): the full four-storey outer wall on the left - three
  // arcades and the solid attic, its top curving up to the high corner - then the sloping
  // buttress where it breaks off, and the lower ruined ring (two arcades and a broken third
  // band) on the right. Real travertine colours; sky shows through the arches by the break.
  { id: 'colosseum', name: 'COLOSSEUM', city: 'ROME', country: 'Italy', themes: ['sunset', 'street'], w: 96, h: 68,
    paint: true, flat: true,
    draw(g) {
      const sand = '#c89a64', lit = '#dcb47c', sh = '#a87c4c', dk = '#4e3828', trim = '#ecd0a0';
      const arch = (x, y, w, h) => { g.r(x, y + w / 2, w, h - w / 2); g.d(x + w / 2, y + w / 2 + 0.5, w / 2, w / 2); };
      g.F(sand);
      g.p([1, 68, 1, 18, 8, 12, 18, 6, 28, 3, 38, 0.5, 42, 0, 46, 3, 46, 17, 49, 22, 53, 33, 60, 32, 66, 31, 72, 32, 80, 31, 88, 33, 95, 34, 95, 68]);
      g.F(lit); g.p([2, 22, 2, 18, 8, 13, 18, 7, 28, 4, 38, 1.5, 42, 1, 45, 4, 45, 22]);   // sunlit attic
      g.F(sh); g.p([82, 68, 82, 32, 88, 33, 95, 34, 95, 68]); g.p([46, 3, 46, 17, 49, 22, 53, 33, 50, 33, 47, 22, 45, 17, 45, 4]);
      // cornices between the storeys
      g.F(trim); g.r(1, 22, 48, 1); g.r(1, 36, 94, 1); g.r(1, 50, 94, 1); g.r(1, 66, 94, 1);
      g.F(dk); for (let x = 3; x < 44; x += 3) g.r(x, Math.max(1, 15 - x * 0.28) + 4, 1, 1);   // attic corbels
      // arches: ground floor, second floor, third floor (left part), pilasters between them
      for (let x = 2.5; x < 92; x += 8.4) {
        g.F(dk); arch(x, 54, 5, 12); arch(x, 39, 5, 11);
        if (x < 44) { if (x > 30) g.X(); arch(x, 24, 5, 11); }
        g.F(lit); g.r(x + 6, 51, 1, 15); g.r(x + 6, 37, 1, 13); if (x < 40) g.r(x + 6, 23, 1, 13);
      }
      g.F(dk); for (let x = 6.7; x < 44; x += 16.8) g.r(x, 13, 2, 3);         // attic windows
      g.X(); for (let x = 70; x < 94; x += 6) g.r(x, 32.5, 2, 2.5);           // ruined top band
      g.r(58, 31, 2, 2); g.r(76, 30, 3, 2); g.r(90, 32, 2, 2);
    } },
  { id: 'velasca', name: 'TORRE VELASCA', city: 'MILAN', country: 'Italy', themes: ['industrial'], w: 32, h: 84,
    draw(g) { g.r(8, 30, 16, 54); g.p([8, 32, 3, 22, 3, 6, 29, 6, 29, 22, 24, 32]); g.r(4, 2, 24, 4); g.L(); for (let y = 36; y < 80; y += 5) g.r(11, y, 10, 1); for (let y = 10; y < 22; y += 4) g.r(6, y, 20, 1); } },
  { id: 'sagrada', name: 'SAGRADA FAMILIA', city: 'BARCELONA', country: 'Spain', themes: ['street', 'sunset'], w: 54, h: 92,
    colors: { body: '#b89c78', light: '#e8d8b8' },
    draw(g) {
      g.r(2, 62, 50, 30);
      for (const [x, top] of [[7, 26], [16, 16], [27, 0], [38, 14], [47, 24]]) g.p([x - 4, 64, x - 3, top + 8, x, top, x + 3, top + 8, x + 4, 64]);
      g.L(); for (const x of [7, 16, 27, 38, 47]) for (let y = 40; y < 60; y += 6) g.r(x - 0.5, y, 1, 2); g.r(22, 72, 10, 20);
    } },
  { id: 'alhambra', name: 'ALHAMBRA', city: 'GRANADA', country: 'Spain', themes: ['palace'], w: 70, h: 40,
    draw(g) { g.r(2, 16, 66, 24); g.r(8, 6, 12, 12); g.r(46, 2, 14, 16); g.r(26, 10, 10, 8); g.L(); for (let x = 6; x < 64; x += 7) g.r(x, 22, 3, 5); } },
  { id: 'fernsehturm', name: 'TV TOWER', city: 'BERLIN', country: 'Germany', themes: ['industrial', 'avenue'], w: 24, h: 104,
    draw(g) { g.p([6, 104, 18, 104, 13, 52, 11, 52]); g.r(11, 20, 2, 34); g.c(12, 34, 7); g.r(11.5, 0, 1, 22); g.L(); g.r(6, 34, 12, 1); g.r(8, 31, 2, 1); } },
  { id: 'neuschwanstein', name: 'NEUSCHWANSTEIN', city: 'BAVARIA', country: 'Germany', themes: ['palace'], w: 60, h: 56,
    draw(g) {
      g.p([0, 56, 10, 44, 50, 44, 60, 56]); g.r(10, 22, 34, 24); g.r(40, 10, 8, 36); g.p([39, 11, 49, 11, 44, 0]);
      g.r(14, 14, 6, 10); g.p([13, 15, 21, 15, 17, 6]); g.r(26, 18, 6, 6); g.p([25, 19, 33, 19, 29, 11]);
      g.L(); for (let x = 14; x < 40; x += 5) g.r(x, 28, 2, 4); g.r(43, 18, 2, 3);
    } },
  { id: 'belem', name: 'BELEM TOWER', city: 'LISBON', country: 'Portugal', themes: ['street'], w: 32, h: 62,
    colors: { body: '#e0d4bc', light: '#fff6e4' },
    draw(g) { g.r(2, 38, 28, 24); g.r(8, 12, 16, 28); for (let x = 8; x < 24; x += 4) g.r(x, 9, 2, 3); g.d(3, 38, 2, 4); g.d(29, 38, 2, 4); g.L(); g.r(13, 18, 6, 6); g.r(10, 30, 3, 4); g.r(19, 30, 3, 4); g.r(14, 46, 4, 8); } },
  { id: 'cashel', name: 'ROCK OF CASHEL', city: 'TIPPERARY', country: 'Ireland', themes: ['country'], w: 70, h: 52,
    colors: { body: '#8e8a7e', light: '#e8e0c8' },
    draw(g) { g.p([0, 52, 12, 34, 58, 34, 70, 52]); g.r(14, 18, 30, 18); g.r(44, 8, 8, 28); g.r(20, 12, 8, 8); for (let x = 14; x < 44; x += 4) g.r(x, 15, 2, 3); g.L(); g.r(47, 14, 2, 4); g.r(24, 24, 3, 6); } },
  { id: 'zagreb', name: 'ZAGREB CATHEDRAL', city: 'ZAGREB', country: 'Croatia', themes: ['street', 'sunset'], w: 38, h: 92,
    colors: { body: '#d0c8b8', light: '#f4f0e6' },
    draw(g) { g.r(4, 54, 30, 38); g.p([4, 56, 15, 56, 9.5, 4]); g.p([23, 56, 34, 56, 28.5, 0]); g.L(); for (let y = 30; y < 54; y += 7) { g.r(9, y, 1, 3); g.r(28, y, 1, 3); } g.c(19, 66, 4); g.r(16, 78, 6, 14); } },
  { id: 'hallgrims', name: 'HALLGRIMSKIRKJA', city: 'REYKJAVIK', country: 'Iceland', themes: ['street', 'country'], w: 46, h: 86,
    colors: { body: '#b8b8b4', light: '#ececea' },
    draw(g) { g.p([0, 86, 0, 72, 6, 72, 6, 58, 12, 58, 12, 42, 18, 42, 20, 12, 23, 0, 26, 12, 28, 42, 34, 42, 34, 58, 40, 58, 40, 72, 46, 72, 46, 86]); g.L(); g.r(22, 24, 2, 3); for (let y = 46; y < 84; y += 8) g.r(21, y, 4, 4); } },
  // Erasmus Bridge, "the Swan": the bent white pylon with its fan of cables over the Maas,
  // two back-stays, the pale blue deck and the piers.
  { id: 'erasmus', name: 'ERASMUS BRIDGE', city: 'ROTTERDAM', country: 'Netherlands', themes: ['avenue', 'train'], w: 120, h: 70,
    paint: true, flat: true,
    draw(g) {
      const white = '#eef2f6', sh = '#b8c4d0', deck = '#9ab0c4', cab = '#dce4ec', pier = '#8a8a8a';
      const line = (x0, y0, x1, y1, w) => { const dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy), nx = -dy / l * w / 2, ny = dx / l * w / 2; g.p([x0 + nx, y0 + ny, x1 + nx, y1 + ny, x1 - nx, y1 - ny, x0 - nx, y0 - ny]); };
      g.F(pier); g.r(38, 58, 8, 12); g.r(100, 58, 4, 12); g.r(4, 58, 4, 12);
      g.F(cab); for (let i = 0; i < 9; i++) line(46 - i * 0.2, 4 + i * 2.4, 60 + i * 7, 56, 0.6);
      line(45, 6, 6, 56, 0.8); line(44, 10, 16, 56, 0.8);
      g.F(white); g.p([36, 58, 43, 58, 45, 32, 49, 2, 46, 2, 40, 32]);
      g.F(sh); g.p([41, 58, 43, 58, 45, 32, 49, 2, 47.5, 2, 43, 32]);
      g.F(deck); g.r(0, 55, 120, 3); g.F(white); g.r(0, 55, 120, 0.8);
    } },
  { id: 'kinderdijk', name: 'KINDERDIJK WINDMILL', city: 'NETHERLANDS', country: 'Netherlands', themes: ['country'], w: 40, h: 56,
    colors: { body: '#6a4a3a', light: '#f0e8d8' },
    draw(g) { g.p([12, 56, 28, 56, 24, 22, 16, 22]); g.d(20, 22, 4, 4); g.p([20, 20, 4, 4, 6, 2]); g.p([20, 20, 36, 4, 38, 6]); g.p([20, 20, 4, 36, 2, 34]); g.p([20, 20, 36, 36, 38, 34]); g.L(); g.r(18, 44, 4, 12); } },
  // Tyn Church over Old Town Square: twin Gothic towers, each a cluster of black spires with
  // gilded tips, the church roof between them and the arcaded houses in front.
  { id: 'tyn', name: 'TYN CHURCH', city: 'PRAGUE', country: 'Czechia', themes: ['street', 'sunset'], w: 46, h: 92,
    colors: { body: '#4e474c', light: '#e8c060' },
    draw(g) {
      for (const cx of [11, 35]) {
        g.r(cx - 5, 36, 10, 56); g.p([cx - 4, 38, cx + 4, 38, cx, 6]);
        for (const dx of [-5, 5]) g.p([cx + dx - 1.5, 40, cx + dx + 1.5, 40, cx + dx, 22]);
        for (const dx of [-2.5, 2.5]) g.p([cx + dx - 1.2, 36, cx + dx + 1.2, 36, cx + dx, 18]);
      }
      g.r(16, 50, 14, 42); g.p([16, 52, 30, 52, 23, 40]);
      g.r(0, 74, 46, 18);
      g.S(); for (const cx of [11, 35]) { g.p([cx, 6, cx + 4, 38, cx, 38]); g.r(cx + 2, 40, 3, 34); }
      g.D(); for (const cx of [11, 35]) for (let y = 44; y < 70; y += 9) g.r(cx - 1, y, 2, 5);
      g.r(21, 56, 4, 12); for (let x = 3; x < 44; x += 6) g.p([x, 92, x, 84, x + 2, 82, x + 4, 84, x + 4, 92]);
      g.L(); for (const x of [6, 11, 16, 30, 35, 40]) g.r(x - 0.5, x === 11 || x === 35 ? 5 : 21, 1, 1);
      for (const x of [8.5, 13.5, 32.5, 37.5]) g.r(x - 0.5, 17, 1, 1);
      for (let x = 2; x < 44; x += 6) g.r(x, 78, 3, 2);
    } },
  // Amsterdam canal houses: a row of narrow brick houses with step, bell and neck gables and
  // hoist beams, in full colour, standing in the street level's own row of houses.
  { id: 'amsterdam', name: 'CANAL HOUSES', city: 'AMSTERDAM', country: 'Netherlands', themes: ['street'], w: 107, h: 101,
    front: true, flat: true, palette: { outline: '#1a1423' },
    draw(g0) {
      // drawn on a 76x72 grid and scaled up to stand as tall as the street's own houses
      const k = 1.4, g = { F: g0.F, r: (a, b, w, h) => g0.r(a * k, b * k, w * k, h * k), p: pts => g0.p(pts.map(v => v * k)) };
      const H = 72, cream = '#f4ead6', ink = '#1a1423';
      const houses = [[0, 12, 56, '#8a4632', 'step'], [12, 12, 63, '#3a3036', 'bell'], [24, 13, 52, '#e2d2b4', 'neck'],
        [37, 12, 67, '#a0583e', 'step'], [49, 13, 59, '#4e6458', 'bell'], [62, 14, 54, '#7a3a30', 'spout']];
      for (const [x, w, h, col, type] of houses) {
        const bt = H - h + 10, mid = x + w / 2;
        g.F(col); g.r(x, bt, w, h - 10);
        if (type === 'step') for (let k = 0; k < 3; k++) g.r(x + k * 2, bt - 3 * (k + 1), w - k * 4, 3);
        if (type === 'bell') g.p([x + 1, bt, x + 1, bt - 3, x + 3, bt - 5, x + 3, bt - 8, mid, bt - 10, x + w - 3, bt - 8, x + w - 3, bt - 5, x + w - 1, bt - 3, x + w - 1, bt]);
        if (type === 'neck') { g.r(x + 3, bt - 9, w - 6, 9); g.p([x, bt, x + 3, bt - 4, x + 3, bt]); g.p([x + w, bt, x + w - 3, bt - 4, x + w - 3, bt]); g.p([x + 2, bt - 9, mid, bt - 12, x + w - 2, bt - 9]); }
        if (type === 'spout') g.p([x, bt, mid, bt - 10, x + w, bt]);
        const light = col === '#e2d2b4', frame = light ? '#6a5648' : cream;
        g.F(frame); g.r(x, bt, w, 1); g.r(mid - 1, bt - 6, 2, 3);
        g.F(ink); g.r(mid - 0.5, bt - 9, 1, 2); g.r(x, bt, 1, h - 10);
        for (let y = bt + 3; y + 5 < H - 10; y += 8) for (const wx of [x + 2, x + w - 5]) {
          g.F(frame); g.r(wx, y, 3, 5); g.F('#5a7aa0'); g.r(wx + 1, y + 1, 1, 3);
        }
        g.F(ink); g.r(mid - 2, H - 9, 4, 9); g.F('#2e5a44'); g.r(mid - 1, H - 8, 2, 8);
        g.F(cream); g.r(mid - 3, H - 1, 6, 1);
      }
    } },
  // Nyhavn, Copenhagen: the brightly painted 17th-century harbour houses with dark tiled
  // roofs and dormers, and a tall ship's mast at the quay, standing in the street's row.
  { id: 'nyhavn', name: 'NYHAVN', city: 'COPENHAGEN', country: 'Denmark', themes: ['street'], w: 113, h: 90,
    front: true, flat: true, palette: { outline: '#1a1423' },
    draw(g0) {
      const k = 1.4, g = { F: g0.F, r: (a, b, w, h) => g0.r(a * k, b * k, w * k, h * k), p: pts => g0.p(pts.map(v => v * k)) };
      const H = 64, ink = '#1a1423', cream = '#fff8e7', roof = '#4a3a3a';
      const houses = [[0, 13, 46, '#e8b040'], [13, 12, 52, '#c84a3a'], [25, 14, 44, '#4a7ab0'], [39, 13, 50, '#e88a3a'], [52, 12, 47, '#f0e0b0'], [64, 16, 42, '#6a9a6a']];
      for (const [x, w, h, col] of houses) {
        const top = H - h, mid = x + w / 2;
        g.F(col); g.r(x, top + 6, w, h - 6);
        g.F(roof); g.p([x - 0.5, top + 6.5, mid, top, x + w + 0.5, top + 6.5]);
        g.F(col); g.r(mid - 1.5, top + 3, 3, 3.5);
        g.F(ink); g.r(x, top + 6, 1, h - 6); g.r(mid - 0.5, top + 4, 1, 1.5);
        for (let y = top + 9; y + 4 < H - 7; y += 6) for (let wx = x + 2; wx + 2 < x + w - 1; wx += 4) {
          g.F(cream); g.r(wx, y, 2.6, 4); g.F('#3e5a80'); g.r(wx + 0.8, y + 0.8, 1, 2.4);
        }
        g.F(ink); g.r(mid - 1.5, H - 7, 3, 7); g.F('#7a3a2a'); g.r(mid - 0.8, H - 6.4, 1.6, 6.4);
        g.F(cream); g.r(x, top + 6, w, 0.8);
      }
      g.F('#6a4a30'); g.r(72, 2, 1.2, 60); g.r(66, 14, 13, 0.9); g.r(68, 28, 9, 0.9);
      g.F('#c84a3a'); g.p([73, 2, 78, 3, 73, 4]);
    } },
  // Geirangerfjord: steep mountains with snow on top dropping into the deep blue fjord, the
  // Seven Sisters falls streaming down the cliff and a red farmhouse on a ledge.
  { id: 'geiranger', name: 'GEIRANGERFJORD', city: 'GEIRANGER', country: 'Norway', themes: ['country'], w: 154, h: 84, sink: -16,
    paint: true, flat: true,
    draw(g0) {
      // drawn on a 110x60 grid, scaled up so the fjord shows above the level's hills
      const k = 1.4, g = { F: g0.F, r: (a, b, w, h) => g0.r(a * k, b * k, w * k, h * k), p: pts => g0.p(pts.map(v => v * k)) };
      g.F('#8a9aaa'); g.p([36, 46, 55, 14, 74, 46]); g.F('#ffffff'); g.p([50, 20, 55, 14, 60, 20, 56, 19]);
      g.F('#4e5e5a'); g.p([0, 60, 0, 10, 12, 4, 26, 12, 40, 32, 48, 60]); g.p([110, 60, 110, 6, 96, 0, 84, 8, 66, 30, 60, 60]);
      g.F('#3e4c4a'); g.p([26, 12, 40, 32, 48, 60, 36, 60, 30, 30]); g.p([84, 8, 96, 0, 110, 6, 110, 20, 98, 10]);
      g.F('#ffffff'); g.p([6, 7, 12, 4, 18, 7, 14, 8]); g.p([90, 4, 96, 0, 102, 3, 97, 4]);
      g.F('#4a7a4a'); g.p([0, 60, 0, 44, 14, 40, 30, 46, 44, 54, 46, 60]); g.p([110, 60, 110, 40, 92, 34, 76, 40, 64, 54, 62, 60]);
      g.F('#3a6a9a'); g.p([40, 60, 44, 48, 66, 48, 66, 60]); g.F('#7aa8d0'); g.r(44, 48, 22, 0.8); g.r(48, 53, 12, 0.6);
      g.F('#eef4f8'); for (const x of [16, 19, 22, 25]) g.r(x + (x % 2), 14, 0.8, 26 - (x % 3) * 3);
      g.F('#b83a2e'); g.r(84, 33, 5, 3.4); g.F('#3a2a2a'); g.p([83.4, 33.2, 86.5, 31, 89.6, 33.2]);
    } },
  // Stockholm City Hall: red brick on the water, the slim square tower topped by a green
  // copper lantern and the three golden crowns, the corner turret with its green cap.
  { id: 'stockholmhall', name: 'CITY HALL', city: 'STOCKHOLM', country: 'Sweden', themes: ['street', 'sunset'], w: 70, h: 90,
    paint: true, flat: true, sink: 6,
    draw(g) {
      const brick = '#a84a3a', sh = '#86382c', dk = '#4a2a24', cu = '#5a9a84', gold = '#e8c050';
      g.F(brick); g.r(0, 58, 60, 32); g.r(48, 16, 14, 74); g.r(2, 48, 9, 12);
      g.F(sh); g.r(58, 16, 4, 74); g.r(0, 86, 60, 4);
      g.F(cu); g.d(6.5, 48.4, 5, 5); g.r(6, 40, 1, 4); g.r(49, 8, 12, 8); g.d(55, 8.4, 6, 3); g.r(54.4, 1, 1.2, 5);
      g.F(gold); for (const x of [51, 55, 59]) g.c(x, 9.5, 1);  g.c(55, 1.5, 1.2);
      g.F(dk); for (let y = 62; y < 84; y += 7) for (let x = 4; x < 46; x += 5) g.r(x, y, 2, 4);
      for (let y = 22; y < 80; y += 9) g.r(53.5, y, 3, 5); g.r(50, 14, 10, 1);
      g.F('#c86a50'); g.r(0, 58, 60, 1); g.r(48, 16, 1, 74);
    } },
  // Helsinki Cathedral: white neoclassical church above its great steps, columned porticoes,
  // the green central dome on a colonnaded drum and four small green corner domes.
  { id: 'helsinki', name: 'HELSINKI CATHEDRAL', city: 'HELSINKI', country: 'Finland', themes: ['street', 'sunset'], w: 60, h: 72,
    paint: true, flat: true,
    draw(g) {
      const wh = '#f2f0ea', sh = '#cfcac0', dk = '#7a766c', gr = '#4a8a7a', grSh = '#3a6e62', gold = '#e8c050';
      g.F(sh); g.r(2, 64, 56, 8); g.F(wh); for (let y = 65; y < 72; y += 2) g.r(2, y, 56, 1);
      g.F(wh); g.r(8, 40, 44, 24); g.p([19, 41, 41, 41, 30, 34]);
      g.F(sh); g.r(46, 40, 6, 24); g.p([22, 40, 38, 40, 30, 36]);
      g.F(dk); for (let i = 0; i < 6; i++) g.r(20 + i * 3.6, 44, 1.6, 14); for (const x of [11, 15, 43, 47]) g.r(x, 46, 1.6, 6);
      for (const x of [8, 46]) { g.F(wh); g.r(x, 34, 6, 6); g.F(gr); g.d(x + 3, 34.4, 3.6, 5); g.F(gold); g.r(x + 2.6, 26.6, 0.8, 3); }
      g.F(wh); g.r(22, 24, 16, 11); g.F(dk); for (let i = 0; i < 6; i++) g.r(23 + i * 2.6, 26, 1, 7);
      g.F(gr); g.d(30, 24.5, 10, 12); g.F(grSh); g.p([30, 12.5, 40, 24.5, 34, 24.5]);
      g.F(wh); g.r(28.5, 9, 3, 4); g.F(gr); g.d(30, 9.2, 2, 2.4); g.F(gold); g.r(29.6, 1, 0.8, 7); g.r(28.6, 3, 2.8, 0.8);
    } },
  // Turning Torso, Malmo: nine stacked white cubes twisting a quarter turn up the tower,
  // held by the steel spine down one side.
  { id: 'turningtorso', name: 'TURNING TORSO', city: 'MALMO', country: 'Sweden', themes: ['avenue'], w: 28, h: 112,
    paint: true, flat: true,
    draw(g) {
      const wh = '#e8ecf0', sh = '#b8c0cc', dk = '#4a5260', steel = '#8a929e';
      for (let i = 0; i < 9; i++) {
        const y = 112 - (i + 1) * 12, a = i / 8 * Math.PI / 2, wv = 9 + 5 * Math.abs(Math.cos(a * 2)), cx = 13 + Math.sin(a * 2) * 2.5;
        g.F(wh); g.r(cx - wv / 2, y + 0.6, wv, 11.4);
        g.F(sh); g.r(cx + wv / 2 - wv * 0.35 * Math.abs(Math.sin(a * 2 + 0.8)), y + 0.6, wv * 0.35 * Math.abs(Math.sin(a * 2 + 0.8)) + 0.5, 11.4);
        g.F(dk); for (let r = 0; r < 3; r++) g.r(cx - wv / 2 + 1, y + 2 + r * 3.6, wv - 2, 0.8);
      }
      g.F(steel); for (let y = 4; y < 112; y += 1) g.r(13 + Math.sin(((112 - y) / 108) * Math.PI) * 9, y, 1.2, 1);
    } },
  { id: 'stonehenge', name: 'STONEHENGE', city: 'WILTSHIRE', country: 'UK', themes: ['country'], w: 56, h: 22,
    colors: { body: '#9a9488', light: '#c8c4b8' },
    draw(g) { for (const x of [2, 14, 30, 42]) g.r(x, 6, 8, 16); g.r(0, 2, 24, 5); g.r(28, 2, 24, 5); g.r(52, 10, 4, 12); } },
  // Atomium: nine shining steel spheres (an iron crystal magnified) joined by steel tubes,
  // with portholes in the top sphere, on its central tube and slanted bipod legs.
  { id: 'atomium', name: 'ATOMIUM', city: 'BRUSSELS', country: 'Belgium', themes: ['industrial'], w: 52, h: 74,
    paint: true, flat: true,
    draw(g) {
      const steel = '#cdd2da', shade = '#8a909c', hi = '#ffffff', tube = '#a8aeb8', dk = '#4a5060';
      const pts = [[26, 8], [8, 26], [44, 26], [26, 30], [8, 50], [44, 50], [26, 54]];
      const line = (a, b, w) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), nx = -dy / l * w / 2, ny = dx / l * w / 2; g.p([a[0] + nx, a[1] + ny, b[0] + nx, b[1] + ny, b[0] - nx, b[1] - ny, a[0] - nx, a[1] - ny]); };
      g.F(tube);
      line([26, 56], [26, 74], 3); line([8, 54], [5, 74], 1.6); line([10, 54], [13, 74], 1.6); line([44, 54], [47, 74], 1.6); line([42, 54], [39, 74], 1.6);
      for (const q of pts) if (q !== pts[3]) line(pts[3], q, 2.2);
      for (const [a, b] of [[0, 1], [0, 2], [1, 4], [2, 5], [4, 6], [5, 6]]) line(pts[a], pts[b], 2);
      g.F(dk); g.r(0, 72, 52, 2);
      for (const [x, y] of pts) {
        g.F(shade); g.c(x, y, 6.2);
        g.F(steel); g.c(x - 0.8, y - 0.8, 5.2);
        g.F(hi); g.r(x - 3.2, y - 3.6, 2, 1.6);
      }
      g.F(dk); for (let x = 21; x < 32; x += 2.2) g.r(x, 8, 1.2, 1.2);
    } },
  { id: 'palacecult', name: 'PALACE OF CULTURE', city: 'WARSAW', country: 'Poland', themes: ['industrial'], w: 56, h: 94,
    draw(g) { g.r(2, 70, 52, 24); g.r(10, 52, 36, 20); g.r(16, 34, 24, 20); g.r(20, 20, 16, 16); g.p([22, 20, 34, 20, 28, 6]); g.r(27.5, 0, 1, 8); g.L(); for (let y = 56; y < 90; y += 6) for (let x = 14; x < 44; x += 5) g.r(x, y, 2, 2); } },
  // The great cranes of the Gdańsk Shipyard, birthplace of Solidarity.
  { id: 'gdanskcranes', name: 'SHIPYARD CRANES', city: 'GDANSK', country: 'Poland', themes: ['industrial'], w: 80, h: 70,
    draw(g) {
      const crane = (x, dir, ang) => {
        g.p([x - 7, 70, x - 4, 70, x, 50, x - 2, 50]); g.p([x + 4, 70, x + 7, 70, x + 2, 50, x, 50]); g.r(x - 6, 54, 12, 2);
        g.r(x - 1.5, 30, 3, 22); g.r(x - 4, 23, 8, 8); g.r(x - 0.5, 16, 1, 8);
        const len = 24, ex = x + dir * Math.cos(ang) * len, ey = 26 - Math.sin(ang) * len;
        g.p([x, 25, ex, ey - 1, ex, ey + 1, x, 28]); g.p([x - 0.5, 16, ex, ey - 1, ex, ey, x + 0.5, 17]);
        g.r(x - dir * 8 - 2, 25, 6, 4);
        g.D(); g.r(x - 3, 25, 2, 2); g.r(x - 0.5, 34, 1, 16); g.L(); g.r(x + 1, 25, 2, 2); g.B();
        g.r(ex - 0.5, ey, 1, 10);
      };
      crane(14, 1, 0.5); crane(40, 1, 0.2); crane(66, -1, 0.65);
    } },
  { id: 'stbasils', name: "ST BASIL'S CATHEDRAL", city: 'MOSCOW', country: 'Russia', themes: ['palace'], w: 60, h: 60,
    draw(g) { g.r(4, 36, 52, 24); g.r(26, 6, 8, 32); g.p([26, 8, 34, 8, 30, 0]); for (const [x, y] of [[10, 30], [20, 22], [40, 22], [50, 30]]) { g.r(x - 3, y, 6, 14); g.e(x, y, 5, 6); g.r(x - 0.5, y - 9, 1, 4); } g.L(); for (let x = 8; x < 52; x += 6) g.r(x, 44, 2, 5); } },
  { id: 'hagiasophia', name: 'HAGIA SOPHIA', city: 'ISTANBUL', country: 'Turkey', themes: ['palace', 'train'], w: 70, h: 56,
    draw(g) { g.r(10, 34, 50, 22); g.d(35, 34, 18, 16); g.d(18, 38, 8, 6); g.d(52, 38, 8, 6); for (const x of [3, 66]) { g.r(x, 6, 3, 50); g.p([x - 0.5, 7, x + 3.5, 7, x + 1.5, 0]); } g.L(); for (let x = 22; x < 50; x += 5) g.r(x, 28, 2, 3); } },
  // ---------------------------------------------------------------- Asia
  { id: 'fuji', name: 'MOUNT FUJI', city: 'JAPAN', country: 'Japan', themes: ['country', 'train'], w: 110, h: 52,
    colors: { body: '#6a78a8', light: '#ffffff' },
    draw(g) { g.p([0, 52, 44, 4, 66, 4, 110, 52]); g.L(); g.p([40, 10, 44, 4, 66, 4, 70, 10, 64, 16, 58, 11, 52, 17, 46, 12]); } },
  // Tokyo Skytree, lit pale blue at night: a very slim white lattice tower tapering from a
  // triangular base, the big Tembo Deck at ~55% height, the smaller Tembo Galleria ring
  // above it, then the long mast (634 m in all).
  { id: 'skytree', name: 'TOKYO SKYTREE', city: 'TOKYO', country: 'Japan', themes: ['avenue'], w: 26, h: 120,
    palette: { body: '#8aa8d8', light: '#eef6ff', rim: '#b8d0f0', shade: '#6a84b8', dark: '#465a8a' },
    draw(g) {
      const cx = 13, hw = y => y > 59 ? 2.8 + (y - 59) * 3.7 / 61 : y > 40 ? 2.2 + (y - 40) * 0.6 / 19 : 1.6 + (y - 32) * 0.6 / 8;
      const L = [], R = [];
      for (const y of [120, 100, 80, 59, 50, 40, 32]) { L.push(cx - hw(y), y); R.unshift(cx + hw(y), y); }
      g.p(L.concat(R));
      g.r(cx - 5.5, 51, 11, 6); g.r(cx - 4.5, 49, 9, 2);           // Tembo Deck (two storeys)
      g.r(cx - 3.5, 34, 7, 3);                                      // Tembo Galleria ring
      g.r(cx - 1, 14, 2, 19); g.r(cx - 0.5, 0, 1, 15);              // mast
      g.S(); g.p([cx, 120, cx + hw(120), 120, cx + hw(59), 59, cx, 59]); g.r(cx + 2, 51, 3.5, 6);
      g.D();                                                         // lattice rings
      for (let y = 63; y < 118; y += 5) g.r(cx - hw(y) + 1, y, 2 * hw(y) - 2, 1);
      for (let y = 42; y < 49; y += 3) g.r(cx - 1.5, y, 3, 1);
      g.r(cx - 5.5, 54, 11, 1);
      g.L();                                                         // lit deck windows and mast lights
      g.r(cx - 5, 52, 10, 1); g.r(cx - 5, 55, 10, 1); g.r(cx - 3, 35, 6, 1);
      for (let y = 66; y < 118; y += 10) g.r(cx - 0.5, y, 1, 2);
      g.r(cx - 0.5, 0, 1, 1); g.r(cx - 0.5, 20, 1, 1);
    } },
  { id: 'lotte', name: 'LOTTE WORLD TOWER', city: 'SEOUL', country: 'South Korea', themes: ['avenue'], w: 26, h: 112,
    draw(g) { g.p([2, 112, 24, 112, 18, 24, 14, 0, 12, 0, 8, 24]); g.L(); for (let y = 30; y < 108; y += 6) { const s = (112 - y) * 0.08; g.r(5 + s * 0.4, y, 16 - s * 0.8, 1); } } },
  // Taj Mahal: white marble mausoleum with chamfered corners, the great pointed iwan, two
  // storeys of side arches, four domed kiosks, the onion dome with its gilded finial, and the
  // four minarets with balconies on the plinth.
  { id: 'tajmahal', name: 'TAJ MAHAL', city: 'AGRA', country: 'India', themes: ['train', 'sunset'], w: 84, h: 62,
    paint: true, flat: true,
    draw(g) {
      const m = '#f2eee6', msh = '#d2cabe', mdk = '#7a6a5e', gold = '#d8b060';
      const pointed = (x0, x1, spring, apex, bottom) => { const c = (x0 + x1) / 2; g.p([x0, bottom, x0, spring, x0 + (x1 - x0) * 0.2, spring - (spring - apex) * 0.6, c, apex, x1 - (x1 - x0) * 0.2, spring - (spring - apex) * 0.6, x1, spring, x1, bottom]); };
      g.F('#c8bca8'); g.r(0, 56, 84, 6); g.F('#e6ded0'); g.r(0, 56, 84, 2);
      for (const x of [4, 76]) {
        g.F(m); g.p([x, 56, x + 4, 56, x + 3.4, 20, x + 0.6, 20]); g.r(x + 0.4, 17, 3.2, 3); g.d(x + 2, 17.2, 2, 2.2);
        g.F(msh); g.r(x - 0.5, 44, 5, 1.5); g.r(x - 0.3, 32, 4.6, 1.5); g.r(x, 21, 4, 1.5); g.r(x + 2.6, 22, 1, 34);
        g.F(gold); g.r(x + 1.6, 12.5, 0.8, 3);
      }
      g.F(m); g.p([20, 56, 20, 38, 23, 34, 61, 34, 64, 38, 64, 56]);
      g.F(msh); g.p([61, 34, 64, 38, 64, 56, 61, 56]); g.r(35, 35, 14, 21);
      g.F(mdk); pointed(37, 47, 43, 37, 56);
      for (const x of [24, 55]) { pointed(x, x + 5, 40, 37.5, 45); pointed(x, x + 5, 50, 47.5, 55); }
      g.F(m); for (const x of [23, 55]) { g.r(x, 29, 6, 5); g.d(x + 3, 29.2, 3.6, 3.5); }
      g.F(gold); g.r(25.6, 24, 0.8, 2.4); g.r(57.6, 24, 0.8, 2.4);
      g.F(m); g.r(33, 28, 18, 6);
      g.F(msh); g.e(42, 21, 11, 10); g.F(m); g.e(40.6, 20.6, 9.6, 9.6); g.p([35, 16, 49, 16, 42, 6]);
      g.F(msh); g.r(33, 32, 18, 2);
      g.F(gold); g.r(41.6, 0.5, 0.8, 6.5); g.c(42, 3.5, 1);
    } },
  // Gateway of India (proportions from a photo): the tall central block with its inscription
  // panel and row of brackets, flanked by two towers with domed turrets and the flagpole
  // between them; the big pointed arch (sky showing through); lower wings under a projecting
  // cornice, each with a lattice window over a small pointed doorway. Yellow basalt.
  { id: 'gatewayindia', name: 'GATEWAY OF INDIA', city: 'MUMBAI', country: 'India', themes: ['sunset', 'street'], w: 72, h: 52,
    paint: true, flat: true,
    draw(g) {
      const body = '#bca07a', lit = '#d2b892', sh = '#9a7e5c', dk = '#4a3a2e', trim = '#e2cea8';
      const pointed = (x0, x1, spring, apex, bottom) => { const m = (x0 + x1) / 2; g.p([x0, bottom, x0, spring, x0 + (x1 - x0) * 0.18, spring - (spring - apex) * 0.6, m, apex, x1 - (x1 - x0) * 0.18, spring - (spring - apex) * 0.6, x1, spring, x1, bottom]); };
      g.F(body);
      g.r(2, 23, 68, 29);                                   // wings
      g.r(27, 14, 18, 38);                                  // central block
      for (const x of [20, 45]) { g.r(x, 15, 7.4, 37); g.r(x - 0.5, 47, 8.4, 5); }   // towers with plinths
      for (const x of [21, 46]) {                           // turrets: drum, dome, finial
        g.r(x, 9, 5, 6); g.d(x + 2.5, 9.2, 2.6, 2.8); g.r(x + 2, 4.5, 1, 2);
      }
      g.r(0, 30, 72, 2);                                    // projecting cornice
      g.F(lit); g.r(2, 23, 18, 1); g.r(52, 23, 18, 1); g.r(27, 14, 18, 1); g.r(0, 30, 72, 1);
      for (const x of [20, 45]) { g.r(x, 15, 1, 32); g.r(x - 1, 14.5, 9.4, 1); g.r(x, 9, 1, 6); }
      g.F(sh); g.r(44, 15, 1, 37); g.r(51.5, 15, 1.4, 32); g.r(68, 24, 2, 28);
      // inscription panel and the bracket gallery
      g.F(trim); g.r(28, 18, 16, 4.6);
      g.F(sh); for (let y = 19; y < 22.6; y += 1.2) g.r(29, y, 14, 0.6);
      g.F(dk); for (let x = 28.4; x < 44; x += 2.2) g.r(x, 24, 1.1, 4.4);
      g.F(trim); g.r(27, 23, 18, 1); g.r(27, 28.6, 18, 1);
      // wing friezes, lattice windows and doorways
      for (const [fx, wx, dx] of [[8.5, 10.3, 12], [53, 54.5, 56]]) {
        g.F(sh); g.r(fx, 26.4, 10.5, 2);
        g.F(sh); pointed(wx - 1, wx + 8.4, 38, 34.6, 42.6);
        g.F(trim); pointed(wx, wx + 7.4, 38.4, 35.8, 42);
        g.F(sh); for (let y = 37; y < 42; y += 1.6) g.r(wx + 0.5, y, 6.4, 0.6); for (let x = wx + 1; x < wx + 7; x += 1.6) g.r(x, 36.4, 0.6, 5.6);
        g.F(dk); pointed(dx, dx + 4, 47, 44.6, 52);
      }
      g.F(dk); for (let x = 3; x < 70; x += 2.6) if (x < 20 || x > 52) g.r(x, 32, 1, 1.2);   // cornice brackets
      // the great arch: carved frame, then open to the sky
      g.F(trim); pointed(28.6, 43.8, 40, 31.6, 52);
      g.F(sh); pointed(29.4, 43, 40.4, 33, 52);
      g.X(); pointed(30.2, 42.2, 40.8, 34.6, 52);
      g.F('#8a8a8a'); g.r(35.6, 0, 0.8, 14);                // flagpole
    } },
  // Wat Arun: the central prang rising from its terraces, studded with coloured porcelain,
  // two satellite prangs, and the spire on top.
  { id: 'watarun', name: 'WAT ARUN', city: 'BANGKOK', country: 'Thailand', themes: ['train', 'sunset'], w: 60, h: 84,
    paint: true, flat: true,
    draw(g) {
      const pc = '#dcd4c6', sh = '#b8ae9e', or = '#d88a50', bl = '#5a86c0', gold = '#e8c060';
      for (const x of [7, 53]) { g.F(pc); g.p([x - 5, 76, x + 5, 76, x + 1.5, 52, x - 1.5, 52]); g.r(x - 0.5, 44, 1, 9); g.F(sh); g.p([x, 76, x + 5, 76, x + 1.5, 52, x, 52]); }
      g.F(pc); g.r(4, 76, 52, 8); g.r(10, 66, 40, 10); g.r(16, 57, 28, 9);
      g.p([18, 58, 42, 58, 34, 24, 31, 10, 29, 10, 26, 24]); g.r(29.4, 0, 1.2, 11);
      g.F(sh); g.p([30, 58, 42, 58, 34, 24, 31, 10, 30, 10]); g.r(4, 82, 52, 2); g.r(10, 74, 40, 2); g.r(16, 64, 28, 2);
      g.F('#8a7a6a'); g.r(28.5, 58, 3, 26);
      for (let y = 26; y < 57; y += 5) { const f = (y - 10) / 48, hw = 1 + f * 11; g.F(sh); g.r(30 - hw, y, hw * 2, 0.8); }
      let k = 0; for (let y = 28; y < 80; y += 4) for (let x = 6; x < 54; x += 5) {
        const f = y < 58 ? (y - 10) / 48 * 11 + 1 : y < 66 ? 14 : y < 76 ? 20 : 26;
        if (Math.abs(x - 30) < f - 1) { g.F([or, bl, gold][k++ % 3]); g.r(x + (y % 8 ? 0 : 2), y, 1, 1); }
      }
      g.F(gold); g.r(29.4, 0, 1.2, 2); g.r(27.6, 3, 4.8, 0.8);
    } },
  { id: 'halong', name: 'HA LONG BAY', city: 'VIETNAM', country: 'Vietnam', themes: ['country', 'train'], w: 96, h: 46,
    colors: { body: '#4e7a5a', light: '#8ac0d0' },
    draw(g) { g.p([0, 46, 4, 18, 10, 10, 18, 16, 20, 46]); g.p([24, 46, 28, 4, 36, 0, 42, 8, 44, 46]); g.p([50, 46, 54, 22, 60, 16, 66, 24, 66, 46]); g.p([72, 46, 76, 12, 84, 10, 90, 20, 92, 46]); g.L(); g.r(0, 44, 96, 2); } },
  { id: 'mayon', name: 'MAYON VOLCANO', city: 'ALBAY', country: 'Philippines', themes: ['country'], w: 96, h: 54,
    colors: { body: '#6a7a5e', light: '#e0e0d8' },
    draw(g) { g.p([0, 54, 44, 8, 52, 8, 96, 54]); g.c(50, 4, 3); g.c(55, 2, 2); g.L(); g.p([42, 12, 44, 8, 52, 8, 54, 12, 48, 15]); } },
  { id: 'petronas', name: 'PETRONAS TOWERS', city: 'KUALA LUMPUR', country: 'Malaysia', themes: ['avenue'], w: 44, h: 100,
    draw(g) { for (const x of [4, 28]) { g.r(x, 30, 12, 70); g.r(x + 1, 18, 10, 14); g.r(x + 3, 8, 6, 12); g.r(x + 5.5, 0, 1, 10); } g.r(16, 52, 12, 3); g.L(); for (let y = 34; y < 98; y += 5) { g.r(6, y, 8, 1); g.r(30, y, 8, 1); } } },
  { id: 'burj', name: 'BURJ KHALIFA', city: 'DUBAI', country: 'UAE', themes: ['avenue'], w: 30, h: 120,
    draw(g) { g.r(4, 90, 22, 30); g.r(7, 64, 16, 28); g.r(10, 40, 10, 26); g.r(12, 20, 6, 22); g.r(14, 0, 2, 22); g.L(); for (let y = 24; y < 118; y += 6) g.r(14, y, 2, 2); } },
  { id: 'pearl', name: 'ORIENTAL PEARL TOWER', city: 'SHANGHAI', country: 'China', themes: ['avenue'], w: 34, h: 104,
    draw(g) { g.p([4, 104, 15, 70, 19, 70, 30, 104]); g.r(15, 14, 4, 60); g.c(17, 74, 10); g.c(17, 38, 7); g.c(17, 18, 4); g.r(16.5, 0, 1, 16); g.L(); g.r(11, 72, 4, 2); g.r(13, 36, 3, 2); } },
  // When picked, the Great Wall runs along a rolling ridge through the whole of The Long Way Round
  // (span: drawn by the renderer, see LW.Landmarks); draw() is only its picture for menus.
  { id: 'greatwall', name: 'GREAT WALL', city: 'CHINA', country: 'China', themes: ['country'], w: 120, h: 40, span: true,
    colors: { body: '#a89a7a', light: '#e0d8c0' },
    draw(g) { g.p([0, 40, 0, 30, 30, 16, 60, 26, 90, 10, 120, 22, 120, 40]); for (const [x, y] of [[28, 8], [88, 2]]) g.r(x, y, 10, 12); for (let x = 2; x < 118; x += 6) g.r(x, 12 + Math.abs(60 - x) * 0.1, 3, 2); g.L(); g.r(31, 12, 4, 4); g.r(91, 6, 4, 4); } },
  { id: 'marinabay', name: 'MARINA BAY SANDS', city: 'SINGAPORE', country: 'Singapore', themes: ['avenue'], w: 70, h: 62,
    draw(g) { for (const x of [6, 28, 50]) g.r(x, 10, 14, 52); g.p([0, 8, 70, 4, 72, 10, 0, 12]); g.L(); for (let y = 16; y < 60; y += 5) for (const x of [8, 30, 52]) g.r(x, y, 10, 1); } },
  // ---------------------------------------------------------------- Africa
  { id: 'tablemtn', name: 'TABLE MOUNTAIN', city: 'CAPE TOWN', country: 'South Africa', themes: ['country', 'train'], w: 110, h: 42,
    colors: { body: '#7e7a6a', light: '#f6f6f2' },
    draw(g) { g.p([0, 42, 12, 10, 18, 6, 88, 6, 96, 14, 110, 42]); g.L(); g.r(18, 6, 70, 2); } },
  { id: 'mtkenya', name: 'MOUNT KENYA', city: 'KENYA', country: 'Kenya', themes: ['country'], w: 90, h: 56,
    colors: { body: '#5e6a78', light: '#ffffff' },
    draw(g) { g.p([0, 56, 30, 22, 38, 14, 42, 4, 46, 12, 50, 2, 56, 18, 66, 26, 90, 56]); g.L(); g.p([38, 14, 42, 4, 46, 12, 50, 2, 54, 14, 48, 18, 44, 14, 40, 18]); } },
  { id: 'kicc', name: 'KICC TOWER', city: 'NAIROBI', country: 'Kenya', themes: ['avenue'], w: 50, h: 76,
    draw(g) { g.r(10, 18, 16, 58); g.p([6, 20, 30, 20, 26, 12, 10, 12]); g.p([12, 12, 24, 12, 18, 4]); g.p([30, 76, 38, 56, 48, 76]); g.L(); for (let y = 24; y < 72; y += 4) g.r(12, y, 12, 1); } },
  { id: 'accra', name: 'INDEPENDENCE ARCH', city: 'ACCRA', country: 'Ghana', themes: ['train', 'street'], w: 56, h: 44,
    colors: { body: '#e8e4dc', light: '#3a3a3a' },
    draw(g) { g.r(2, 12, 52, 32); g.r(14, 4, 28, 10); g.X(); for (const x of [8, 22, 36]) g.p([x, 44, x, 26, x + 6, 18, x + 12, 26, x + 12, 44]); g.L(); g.p([28, 5, 29.5, 8, 33, 8, 30.5, 10, 31.5, 13, 28, 11, 24.5, 13, 25.5, 10, 23, 8, 26.5, 8]); } },
  // Hassan II Mosque: the cream minaret banded and panelled in green zellij tiles with its
  // domed lantern and golden finial, and the prayer hall under green-tiled roofs.
  { id: 'hassan2', name: 'HASSAN II MOSQUE', city: 'CASABLANCA', country: 'Morocco', themes: ['train', 'sunset'], w: 70, h: 104,
    paint: true, flat: true,
    draw(g) {
      const cr = '#ece2cc', sh = '#c8bca4', gr = '#2e8a6e', grDk = '#1e6a52', dk = '#5a4e40', gold = '#d8b060';
      const pointed = (x0, x1, spring, apex, bottom) => { const c = (x0 + x1) / 2; g.p([x0, bottom, x0, spring, c, apex, x1, spring, x1, bottom]); };
      g.F(cr); g.r(24, 74, 46, 30); g.F(gr); g.p([22, 75, 72, 75, 67, 67, 27, 67]); g.F(grDk); g.p([47, 67, 67, 67, 72, 75, 47, 75]);
      g.F(gr); g.p([36, 68, 58, 68, 55, 63, 39, 63]);
      g.F(dk); for (let x = 27; x < 68; x += 5) pointed(x, x + 3, 84, 81, 96);
      g.F(sh); g.r(24, 100, 46, 4);
      g.F(cr); g.r(2, 14, 16, 90); g.F(sh); g.r(14, 14, 4, 90);
      g.F(gr); for (const y of [24, 46, 68, 90]) g.r(2, y, 16, 1.6);
      for (const y of [28, 50, 72]) { pointed(5, 15, y + 6, y + 1, y + 14); }
      g.F(grDk); for (const y of [28, 50, 72]) { g.r(7, y + 7, 6, 6); }
      g.F(cr); g.r(2, 12, 16, 2); for (let x = 2; x < 18; x += 3) g.r(x, 10.5, 1.6, 2);
      g.F(cr); g.r(5, 4.5, 10, 7); g.F(gr); g.d(10, 4.8, 5, 3); g.r(6.5, 6.5, 7, 1);
      g.F(gold); g.r(9.6, 0, 0.8, 3); g.c(10, 1.5, 0.9);
    } },
  { id: 'lagostheatre', name: 'NATIONAL THEATRE', city: 'LAGOS', country: 'Nigeria', themes: ['train'], w: 80, h: 32,
    draw(g) { g.p([0, 32, 6, 14, 20, 6, 60, 6, 74, 14, 80, 32]); g.p([16, 8, 64, 8, 58, 2, 22, 2]); g.L(); for (let x = 10; x < 72; x += 6) g.r(x, 20, 3, 6); } },
  { id: 'dakar', name: 'AFRICAN RENAISSANCE MONUMENT', city: 'DAKAR', country: 'Senegal', themes: ['train', 'sunset'], w: 50, h: 84,
    colors: { body: '#6e5c4c', light: '#b08860' },
    draw(g) { g.p([0, 84, 14, 60, 36, 60, 50, 84]); g.p([16, 62, 22, 22, 28, 22, 32, 62]); g.c(25, 18, 4); g.p([26, 26, 40, 6, 42, 8, 30, 30]); g.c(41, 5, 2); g.p([20, 34, 10, 50, 12, 52, 22, 40]); } },
  // Pyramids of Giza with the Sphinx: lit and shaded faces, stone courses, the surviving
  // casing cap on Khafre's pyramid and the small queens' pyramid in front.
  { id: 'pyramids', name: 'PYRAMIDS OF GIZA', city: 'CAIRO', country: 'Egypt', themes: ['train', 'sunset'], w: 110, h: 48,
    paint: true, flat: true,
    draw(g) {
      const lit = '#ecc890', sh = '#b08850', cLit = '#cfa468', cSh = '#94703e';
      const pyr = (x0, ax, ay, x1, split) => {
        g.F(lit); g.p([x0, 48, ax, ay, split, 48]); g.F(sh); g.p([ax, ay, x1, 48, split, 48]);
        for (let y = ay + 3; y < 47; y += 3) {
          const f = (y - ay) / (48 - ay), l = ax + (x0 - ax) * f, sp = ax + (split - ax) * f, r = ax + (x1 - ax) * f;
          g.F(cLit); g.r(l + 0.5, y, sp - l - 0.5, 0.7); g.F(cSh); g.r(sp, y, r - sp - 0.5, 0.7);
        }
      };
      pyr(0, 32, 10, 64, 40);
      pyr(42, 76, 4, 110, 84);
      g.F('#f2dca8'); g.p([76, 4, 71.6, 10, 79, 10.6, 81.4, 10]);
      pyr(86, 94, 38, 102, 96);
      g.F('#d8b070'); g.r(6, 43, 12, 5); g.r(16, 38.5, 4.5, 5.5); g.r(18, 46, 5, 2);
      g.F(sh); g.r(16, 40, 1, 4); g.r(6, 46, 12, 2); g.F('#7a5a34'); g.r(19.5, 40.5, 0.8, 1);
    } },
  // Kilimanjaro: Kibo's broad flat summit with its glaciers, jagged Mawenzi to the left,
  // savanna foothills and an acacia.
  { id: 'kilimanjaro', name: 'KILIMANJARO', city: 'KILIMANJARO', country: 'Tanzania', themes: ['country'], w: 120, h: 46,
    paint: true, flat: true,
    draw(g) {
      g.F('#7a7060'); g.p([0, 46, 20, 36, 30, 28, 34, 20, 36, 24, 38, 18, 41, 25, 46, 26, 60, 14, 72, 10, 88, 10, 100, 16, 120, 46]);
      g.F('#5e5648'); g.p([88, 10, 100, 16, 120, 46, 96, 46, 92, 24]); g.p([38, 18, 41, 25, 46, 26, 40, 30]);
      g.F('#ffffff'); g.p([64, 12, 72, 10, 88, 10, 95, 13.5, 90, 15, 86, 13, 82, 16.5, 78, 13, 74, 16, 69, 13]); g.p([36, 23, 38, 18, 39.5, 21]);
      g.F('#7a9a4a'); g.p([0, 46, 14, 40, 40, 38, 70, 40, 100, 38, 120, 46]);
      g.F('#3e5a2e'); g.r(16, 37, 1, 9); g.e(16, 36.5, 7, 1.8); g.r(104, 39, 1, 7); g.e(104, 38.6, 5, 1.4);
    } },
  // The Great Mosque of Djenne: the world's largest mud-brick building, three tall towers
  // with ostrich-egg finials, pointed buttresses and rows of palm-wood toron sticking out.
  { id: 'djenne', name: 'GREAT MOSQUE', city: 'DJENNE', country: 'Mali', themes: ['sunset', 'train'], w: 76, h: 46,
    paint: true, flat: true,
    draw(g) {
      const mud = '#b8865a', sh = '#94683e', dk = '#5a3a24', lt = '#d8a878';
      g.F(mud); g.r(0, 22, 76, 24);
      for (const x of [4, 24, 30, 48, 54, 72]) { g.r(x - 1.5, 15, 3, 31); g.p([x - 1.5, 15, x, 11, x + 1.5, 15]); }
      for (const x of [14, 38, 62]) { g.r(x - 5, 9, 10, 37); g.d(x, 9.4, 5, 4); }
      g.F(sh); for (const x of [14, 38, 62]) g.r(x + 2.5, 8, 2.5, 38); g.r(0, 42, 76, 4);
      g.F(lt); for (const x of [14, 38, 62]) { g.c(x, 3.4, 1.2); g.r(x - 5, 9, 1, 37); }
      g.F(dk); for (const y of [17, 26, 35]) for (let x = 1; x < 76; x += 3) g.r(x, y + ((x * 7) % 3 === 0 ? 0 : 1), 1, 1);
      g.r(36, 36, 4, 10);
    } },
  // Victoria Falls (Mosi-oa-Tunya, "the smoke that thunders"): a mile of white water pouring
  // off a basalt cliff into the gorge, spray rising, a rainbow in the mist.
  { id: 'victoriafalls', name: 'VICTORIA FALLS', city: 'VICTORIA FALLS', country: 'Zimbabwe', themes: ['country'], w: 110, h: 44,
    paint: true, flat: true,
    draw(g) {
      g.F('#5e5040'); g.r(0, 9, 110, 31);
      g.F('#4a7a3a'); g.r(0, 6, 110, 4); for (let x = 3; x < 110; x += 9) g.e(x, 6, 3.4, 2.2);
      g.F('#eef4f8'); for (let x = 1; x < 108; x += 4) g.r(x + (x % 3), 10, 2.6 - (x % 5) * 0.2, 30);
      g.F('#c8d8e2'); for (let x = 3; x < 108; x += 4) g.r(x, 12, 0.6, 26);
      g.F('#e8f0f4'); for (const [x, r] of [[12, 6], [30, 7], [50, 8], [72, 7], [94, 6]]) g.e(x, 41, r * 1.6, r * 0.8);
      for (const [x, y] of [[20, 32], [44, 30], [66, 31], [88, 33]]) g.c(x, y, 3);
      const bow = ['#e86a6a', '#f0c060', '#7ac07a', '#6a8ad8'];
      bow.forEach((col, i) => { g.F(col); for (let a = 0.15; a < Math.PI - 0.15; a += 0.08) g.r(70 + Math.cos(a) * (16 - i), 42 - Math.sin(a) * (14 - i), 1, 1); });
    } },
  // The Avenue of the Baobabs near Morondava: giant bottle-trunked trees with little crowns
  // along a red dirt road.
  { id: 'baobabs', name: 'AVENUE OF THE BAOBABS', city: 'MORONDAVA', country: 'Madagascar', themes: ['country', 'sunset'], w: 90, h: 56,
    paint: true, flat: true,
    draw(g) {
      g.F('#c08a5a'); g.r(0, 52, 90, 4); g.F('#d8a070'); g.r(0, 52, 90, 1);
      for (const [x, h, w] of [[10, 44, 7], [30, 52, 8], [54, 40, 6], [76, 48, 7]]) {
        const top = 52 - h;
        g.F('#9a6a4a'); g.p([x - w / 2 - 1, 52, x - w / 2, top + 6, x + w / 2, top + 6, x + w / 2 + 1, 52]);
        g.F('#7a5034'); g.p([x + w / 4, 52, x + w / 4, top + 6, x + w / 2, top + 6, x + w / 2 + 1, 52]);
        g.F('#8a5e40'); g.p([x - 1, top + 7, x - 5, top + 1, x - 4, top, x, top + 5]); g.p([x + 1, top + 7, x + 5, top + 1, x + 6, top + 2, x + 2, top + 7]); g.r(x - 0.5, top - 1, 1, 7);
        g.F('#4a6a3a'); g.e(x - 4.5, top, 3, 1.6); g.e(x + 5.5, top + 1, 3, 1.6); g.e(x, top - 1.5, 3, 1.6);
      }
    } },
  // Abu Simbel: the rock-cut temple of Ramesses II, four seated colossi (one broken, its
  // head and torso fallen at its feet) either side of the doorway, baboons along the top.
  { id: 'abusimbel', name: 'ABU SIMBEL', city: 'ASWAN', country: 'Egypt', themes: ['train', 'sunset'], w: 92, h: 44,
    paint: true, flat: true,
    draw(g) {
      const sand = '#d4a870', sh = '#b0844e', dk = '#6a4a2a', lt = '#e8c490';
      g.F(sh); g.p([0, 44, 2, 6, 90, 6, 92, 44]);
      g.F(sand); g.p([3, 44, 5, 8, 87, 8, 89, 44]);
      g.F(dk); for (let x = 6; x < 87; x += 3) g.r(x, 6.5, 1.4, 1.2); g.r(43.5, 30, 5, 14);
      [12, 30, 62, 80].forEach((x, i) => {
        g.F('#94663a'); g.r(x - 7, 9, 14, 35);
        g.F(sand);
        if (i === 1) { g.r(x - 4, 30, 8, 2); g.F(lt); g.r(x - 7, 40, 7, 4); g.r(x + 1, 41, 4, 3); g.F(sand); }
        else {
          g.r(x - 3, 10, 6, 6); g.r(x - 1.5, 6.5, 3, 3.6); g.p([x - 4.6, 11, x - 3, 19, x - 3, 11]); g.p([x + 4.6, 11, x + 3, 19, x + 3, 11]);
          g.r(x - 4.5, 16, 9, 11); g.F(lt); g.r(x - 2, 11, 3, 4); g.r(x - 4.5, 16, 2, 11); g.F(dk); g.r(x - 1.6, 12, 0.8, 0.8); g.r(x + 0.8, 12, 0.8, 0.8); g.F(sand);
        }
        g.r(x - 5, 26, 10, 4); g.r(x - 4, 30, 3, 14); g.r(x + 1, 30, 3, 14);
        g.F(lt); g.r(x - 4, 26, 1, 18); g.F(dk); g.r(x - 0.5, 31, 1, 13);
      });
    } },
  // ---------------------------------------------------------------- the Americas
  // Willis Tower: black bundled tubes stepping back, with its two white-tipped antennas.
  { id: 'willis', name: 'WILLIS TOWER', city: 'CHICAGO', country: 'USA', themes: ['avenue'], w: 30, h: 114,
    draw(g) {
      g.r(3, 64, 24, 50); g.r(3, 40, 9, 24); g.r(11, 24, 10, 40); g.r(19, 50, 8, 14);
      g.r(12.5, 0, 1, 24); g.r(18.5, 4, 1, 20);
      g.S(); g.r(19, 24, 2, 40); g.r(23, 50, 4, 64);
      g.D(); for (const y of [42, 66, 92]) g.r(3, y, 24, 2); for (let x = 5; x < 26; x += 3) g.r(x, 68, 1, 22);
      g.L(); for (let y = 28; y < 110; y += 7) for (let x = 13; x < 19; x += 3) if ((x + y) % 2) g.r(x, y, 1, 2);
      g.r(12.5, 0, 1, 1); g.r(18.5, 4, 1, 1);
    } },
  // Space Needle: three pairs of legs pinched at the waist, the flying-saucer top and spire.
  { id: 'spaceneedle', name: 'SPACE NEEDLE', city: 'SEATTLE', country: 'USA', themes: ['avenue'], w: 34, h: 104,
    draw(g) {
      g.p([5, 104, 9, 104, 16.5, 54, 15, 54]); g.p([25, 104, 29, 104, 19, 54, 17.5, 54]);
      g.r(14, 52, 6, 3); g.r(13, 84, 8, 2); g.r(16, 28, 2, 76);
      g.p([15, 54, 19, 54, 24, 30, 10, 30]);
      g.e(17, 27, 15, 3.4); g.p([5, 25, 29, 25, 23, 19, 11, 19]); g.r(13, 15, 8, 4); g.r(16.5, 0, 1, 16);
      g.S(); g.p([17, 54, 19, 54, 24, 30, 17, 30]); g.p([17, 19, 23, 19, 29, 25, 17, 25]);
      g.D(); g.r(16.5, 56, 1, 28); g.r(16.5, 86, 1, 18); g.r(4, 28, 26, 1);
      g.L(); for (let x = 5; x < 30; x += 3) g.r(x, 26, 1, 1); g.r(16.5, 0, 1, 1);
    } },
  // Statue of Liberty: the copper-green figure (torch raised, tablet held, seven-ray crown)
  // standing on the granite pedestal and the star-shaped fort, about half and half.
  { id: 'liberty', name: 'STATUE OF LIBERTY', city: 'NEW YORK', country: 'USA', themes: ['sunset'], w: 30, h: 92,
    paint: true, flat: true,
    draw(g) {
      const stone = '#cfc4b0', stoneSh = '#ab9f8a', cu = '#78b8a0', cuSh = '#57917c', cuDk = '#3e6e5e';
      g.F('#8a8478'); g.r(0, 86, 30, 6); g.F('#9c9484'); g.p([2, 86, 28, 86, 26, 82, 4, 82]);
      g.F(stone); g.p([6, 82, 24, 82, 23, 60, 7, 60]); g.r(5, 57, 20, 4); g.r(6, 55, 18, 2);
      g.F(stoneSh); g.p([15, 82, 24, 82, 23, 60, 15, 60]); g.r(15, 57, 10, 4);
      g.F('#6a6052'); g.r(11, 65, 2, 7); g.r(17, 65, 2, 7); g.r(7, 62, 16, 1); g.r(7, 76, 16, 1);
      g.F(cu); g.p([10, 55, 20, 55, 19, 34, 18, 28, 12, 28, 11, 34]); g.r(11, 25, 8, 5); g.c(15, 21, 3.2);
      for (const a of [-1.1, -0.55, 0, 0.55, 1.1]) {
        const sx = Math.sin(a), cy = Math.cos(a);
        g.p([15 + sx * 3 - cy * 0.9, 21 - cy * 3 - sx * 0.9, 15 + sx * 7.5, 21 - cy * 7.5, 15 + sx * 3 + cy * 0.9, 21 - cy * 3 + sx * 0.9]);
      }
      g.p([17, 26, 19.5, 26, 22, 6, 20, 6]);
      g.F(cuSh); g.p([16, 55, 20, 55, 19, 34, 18, 28, 16.5, 28]); g.p([9, 30, 13, 29, 13.5, 38, 9.5, 39]); g.r(15.6, 20, 1.2, 3);
      g.F(cuDk); g.r(13, 40, 0.8, 14); g.r(15.5, 38, 0.8, 16); g.r(18, 42, 0.8, 12);
      g.F('#c8a050'); g.r(19.5, 4, 3, 2.5); g.F('#ffd04a'); g.p([19.8, 4.2, 22.4, 4.2, 21.2, 0]);
    } },
  // Golden Gate Bridge in International Orange: art-deco towers (two legs with stacked
  // portals), the sagging main cables with suspenders, the trussed deck and the piers.
  { id: 'goldengate', name: 'GOLDEN GATE BRIDGE', city: 'SAN FRANCISCO', country: 'USA', themes: ['train', 'sunset'], w: 130, h: 64,
    paint: true, flat: true,
    draw(g) {
      const o = '#c84a2a', osh = '#98321c', olit = '#f07a4a';
      const cable = x => x < 33 ? 2 + (1 - x / 33) * 44 : x < 99 ? 42 - Math.pow((x - 66) / 33, 2) * 40 : 2 + ((x - 99) / 31) * 44;
      g.F(osh); for (let x = 2; x < 130; x += 4) { if (Math.abs(x - 33) < 4 || Math.abs(x - 99) < 4) continue; const y = cable(x) + 1.5; if (y < 46) g.r(x, y, 0.8, 46 - y); }
      g.F('#8a7a70'); for (const x of [30, 96]) g.r(x - 1, 56, 8, 8);
      for (const x of [30, 96]) {
        g.F(o); g.r(x, 0, 2, 58); g.r(x + 4, 0, 2, 58); g.r(x, 0, 6, 2);
        for (const y of [11, 22, 33, 52]) g.r(x, y, 6, 1.6);
        g.F(olit); g.r(x, 0, 0.8, 58); g.r(x + 4, 0, 0.8, 58);
        g.F(osh); g.r(x + 1.4, 2, 0.6, 56); g.r(x + 5.4, 2, 0.6, 56);
      }
      g.F(o); g.r(0, 45, 130, 2.4); g.F(osh); g.r(0, 47.4, 130, 2);
      g.X(); for (let x = 1; x < 130; x += 3) g.r(x, 47.8, 1.4, 1.2);
      g.F(o); for (let x = 0; x <= 130; x += 1) g.r(x, cable(x), 1.2, 1.6);
      g.F(olit); g.r(0, 45, 130, 0.8);
    } },
  { id: 'cntower', name: 'CN TOWER', city: 'TORONTO', country: 'Canada', themes: ['avenue'], w: 26, h: 114,
    draw(g) { g.p([6, 114, 20, 114, 14, 42, 12, 42]); g.e(13, 40, 8, 5); g.r(12, 14, 2, 28); g.e(13, 22, 3, 2); g.r(12.5, 0, 1, 16); g.L(); g.r(6, 39, 14, 1); } },
  { id: 'habitat67', name: 'HABITAT 67', city: 'MONTREAL', country: 'Canada', themes: ['industrial'], w: 70, h: 50,
    draw(g) { for (const [x, y] of [[0, 38], [12, 38], [24, 38], [36, 38], [48, 38], [6, 26], [20, 28], [34, 24], [48, 28], [14, 14], [30, 12], [42, 16], [24, 2]]) g.r(x, y, 14, 12); g.L(); for (const [x, y] of [[3, 42], [27, 42], [9, 30], [37, 28], [17, 18], [45, 20], [27, 6]]) g.r(x, y, 4, 3); } },
  { id: 'angel', name: 'ANGEL OF INDEPENDENCE', city: 'MEXICO CITY', country: 'Mexico', themes: ['sunset', 'street'], w: 24, h: 94,
    colors: { body: '#d8d0c4', light: '#e8c060' },
    draw(g) { g.r(2, 78, 20, 16); g.r(8, 20, 8, 60); g.r(6, 16, 12, 5); g.c(12, 10, 3); g.p([9, 10, 2, 4, 8, 8]); g.p([15, 10, 22, 4, 16, 8]); g.L(); for (let y = 28; y < 76; y += 8) g.r(9, y, 6, 1); } },
  // El Capitolio: long white limestone wings, the columned portico at the top of the great
  // stairway, the colonnaded drum and the grey dome with its lantern.
  { id: 'capitolio', name: 'EL CAPITOLIO', city: 'HAVANA', country: 'Cuba', themes: ['sunset', 'street'], w: 90, h: 66,
    paint: true, flat: true,
    draw(g) {
      const st = '#ece6d8', sh = '#c8c0b0', dk = '#6a6258', dome = '#d4d0c8';
      g.F(st); g.r(2, 44, 86, 22); g.F(sh); g.r(2, 62, 86, 4); g.r(2, 44, 86, 1.4);
      g.F(dk); for (let x = 6; x < 86; x += 5) if (x < 28 || x > 60) { g.r(x, 48, 2, 5); g.r(x, 55, 2, 5); }
      g.F(st); g.r(30, 38, 30, 24); g.p([29, 39, 61, 39, 45, 32]);
      g.F(sh); g.p([33, 38, 57, 38, 45, 34]);
      g.F(dk); for (let i = 0; i < 7; i++) g.r(32.4 + i * 4.2, 42, 2, 14);
      g.F(sh); g.r(28, 58, 34, 8); g.F(st); for (let y = 59; y < 66; y += 2) g.r(28, y, 34, 1);
      g.F(st); g.r(34, 24, 22, 10); g.F(dk); for (let i = 0; i < 7; i++) g.r(35.4 + i * 3, 26, 1.4, 6);
      g.F(sh); g.d(45, 24.5, 11, 13); g.F(dome); g.d(43.8, 24.5, 9.8, 12.4);
      g.F(sh); for (const x of [39, 45]) g.r(x, 13, 0.8, 11);
      g.F(st); g.r(42.5, 8, 5, 4); g.d(45, 8.2, 2.6, 2.2); g.r(44.5, 2, 1, 5);
      g.F('#d8b060'); g.r(44.5, 1, 1, 1.5);
    } },
  { id: 'arenal', name: 'ARENAL VOLCANO', city: 'COSTA RICA', country: 'Costa Rica', themes: ['country'], w: 90, h: 52,
    colors: { body: '#4e6e4a', light: '#c8c8c0' },
    draw(g) { g.p([0, 52, 40, 6, 48, 4, 90, 52]); g.c(46, 2, 2); g.c(51, 0, 1.5); } },
  // Christ the Redeemer on Corcovado, in real colours: the pale soapstone statue (arm span
  // about equal to its height, a slim robed column) on its pedestal, crowning the forested
  // peak with its bare granite cliff falling away on one side.
  { id: 'christ', name: 'CHRIST THE REDEEMER', city: 'RIO DE JANEIRO', country: 'Brazil', themes: ['country', 'sunset'], w: 72, h: 86,
    paint: true, flat: true,
    draw(g) {
      const cx = 38, stone = '#e8e4da', stoneSh = '#b8b2a6', forest = '#3e7a46', forestDk = '#2a5a36', forestLt = '#5e9a5a';
      // the mountain: gentle wooded slope on the left, sheer granite cliff on the right
      g.F(forest); g.p([0, 86, 8, 74, 16, 64, 24, 52, 30, 42, 34, 37, 42, 37, 46, 42, 50, 54, 52, 66, 58, 76, 72, 86]);
      g.F('#8e8a80'); g.p([42, 37, 46, 42, 50, 54, 52, 66, 55, 72, 48, 70, 45, 56, 43, 44]);
      g.F('#a8a498'); g.p([42, 37, 44, 40, 46, 52, 45, 60, 43, 50]);
      g.F(forestLt); for (const [x, y] of [[10, 74], [18, 64], [24, 56], [28, 48], [14, 80], [32, 44]]) g.r(x, y, 3, 2);
      g.F(forestDk); for (const [x, y] of [[6, 80], [20, 70], [26, 62], [12, 76], [30, 52], [36, 42], [54, 78], [60, 80], [22, 78]]) g.r(x, y, 2, 2);
      // pedestal and chapel base
      g.F(stoneSh); g.r(33, 34, 10, 4);
      g.F(stone); g.r(34, 29, 8, 6);
      g.F(stoneSh); g.r(40, 29, 2, 6);
      // the figure: robe, arms, head
      g.F(stone);
      g.p([35.5, 5, 40.5, 5, 41.5, 26, 42.5, 29, 33.5, 29, 34.5, 26]);
      g.p([cx - 13, 5.5, cx + 13, 5.5, cx + 13, 7.2, cx + 4, 9.5, cx - 4, 9.5, cx - 13, 7.2]);
      g.c(cx, 2.4, 2.2);
      g.F(stoneSh); g.p([39, 6, 40.5, 6, 41.5, 26, 42.5, 29, 40, 29]); g.r(cx - 13, 7, 26, 0.9); g.r(cx + 0.6, 0.6, 1.4, 3.6);
    } },
  { id: 'obelisco', name: 'OBELISCO', city: 'BUENOS AIRES', country: 'Argentina', themes: ['sunset', 'street'], w: 14, h: 94,
    colors: { body: '#ece8e0', light: '#a8b8c8' },
    draw(g) { g.p([2, 94, 12, 94, 10, 8, 7, 0, 4, 8]); g.L(); g.r(6, 30, 2, 3); } },
  // Moai on their ahu (Ahu Tongariki): grey volcanic stone, heavy brows over deep eyes, long
  // noses, ears and carved arms; one still wears its red pukao topknot.
  { id: 'moai', name: 'MOAI', city: 'RAPA NUI', country: 'Chile', themes: ['country', 'sunset'], w: 60, h: 36,
    paint: true, flat: true,
    draw(g) {
      const s = '#6e645a', sh = '#544a42', dk = '#2e2824', lit = '#8a8074';
      g.F('#8a8070'); g.r(0, 30, 60, 6); g.F('#6a6256'); g.r(0, 34, 60, 2); for (let x = 3; x < 60; x += 7) g.r(x, 31, 1, 3);
      [[4, 1], [18, 3], [32, 0], [46, 2]].forEach(([x, dy], i) => {
        g.F(s); g.r(x, 16 + dy, 10, 14 - dy); g.r(x + 1, 3 + dy, 8, 14);
        g.F(sh); g.r(x, 6 + dy, 1.2, 6); g.r(x + 8.8, 6 + dy, 1.2, 6); g.r(x + 7, 3 + dy, 2, 27 - dy); g.r(x + 1.4, 20 + dy, 1, 8); g.r(x + 7.6, 20 + dy, 1, 8);
        g.F(dk); g.r(x + 1, 8 + dy, 8, 1.6); g.r(x + 3, 15 + dy, 4, 1);
        g.F(lit); g.r(x + 4, 9.6 + dy, 2, 5); g.r(x + 1, 3 + dy, 6, 1);
        if (i === 1) { g.F('#9a4a3a'); g.r(x + 1.5, dy, 7, 3.2); g.F('#7a3428'); g.r(x + 6.5, dy, 2, 3.2); }
      });
    } },
  { id: 'cartagena', name: 'CLOCK TOWER GATE', city: 'CARTAGENA', country: 'Colombia', themes: ['sunset', 'street'], w: 50, h: 66,
    colors: { body: '#d8b060', light: '#f8f0dc' },
    draw(g) { g.r(2, 40, 46, 26); g.r(16, 14, 18, 28); g.r(19, 4, 12, 12); g.d(25, 4, 6, 4); g.X(); for (const x of [6, 21, 36]) g.p([x, 66, x, 52, x + 4, 48, x + 8, 52, x + 8, 66]); g.L(); g.c(25, 24, 4); } },
  { id: 'machupicchu', name: 'MACHU PICCHU', city: 'CUSCO', country: 'Peru', themes: ['country'], w: 90, h: 64,
    colors: { body: '#4e7a4a', light: '#d0c8b4' },
    draw(g) { g.p([0, 64, 20, 44, 40, 40, 52, 30, 60, 6, 66, 2, 72, 10, 76, 30, 90, 64]); g.L(); for (let i = 0; i < 5; i++) g.r(16 + i * 4, 48 + i * 3, 26 - i * 2, 1); } },
  // Torres del Paine: the three granite towers above their massif, snowfields, and the
  // turquoise glacial lake below.
  { id: 'torrespaine', name: 'TORRES DEL PAINE', city: 'PATAGONIA', country: 'Chile', themes: ['country'], w: 90, h: 64,
    paint: true, flat: true,
    draw(g) {
      g.F('#8a8a92'); g.p([30, 40, 32, 10, 36, 4, 40, 10, 41, 40]); g.p([42, 40, 44, 6, 47, 0, 50, 5, 52, 40]); g.p([54, 40, 56, 12, 59, 8, 62, 14, 63, 40]);
      g.F('#6a6a74'); g.p([37, 40, 36, 4, 40, 10, 41, 40]); g.p([48, 40, 47, 0, 50, 5, 52, 40]); g.p([60, 40, 59, 8, 62, 14, 63, 40]);
      g.F('#ffffff'); g.r(35, 4, 2, 2); g.r(46, 0.5, 2, 2); g.r(58, 8.5, 2, 2);
      g.F('#5a5a50'); g.p([0, 64, 10, 46, 24, 38, 66, 38, 80, 46, 90, 64]);
      g.F('#ffffff'); g.p([20, 42, 28, 38, 34, 40, 26, 44]); g.p([60, 40, 68, 39, 74, 44, 64, 43]);
      g.F('#4a8a50'); g.p([0, 64, 6, 56, 20, 58, 40, 56, 60, 58, 80, 55, 90, 64]);
      g.F('#5ab8c8'); g.r(8, 60, 74, 4); g.F('#a8e0ea'); g.r(8, 60, 74, 1);
    } },
  // Angel Falls, the world's highest waterfall, plunging in a white ribbon off the sheer
  // red cliffs of the Auyan-tepui table mountain into the jungle.
  { id: 'angelfalls', name: 'ANGEL FALLS', city: 'CANAIMA', country: 'Venezuela', themes: ['country'], w: 70, h: 90,
    paint: true, flat: true,
    draw(g) {
      g.F('#8a5a4a'); g.p([2, 90, 6, 22, 10, 9, 60, 9, 64, 22, 68, 90]);
      g.F('#6a4234'); g.p([50, 9, 60, 9, 64, 22, 68, 90, 54, 90]); for (const x of [14, 22, 44]) g.r(x, 14, 1, 60);
      g.F('#4a7a40'); g.r(10, 6.5, 50, 3); g.e(20, 7, 6, 1.6); g.e(46, 7, 7, 1.6);
      g.F('#f4f8fa'); g.r(33, 9, 2.4, 30); g.r(33.6, 42, 2, 24); g.r(34, 69, 1.6, 9);
      g.F('#dce8ee'); g.r(35, 12, 0.6, 60);
      g.F('#eef4f6'); g.e(35, 82, 9, 4); g.c(30, 79, 3); g.c(40, 80, 3);
      g.F('#2e6a3a'); g.p([0, 90, 4, 84, 12, 86, 20, 82, 26, 86, 44, 85, 52, 82, 60, 86, 70, 84, 70, 90]);
    } },
  // Sydney Opera House: white tiled shells in two groups (Concert Hall, Joan Sutherland
  // Theatre) plus the little restaurant shell, glass walls under their mouths, on the podium.
  { id: 'opera', name: 'SYDNEY OPERA HOUSE', city: 'SYDNEY', country: 'Australia', themes: ['sunset', 'avenue'], w: 96, h: 40,
    paint: true, flat: true,
    draw(g) {
      g.F('#c8a48a'); g.r(0, 30, 96, 10); g.F('#a8846a'); g.r(0, 37, 96, 3); g.F('#e0c8b0'); g.r(0, 30, 96, 1);
      for (let y = 32; y < 37; y += 2) g.r(2, y, 26 - (y - 32) * 2, 1);
      const shell = (x0, x1, tx, ty) => {
        const q = t => [(1 - t) * (1 - t) * tx + 2 * (1 - t) * t * x1 + t * t * x1, (1 - t) * (1 - t) * ty + 2 * (1 - t) * t * ty + t * t * 31];
        const curve = []; for (let t = 0; t <= 1.001; t += 0.125) curve.push(...q(t));
        g.F('#f4f2ec'); g.p([x0, 31, tx, ty, ...curve]);
        const mid = x0 + (x1 - x0) * 0.55, part = []; for (let t = 0.25; t <= 1.001; t += 0.125) part.push(...q(t));
        g.F('#d6d4cc'); g.p([...part, mid, 31]);
        g.F('#5a6a7a'); g.p([x0, 31, x0 + 3, 31, x0 + (tx - x0) * 0.3 + 1, 31 - (31 - ty) * 0.3]);
      };
      for (const sh of [[8, 26, 6, 16], [16, 36, 14, 8], [26, 46, 24, 3], [38, 52, 37, 12], [54, 68, 52, 15], [62, 78, 60, 9], [72, 86, 70, 14], [87, 95, 85, 22]]) shell(...sh);
    } },
  { id: 'skytower', name: 'SKY TOWER', city: 'AUCKLAND', country: 'New Zealand', themes: ['avenue'], w: 22, h: 100,
    draw(g) { g.p([6, 100, 16, 100, 12, 46, 10, 46]); g.e(11, 42, 7, 6); g.r(10, 14, 2, 26); g.r(10.5, 0, 1, 16); g.L(); g.r(5, 41, 12, 1); } },
  { id: 'taranaki', name: 'MOUNT TARANAKI', city: 'NEW ZEALAND', country: 'New Zealand', themes: ['country'], w: 100, h: 50,
    colors: { body: '#4e7a5a', light: '#ffffff' },
    draw(g) { g.p([0, 50, 46, 6, 54, 6, 100, 50]); g.L(); g.p([42, 10, 46, 6, 54, 6, 58, 10, 50, 14]); } },
  // A Fijian island: white sand, a thatched bure with its tall ridge roof, and palms.
  { id: 'fiji', name: 'ISLAND BURE', city: 'FIJI', country: 'Fiji', themes: ['country', 'sunset'], w: 70, h: 42,
    paint: true, flat: true,
    draw(g) {
      g.F('#e8d8a8'); g.e(35, 42, 34, 8); g.F('#5a9a4a'); g.e(32, 38.5, 20, 3);
      g.F('#c8a070'); g.r(20, 26, 16, 11); g.F('#a8804e'); g.r(32, 26, 4, 11); g.F('#4a3424'); g.r(26, 30, 4, 7);
      g.F('#9a7448'); g.p([16, 28, 28, 15, 40, 28]); g.F('#7a5a38'); g.p([28, 15, 40, 28, 28, 28]); g.r(27, 13.5, 2, 2.5);
      for (const [x, h] of [[48, 30], [58, 24]]) {
        g.F('#8a6a48'); g.p([x, 40, x + 2, 40, x + 4, 40 - h, x + 2, 40 - h]);
        g.F('#3e8a4a'); g.p([x + 3, 40 - h, x - 8, 40 - h + 4, x + 3, 40 - h - 2]); g.p([x + 3, 40 - h, x + 14, 40 - h + 4, x + 3, 40 - h - 2]);
        g.F('#2a6a38'); g.p([x + 3, 40 - h, x - 4, 40 - h + 6, x + 3, 40 - h + 1]); g.p([x + 3, 40 - h, x + 10, 40 - h + 6, x + 3, 40 - h + 1]);
      }
    } }
];
