# Misnomer

*Medical knowledge. Useless trivia. Questionable Latin.*

A strange word appears. Is it a medication, a fungus, an anatomical structure, a parasite, a virus, a bacterium, a dinosaur, a Harry Potter spell, a Pokémon, or a mythological figure? Name the category for 1 point, then answer a bonus question for 1 more. About 70% of words are medical; the rest are curveballs.

## Play
Static site, no build step. Open `index.html` in a browser, or serve the folder with any static host (GitHub Pages works).

Once GitHub Pages is on, it lives at https://ethanhicks10.github.io/misnomer/. Add that page to a phone home screen and it opens full screen like an app, and works offline after the first visit.

## Modes
- **Daily Dose**: 10 words, scored out of 20, same deck for everyone each day (midnight UTC), always Standard difficulty. Resumable, with local streaks.
- **Rapid Fire**: 30/60/90 seconds, classification only.
- **Duel**: two players, identical words and bonus choices. Same device or a shareable `L2-…` challenge code.
- **Team Battle**: 2 to 6 teams, pass-and-play, balanced but different decks.
- **Free Play**: endless, untimed, no score.

## Files
- `bank.js`: the question bank. Main rows plus `ALT` rows that add extra bonus questions to a word. Only append rows; ids are row positions.
- `game.js`: game engine and UI.
- `style.css`, `index.html`: presentation.
- `manifest.webmanifest`, `icons/`, `sw.js`: home screen name and icon, and offline support.
- `tools/check_bank.js`: validates the bank (`node tools/check_bank.js`).
- `tests/`: end-to-end tests in jsdom (`cd tests && npm install && npm test`).

## Versions
- **v1.1 (Misnomer)**: renamed; bank grown from 160 to 535 words with 183 alternate bonus questions; repeat fixes; design polish. See `CHANGELOG.md`.
- **v1.0 (What the Latin?!)**: the original ChatGPT-built prototype, preserved exactly on the `v1.0-baseline` branch and as the first commit on `main`.

Educational trivia only, not clinical decision support.
