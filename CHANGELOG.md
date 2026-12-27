# Changelog

## Home screen app (2026-12-26)
- App icon, full-screen launch from a phone home screen, and offline play. No change to the game, words or challenge codes, so the version stays v1.3.

## v1.3 (2026-12-26)
- Dropped the trailing "…" from virus prompts (Adeno, Rota, Parvo B19, Cytomegalo, Hepato and others). Only viruses had dots, so the dots gave the category away. Full names stay in the explanations.
- Replaced five prompts that didn't make sense without the dots: Yellow, Japanese, Eastern equine, Delta and Hepe became Usutu, Bourbon, Heartland, Bundibugyo and Guanarito.

## v1.2 (2026-12-19) — first playtest fixes
- Standard is easier, aimed at early medical students. New difficulty mix: Casual 55/30/12/3, Standard 35/40/18/7, Advanced 20/40/25/15 (the old Standard), Expert 5/20/35/40.
- Removed category giveaways from prompts. Disease names were trimmed to their distinctive part (Crimean-Congo, Rift Valley, Japanese…, Yellow…, Eastern equine…, Molluscum, SARS…). Hepatitis viruses now appear by genus (Hepato…, Orthohepadna…, Hepaci…, Delta…, Hepe…), RSV as Orthopneumo…, HTLV-1 as Deltaretro…. Full names stay in the explanations. Mpox was replaced by Toscana.
- Replaced seven harder "-saurus" dinosaurs, since the suffix gave them away: Kosmoceratops, Dreadnoughtus, Hypsilophodon, Minmi, Zuul, Suchomimus, Yutyrannus.
- Duel codes made before this update may not produce the same deck.

## v1.1 "Misnomer" (2026-12-19)
**Content**
- Bank grew from 160 to 535 words: 383 medical (≈60+ per medical category) and 152 nonmedical, so the pool matches the 70/30 round split.
- 183 words now have a second bonus question. Repeat plays rotate through them.
- Fact-check pass on the original 160. Fixed the Candida bonus, which gave away its own answer ("germ tube test" → "Germ tubes").
- New curveballs designed to mislead: drugs that sound like pathogens (Fluconazole, Ivermectin, Oseltamivir), myth figures behind drug names (Atropos, Morpheus, Panacea, Hygieia), spells that sound clinical (Anapneo, Ferula, Furnunculus), and Pokémon like Toxapex and Reuniclus.

**Fewer repeats**
- Free Play and Rapid Fire remember seen words across sessions and serve unseen words first until a pool runs out.
- Daily Dose won't repeat a word within 21 days (deterministic chain starting 2026-12-19).

**Design and UX**
- New Misnomer wordmark, serif display type, refined dark theme, keyboard hints, emoji score row on results, an urgent-clock pulse in the last 10 seconds of Rapid Fire.
- Review screen shows the bonus question you actually got.
- Code rewritten in readable form, plus a test suite and bank validator.

**Compatibility**
- Seeds bumped (`MIS-daily-v2`, `MIS-duel-v2`), challenge codes now start with `L2`. Old `L1` codes are rejected with a friendly message. Local saves use a new `misnomer-` prefix; your difficulty setting carries over.

## v1.0 "What the Latin?!" (2026-12-18)
Original prototype: 160 questions, five modes, 10 categories.
