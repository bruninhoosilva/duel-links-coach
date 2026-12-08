# Plan: Rush Duel support (then the Magician of Black Chaos guide)

Status: approved 2026-12-04. Step 1 (Rush data) done: 3213 cards, 213 skills, 97 top decks in `data/rush/`. Step 2 (Rush board) done: `RULES` in `board.js`, validator and play-guide board follow the guide's format. Step 3 (site data split) done: `rush-cards.json` / `rush-skills.json`, `format` in `index.json`, `cardContext` gives a Rush deck page only Rush cards, `npm run check` checks a Rush guide against `data/rush/`. Step 4 (switch) done: one remembered Speed/Rush switch (`format.js`) on the decks, collection, boxes and build pages; Rush cards owned are stored as `rush:<name>` and each page reads its format's part (`ownedView`); Rush extra data in `rush-allcards.json`, `rush-otherdecks.json`, `rush-extracards.json` (3140 cards, 10 other decks). The glossary's Rush section moves to step 6 (docs). Step 5 (pictures, code only) done: `npm run fetch:images -- --format rush` (or `node scripts/fetch-card-images.js --format rush`) plans Duel Links Meta `_w200.webp` pictures (200 px, about 21 KB; checked by headers only: `_w100`, `_w200`, `_w420` exist, `_w150`/`_w177`/`_w250`/`_w300` do not) into `site/img/cards/rush/`. Nothing downloaded yet: the download waits for the guide (step 7) and the user's yes. After the first download, check the Rush picture's height against the 177/254 card frame in the CSS. Step 6 (docs) done: architecture, guide format, refresh data, add a deck (a "Rush Duel decks" section), conventions, backlog, history; the glossary has a "Rush Duel words" section. Step 7 (the guide) done: `guides/magician-of-black-chaos.json`, verified, 3 play lines; pictures wait for the user's yes.

## Why
The user wants a Rush Duel deck (Tomatosaurs, "Rush Duel Links Deck Profile: Magician of Black Chaos", 2026-12-03). Today the site is Speed-only:
- `fetch-data.js` asks Duel Links Meta for everything **except** Rush (`rush[$ne]=true`), so no Rush card or skill is in `data/`.
- Everything is keyed by **card name**, and Rush reuses Speed names with different cards (both formats have a "Magician of Black Chaos"; Rush cards have `[REQUIREMENT]` / `[EFFECT]` text). Mixing them in one file would give wrong card text.
- Card pictures come from YGOPRODeck by passcode; Rush cards have no passcode there.
- The board simulator knows the Speed table (5 + 2 monster zones, 5 Spell/Trap zones, Xyz materials).

What was checked on 2026-12-04:
- `GET /api/v1/cards?rush=true`, `skills?rush=true` and `top-decks?rush=true` all answer, with the same fields as Speed (name, text, type, level, rarity, `obtain` with the box).
- Pictures: `https://s3.duellinksmeta.com/cards/<card _id>_w100.webp` (about 7 KB) and `_w420.webp` (about 65 KB) exist for Rush cards.

## Design

### 1. Data: a separate Rush set
- `npm run fetch` also fetches the Rush cards, skills and top decks (`rush=true`) and writes them to `data/rush/cards.json`, `skills.json`, `decks.json` (raw copies in `data/raw/rush/`, gitignored). `normalizeCard` sets `format: "rush"` and keeps the Duel Links Meta `_id` (needed for the picture).
- Speed files stay exactly as they are, so nothing else changes for Speed guides.

### 2. Pictures
- `fetch-card-images.js` learns a second source: for a Rush card it downloads the Duel Links Meta picture by `_id` into `site/img/cards/rush/<slug>.webp`. Speed pictures stay in `site/img/cards/<slug>.jpg`.
- Size: the smallest picture at least as wide as the Speed ones (177 px). If only `w100` and `w420` exist, use `w420` (about 65 KB, about 30-40 cards for one deck, so 2-3 MB) unless a middle size exists. Asked before downloading, as always.

### 3. Guides
- `format: "rush"` is already accepted by the validator. `check-guides.js` checks a Rush guide against `data/rush/` (cards and skill), a Speed guide against `data/`.
- Board simulation gets the Rush table: 3 monster zones, 3 Spell/Trap zones, a Field Zone, no Extra Monster Zone and no Xyz materials (Rush has Fusion, Ritual and Maximum monsters). Using a zone Rush does not have is an error. The step-by-step board in the play guide draws 3 + 3 zones for a Rush deck.
- Rush rules that matter for beginners are written in the guide text, not simulated: draw until you have 5 cards each turn, any number of Normal Summons, Level 5+ needs Tributes, the first player cannot attack.

### 4. Site data and pages
- `build-site-data.js` writes the Rush cards a guide needs to `site/data/rush-cards.json` (same shape as `cards.json`) and Rush skills to `rush-skills.json`; each `index.json` entry gets `format`.
- `app.js` gives a deck page the right card map for its format, so every existing tab (cards, synergies, play guide, hand picker, deck lists, my version) works unchanged for Rush.
- **Decks page**: a "Speed Duel | Rush Duel" switch at the top (remembered in this browser). Rush deck cards get a "Rush" tag.
- **My collection**: owned Rush cards are stored as `rush:<name>` so a Rush card never counts as the Speed card of the same name. Existing saved collections are untouched.
- **Which box should I open? / What can I build? / card search**: a Speed/Rush switch; Rush uses only Rush lists and Rush boxes.
- Glossary: a short Rush section (Maximum, [REQUIREMENT]/[EFFECT], 3 zones, drawing to 5).

### 5. Tests and docs
- New tests: Rush normalize/fetch params, Rush picture plan, Rush board capacities and forbidden zones, `rush:` collection keys, the Speed/Rush filters in box priority and the decks page, site-data split. Every existing test must keep passing.
- Update `architecture.md`, `guide-format.md`, `refresh-data.md`, `add-a-deck.md`, `backlog.md` (remove the Rush line), `history.md`.

### 6. Then the deck
Normal workflow (`docs/workflows/add-a-deck.md`) for Tomatosaurs' video: ask before downloading captions and video sections, read the deck screen, write `guides/magician-of-black-chaos.json` with `format: "rush"`, play lines (going first and going second if the video has them), the banned/limited check (it is a 1-day-old video), check in the browser, report, ask before publishing.

## Order of work (one commit each)
1. Rush data fetch and `data/rush/` (+ tests). Needs one data download from Duel Links Meta (text, a few MB).
2. Rush board rules in `board.js` and the validator (+ tests).
3. Site data split and format-aware deck page (+ tests).
4. Speed/Rush switch on the decks page, collection keys, boxes, build, search (+ tests).
5. Rush pictures (+ tests); the download itself only after the user's yes.
6. Docs.
7. The Magician of Black Chaos guide.

## Risks
- Duel Links Meta's Rush top decks may be few, so "Which box should I open?" for Rush may only have the creator's list at first.
- Rush pictures come from Duel Links Meta's image host; if they ask not to re-host, we stop and ask the user.
- This is the largest change since the box filter: several sessions' worth. Speed behaviour must not change (the whole existing suite is the guard).
