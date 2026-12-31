# History and decision log

What was built, in order, and why. Dates are the days the work was done (the git history has the details: `git log -- .` in this folder, about 130 commits).

## 2026-10-13: foundation
- Idea: a beginner-friendly Duel Links coach with guides that are checked against real card text. PRD, then plans (`../../docs/superpowers/plans/`): data layer, video digester, first guide (Mathmech), visuals, website.
- **Data layer**: fetch cards, skills and top decks from Duel Links Meta (paged: the API caps one response at 3000 rows). Normalized files `cards.json`, `skills.json`, `decks.json`.
- **Video digester**: caption downloader (rate-limit back-off), VTT parser, transcript scanner, review queue. A go/no-go test on a Portuguese replay video decided that captions-first (no heavy video analysis) works (../review/go-no-go-result.md, ../review/go-no-go-result-pt.md).
- **Guide format and validator**: roles, skill panel (trigger, enabler), scenarios with steps and sources; verified guides need board data. First guide: Mathmech (draft, audit, review questions answered).
- **Website**: shell, router, loader, glossary, hand picker, board model with move simulation, step-by-step board in the play guide.

## 2026-10-14: more decks and the board
- Dark Magician and Memento guides (from Portuguese and English videos); card images; card-based hand picker with a "draw" animation; first/second turn toggle.
- Synergies shown as card pairs with arrows; **Alternatives** tab ("if you don't have X, use Y because Z") for every deck: the user called optionality crucial for all decks.
- Where-to-get information for every card and skill, and a pack plan (which packs hold the most missing cards).

