# Architecture

A static website plus pre-downloaded data. No server, no database, no live API calls from the browser. Plain HTML, CSS and ES modules; no dependencies, no build step for the JavaScript.

## Data pipeline

```
Duel Links Meta (API)  --fetch-data.js-->  data/cards.json, skills.json, decks.json, meta.json   (raw copies in data/raw/, gitignored)
                                           data/rush/ the same files for Rush Duel              (raw copies in data/raw/rush/)
YGOPRODeck             --fetch-names.js--> data/names-pt.json                                    (Portuguese card names)
YGOPRODeck images      --fetch-card-images.js--> site/img/cards/<slug>.jpg                       (committed, public)
Duel Links Meta images --fetch-card-images.js --format rush--> site/img/cards/rush/<slug>.webp (Rush cards have no passcode)
guides/<slug>.json     (hand-written, validated by check-guides.js)
        \
         +--build-site-data.js-->  site/data/*.json   (what the browser loads)
```

`build-site-data.js` (logic in `scripts/lib/site-data.js`) writes:

| File in `site/data/` | Loaded | Content |
|---|---|---|
| `index.json` | at start | One entry per verified guide: slug, name, `format` (`speed` or `rush`), skill, stats, `featured` card |
| `guides.json` | at start | The guide files, by slug |
| `cards.json` | at start | Only the cards a guide mentions (text, type, image path, Portuguese name, where to obtain) |
| `skills.json` | at start | Skill texts and how to get them |
| `rush-cards.json`, `rush-skills.json` | at start | The same for Rush guides. Kept apart because many Rush cards share a name with a different Speed card |
| `decklists.json` | at start | Per deck: the creators' own lists first (`video: true`), then up to 6 real lists from recent top decks |
| `allcards.json`, `otherdecks.json`, `extracards.json` | lazily, on collection pages | All card names (6 columns incl. the Extra Deck flag), decks without a guide, cards of those decks |
| `rush-allcards.json`, `rush-otherdecks.json`, `rush-extracards.json` | lazily, when a page is in Rush mode | The same for Rush Duel |

Only guides with `status: "verified"` are published (drafts need `--include-drafts`). A deck with a guide is removed from `otherdecks.json` (a Rush guide only from `rush-otherdecks.json`).

**Speed and Rush.** A guide's `format` decides which data it uses: a Rush guide is checked (`check-guides.js`) and built against `data/rush/`, its cards go to `rush-cards.json`, its board has 3 + 3 zones and a Field Zone (`RULES` in `board.js`). In the browser, a deck page is in its guide's format; the decks, collection, boxes and build pages follow the Speed/Rush switch (`format.js`).

## Site modules (`site/js/`)

| Module | Role |
|---|---|
| `app.js` | Starts the app, owns the page state (hand per deck, chosen deck list, turn, opened builds), renders on route changes, handles clicks and the card pop-up |
| `router.js` | Hash routes (see below) |
| `data.js` | Loads the data files, lazy-loads the extra data (per format); `cardContext()` gives a page the cards and skills of its format |
| `format.js` | Speed/Rush: the remembered switch, `ownKey`/`ownedView` (Rush cards owned are stored as `rush:<name>`), `decksOfFormat` |
| `page-ui.js` | Browser-only helpers of the page shell: sidebar highlight, hand animation, boxes that stay open |
| `dom.js` | `esc()`, `cardButton()`, role labels, `buildName()`, small helpers |
| `views-*.js` | **Pure functions that return HTML strings** (always through `esc()`); one per screen or tab |
| `board.js`, `board-ui.js`, `views-board.js` | The table model (zones, moves, simulation) and the step-by-step board shown in play lines |
| `card-dialog.js`, `card-nav.js` | Card pop-up with arrows through the cards of the current page |
| `match-hand.js`, `views-picker.js` | Hand picker: which play lines fit a hand (`requires`) |
| `collection.js`, `views-collection.js`, `views-own.js` | "My collection": owned cards with quantities, export/import |
| `packs.js`, `build-rank.js`, `views-build.js` | Pack plan and "What can I build?" |
| `box-priority.js`, `views-boxes.js`, `box-lists.js` | "Which box should I open?": the cards you are short of for the deck lists you switch on (by default the creators' video lists), grouped by box; each missing card scores 1 per deck that needs it. `box-lists.js` keeps the reader's list choices in localStorage |
| `versions.js`, `compare.js`, `odds.js`, `views-myversion.js`, `views-compare.js` | "My version": named versions of a deck, comparison with the guide, exact opening-hand odds |
| `card-search.js` | Name search (English and Portuguese) |
| `ai-key.js` | Leftover of the stopped AI-verdicts idea (unused by the site) |

Rule: views do not touch the DOM and do not read global state; `app.js` passes everything in (`pageCtx()`), which keeps views testable in Node.

## Routes

| Hash | Screen |
|---|---|
| `#/` | Decks page |
| `#/deck/<slug>/<tab>[/<scenario id>]` | Deck page. Tabs: `overview`, `lists`, `myversion`, `cards`, `synergies`, `options` (Alternatives), `play`, `picker` |
| `#/list/<slug>` | A top deck without a guide |
| `#/collection`, `#/collection/boxes`, `#/build`, `#/glossary` | My collection, Which box should I open?, What can I build?, Glossary |

The sidebar highlights the section (`markNav` in `page-ui.js`).

## Browser storage (per browser, never sent anywhere)

| Key | Content |
|---|---|
| `duel-links-coach-collection-v1` | Owned cards with quantities. Speed cards by name, Rush cards as `rush:<name>` |
| `duel-links-coach-backup-v1` | Backup metadata for the collection |
| `duel-links-coach-versions-v1` | Named versions of a deck (also inside the collection export file) |
| `duel-links-coach-box-lists-v1` | The deck lists switched on or off on "Which box should I open?" |
| `duel-links-coach-format-v1` | `speed` or `rush`: the Speed/Rush switch |

Every read and write is wrapped in try/catch; the site works with storage blocked.

## Scripts (`scripts/`)

| Script | Purpose |
|---|---|
| `fetch-data.js` | Download cards, skills, decks for Speed and Rush (paged; the API caps one response at 3000 rows; `--format speed|rush` for one) |
| `fetch-names.js` | Portuguese (and other) card names |
| `fetch-card-images.js` | Download missing card images (`--dry-run` lists them; `--format rush` for Rush pictures) |
| `check-guides.js` | Validate every guide (`npm run check`) |
| `build-site-data.js` | Build `site/data/` |
| `serve-site.js` | Local server on 127.0.0.1:5173 (dies on restart) |
| `digest-video.js`, `scan-transcript.js`, `evidence.js`, `review-queue.js`, `render-guide.js` | Video and review helpers used when writing guides |
| `gen-deck-docs.js` | Generate `docs/decks/*.md` |
| `publish-docs.js` | Copy `docs/` into the Pages clone for publishing (links to project files become plain text) |
| `ai-eval.js` | Quality test of the stopped AI-verdicts idea |

## Tests

`tests/*.test.js`, run with `npm test` from this folder. Scripts and site modules are both tested in Node (views are pure functions). A change is not done until the whole suite passes.

## Hosting

The site is a separate public repository that holds only the contents of `site/`. See [workflows/publish.md](workflows/publish.md).
