# LeWorld launch kit

Draft, 19 Dec 2026. Based on the deep-research report (itch.io guidelines, presskit.gg, Game Developer).
Character counts were checked by script.

---

## 1. Handles and names

| Field | Use | Fallback |
| --- | --- | --- |
| Handle (Instagram, TikTok, and any others) | `leworld` | `leworldgame` |
| Display name | `LeWorld · pixel platformer` | `LeWorld` |

- Claim the handle on every platform **on the same day**, even ones you won't post on yet (X, YouTube, Bluesky, Threads).
  If `leworld` is free on some platforms but not all, use `leworldgame` everywhere instead of mixing the two.
- No underscores, numbers, "official" or "hq".
- Display names are searchable, so adding "pixel platformer" helps people find the account by genre.

## 2. Bios

**Link for every bio:** `stancor37.github.io/leworld/promo.html` (the story page, with its Play button)
or `stancor37.github.io/leworld/` (straight into the game). Use the second one if you want one less tap.

### Instagram (limit 150 characters)

**A — the pitch** (recommended)
```
A pixel-art platformer about crossing the planet for a first date.
7 levels · 50 feminist books · 1 friendzone
Free in your browser ↓
```

**B — the story**
```
Zoe crosses the whole world to meet Chloe. In the way: the ex, assorted men and a pontiff.
Free pixel platformer, plays in your browser ↓
```

**C — the dev voice** (if the account will mostly be devlog posts)
```
Making LeWorld: a pixel game about a very long first date.
Every pixel drawn in code. Play it free ↓
```

### TikTok (limit 80 characters)

**A** (recommended): `Pixel platformer: cross the planet for a first date. Free, in browser ↓`

**B**: `7 levels. 50 feminist books. 1 friendzone. Play free ↓`

**C**: `Making a pixel game about a very long first date. Play free ↓`

TikTok may not show a clickable link on small personal accounts. If it doesn't, switch the account
to a Business account (free, in settings) and put the link there. If it's still unavailable, keep "↓" out of the bio
and write `stancor37.github.io/leworld` as text instead.

## 3. Launch checklist

### Before anything goes public
- [ ] Check `leworld` / `leworldgame` on Instagram, TikTok, X, YouTube and itch.io; claim them all the same day
- [ ] Quick trademark search for "LeWorld" (e.g. EUIPO / USPTO search) — a free handle doesn't mean the name is free
- [ ] Fill in the bios and links above; post one placeholder on each account so it isn't marked inactive

### Visual assets (make these once, reuse everywhere)
Made from the real game, in `marketing/clips/` (rebuild: record with `tools/record-clips.js`,
captions in `tools/clip-cards.html`, encode with `python tools/make-clips.py`).
Each clip comes as `.gif` (640×360, itch/press/Reddit), `-16x9.mp4` (1920×1080) and `-9x16.mp4` (1080×1920 with caption, TikTok/Reels/Shorts).
- [x] **Cover**: `cover.gif` + `cover.png`, 630×500, the Pontiff's "Adam and Eve! Not Adam and Steve! ...Who is Steve?"
- [x] `shot` — Zoe throws male loneliness at a man saying "hey beautiful" (2.8 s)
- [x] `book` — picking up *The Second Sex* by Simone de Beauvoir (2.5 s)
- [x] `fall` — crushing blocks slam down behind Zoe in The Long Way Round (3 s)
- [x] `flex` — the ex: "Babe, wait!", "I can change!" mid-flex, stomped (3.4 s)
- [x] `phase` — the inspector on The Judgement Express tells Zoe "It's just a phase."; she knocks him flat (2.5 s)
- [x] `pride` — four protesters with crossed-out EU flag placards: "Why do you need a pride parade? There's no straight pride."; Zoe knocks all four down (4.6 s)
- [x] **Reel**: `marketing/reels/pride-reel.mp4`, 1080×1920, layout raised clear of Instagram's caption and buttons, silent audio track (add a sound in the app). More: `saveReels('name')` in `tools/clip-cards.html`, then `python tools/make-clips.py name`
- [x] `map` — Chloe's texts next to the travel map (5 s)
- [x] `boss` — the Pontiff fight (3 s)
- [ ] **5–6 screenshots**, one per level theme, plus the LeMatch chat and the final card (without spoiling the twist in the first image)
- [ ] **Press kit page** (one page): logo, two-sentence description, screenshots, GIFs, links, contact email.
      The gallery and promo pages already have most of this; it could be a `presskit.html` on the same site.

### itch.io page
- [ ] Upload the browser build (there is already a `dist/` folder and `LeWorld.zip`) or link to the GitHub Pages version
- [ ] Add the cover GIF, the screenshots, tags (platformer, pixel-art, short, comedy, lgbt), and a short description
- [ ] Keep it in **Draft** until everything is in. A game appears at the top of "Most Recent" only the first time it goes public
- [ ] Share the draft with 2–3 people for feedback first, then publish

### First month of posts
Aim for 2–3 TikToks a week, posted to Instagram Reels a day or two later. Start on the most visual moment, with no logo or intro.

- [ ] Week 1: the male loneliness shot (loop) · a book pickup · "I made every sprite out of letters in code" (before/after)
- [ ] Week 2: the Pontiff boss · a funny bug from the build · Chloe's texts as screenshots (Instagram stills)
- [ ] Week 3: "Can you get past Unsolicited Avenue?" · gym bro flex · the travel map
- [ ] Week 4: the ending card (once people know the game) · a level start-to-finish speedrun · player reactions, if any come in
- [ ] Instagram grid: alternate pixel shots with editorial cards (lavender, blue highlight, serif italic) so the two parts of the brand appear side by side
- [ ] Only start a "Day X" series if you can keep it to at least twice a week

### Not yet backed by research (try and watch the numbers)
- Reddit: r/WebGames, r/PixelArt, r/IndieDev — read each subreddit's rules on self-promotion first
- Web portals: CrazyGames, Poki, Newgrounds (Newgrounds takes browser games directly)
- A way to see which channel brings players: GitHub Pages has no visitor stats, so this needs either a free
  link counter (a short link per platform) or a privacy-friendly analytics script added to the site