## 2026-10-15: collection and hosting
- **My collection** (owned cards with quantities, saved in the browser), mark-as-owned on every deck list, export/import with clear messages, **What can I build?** (decks ranked by how much you own), 1,470 more card images, arrows and an X in the card pop-up.
- **Hosting**: published on GitHub Pages from a separate site-only repository, with card images (user's decision).

## 2026-10-16: My version, a stopped idea, and the new look
- **My version** tab: named versions of a deck, split view of your list next to the guide's list, exact opening-hand odds, pros and cons of each change, warnings for deck rules (warn but allow).
- **AI verdicts (stopped).** Idea: use a free local model (Ollama, qwen2.5 7B, only on the user's PC) to explain what you gain and lose with each change. The user asked for a quality gate before any UI. Three prompt designs were tested on 14 fixed changes (pass rule: 80% not misleading, none contradicting the card text):

  | Design | Correct | Misleading | Wrong | No answer |
  |---|---|---|---|---|
  | One step, free text | 7 | 2 | 5 | 0 |
  | Two steps, numbered effects | 2 | 9 | 1 | 2 |
  | Effects separated from limits | 4 | 5 | 1 | 4 |

  The model invented details and counted restrictions as abilities. The user chose to stop. Reports: ../review/ai-gate-result.md; spec and plan: `../../docs/superpowers/specs/2026-10-16-duel-links-coach-ai-verdicts-design.md` and `plans/2026-10-16-duel-links-coach-ai-verdicts.md`. The code (`scripts/lib/ai-*.js`, `npm run ai:eval`) stays, unused. Open alternatives: hand-written effect summaries per card, or a bigger model.
- **Duel Links look**: dark navy and gold, sidebar, game-style tabs, framed cards; then Cinzel titles with Source Sans 3 body text ([design-system.md](design-system.md)).
- Overview page restructured (key points first, details folded away).
- **Horus** guide (Sorem).

## 2026-10-17 to 2026-10-19: more decks and standards
- Deck lists: the **creator's own list from the video** comes first on the Deck lists tab.
- Decks page: the deck's **main character card** beside each box.
- **Red-Eyes** guide (IgnisterPRC), **Shining Sarcophagus** (two builds: IgnisterPRC and Sorem), **Cyber Dragon** (two builds: YRalps and IgnisterPRC).
- New standard for decks with two videos: play guide in collapsed **"Build N (video title)"** blocks; deck list chips named **"From Video - Creator"**; the Alternatives tab opens with the build comparison.
- Fix: card image download used passcodes with leading zeros that YGOPRODeck does not accept.
- This documentation set was written (and `docs/decks/*.md` made generated from the guide files).

## 2026-10-20 to 2026-10-26: Elemental HERO, owned copies in the pop-up, box ranking
- **Elemental HERO** guide (Palladino BR), with the new optional `metaDeck` field (Meta's name for the deck).
- The card pop-up has a **Copies I own** control, same collection as the deck lists.
- **Mathmech** gets its video list ("From Video - Ignister").
- **Which box should I open?** (`#/collection/boxes`, linked from My collection): the cards you are short of for the guided decks, grouped by box and ranked; a missing card scores 1 for every deck that needs it. Only video lists count; unmarked cards are listed apart and not counted. Pull rates and prices are not in the data.

## 2026-10-29 to 2026-11-04: more decks, and a deck filter on the box page
- Guides: **Blue-Eyes** (Yami Ewerton, five play lines), **Icejade** (YRalps, three replays; the card and skill data were refreshed on 2026-11-02 for its new skill), **Swordsoul** (Sorem), and a **YRalps list plus a turn-one replay** for Mathmech.
- **Which box should I open?** now has **Lists to count**: every deck is a row, and opening it shows one chip per deck list (the creators' video lists first, then the Meta tournament lists), so the reader can pick "Mathmech from YRalps" or "Shining Sarcophagus from Sorem". Only the lists that are on count; a deck with two lists on counts once with the most copies of each card. By default the video lists count, as before; presets: Creators' lists only / Every list / No lists. The choice is saved in this browser as what differs from the default (`box-lists.js`, key `duel-links-coach-box-lists-v1`).

## 2026-11-09: a clearer play guide for decks with two versions
- **Play guide chooser**: for a deck with several videos (Mathmech, Cyber Dragon, Shining Sarcophagus) the play guide starts with **1. Which deck do you want to play?** (for example "Ignister · pure Mathmech" or "YRalps · Centur-Ion engine + Mathmech") and **2. Which situation?** (going first, going second, bricked hand). Only the picked play line is shown; it replaces the collapsed "Build N" blocks. New optional fields: `playName`, `playNote` on `videoLists`, `choice` on scenarios.
- **Mathmech**: both versions now have three lines. Ignister: going first (Mekklord's Tuner line), going second (his standard line, now complete from the skill to the doubled Final Sigma) and the bricked hand. YRalps: going first, going second (Dark Magician replay) and a bricked hand (Centurion replay).

## 2026-11-10: Winged Dragon of Ra, and a banlist history tool
- **Winged Dragon of Ra** guide (Yami Ewerton, a video from 2025-09-08).
- `scripts/banlist-history.js <since-date> [card names]`: lists the Forbidden/Limited changes Duel Links Meta announced since a date (one request to its public articles API, balance-update articles only). Card data only has the *current* status, so this is how to tell whether a card was banned or limited after a video was released. Use it for every guide made from an older video.

## 2026-11-14: Vaalmonica, two builds in one guide
- **Vaalmonica** guide with two deck versions chosen in the play guide: YRalps (26 cards, Lava Golem and D.D. Crow) and IgnisterPRC (20 cards, Dimensional Fissure and Mulcharmy Purulia). Each has three lines (going first, going second, and a variation). Uses the deck version chooser added on 2026-11-09 and `scripts/banlist-history.js` for the banned/limited check.

## 2026-11-23: Icejade, a second build (Palladino BR)
- **Icejade** now has two deck versions chosen in the play guide: YRalps (27 cards, full list) and Palladino BR (20 cards, the budget list with a single Ran Aegirine, 3 Lava Golem, 2 Kosmochlor and the Marincess Coral Anemone line). The guide's single `videoList` became two `videoLists`, the three old lines got `build: "yralps"`, and the new build has three lines (practice combo, replay vs Horus, replay vs Dark Magician), all going first. Four comparison topics were added to the Alternatives tab. Eight new card notes, banned/limited check done with `scripts/banlist-history.js`.

## 2026-12-04: Rush Duel support
- The user asked for a Rush Duel deck (Tomatosaurs, Magician of Black Chaos) and chose **full Rush support first** ([plans/2026-12-04-rush-support.md](plans/2026-12-04-rush-support.md)). Key fact: 416 Rush cards share a name with a different Speed card, so Rush is kept apart everywhere.
- **Data**: `npm run fetch` also fetches Rush (`rush=true`) into `data/rush/` (3213 cards, 213 skills, 97 top decks).
- **Board**: per-format rules in `board.js`; Rush has 3 Monster Zones, 3 Spell/Trap Zones and a Field Zone, no Extra Monster Zone and no Xyz materials.
- **Site data**: `rush-cards.json`, `rush-skills.json` and Rush extra data; `index.json` entries carry `format`; a Rush deck page reads only Rush cards (`cardContext`).
- **Speed/Rush switch** on the decks, collection, boxes and build pages, remembered in the browser. Rush cards owned are stored as `rush:<name>`, so existing collections need no change.
- **Pictures**: the image script can fetch Rush pictures from Duel Links Meta (`--format rush`, 200 px WebP); nothing downloaded yet.
- **Glossary**: a Rush Duel section (drawing to 5, Normal Summons, [REQUIREMENT]/[EFFECT], Maximum Summon, Legend cards, Ritual and Fusion Summon). The Legend line is worded from the Rush top decks in the data. The Extra Deck entry now also names Fusion monsters.

## 2026-12-04: Magician of Black Chaos, the first Rush Duel guide
- Tomatosaurs' deck profile (2026-12-03). Three play lines read from the Duel Log of his replays: going first (turn 1 set-up, turn 3 win) and going second (turn 2). The skill works from turn 2 of the duel, so the player going second uses it in their first turn.

## 2026-12-10: Swordsoul Icejade, a second build in the Swordsoul guide
- PaeppTricks (2026-12-08): Icejade Ran and Gymir Aegirine, Crimson Dragon into Crystal Clear Wing, Spiritualism x3. Two play lines (going first and going second); the play guide now has a deck chooser for Sorem and Swordsoul Icejade.

## 2026-12-18: Marincess, a new Speed guide read from a video without commentary
- Playmaker Yu-Gi-Oh!'s Deep Blue of the Mother Ocean deck: two play lines (going first and going second), each step with its reason (protection, negation or ATK).

## 2026-12-29: Crimson Icejade, a third Icejade build
- PaeppTricks' 22-card Crimson Dragon list with two going-first lines and one going-second line.

## 2026-12-28: Red-Eyes Triple Dragoon, a second Red-Eyes build
- PaeppTricks' 30-card list with the Dark Magician engine, two going-first and two going-second lines, read from four replays.

## 2026-12-21: Swordsoul Albaz, a third build in the Swordsoul guide
- Zetafit Gaming's 23-card Swordsoul list (three Fallen of Albaz, three Forbidden Droplet, The Abyss Dragon Swordsoul), battle only: a going-first line (Chixiao, Chengying, Dragite) and a going-second line (Ecclesia into Albaz into Mirrorjade, then Chixiao and Chengying). The builds comparison and the deck page now handle three or more builds.

## 2026-12-21: Quasar, a new Speed guide read from a battle-only video
- Zetafit Gaming's Bonds of the Converging Stars deck (Crimson Dragon, Shooting Quasar Dragon, Red Supernova Dragon): two play lines (going second against Dark Magician, going first against Dinosaurs), read from the replay frames and the duel log. Extra Deck only partly readable; see known-issues.

## 2026-12-30: Chimera and Mikanko (Rafael's new skill)
- Card, skill and top-deck data refreshed from Duel Links Meta (Speed only) to get "Ironclad Guardian's Domain".
- Two new guides from two videos (PaeppTricks: Chimera; YRalps: Mikanko), 39 new card pictures.
