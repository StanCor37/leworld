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
  { id: 'avala', name: 'AVALA TOWER', city: 'BELGRADE', country: 'Serbia', themes: ['industrial', 'country'], w: 22, h: 92,
    draw(g) { g.p([2, 92, 20, 92, 12, 52, 10, 52]); g.r(10, 16, 2, 38); g.e(11, 26, 6, 4); g.r(10.5, 0, 1, 18); g.L(); g.r(7, 25, 8, 1); } },
  { id: 'stsava', name: 'TEMPLE OF SAINT SAVA', city: 'BELGRADE', country: 'Serbia', themes: ['street', 'sunset'], w: 60, h: 66,
    draw(g) {
      g.r(6, 38, 48, 28); g.d(30, 38, 18, 20); g.r(29, 10, 2, 9);
      g.d(10, 46, 6, 6); g.d(50, 46, 6, 6); g.r(4, 46, 12, 20); g.r(44, 46, 12, 20);
      g.L(); for (let x = 14; x < 48; x += 8) g.r(x, 46, 3, 7); g.r(26, 52, 8, 14);
    } },
  { id: 'eiffel', name: 'EIFFEL TOWER', city: 'PARIS', country: 'France', themes: ['street', 'sunset'], w: 42, h: 96,
    draw(g) {
      g.p([2, 96, 18, 26, 24, 26, 40, 96, 31, 96, 21, 64, 11, 96]);
      g.r(7, 60, 28, 3); g.r(14, 42, 14, 3); g.r(19.5, 8, 3, 20); g.r(20.5, 0, 1, 9);
      g.X(); g.e(21, 96, 8, 16);
      g.L(); g.r(9, 61, 24, 1); g.r(16, 43, 10, 1);
    } },
  { id: 'notredame', name: 'NOTRE-DAME', city: 'PARIS', country: 'France', themes: ['palace'], w: 60, h: 60,
    draw(g) { g.r(4, 14, 16, 46); g.r(40, 14, 16, 46); g.r(18, 26, 24, 34); g.r(29, 2, 2, 26); g.L(); g.c(30, 34, 5); g.r(8, 22, 3, 8); g.r(49, 22, 3, 8); g.r(26, 48, 8, 12); } },
  { id: 'bigben', name: 'BIG BEN', city: 'LONDON', country: 'UK', themes: ['street'], w: 22, h: 94,
    draw(g) { g.r(5, 22, 12, 72); g.r(3, 26, 16, 15); g.p([3, 26, 19, 26, 11, 6]); g.r(10.5, 0, 1, 7); g.L(); g.c(11, 33, 5); for (let y = 48; y < 90; y += 8) g.r(8, y, 6, 3); } },
  { id: 'battersea', name: 'BATTERSEA POWER STATION', city: 'LONDON', country: 'UK', themes: ['industrial'], w: 70, h: 72,
    draw(g) { g.r(8, 34, 54, 38); for (const x of [6, 18, 48, 60]) g.r(x, 6, 5, 34); g.L(); for (let x = 14; x < 58; x += 7) g.r(x, 44, 3, 12); } },
  { id: 'gherkin', name: 'THE GHERKIN', city: 'LONDON', country: 'UK', themes: ['avenue'], w: 24, h: 64,
    draw(g) { g.e(12, 36, 11, 30); g.r(1, 40, 22, 24); g.L(); for (let y = 12; y < 60; y += 6) g.r(4, y, 16, 1); } },
  { id: 'pisa', name: 'LEANING TOWER', city: 'PISA', country: 'Italy', themes: ['street'], w: 34, h: 72,
    draw(g) {
      g.p([5, 72, 21, 72, 28, 10, 12, 10]); g.p([13, 10, 25, 10, 26, 2, 14, 2]);
      g.L(); for (let y = 18; y < 68; y += 9) { const s = (72 - y) * 0.11; g.r(7 + s, y, 15, 1); }
    } },
  { id: 'colosseum', name: 'COLOSSEUM', city: 'ROME', country: 'Italy', themes: ['sunset', 'street'], w: 84, h: 40,
    draw(g) {
      g.p([2, 40, 2, 12, 60, 4, 82, 8, 82, 40]);
      g.X(); for (let row = 0; row < 3; row++) for (let x = 6; x < 78; x += 8) g.r(x, 14 + row * 9 - (x > 60 ? 3 : 0), 4, 6);
    } },
  { id: 'velasca', name: 'TORRE VELASCA', city: 'MILAN', country: 'Italy', themes: ['industrial'], w: 32, h: 84,
    draw(g) { g.r(8, 30, 16, 54); g.p([8, 32, 3, 22, 3, 6, 29, 6, 29, 22, 24, 32]); g.r(4, 2, 24, 4); g.L(); for (let y = 36; y < 80; y += 5) g.r(11, y, 10, 1); for (let y = 10; y < 22; y += 4) g.r(6, y, 20, 1); } },
  { id: 'sagrada', name: 'SAGRADA FAMILIA', city: 'BARCELONA', country: 'Spain', themes: ['street', 'sunset'], w: 54, h: 92,
    draw(g) {
      g.r(2, 62, 50, 30);
      for (const [x, top] of [[7, 26], [16, 16], [27, 0], [38, 14], [47, 24]]) g.p([x - 4, 64, x - 3, top + 8, x, top, x + 3, top + 8, x + 4, 64]);
      g.L(); for (const x of [7, 16, 27, 38, 47]) for (let y = 40; y < 60; y += 6) g.r(x - 0.5, y, 1, 2); g.r(22, 72, 10, 20);
    } },
  { id: 'alhambra', name: 'ALHAMBRA', city: 'GRANADA', country: 'Spain', themes: ['palace'], w: 70, h: 40,
    draw(g) { g.r(2, 16, 66, 24); g.r(8, 6, 12, 12); g.r(46, 2, 14, 16); g.r(26, 10, 10, 8); g.L(); for (let x = 6; x < 64; x += 7) g.r(x, 22, 3, 5); } },
  { id: 'brandenburg', name: 'BRANDENBURG GATE', city: 'BERLIN', country: 'Germany', themes: ['street'], w: 58, h: 42,
    draw(g) { g.r(2, 14, 54, 28); g.r(0, 9, 58, 7); g.r(24, 2, 10, 8); g.X(); for (let i = 0; i < 5; i++) g.r(7 + i * 10, 20, 5, 22); } },
  { id: 'fernsehturm', name: 'TV TOWER', city: 'BERLIN', country: 'Germany', themes: ['industrial', 'avenue'], w: 24, h: 104,
    draw(g) { g.p([6, 104, 18, 104, 13, 52, 11, 52]); g.r(11, 20, 2, 34); g.c(12, 34, 7); g.r(11.5, 0, 1, 22); g.L(); g.r(6, 34, 12, 1); g.r(8, 31, 2, 1); } },
  { id: 'neuschwanstein', name: 'NEUSCHWANSTEIN', city: 'BAVARIA', country: 'Germany', themes: ['palace'], w: 60, h: 56,
    draw(g) {
      g.p([0, 56, 10, 44, 50, 44, 60, 56]); g.r(10, 22, 34, 24); g.r(40, 10, 8, 36); g.p([39, 11, 49, 11, 44, 0]);
      g.r(14, 14, 6, 10); g.p([13, 15, 21, 15, 17, 6]); g.r(26, 18, 6, 6); g.p([25, 19, 33, 19, 29, 11]);
      g.L(); for (let x = 14; x < 40; x += 5) g.r(x, 28, 2, 4); g.r(43, 18, 2, 3);
    } },
  { id: 'belem', name: 'BELEM TOWER', city: 'LISBON', country: 'Portugal', themes: ['street'], w: 32, h: 62,
    draw(g) { g.r(2, 38, 28, 24); g.r(8, 12, 16, 28); for (let x = 8; x < 24; x += 4) g.r(x, 9, 2, 3); g.d(3, 38, 2, 4); g.d(29, 38, 2, 4); g.L(); g.r(13, 18, 6, 6); g.r(10, 30, 3, 4); g.r(19, 30, 3, 4); g.r(14, 46, 4, 8); } },
  { id: 'spire', name: 'THE SPIRE', city: 'DUBLIN', country: 'Ireland', themes: ['street', 'avenue'], w: 10, h: 104,
    draw(g) { g.p([3, 104, 7, 104, 5.5, 0, 4.5, 0]); g.L(); g.r(4.6, 2, 0.8, 8); } },
  { id: 'cashel', name: 'ROCK OF CASHEL', city: 'TIPPERARY', country: 'Ireland', themes: ['country'], w: 70, h: 52,
    draw(g) { g.p([0, 52, 12, 34, 58, 34, 70, 52]); g.r(14, 18, 30, 18); g.r(44, 8, 8, 28); g.r(20, 12, 8, 8); for (let x = 14; x < 44; x += 4) g.r(x, 15, 2, 3); g.L(); g.r(47, 14, 2, 4); g.r(24, 24, 3, 6); } },
  { id: 'zagreb', name: 'ZAGREB CATHEDRAL', city: 'ZAGREB', country: 'Croatia', themes: ['street', 'sunset'], w: 38, h: 92,
    draw(g) { g.r(4, 54, 30, 38); g.p([4, 56, 15, 56, 9.5, 4]); g.p([23, 56, 34, 56, 28.5, 0]); g.L(); for (let y = 30; y < 54; y += 7) { g.r(9, y, 1, 3); g.r(28, y, 1, 3); } g.c(19, 66, 4); g.r(16, 78, 6, 14); } },
  { id: 'hallgrims', name: 'HALLGRIMSKIRKJA', city: 'REYKJAVIK', country: 'Iceland', themes: ['street', 'country'], w: 46, h: 86,
    draw(g) { g.p([0, 86, 0, 72, 6, 72, 6, 58, 12, 58, 12, 42, 18, 42, 20, 12, 23, 0, 26, 12, 28, 42, 34, 42, 34, 58, 40, 58, 40, 72, 46, 72, 46, 86]); g.L(); g.r(22, 24, 2, 3); for (let y = 46; y < 84; y += 8) g.r(21, y, 4, 4); } },
  { id: 'kinderdijk', name: 'KINDERDIJK WINDMILL', city: 'NETHERLANDS', country: 'Netherlands', themes: ['country'], w: 40, h: 56,
    draw(g) { g.p([12, 56, 28, 56, 24, 22, 16, 22]); g.d(20, 22, 4, 4); g.p([20, 20, 4, 4, 6, 2]); g.p([20, 20, 36, 4, 38, 6]); g.p([20, 20, 4, 36, 2, 34]); g.p([20, 20, 36, 36, 38, 34]); g.L(); g.r(18, 44, 4, 12); } },
  { id: 'stonehenge', name: 'STONEHENGE', city: 'WILTSHIRE', country: 'UK', themes: ['country'], w: 56, h: 22,
    draw(g) { for (const x of [2, 14, 30, 42]) g.r(x, 6, 8, 16); g.r(0, 2, 24, 5); g.r(28, 2, 24, 5); g.r(52, 10, 4, 12); } },
  { id: 'atomium', name: 'ATOMIUM', city: 'BRUSSELS', country: 'Belgium', themes: ['industrial'], w: 52, h: 74,
    draw(g) {
      const pts = [[26, 8], [8, 26], [44, 26], [26, 30], [8, 50], [44, 50], [26, 54]];
      g.r(24, 54, 4, 20); for (const [x, y] of pts) { g.p([26, 30, x - 1, y, x + 1, y]); g.p([26, 30, x, y - 1, x, y + 1]); }
      for (const [x, y] of pts) g.c(x, y, 6); g.L(); for (const [x, y] of pts) g.r(x - 2, y - 3, 2, 2);
    } },
  { id: 'palacecult', name: 'PALACE OF CULTURE', city: 'WARSAW', country: 'Poland', themes: ['industrial'], w: 56, h: 94,
    draw(g) { g.r(2, 70, 52, 24); g.r(10, 52, 36, 20); g.r(16, 34, 24, 20); g.r(20, 20, 16, 16); g.p([22, 20, 34, 20, 28, 6]); g.r(27.5, 0, 1, 8); g.L(); for (let y = 56; y < 90; y += 6) for (let x = 14; x < 44; x += 5) g.r(x, y, 2, 2); } },
  { id: 'trellick', name: 'TRELLICK TOWER', city: 'LONDON', country: 'UK', themes: ['industrial'], w: 34, h: 84,
    draw(g) { g.r(2, 8, 18, 76); g.r(26, 0, 6, 84); for (let y = 10; y < 80; y += 9) g.r(18, y, 10, 2); g.r(24, 0, 10, 8); g.L(); for (let y = 14; y < 82; y += 4) g.r(4, y, 14, 1); } },
  { id: 'stbasils', name: "ST BASIL'S CATHEDRAL", city: 'MOSCOW', country: 'Russia', themes: ['palace'], w: 60, h: 60,
    draw(g) { g.r(4, 36, 52, 24); g.r(26, 6, 8, 32); g.p([26, 8, 34, 8, 30, 0]); for (const [x, y] of [[10, 30], [20, 22], [40, 22], [50, 30]]) { g.r(x - 3, y, 6, 14); g.e(x, y, 5, 6); g.r(x - 0.5, y - 9, 1, 4); } g.L(); for (let x = 8; x < 52; x += 6) g.r(x, 44, 2, 5); } },
  { id: 'hagiasophia', name: 'HAGIA SOPHIA', city: 'ISTANBUL', country: 'Turkey', themes: ['palace', 'train'], w: 70, h: 56,
    draw(g) { g.r(10, 34, 50, 22); g.d(35, 34, 18, 16); g.d(18, 38, 8, 6); g.d(52, 38, 8, 6); for (const x of [3, 66]) { g.r(x, 6, 3, 50); g.p([x - 0.5, 7, x + 3.5, 7, x + 1.5, 0]); } g.L(); for (let x = 22; x < 50; x += 5) g.r(x, 28, 2, 3); } },
  // ---------------------------------------------------------------- Asia
  { id: 'fuji', name: 'MOUNT FUJI', city: 'JAPAN', country: 'Japan', themes: ['country', 'train'], w: 110, h: 52,
    draw(g) { g.p([0, 52, 44, 4, 66, 4, 110, 52]); g.L(); g.p([40, 10, 44, 4, 66, 4, 70, 10, 64, 16, 58, 11, 52, 17, 46, 12]); } },
  { id: 'tokyotower', name: 'TOKYO TOWER', city: 'TOKYO', country: 'Japan', themes: ['avenue'], w: 40, h: 92,
    draw(g) { g.p([2, 92, 17, 20, 23, 20, 38, 92, 30, 92, 20, 60, 10, 92]); g.r(8, 52, 24, 5); g.r(14, 30, 12, 4); g.r(19, 0, 2, 22); g.X(); g.e(20, 92, 7, 14); g.L(); for (let y = 60; y < 90; y += 8) g.r(10 + (y - 60) * -0.1, y, 2, 1); g.r(9, 54, 22, 1); } },
  { id: 'lotte', name: 'LOTTE WORLD TOWER', city: 'SEOUL', country: 'South Korea', themes: ['avenue'], w: 26, h: 112,
    draw(g) { g.p([2, 112, 24, 112, 18, 24, 14, 0, 12, 0, 8, 24]); g.L(); for (let y = 30; y < 108; y += 6) { const s = (112 - y) * 0.08; g.r(5 + s * 0.4, y, 16 - s * 0.8, 1); } } },
  { id: 'tajmahal', name: 'TAJ MAHAL', city: 'AGRA', country: 'India', themes: ['train', 'sunset'], w: 84, h: 62,
    draw(g) {
      g.r(14, 34, 56, 28); g.d(42, 34, 13, 16); g.p([41, 18, 43, 18, 42, 8]); g.d(24, 34, 5, 5); g.d(60, 34, 5, 5);
      for (const x of [3, 79]) { g.r(x, 22, 3, 40); g.d(x + 1.5, 22, 3, 3); }
      g.L(); g.p([36, 62, 36, 44, 42, 38, 48, 44, 48, 62]); g.r(20, 42, 4, 8); g.r(60, 42, 4, 8);
    } },
  { id: 'gatewayindia', name: 'GATEWAY OF INDIA', city: 'MUMBAI', country: 'India', themes: ['sunset', 'street'], w: 56, h: 50,
    draw(g) { g.r(2, 10, 52, 40); for (const x of [4, 22, 42]) g.r(x, 2, 10, 10); g.d(9, 4, 4, 4); g.d(47, 4, 4, 4); g.X(); g.p([20, 50, 20, 28, 28, 18, 36, 28, 36, 50]); g.L(); g.r(7, 24, 5, 10); g.r(44, 24, 5, 10); } },
  { id: 'watarun', name: 'WAT ARUN', city: 'BANGKOK', country: 'Thailand', themes: ['train', 'sunset'], w: 60, h: 84,
    draw(g) { g.p([4, 84, 22, 40, 26, 14, 28, 2, 30, 2, 32, 14, 36, 40, 56, 84]); for (const x of [8, 52]) g.p([x - 5, 84, x, 58, x + 5, 84]); g.L(); for (let y = 46; y < 82; y += 8) g.r(23 - (y - 46) * 0.3, y, 14 + (y - 46) * 0.6, 1); } },
  { id: 'halong', name: 'HA LONG BAY', city: 'VIETNAM', country: 'Vietnam', themes: ['country', 'train'], w: 96, h: 46,
    draw(g) { g.p([0, 46, 4, 18, 10, 10, 18, 16, 20, 46]); g.p([24, 46, 28, 4, 36, 0, 42, 8, 44, 46]); g.p([50, 46, 54, 22, 60, 16, 66, 24, 66, 46]); g.p([72, 46, 76, 12, 84, 10, 90, 20, 92, 46]); g.L(); g.r(0, 44, 96, 2); } },
  { id: 'mayon', name: 'MAYON VOLCANO', city: 'ALBAY', country: 'Philippines', themes: ['country'], w: 96, h: 54,
    draw(g) { g.p([0, 54, 44, 8, 52, 8, 96, 54]); g.c(50, 4, 3); g.c(55, 2, 2); g.L(); g.p([42, 12, 44, 8, 52, 8, 54, 12, 48, 15]); } },
  { id: 'petronas', name: 'PETRONAS TOWERS', city: 'KUALA LUMPUR', country: 'Malaysia', themes: ['avenue'], w: 44, h: 100,
    draw(g) { for (const x of [4, 28]) { g.r(x, 30, 12, 70); g.r(x + 1, 18, 10, 14); g.r(x + 3, 8, 6, 12); g.r(x + 5.5, 0, 1, 10); } g.r(16, 52, 12, 3); g.L(); for (let y = 34; y < 98; y += 5) { g.r(6, y, 8, 1); g.r(30, y, 8, 1); } } },
  { id: 'burj', name: 'BURJ KHALIFA', city: 'DUBAI', country: 'UAE', themes: ['avenue'], w: 30, h: 120,
    draw(g) { g.r(4, 90, 22, 30); g.r(7, 64, 16, 28); g.r(10, 40, 10, 26); g.r(12, 20, 6, 22); g.r(14, 0, 2, 22); g.L(); for (let y = 24; y < 118; y += 6) g.r(14, y, 2, 2); } },
  { id: 'pearl', name: 'ORIENTAL PEARL TOWER', city: 'SHANGHAI', country: 'China', themes: ['avenue'], w: 34, h: 104,
    draw(g) { g.p([4, 104, 15, 70, 19, 70, 30, 104]); g.r(15, 14, 4, 60); g.c(17, 74, 10); g.c(17, 38, 7); g.c(17, 18, 4); g.r(16.5, 0, 1, 16); g.L(); g.r(11, 72, 4, 2); g.r(13, 36, 3, 2); } },
  { id: 'greatwall', name: 'GREAT WALL', city: 'CHINA', country: 'China', themes: ['train', 'country'], w: 120, h: 40,
    draw(g) { g.p([0, 40, 0, 30, 30, 16, 60, 26, 90, 10, 120, 22, 120, 40]); for (const [x, y] of [[28, 8], [88, 2]]) g.r(x, y, 10, 12); for (let x = 2; x < 118; x += 6) g.r(x, 12 + Math.abs(60 - x) * 0.1, 3, 2); g.L(); g.r(31, 12, 4, 4); g.r(91, 6, 4, 4); } },
  { id: 'marinabay', name: 'MARINA BAY SANDS', city: 'SINGAPORE', country: 'Singapore', themes: ['avenue'], w: 70, h: 62,
    draw(g) { for (const x of [6, 28, 50]) g.r(x, 10, 14, 52); g.p([0, 8, 70, 4, 72, 10, 0, 12]); g.L(); for (let y = 16; y < 60; y += 5) for (const x of [8, 30, 52]) g.r(x, y, 10, 1); } },
  // ---------------------------------------------------------------- Africa
  { id: 'tablemtn', name: 'TABLE MOUNTAIN', city: 'CAPE TOWN', country: 'South Africa', themes: ['country', 'train'], w: 110, h: 42,
    draw(g) { g.p([0, 42, 12, 10, 18, 6, 88, 6, 96, 14, 110, 42]); g.L(); g.r(18, 6, 70, 2); } },
  { id: 'mtkenya', name: 'MOUNT KENYA', city: 'KENYA', country: 'Kenya', themes: ['country'], w: 90, h: 56,
    draw(g) { g.p([0, 56, 30, 22, 38, 14, 42, 4, 46, 12, 50, 2, 56, 18, 66, 26, 90, 56]); g.L(); g.p([38, 14, 42, 4, 46, 12, 50, 2, 54, 14, 48, 18, 44, 14, 40, 18]); } },
  { id: 'kicc', name: 'KICC TOWER', city: 'NAIROBI', country: 'Kenya', themes: ['avenue'], w: 50, h: 76,
    draw(g) { g.r(10, 18, 16, 58); g.p([6, 20, 30, 20, 26, 12, 10, 12]); g.p([12, 12, 24, 12, 18, 4]); g.p([30, 76, 38, 56, 48, 76]); g.L(); for (let y = 24; y < 72; y += 4) g.r(12, y, 12, 1); } },
  { id: 'accra', name: 'INDEPENDENCE ARCH', city: 'ACCRA', country: 'Ghana', themes: ['train', 'street'], w: 56, h: 44,
    draw(g) { g.r(2, 12, 52, 32); g.r(14, 4, 28, 10); g.X(); for (const x of [8, 22, 36]) g.p([x, 44, x, 26, x + 6, 18, x + 12, 26, x + 12, 44]); g.L(); g.p([28, 5, 29.5, 8, 33, 8, 30.5, 10, 31.5, 13, 28, 11, 24.5, 13, 25.5, 10, 23, 8, 26.5, 8]); } },
  { id: 'hassan2', name: 'HASSAN II MOSQUE', city: 'CASABLANCA', country: 'Morocco', themes: ['train', 'sunset'], w: 70, h: 104,
    draw(g) { g.r(26, 74, 44, 30); g.r(2, 14, 16, 90); g.r(4, 6, 12, 10); g.r(9, 0, 2, 7); g.L(); for (let y = 22; y < 100; y += 10) g.r(6, y, 8, 5); for (let x = 30; x < 68; x += 7) g.r(x, 82, 3, 8); } },
  { id: 'lagostheatre', name: 'NATIONAL THEATRE', city: 'LAGOS', country: 'Nigeria', themes: ['train'], w: 80, h: 32,
    draw(g) { g.p([0, 32, 6, 14, 20, 6, 60, 6, 74, 14, 80, 32]); g.p([16, 8, 64, 8, 58, 2, 22, 2]); g.L(); for (let x = 10; x < 72; x += 6) g.r(x, 20, 3, 6); } },
  { id: 'dakar', name: 'AFRICAN RENAISSANCE MONUMENT', city: 'DAKAR', country: 'Senegal', themes: ['train', 'sunset'], w: 50, h: 84,
    draw(g) { g.p([0, 84, 14, 60, 36, 60, 50, 84]); g.p([16, 62, 22, 22, 28, 22, 32, 62]); g.c(25, 18, 4); g.p([26, 26, 40, 6, 42, 8, 30, 30]); g.c(41, 5, 2); g.p([20, 34, 10, 50, 12, 52, 22, 40]); } },
  { id: 'pyramids', name: 'PYRAMIDS OF GIZA', city: 'CAIRO', country: 'Egypt', themes: ['train', 'sunset'], w: 110, h: 48,
    draw(g) { g.p([0, 48, 32, 10, 64, 48]); g.p([42, 48, 76, 4, 110, 48]); g.L(); g.p([32, 10, 64, 48, 58, 48]); g.p([76, 4, 110, 48, 104, 48]); } },
  // ---------------------------------------------------------------- the Americas
  { id: 'empire', name: 'EMPIRE STATE BUILDING', city: 'NEW YORK', country: 'USA', themes: ['avenue'], w: 32, h: 104,
    draw(g) { g.r(2, 62, 28, 42); g.r(5, 42, 22, 22); g.r(9, 30, 14, 14); g.r(12, 20, 8, 12); g.r(14, 10, 4, 12); g.r(15.5, 0, 1, 12); g.L(); for (let y = 46; y < 100; y += 5) for (let x = 7; x < 26; x += 4) g.r(x, y, 2, 2); } },
  { id: 'chrysler', name: 'CHRYSLER BUILDING', city: 'NEW YORK', country: 'USA', themes: ['avenue'], w: 26, h: 100,
    draw(g) { g.r(3, 40, 20, 60); for (let i = 0; i < 5; i++) g.d(13, 40 - i * 5, 9 - i * 1.6, 6); g.r(12.5, 0, 1, 18); g.L(); for (let i = 0; i < 5; i++) g.r(10 - i * -0.6, 36 - i * 5, 6 - i, 1); for (let y = 46; y < 96; y += 4) g.r(6, y, 14, 1); } },
  { id: 'liberty', name: 'STATUE OF LIBERTY', city: 'NEW YORK', country: 'USA', themes: ['sunset'], w: 30, h: 92,
    draw(g) { g.p([4, 92, 26, 92, 22, 64, 8, 64]); g.p([9, 64, 21, 64, 18, 26, 12, 26]); g.c(15, 22, 4); g.p([11, 19, 15, 13, 19, 19]); g.p([18, 30, 22, 8, 24, 8, 21, 32]); g.L(); g.c(23, 5, 2.5); g.r(10, 72, 10, 2); } },
  { id: 'goldengate', name: 'GOLDEN GATE BRIDGE', city: 'SAN FRANCISCO', country: 'USA', themes: ['train', 'sunset'], w: 130, h: 64,
    draw(g) {
      for (const x of [30, 96]) { g.r(x, 0, 6, 64); g.r(x - 1, 14, 8, 2); g.r(x - 1, 30, 8, 2); }
      g.r(0, 46, 130, 4);
      // main cable: high at the towers, sagging to the deck in the middle and at the ends
      for (let x = 0; x <= 130; x += 2) { const s = x < 33 ? 2 + (1 - x / 33) * 44 : x < 99 ? 42 - Math.pow((x - 66) / 33, 2) * 40 : 2 + ((x - 99) / 31) * 44; g.r(x, s, 2, 2); }
      g.L(); for (let x = 4; x < 128; x += 6) g.r(x, 47, 2, 1);
    } },
  { id: 'cntower', name: 'CN TOWER', city: 'TORONTO', country: 'Canada', themes: ['avenue'], w: 26, h: 114,
    draw(g) { g.p([6, 114, 20, 114, 14, 42, 12, 42]); g.e(13, 40, 8, 5); g.r(12, 14, 2, 28); g.e(13, 22, 3, 2); g.r(12.5, 0, 1, 16); g.L(); g.r(6, 39, 14, 1); } },
  { id: 'habitat67', name: 'HABITAT 67', city: 'MONTREAL', country: 'Canada', themes: ['industrial'], w: 70, h: 50,
    draw(g) { for (const [x, y] of [[0, 38], [12, 38], [24, 38], [36, 38], [48, 38], [6, 26], [20, 28], [34, 24], [48, 28], [14, 14], [30, 12], [42, 16], [24, 2]]) g.r(x, y, 14, 12); g.L(); for (const [x, y] of [[3, 42], [27, 42], [9, 30], [37, 28], [17, 18], [45, 20], [27, 6]]) g.r(x, y, 4, 3); } },
  { id: 'angel', name: 'ANGEL OF INDEPENDENCE', city: 'MEXICO CITY', country: 'Mexico', themes: ['sunset', 'street'], w: 24, h: 94,
    draw(g) { g.r(2, 78, 20, 16); g.r(8, 20, 8, 60); g.r(6, 16, 12, 5); g.c(12, 10, 3); g.p([9, 10, 2, 4, 8, 8]); g.p([15, 10, 22, 4, 16, 8]); g.L(); for (let y = 28; y < 76; y += 8) g.r(9, y, 6, 1); } },
  { id: 'capitolio', name: 'EL CAPITOLIO', city: 'HAVANA', country: 'Cuba', themes: ['sunset', 'street'], w: 90, h: 66,
    draw(g) { g.r(2, 44, 86, 22); g.r(34, 30, 22, 16); g.d(45, 30, 10, 16); g.r(44, 6, 2, 9); g.r(43, 4, 4, 3); g.L(); for (let x = 6; x < 86; x += 6) g.r(x, 50, 2, 10); g.r(39, 36, 12, 1); } },
  { id: 'arenal', name: 'ARENAL VOLCANO', city: 'COSTA RICA', country: 'Costa Rica', themes: ['country'], w: 90, h: 52,
    draw(g) { g.p([0, 52, 40, 6, 48, 4, 90, 52]); g.c(46, 2, 2); g.c(51, 0, 1.5); } },
  { id: 'christ', name: 'CHRIST THE REDEEMER', city: 'RIO DE JANEIRO', country: 'Brazil', themes: ['country', 'sunset'], w: 70, h: 80,
    draw(g) { g.p([0, 80, 26, 30, 44, 30, 70, 80]); g.r(32, 12, 6, 20); g.r(18, 14, 34, 3); g.c(35, 9, 3); } },
  { id: 'obelisco', name: 'OBELISCO', city: 'BUENOS AIRES', country: 'Argentina', themes: ['sunset', 'street'], w: 14, h: 94,
    draw(g) { g.p([2, 94, 12, 94, 10, 8, 7, 0, 4, 8]); g.L(); g.r(6, 30, 2, 3); } },
  { id: 'moai', name: 'MOAI', city: 'RAPA NUI', country: 'Chile', themes: ['country', 'sunset'], w: 60, h: 36,
    draw(g) { for (const x of [4, 24, 44]) { g.r(x, 6, 12, 30); g.r(x - 1, 4, 14, 4); g.r(x + 9, 14, 4, 6); } g.r(0, 34, 60, 2); g.L(); for (const x of [4, 24, 44]) g.r(x + 2, 12, 6, 1); } },
  { id: 'cartagena', name: 'CLOCK TOWER GATE', city: 'CARTAGENA', country: 'Colombia', themes: ['sunset', 'street'], w: 50, h: 66,
    draw(g) { g.r(2, 40, 46, 26); g.r(16, 14, 18, 28); g.r(19, 4, 12, 12); g.d(25, 4, 6, 4); g.X(); for (const x of [6, 21, 36]) g.p([x, 66, x, 52, x + 4, 48, x + 8, 52, x + 8, 66]); g.L(); g.c(25, 24, 4); } },
  { id: 'machupicchu', name: 'MACHU PICCHU', city: 'CUSCO', country: 'Peru', themes: ['country'], w: 90, h: 64,
    draw(g) { g.p([0, 64, 20, 44, 40, 40, 52, 30, 60, 6, 66, 2, 72, 10, 76, 30, 90, 64]); g.L(); for (let i = 0; i < 5; i++) g.r(16 + i * 4, 48 + i * 3, 26 - i * 2, 1); } },
  // ---------------------------------------------------------------- Oceania
  { id: 'opera', name: 'SYDNEY OPERA HOUSE', city: 'SYDNEY', country: 'Australia', themes: ['sunset', 'avenue'], w: 96, h: 40,
    draw(g) {
      g.r(0, 32, 96, 8);
      for (const [x, h, w] of [[6, 18, 18], [22, 26, 20], [40, 30, 22], [60, 22, 18], [74, 16, 14]]) g.p([x, 33, x + w * 0.2, 33 - h, x + w, 33]);
      g.L(); g.r(4, 36, 88, 1);
    } },
  { id: 'skytower', name: 'SKY TOWER', city: 'AUCKLAND', country: 'New Zealand', themes: ['avenue'], w: 22, h: 100,
    draw(g) { g.p([6, 100, 16, 100, 12, 46, 10, 46]); g.e(11, 42, 7, 6); g.r(10, 14, 2, 26); g.r(10.5, 0, 1, 16); g.L(); g.r(5, 41, 12, 1); } },
  { id: 'taranaki', name: 'MOUNT TARANAKI', city: 'NEW ZEALAND', country: 'New Zealand', themes: ['country'], w: 100, h: 50,
    draw(g) { g.p([0, 50, 46, 6, 54, 6, 100, 50]); g.L(); g.p([42, 10, 46, 6, 54, 6, 58, 10, 50, 14]); } },
  { id: 'fiji', name: 'ISLAND BURE', city: 'FIJI', country: 'Fiji', themes: ['country', 'sunset'], w: 70, h: 42,
    draw(g) { g.e(35, 42, 34, 8); g.r(20, 26, 16, 10); g.p([16, 28, 28, 16, 40, 28]); for (const [x, h] of [[48, 30], [58, 24]]) { g.p([x, 40, x + 2, 40, x + 4, 40 - h, x + 2, 40 - h]); g.p([x + 3, 40 - h, x - 8, 40 - h + 4, x + 3, 40 - h - 2]); g.p([x + 3, 40 - h, x + 14, 40 - h + 4, x + 3, 40 - h - 2]); } g.L(); g.r(26, 30, 4, 6); } }
];
