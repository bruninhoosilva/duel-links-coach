# Known issues and caveats per deck

Hand-written. These are the things the guide data cannot say about itself. Update this file whenever a guide is added or corrected. The structured facts of each deck are in the generated pages (`<slug>.md`).

Confidence labels: **high** = shown clearly on screen or stated by the creator; **medium** = reconstructed from captions and card texts.

## All decks
- Play lines marked medium were rebuilt from captions and card texts; the order of some steps may differ from what the creator did. The site says "check in game" next to such steps.
- Deck lists come from the creators' deck screens (480p video) unless noted. A misread card is possible; the totals were checked against the on-screen header counts.
- Guide text is the project's own wording; it should be re-checked after a Duel Links Meta data refresh (`npm run check` flags renamed cards).

## Dark Magician (updated 2026-10-14)
- Creator list: derived from the guide's copy counts (single video, 30 main / 7 Extra), **not** re-checked against the video frames.

## Mathmech (updated 2026-10-13)
- Sources: an English deck guide (Mekklord) and a Portuguese replay guide (Ignister). The guide text merges both.
- **Creator list (added 2026-10-21):** "From Video - Ignister", read from his deck screen at the start of the video (30 main / 9 Extra). Mekklord only shows a 20-card core, so he has no list. Medium-confidence identifications: the 3 Forbidden Droplet (icy-art Ultra Rare spells), Underworld Goddess of the Closed World and I:P Masquerena in the Extra Deck (read from art, rarity and Link rating). His list has no Effect Veiler or Droll & Lock Bird and plays 3 Cynet Mining and 2 Mathmech Sigma, unlike the merged guide text.
- **Creator list (added 2026-11-03):** "From Video - YRalps" (28 main / 9 Extra, read from his deck screen; the main-deck count matches the 28 shown). He plays no Cynet Mining and no Artifact Lancea. Medium confidence: the three UR spells in the first column of the spell row are read as Forbidden Droplet (the art is too small and he gives no count), the 2 Hey, Trunade! (the badge shows 2) and the Level 8 Extra Deck cards (Primera Primus and Geomathmech Magma, read from level, rarity and art). The fourth card in his first-replay hand looks like Mathmech Addition and the fifth is not clear. Downloaded: the deck-list section and two replays (about 30 MB). Only one replay is built (turn one, the opponent's deck is called "Eswort" in the captions, probably Swordsoul); the Valmonica replay (turn one, then turn two) is told in the chain notes and not simulated, and the turn-two replays against Centurion and Dark Magician were not downloaded. The captions say "Belle" for the card he would rather play than D.D. Crow: read as Ghost Belle & Haunted Mansion.
- **Play guide (2026-11-09)**: the play guide has a chooser for the Ignister and the YRalps deck. Ignister: Going first (his 5:31-11:30 line) and Bricked hand (11:58-15:58) were checked against the video frames; Going second is the same standard line kept as it was (his video shows it with the HUD on "Turn 2" and an empty opponent field, so going first and going second are the same sequence, the difference being that from turn 2 the skill can also Set a Mathmech Trap, which he skips), and Mekklord's English line stays as a fourth chip. Unconfirmed on screen: the second card the skill adds in the standard line (read as Sigma), and the two cards Dugares draws (the captions say a Book of Eclipse and "another Eclipse"; the guide names Infinite Impermanence from his later remark). The bricked hand start was wrong before and is now corrected: the screen shows Cynet Mining and Book of Eclipse in his hand (Mining fetches Circular, Book is discarded) and the captions a Forbidden Droplet sent to the skill; Effect Veiler and Artifact Lancea were not in that hand. YRalps: the going-second (Dark Magician) and bricked-hand (Centurion) lines were checked against the frames of the downloaded replays (the cards, the opponent's Eternal Soul and trap, Laplacian, Multiplication, Final Sigma and the winning direct attack are visible); the middle steps come from quick animations, so most stay medium confidence and the opponent's side is not simulated.
- Notes and audit: `guides/mathmech.md`, `guides/mathmech.audit.md`, `guides/mathmech.boards.md`.

## Memento (updated 2026-10-14)
- Creator list: derived from the guide's copy counts (single video, 30 main / 9 Extra), not re-checked against the video frames.

