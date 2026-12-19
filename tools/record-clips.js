// Records short marketing clips from the real game, frame by frame.
// Open http://localhost:8765/?level=<level> with the dev server running, load this script,
// then run `await LWRec.run('<scene>')`. Each frame is saved to tools/snaps/clip_<scene>_NNN.png
// through the dev server's /snap endpoint; tools/make-clips.py turns the frames into GIFs/MP4s.
(function () {
  const G = () => LW.Game, I = LW.Input, T = LW.TILE;
  const FPS = 30;
  const KEYS = ['left', 'right', 'jump', 'fire', 'down'];
  const held = {};

  function setInputs(want) {
    for (const k of KEYS) {
      const on = !!want[k];
      if (on && !held[k]) I.press(k, 'rec');
      if (!on && held[k]) I.release(k, 'rec');
      held[k] = on;
    }
  }
  function teleport(x, feetY) {
    const s = G().state, w = s.world;
    w.player.reset(x, feetY);
    w.respawn = { x, y: feetY };
    s.camera.snap(w.player, w.level);
    s.toasts = []; s.pings = []; s.speech = []; s.hudHint = null;
  }
  // hide nearby power tools so their pop-ups don't crowd the shot
  function clearToolsNear(w, x, r) { for (const it of w.items) if (it.kind === 'tool' && Math.abs(it.x - x) < r) it.taken = true; }
  const groundY = e => e.y + e.h;
  // feet position on the first solid tile below the top of the map at x
  function groundAt(w, x, fromY) {
    const L = w.level;
    for (let y = fromY || 0; y < L.ph; y += 1) if (L.overlaps(x - 4, y, 8, 1, LW.Level.SOLID)) return y;
    return L.ph;
  }
  const P = () => G().state.world.player;
  const px = () => P().x + P().w / 2;

  // Each scene: level to open, frames to record, setup() once, bot(frame) -> inputs each frame.
  const SCENES = {
    // Zoe throws "male loneliness" at a man in the street.
    shot: {
      level: 'l2', frames: 95,
      setup(w) {
        const e = w.enemies.filter(e => !e.isBoss && e.cx > 30 * T).sort((a, b) => a.cx - b.cx)[0];
        this.e = e;
        teleport(e.cx - 125, groundY(e));
        w.firing = true; w.booksThisAttempt = 3;
      },
      bot(f) { return { right: f < 3, fire: f === 6 || f === 28 || f === 48 }; }
    },
    // Picking up a real book: the title and author pop up.
    book: {
      level: 'l1', frames: 90,
      setup(w) {
        // a book resting on solid ground, with ground to its left to walk in from
        const S = LW.Level.SOLID, L = w.level;
        const onGround = (x, feet) => L.overlaps(x, feet, 12, 1, S) && !L.overlaps(x, feet - 20, 12, 18, S);
        const b = w.items.filter(i => i.kind === 'book').sort((a, b) => a.x - b.x)
          .find(i => onGround(i.x, i.y + 14) && onGround(i.x - 40, i.y + 14) && onGround(i.x - 20, i.y + 14));
        this.b = b;
        teleport(b.x - 40, b.y + 14);
        for (const e of w.enemies) if (Math.abs(e.cx - b.x) < 220) { e.alive = false; e.dead = true; }
      },
      bot(f) { return { right: f > 6 && f < 34 }; }
    },
    // Falling blocks drop away under Zoe's feet.
    // Zoe sprints under a row of crushing blocks; they slam down just behind her.
    fall: {
      level: 'l3', frames: 90,
      setup(w) {
        const run = w.hazards.filter(h => h.kind === 'fallBlock').sort((a, b) => a.x - b.x);
        const first = run.find((h, i) => run.filter(o => Math.abs(o.x - h.x) < 260).length >= 5);
        const x = first.x - 24;
        teleport(x, groundAt(w, x, first.y + 40));
        for (const e of w.enemies) if (Math.abs(e.cx - x) < 450) { e.alive = false; e.dead = true; }
        for (const it of w.items) if (Math.abs(it.x - x) < 350) it.taken = true;
      },
      bot(f) { return { right: f > 4 && f < 80 }; }
    },
    // The ex stops to do his double-biceps flex.
    flex: {
      level: 'l1', frames: 150,
      setup(w) {
        const e = w.enemies.find(e => e instanceof LW.Enemies.Ex);
        this.e = e;
        teleport(e.cx - 62, groundY(e));
      },
      // back off while he follows; when he stops to flex, jump on him
      bot(f, w) {
        w.hearts = 3;
        const e = this.e, d = e.cx - px();
        if (this.gT == null && e.state === 'gesture') this.gT = f;
        if (this.gT != null && f >= this.gT + 12) return { right: d > 2, jump: f < this.gT + 26 };
        return { left: e.alive && d < 58 };
      }
    },
    // The relationship inspector stops Zoe: "IT'S JUST A PHASE." Zoe answers with male loneliness.
    // Protesters with the crossed-out EU flag placards march, the leader shouts the
    // Pride month line, they charge, and Zoe answers with male loneliness.
    pride: {
      level: 'l4', frames: 160,
      setup(w) {
        const S = LW.Level.SOLID, L = w.level, C = LW.CFG.enemies.agitator;
        const flat = a => { for (let x = a.cx - 130; x <= a.cx; x += 6) if (!L.overlaps(x, a.feet, 4, 1, S) || L.overlaps(x, a.feet - 30, 4, 28, S)) return false; return true; };
        const squads = [...new Set(w.enemies.filter(e => e instanceof LW.Enemies.Agitator).map(e => e.squad))]
          .filter(q => flat(q.members[0])).sort((a, b) => b.members.length - a.members.length);
        const q = this.q = squads[0], lead = q.members[0];
        teleport(lead.cx - 120, lead.feet);
        for (const o of w.enemies) if (!q.members.includes(o) && Math.abs(o.cx - lead.cx) < 340) { o.alive = false; o.dead = true; }
        q.state = 'march'; q.dir = 1; q.flips = C.marchesBeforeCharge; q.t = C.marchTime / q.mul - 0.9;
        q.shout = LW.TAUNTS.agitator.indexOf("WHY DO YOU NEED A PRIDE PARADE? THERE'S NO STRAIGHT PRIDE.");
        w.firing = true; w.booksThisAttempt = 3;
      },
      bot(f, w) {
        w.hearts = 3;
        if (this.sT == null && this.q.state === 'telegraph') this.sT = f;
        const t = this.sT == null ? -1 : f - this.sT;
        return { fire: t === 46 || t === 64 || t === 82 || t === 100 };
      }
    },
    phase: {
      level: 'l5', frames: 100,
      setup(w) {
        const S = LW.Level.SOLID, L = w.level;
        const flat = e => { for (let x = e.cx - 84; x <= e.cx; x += 6) if (!L.overlaps(x, groundY(e), 4, 1, S) || L.overlaps(x, groundY(e) - 30, 4, 28, S)) return false; return true; };
        const e = w.enemies.filter(e => e instanceof LW.Enemies.Inspector && e.cx > 20 * T).find(flat);
        this.e = e;
        teleport(e.cx - 80, groundY(e));
        for (const o of w.enemies) if (o !== e && Math.abs(o.cx - e.cx) < 320) { o.alive = false; o.dead = true; }
        e.n = LW.TAUNTS.inspector.indexOf("IT'S JUST A PHASE.");
        e.stateT = 3.3;                         // ready to inspect as soon as she sees Zoe
        w.firing = true; w.booksThisAttempt = 3;
      },
      bot(f) {
        const e = this.e;
        if (this.iT == null && e.state === 'inspect') this.iT = f;
        return { fire: this.iT != null && (f === this.iT + 28 || f === this.iT + 50) };
      }
    },
    // Between levels: Chloe texts while the travel map counts down the kilometres.
    map: {
      level: 'l2', frames: 150,
      setup(w) { G().afterLevel(); },
      bot() { return {}; }
    },
    // Cover: fighting the Pontiff in his palace.
    boss: {
      level: 'l6', frames: 120,
      setup(w) {
        const b = w.boss;
        this.b = b;
        teleport(b.cx - 130, groundY(b));
        w.firing = true; w.booksThisAttempt = 3;
      },
      bot(f, w) {
        w.hearts = 3;
        return { right: f < 20 || (f > 70 && f < 80), jump: f === 40 || f === 85, fire: f % 24 === 10 };
      }
    }
  };

  async function run(name, opts) {
    opts = opts || {};
    const sc = SCENES[name];
    const s = G().state;
    if (s.levelKey !== sc.level) throw new Error('open ?level=' + sc.level + ' for ' + name);
    LW.Audio.setMuted(true);
    const canvas = document.getElementById('game');
    LW.VIEW_W = 320; canvas.width = 320; canvas.getContext('2d').imageSmoothingEnabled = false;
    G().tick(1);                                   // switch to manual ticking
    // let the game's last scheduled animation frame run now, before the recording clock moves
    // ahead of real time (if it ran later its timestamp would be "in the past" and stall the sim)
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
    G().tick(1);
    // keep religious buildings out of marketing shots: re-roll the trip until the landmark is secular
    const RELIGIOUS = /CHRIST|CATHEDRAL|CHURCH|KIRKJA|MOSQUE|SAGRADA|SOPHIA|WAT |TEMPLE|CASHEL|SAINT|ST /;
    for (let i = 0; i < 40 && s.landmarks && s.landmarks[0] && RELIGIOUS.test(s.landmarks[0].lm.name); i++) {
      s.adv.countries = LW.pickCountries();
      s.landmarks = LW.Landmarks.pick(LW.LEVELS[s.levelKey], s.adv, s.world.level.pw);
    }
    sc.setup(s.world);
    if (s.scene === 'play') clearToolsNear(s.world, px(), 300);
    for (let i = 0; i < (opts.warm || 3); i++) G().tick(1000 / FPS);
    const posts = [];
    const pre = sc.preroll || 0, n = opts.frames || sc.frames;
    for (let f = 0; f < pre + n; f++) {
      setInputs(sc.bot.call(sc, f, s.world) || {});
      G().tick(1000 / FPS);
      if (f < pre) continue;                       // lead-in: simulated, not saved
      const name3 = 'clip_' + name + '_' + String(f - pre).padStart(3, '0');
      posts.push(fetch('/snap?name=' + name3, { method: 'POST', body: canvas.toDataURL('image/png') }));
      if (posts.length >= 20) await Promise.all(posts.splice(0));
    }
    setInputs({});
    await Promise.all(posts);
    return { name, frames: n, scene: s.scene, worldState: s.world && s.world.state, hearts: s.world && s.world.hearts };
  }

  window.LWRec = { run, SCENES };
})();
