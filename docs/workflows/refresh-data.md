# Workflow: refresh the Duel Links Meta data

Card and skill data change with each set; deck popularity changes weekly. The site shows the fetch date on the Decks page ("Deck statistics are from Duel Links Meta, fetched <date>"), and each guide shows its own date.

```bash
npm run fetch                       # Speed into data/ and Rush into data/rush/: cards, skills, top decks of the last 30 days
node scripts/fetch-data.js --format rush     # only one format (speed or rush)
node scripts/fetch-data.js --days 14
node scripts/fetch-data.js --from-raw        # rebuild cards, skills and decks from data/raw (and data/raw/rush) without the network
node scripts/fetch-names.js --lang pt        # Portuguese card names into data/names-pt.json
node scripts/fetch-card-images.js --dry-run  # what pictures are missing (ask the user before downloading)
npm run check && npm run build:site && npm test
```

## Facts about the sources (learned the hard way)
- **Duel Links Meta** (primary source) has an undocumented JSON backend (top-decks, cards, skills). It may change or have usage terms: request sparingly and cache.
- "Speed" on Duel Links Meta is the **standard Duel Links format**. The scripts filter it with `rush[$ne]=true`; Rush is `rush=true`.
- The API silently **caps one response at 3000 rows**. The fetcher pages with `limit` + `skip` and a stable `sort=_id`, and throws if it got too few cards (3000 or fewer for Speed, 500 or fewer for Rush).
- **Rush is kept apart** (`data/rush/`, settings in `scripts/lib/data-formats.js`): 416 Rush cards share a name with a different Speed card (for example Blue-Eyes White Dragon), and Rush text uses `[REQUIREMENT]` / `[EFFECT]`. Rush cards also keep `maxAtk` (MAXIMUM monsters) and `legend` (Legend cards: in the Rush top decks of 2026-12-04, at most one Legend Monster, one Legend Spell and one Legend Trap, one copy each). Rush cards have no passcode, so YGOPRODeck has no pictures of them.
- **YGOPRODeck** is used for Portuguese names and card pictures. It asks that data be stored locally, not hotlinked, with a 20 requests per second limit. Its image files are named without the leading zeros of the passcode.
- Duel Links card text can differ from the TCG text: never mix sources for card text.
- A guide records what the creator's video said at the time. After a data refresh, `npm run check` flags any card or skill that no longer exists under that name.

After refreshing, tell the user what changed (new cards, changed skills, new top decks) before publishing.