## Horus (updated 2026-10-16)
- The Portuguese captions say "Orcust" where the creator says "Horus"; the English captions also mangle several card names. Names were matched against the card data and the on-screen list.
- Deck list read from the deck editor (30 main / 9 Extra). The exact step order of the turn-one line (Imsety and Walls start) is **medium** for several steps, notably the three Coach King Giantrainer draws.
- Second play line (the opponent's turn) is built from the creator's explanations and the end of the replay, not a full replay.
- Only one replay section (about 2 minutes) and the deck screens were read; the other replays were not.

## Red-Eyes, Triple Dragoon build (added 2026-12-28)
- Source: PaeppTricks (English, uploaded 2026-12-26). List read from the deck editor at about 6:40 (30 main / 9 Extra; counts match the header). Sauge de Fleur is three copies on screen although he calls it "the tech".
- The replays show no duel log, so plays are read from the field and hand in 3-second frames. Timestamps can be a few seconds off.
- Medium confidence: the Red-Eyes monsters banished for each Ritual Summon; the card sent by Red-Eyes Insight; which cards were discarded for some Dragoon negations; the Soul Servant draws; the Lava Golem materials; the Link materials of Moon of the Closed Heaven; the last steps of the going-second Dark Magician line.
- Not modeled: the replays against Icejade (about 17:00) and the cup duel (about 21:20), and the last two turns of the going-second Dark Magician duel (the opponent surrendered at about 32:00).

## Red-Eyes (updated 2026-10-19)
- Skill: Red-Eyes Armament. The creator's list is not the Duel Links Meta "Red-Eyes" list (a different build).
- A few cards on the deck screen were identified by level, rarity and art at low resolution; totals match (30 main / 9 Extra, 15 Red-Eyes cards).
- Both play lines are medium-confidence reconstructions. The End Phase step of the first line shows Branded Banishment because the replay used it; the final list has Branded Beast and Branded in Red.

## Shining Sarcophagus (updated 2026-10-19), two builds
- Build 1: IgnisterPRC (King of Games). Build 2: Sorem. Both lists read from deck screens.
- **Timaeus the United Magical Dragon** in Build 1's Extra Deck is the least certain identification.
- Both play lines are "the creator's explained core line with an example hand", not replays of single duels; every step is medium confidence and the lines stop before the full end board.
- "Powersink Stone" (listed as an alternative for hand traps) is a **guess**: the captions say "Soul-Absorbing Bone Tower" / "pedra absorve alma"; the card is a Continuous Trap that appears in Meta lists for the deck.
- The Dark Magical Curtain advice (swap for Forbidden Droplet, Book of Moon or Effect Veiler) is Build 1's opinion.

## Cyber Dragon (updated 2026-10-19), two builds
- Build 1: YRalps (30 main). Build 2: IgnisterPRC (24 main, no hand traps). Both read from deck screens; the Extra Deck is the same in both (taken from the screens: 4 Fusion, 3 Xyz, 2 Link).
- **Cyber Revsystem** in Build 2's list was identified from card art and rarity (the only Ultra Rare Spell that fits); check it.
- The Extra Deck Links on screen were read as I:P Masquerena and S:P Little Knight (both videos use them); Duel Links Meta's own list shows Cyber Dragon Sieger instead of I:P.
- Both play lines are the creators' explained core lines with example hands, ending at I:P Masquerena and the first extenders; the Extra Deck boss sequences are only described in the chain notes. IgnisterPRC's replay section was downloaded but not read frame by frame.

## Elemental HERO (updated 2026-10-20), one video
- Source: PALLADINO BR (Portuguese, narrated). Deck list read from the deck screen (30 main / 9 Extra); only the deck-list and first-replay sections of the video were downloaded.
- **Copy counts** for Elemental HERO Stratos and Miracle Ejector: the screen shows 3 of each, the narration mentions one. The guide follows the screen.
- **Forbidden Droplet x3**: one copy is probably an alternate art; check.
- The Duel Links Meta name for this deck is "HEROs" (`metaDeck`), which is why its lists and stats use that name.
- Line 1 (Voltic Thunder wipe) comes from the first replay, read frame by frame with the duel log; the exact order of some steps is medium confidence, and whether the skill's third effect can Set E - Emergency Call on the same turn is not certain (the replay suggests a hand copy was used).
- Line 2 (Aqua Neos hand destruction) is built from the creator's explanation and the card texts, not a replay: every step is medium confidence.

## Blue-Eyes (updated 2026-10-29), one video
- Source: Yami Ewerton (Portuguese, narrated). Deck list read from the deck screen at the end of the video (26 main / 9 Extra; the creator says he plays 26 because he owns only two Kaibaman, with three he would play 30). Downloaded: the Extra Deck talk, the first combo, the deck screen, the second turn-one option and the three replays (about 67 MB in total).
- The creator says the English name "Azure-Eyes Silver Dragon" while talking about the Synchros, but the Level 9 "R" card in his Extra Deck is **Lightstorm Dragon** (Azure-Eyes is SR). The Lightstorm Dragon identification is medium confidence and he does not mention it in the video.
- The three main-deck card groups were matched to local card images, and the names shown on screen while he hovers confirm Jet Dragon, Chaos Dragon, Kaibaman, Droll & Lock Bird, Kumongous, Majesty, Synchro Rumble, Ultimate Fusion and Shenshen.
- Five play lines. The first (Spirit Dragon, Crimson Dragon, Shenshen, Abyss) and the second turn-one option (Sanaphond, True Light, Shenshen) are explained by the creator, not replayed; every step is medium confidence. The three replays (vs Elemental HERO, Dragon Maid, Horus/Bystial) are rebuilt from his narration and the frames: the frames were checked in detail only for the first replay, so the other two are narration-based. Several cards in the replays (which Kaiju, how many Melodies, the opponent's exact fusion and traps) are not named clearly, so those steps are medium confidence or left out.
- Open question: whether True Light can be activated the turn it is Set (the skill's second effect lets a Set card be activated the same turn, but in the first line True Light was added by the first effect). The skill's first effect also sends Blue-Eyes Ultimate Dragon and Black Luster Soldier to the Graveyard; the board simulation leaves them out.

## Icejade, Crimson build (added 2026-12-29)
- Source: PaeppTricks (English, uploaded 2026-11-01). List read from the deck screen in 1080p (22 main / 9 Extra; counts and type counts match the header).
- Plays read from 3 to 4 second frames; the card panel shows names clearly. Timestamps can be a few seconds off.
- Medium confidence: the card the Field Spell returns at 7:54, which monster Aegirocassis is equipped to (8:26, 11:24, 13:40), and the chain and timing steps of the Labrynth turn (10:46 to 11:10).
- Not modeled: the Gimmick Puppet duel (15:24), the HERO comeback going second (19:00, depends on a full Graveyard) and the Destiny HERO duel (22:30).

## Icejade (updated 2026-11-23), two videos / two builds
- Source: YRalps (Portuguese, narrated). Deck list read from the deck screen at the start of the video (27 main / 9 Extra, totals and the type counts in the header match). Downloaded: the deck-list section and three replays (about 51 MB). The data was refreshed on 2026-11-02 first, because the skill "A World of Ice and Water" was not in the data from 2026-10-13.
- The creator says he plays 2 Nibiru and 2 Droll & Lock Bird, but the deck screen shows 3 of each (the screen is the only version whose totals match the header: 27 main cards). The guide follows the screen and says so on both cards.
- Extra Deck, medium confidence: two Icejade Gymir Aegirine (the third and second Synchro 10 look almost the same on screen), and the Link-2 shown as UR is read as I:P Masquerena (data lists it as SR; the creator says "SP" and does not discuss it). Knightmare Phoenix, Underworld Goddess of the Closed World and Worldsea Dragon Zealantis match his spoken names ("Fênix", "Deusa", "Zelantes").
- Three replays: turn one vs Dark Magician (the best-read), turn one vs Valmonica (narration plus a few frames), turn two vs Dark Magician (narration plus frames). The mirror match (22:47-26:45) was not downloaded. Which Level 7 Tuner (Ran Aegirine or Creation Aegirocassis) is searched or played face-down is not always clear, the card the skill's second effect adds is not always named, and the opening hands are partly reconstructed (an "Unknown card" slot). All of those steps are medium confidence.
- The Icejade Token is not a card in the data, so the board simulation does not track it.
- **Second build added 2026-11-23: Palladino BR, "O ICEJADE MAIS BARATO DO DUEL LINKS!" (Portuguese, uploaded 2026-11-08, 27 min).** Deck list read from the deck screen (20 main / 9 Extra; the header counts 13 monsters / 6 spells / 1 trap and 1 Fusion / 3 Synchro / 1 Xyz / 4 Link match). Downloaded about 63 MB: the deck-list and card-explanation section, the practice combo and both replays. No new card pictures were needed. The first caption download hit a YouTube 429 and was repeated with one language.
- **Banned / limited check** (`node scripts/banlist-history.js 2026-11-08 <cards>`): the only update since the video is the Speed & Rush one on 2026-11-20 and no card in his list changed. (YRalps' list was checked on 2026-11-02 and the same tool shows no change for the Icejade cards.)
- Medium confidence: the Level 9 Normal-rarity main-deck monster is Icejade Creation Kingfisher (level and rarity match the data; he calls it "Pescador" and says it can equip to a Level 10). The Extra Deck is matched by the preview he hovers over: Egyptian God Slime (the Fusion), Gymir Aegirine, Chengying x2, TY-PHON, Great Bubble Reef, I:P Masquerena, S:P Little Knight and Marincess Coral Anemone. The two Chengying slots look identical on screen.
- **Three lines, all going first** (the video has no going-second line): the practice combo (hand read from the screen; the fifth card is cut off), and the two replays (vs Horus and vs Dark Magician). The two replays are rebuilt from the captions, with only the opening hand glimpsed, so the hands use "Unknown card" and the middle steps are medium confidence. The spells added by the skill's second effect and by Aegirine are not named clearly in the captions: the guide uses Icejade Curse and Icejade Manifestation (the captions say "manifestação", but Manifestation needs an opponent's monster and the opponent has none on turn one, so the Curse is what ends up on the board). The two Marincess Coral Anemone materials are inferred.
- He mentions optional cards (the Materiactor Exagard / Materiactor Critical package, a Spell he calls "the soul card" that finds Creation Aegirocassis by ATK + DEF = your LP, and Kaiju) that are not in his list: only Materiactor is covered, and the soul card's name could not be confirmed from the captions, so it is not in the guide. The Material Eater / Exagard lines are not repeated for the budget list.
- Not covered: the opponent's side in the two replays (only what the captions say is in the chain notes), and any going-second play (none in the video).

## Swordsoul (updated 2026-12-21), three videos / three builds
- **Build 3, "Swordsoul Albaz" (added 2026-12-21):** Zetafit Gaming (battle only, four replays, no commentary, uploaded 2026-11-23). Deck list read from the deck screen at about 13:20 (23 main / 9 Extra; header: 13 monsters / 9 spells / 1 trap, 3 Fusion / 6 Synchro). Main deck matched by level, rarity and art, with hover frames for Ecclesia, Albaz, Longyuan, Taia, Mo Ye, Forbidden Droplet, Sacred Summit and Blackout; Extra Deck matched the same way (three Fusions: Mirrorjade, Titaniklad, Albion; six Synchros). The reasons for each step are our reading of the log and card texts.
- Two play lines: going first (Duel 3, from 7:19, the opponent surrendered at about 8:44) and going second (Duel 1, turn 2 from about 1:36, a win on turn 4 that is not modeled). Timestamps are read from 3-second log frames, so they can be off by a few seconds.
- Confirmed by the user (2026-12-21): Mo Ye draws Forbidden Droplet, Longyuan discards Taia, Taia banishes Sacred Summit, the opponent-turn steps going first, The Golden Swordsoul as the Forbidden Droplet cost going second, Mirrorjade's materials, and Albion the Branded Dragon as the Fusion Mirrorjade sends away.
- Still open, going second: two cards of the opening hand; the final attack reads as Chixiao in the duel log (the user read Qixing Longyuan, but none is summoned that turn).
- Duels 2 (won on the time limit against a Dark Magician deck) and 4 (going second against Horus, lost on turn 5) are not built. Titaniklad the Ash Dragon and Draco Berserker of the Tenyi are on the deck screen but never used in the replays. The Golden Swordsoul shows a limit badge "2" on the deck screen (read from the badge).
- The Alternatives tab and the deck page now compare any number of builds (columns a, b, c in `buildDifferences`).

## Swordsoul, builds 1 and 2 (updated 2026-12-10)
- **Build 2, "Swordsoul Icejade" (added 2026-12-10):** PaeppTricks (English, uploaded 2026-12-08). List read from his deck editor (25 main / 9 Extra; the header counts 14 monsters / 10 spells / 1 trap and 2 Fusion / 7 Synchro match). Spiritualism x3 and Swordsoul Emergence x3 were told apart by art and rarity. Downloaded: captions, the deck section and the replays (about 85 MB); no new card pictures were needed.
- Two of his five replays are built (going first vs Dark Magician, going second vs Horus), with hands read from the screen. Medium confidence: which of Sacred Summit and The Golden Swordsoul came from Mo Ye's draw and which from Chixiao's search, which card Taia banishes in the Horus game, and that the second Ecclesia there is a Normal Summon. The opponent's side is not simulated.
- His other three replays (a WATER deck, two games vs Icejade, Shining Sarcophagus) are not built.
- Source: Sorem (Portuguese, a full course, uploaded 2026-05-17, so about 5 months older than our data). Deck list read from the deck screen at the start of the video (20 main / 9 Extra; the header counts 11 monsters / 8 spells / 1 trap and 4 Fusion / 5 Synchro match). Downloaded: the deck-list section and two replays (about 31 MB). The data was refreshed on 2026-11-02, so card and skill texts are current; no card in his list differs from the data except one wording: he says "except Fish" for Starving Venom Fusion Dragon, the data says "except Tokens" (the data text is used).
- Medium confidence: the Extra Deck Fusion cards are matched by level, rarity and art (the first, purple UR card is Khaos Starsource Dragon, called "Origin Chaos Dragon" in the captions) and the 4th card with the orange art is Albion the Branded Dragon. Starving Venom Predapower Fusion Dragon is only mentioned as something other players use; it is not in his list.
- Two replays built: turn one (the best-read one) and turn two vs Galaxy-Eyes Photon. The hand of the turn-one replay is only partly known (Ecclesia, Taia and Sacred Summit are inferred from the narration, two cards are Unknown), and the turn-two replay is told at speed, so its order and the card Chixiao searches (probably Sacred Summit) are medium confidence. The other two turn-two replays (vs D/D/D and Orcust) were not downloaded, and the turn-two replay vs D/D/D is only a description in the captions.
- The Golden Swordsoul and Super Polymerization show limit badges on the deck screen (2 and 1); this is read from the badge, not from the video.

## Winged Dragon of Ra (updated 2026-11-10), one video
- Source: Yami Ewerton (Portuguese, uploaded 2025-09-08, about 14 months before the guide). Deck list read from the deck screen (26 main / 9 Extra; the header counts 14 monsters / 11 spells / 1 trap and 2 Fusion / 3 Xyz / 4 Link match). Downloaded: the first-turn combo, the deck screen and the turn-two replay (about 56 MB), plus three card pictures.
- **Banned / limited check (asked by the user)**: all 13 Forbidden/Limited updates Duel Links Meta announced between 2025-09-26 and 2026-09-28 were read with `node scripts/banlist-history.js 2025-09-08 <card names>`. No card of his list was banned. Guardian Slime went Limited 2 to Unlimited (2025-09-26). Droll & Lock Bird went Unlimited to Limited 3 (2026-04-23) and back to Unlimited (2026-06-22). Everything else is unchanged and Unlimited, except Monster Reborn, which was already Limited 1 and is not in any update. Number 81 Super Dora / Gustav Max: Gustav Max went Unlimited to Limited 1 (2026-04-23) but is not in his list.
- The skill "Sun God's Flare" had its third effect changed on 2026-03-26: it now works if you control a Divine-Beast or the opponent controls a monster (before, it needed the opponent to control a monster and you to control nothing, as he explains). The guide uses today's text, so his remark that the second half only works "if the opponent controls a monster" is now more permissive. The first-turn line still works with today's wording.
- Medium confidence: the Rank 10 Xyz with orange art is read as Number 81 Super Dora (compared with the card pictures; Gustav Max is the other candidate), Knightmare Unicorn (the video says "unicórnio", the deck screen shows a UR Link-3), and Pentestag (the captions say "Pentag", the preview shows a 1600 ATK Link-2). The Link-5 and Masquerena are matched from his spoken description.
- Three lines: his turn-one combo, his two-Ra branch (told, not replayed, medium confidence) and the turn-two replay against Utopia (the captions and screen agree but the opponent's side is not simulated: Sphere Mode goes to the opponent's side and the board only tracks your cards). His starting hand in the first-turn example is not readable on screen. The other replay (the Wightprincess one, 13:50-17:30) was not downloaded.

## Vaalmonica (updated 2026-11-14), two videos / two builds
- Sources: YRalps (Portuguese, 2026-05-05, "pre-banlist") and IgnisterPRC (Portuguese, 2026-09-10). Both lists were read from the deck screens: YRalps 26 main / 9 Extra (the main deck's 26 cards match the count shown), IgnisterPRC 20 main / 9 Extra. Downloaded about 275 MB: both deck screens, YRalps' first-turn Destiny HERO replay and his two turn-two replays, IgnisterPRC's replays. The skill is "Whispers of Good and Evil" (no change announced since the videos).
- **Banned / limited check** (`node scripts/banlist-history.js 2026-05-01 <cards>`): Dimonno Vaalmonica went Unlimited to Limited 3 on 2026-06-22 (YRalps plays 3, allowed); Vaalmonica Followed Rhythm and Dimensional Fissure went Unlimited to Limited 1 on 2026-09-28 (after IgnisterPRC's video, both lists already play 1); Nibiru and Droll & Lock Bird went to Unlimited on 2026-06-22; Lava Golem is unchanged; nothing was banned. Both lists are legal today.
- **YRalps says Vaalmonica Creation gives +1000 ATK; the card (and IgnisterPRC) say +1200.** The guide uses the current card text (+1200) and says so in the card note.
- Medium confidence in the Extra Decks: YRalps' 4 Link-1 slots are read as Duralume x2 and Zebufera x2 (Duralume x2 is his own statement; the Zebufera pair is a guess from the screen), Phoenix as Knightmare Phoenix; IgnisterPRC's Extra Deck is partly cut off on screen: the 9th card is a second Link-1 (read as Zebufera), the Rank 4s are read as Dugares, Abyss Dweller (Limited 1 UR WATER) and Number 80: Rhapsody in Berserk, and the Rank 12 as Number 38. The Level 11 first card of YRalps' main deck is Nibiru and the three Level 8 are Lava Golem.
- **Two Field Spells in YRalps' list**: the screen shows two SR Spells with the Field Spell art (Vaalmonica, the Agathokakological Voice). He talks about one Field Spell; the guide follows the screen (2).
- **IgnisterPRC's first line** says "ritmo" for the trap the skill adds and he discards; the mechanics (3 counters at once when it goes to the Graveyard) are those of Vaalmonica Creation, so the guide uses Creation and marks it medium.
- Six lines (3 each). YRalps' going-first replay was checked against the frames (the field, Selettrice, Scelta, Invitare, the Pendulum Summon and the life points all match). His two turn-two replays and all of IgnisterPRC's lines are rebuilt from the Portuguese captions, with only a few frames looked at, so those lines are medium confidence in the middle steps and the opponent's side is not simulated. Counters are not tracked on the board (the notes say how many each Scale holds). The Lava Golem Special Summoned to the opponent's field is not tracked.
- IgnisterPRC's claim that Xyz materials "dodge" Dimensional Fissure is his own statement and was not checked against the card text.
- Not downloaded: the other YRalps replays (Therion turn one and the Bunt Kif game) and IgnisterPRC's last replay (the Varar line with 6 counters).

## Magician of Black Chaos (Rush Duel, added 2026-12-04)
- Source: Tomatosaurs (English, 2026-12-03). The first Rush Duel guide. Downloaded: the captions (160 KB), the deck screen (0:00-2:00, 4 MB) and the replays (12:42-33:03, 93 MB). The list was read off the deck editor at 0:02: 30 main (4 Normal, 12 Effect, 10 Spell, 4 Trap) and 9 Ritual monsters in the Extra Deck. Over Rush Storm x2 and Curse of the Rising Light x1 are told apart by the counts plus his narration (he says he cut Over Rush Storm from 3 to 2).
- **Banned / limited check**: nothing changed between the video and 2026-12-04 (the last update was 2026-11-20).
- Three lines, all read from the in-game Duel Log of his first two replays (high confidence for the order of plays): going first turn 1 (set everything) and turn 3 (the win), and going second turn 2. Timestamps are 12:42 plus the replay time, accurate to a few seconds. The opponent's side is not simulated.
- The Duel Log alone did not name every card: the hands were then read from the hand shown at the bottom of the screen (turn 3 at 13:23-13:35, going second at 14:49-14:57) and Ceremonial Knight's cost card from the log picture (14:23, Over Rush Storm). No card in the lines is unknown now.
- Destructor Soldier Plumber's substitute (Celtic Guardian) is not named by the creator; it is labelled as our own option because any 1200/1500 or 1400/1200 monster starts the skill.
- Replays 3 to 10 (Strike Dragons, more Plasmatic, Baseball, 4D Flag Chaos, High-Tech, Dark Magician) were downloaded but not turned into lines.

## Marincess (updated 2026-12-18)
- One video (Playmaker Yu-Gi-Oh!, 2026-08-27) with no commentary. Plays were read from the replay frames; **the reasons given for each step are our reading of the card texts**, not the creator's words.
- **Deck list (30 of 30):** the pale Super Rare was too small to read at 480p; the user identified it as Mulcharmy Purulia, and its level, attribute, rarity and art match the thumbnail.
- Two play lines: going first (the Infernity replay, from 4:46) and going second (the Labrynth replay, from 7:45). The summons, end boards and ATK totals match the screen. Medium confidence: which card goes to the Graveyard or is taken back in a few steps, and which opposing card stopped Pascalus.
- Marincess Springirl's damage looked like 100 on screen while the card text in our data says 200; the guide gives no number.
- The other replays are not built as play lines, and replays 5 to 9 were only checked in part or not at all.

## Quasar (updated 2026-12-21)
- One video (Zetafit Gaming, battle only, no commentary). Plays were read from the replay frames and the duel log on the right of the screen; **the reasons are our reading of the card texts**. Two play lines from the three duels he won: going second against Dark Magician (from 0:00) and going first against a Dinosaur/Bystial deck (from 7:03). Replay 2 (Dark Magician, 3:29) was also won but not built; replays 4 (Shaddoll) and 5 (Elemental HERO) were lost.
- **Deck list:** all 29 cards confirmed by the user against the deck screen (15:51): Droll & Lock Bird x2 and Synchro Overtop (main deck slots 6-7 and 16) were guesses that turned out right. Extra Deck: Crimson Dragon, 2 Red Supernova Dragon, Shooting Quasar Dragon, Crystal Clear Wing, Ruddy Rose Dragon, 2 Stardust Dragon, Satellite Warrior. Shooting Star Dragon, Accel Synchro Stardust Dragon and Formula Synchron are not in it; they come from the skill.
- Medium confidence: Duel 3 at 7:41 the log shows Accel Synchro Stardust Dragon Special Summoning Formula Synchron from the Graveyard (the user could only find Formula Synchron at 6:40, so this is worth a recheck); the cost of Forbidden Droplet at 9:08 (taken from the duel log as Accel Synchro Stardust Dragon, never shown on screen because the opponent surrendered).

## Chimera (added 2026-12-30)
- PaeppTricks, one video. List (25 main / 9 Extra) read from the deck screen at 1080p: high confidence.
- One play line (going first), checked against the replay frames. Medium: which card Nightmare Apprentice discards (read from the cards left in hand, 9:43).
- No going-second line: the creator shows none. His advice is 3 Kaijus and 2 Forbidden Droplet in the free slots.
- No card picture source for Nightmare Magician.

## Mikanko (added 2026-12-30)
- YRalps, one video. List (28 main / 9 Extra) read from the deck screen at 1080p: high confidence.
- Two play lines. Medium in the going-second line: what Herald adds (19:15) and Eatos as the Kagura Tribute (19:18). The replay hand going first held a Mulcharmy Fuwalos that is not in his current list.
- His other two going-second duels (16:22, 19:54) are not modeled.
- Banlist: from 2027-01-08 Dark Magic Attack is Limit 2, so it cannot be played together with 2 Bystial Druiswurm.

## Card data refresh of 2026-12-30: guides not yet re-read
The new data changed rules text that older guides may describe in the old way (`npm run check` passes, it does not read prose):
- Vaalmonica skill "Whispers of Good and Evil": setting from the hand now draws 1 card (was draw 2 and shuffle 1). Its play lines still say the old effect.
- Red-Eyes Dark Dragoon: its destroy effect now deals half the original ATK (dark-magician, red-eyes, shining-sarcophagus).
- Wake Up Your Elemental HERO: now half the original ATK (elemental-hero).
- Lava Golem: now 500 damage each Standby Phase (was 1000).
