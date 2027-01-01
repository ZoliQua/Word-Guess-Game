# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/).

## [Unreleased]

## [1.0.2] - 2027-01-01

### Changed
- Vendored kit (`src/arcade/`) updated: the registry knows the three new arcade games, Mill, Dice poker and Missile defence,
  with their accent colours and the new Dice tag.
- README (English, German, Hungarian): the Zoltan's Arcade family table lists all twenty-four games.

## [1.0.1] - 2026-12-28

### Fixed
- Offensive words: a per-language blocklist (`src/words/<lang>/blocked.txt`, this project's own, MIT) of slurs, obscenities and
  sexual or violent words, including inflected forms (44 English, 24 Hungarian, 26 German words). `npm run words:build` removes
  them from the accepted, answer and dental lists (`-- --blocklist` re-applies it to the lists in the repository); the lists were
  regenerated and a test keeps every blocked word out of them.
- The landing-page demo guessed from the whole accepted list; it now guesses only answers and dental words of the language, still
  consistent with every mark so far.
- German ß was shown as SS (`'ß'.toUpperCase()`), e.g. FLEISS: tiles, their labels, the key, the shown answer, the hard-mode
  messages and the rules diagram now write the capital ẞ (one `upper` helper).
- The language card's "Start new" dropped the streak without asking; it now asks first, as New game does.
- The autosave stored a score of 0, so the portal's save card showed 0 points; it stores the current score.
- The language card named languages by their own names ("Ez a szó English nyelvű…", "auf English"); the names are now in the UI
  language (angol, Englisch, German …) and the Hungarian sentences need no case suffix.
- A save whose current answer is no longer an accepted word (e.g. now blocked) is discarded instead of resumed.
- Hungarian called dental mode both "Fogászati mód" and "Fogas mód"; it is "Fogas mód" everywhere, as in the arcade toggle.
- The German and Hungarian stat labels were cut off with an ellipsis on 375 px phones (BESTWERT, VERSUCH); shorter labels
  (de Punkte / Beste / Serie / Tipp, hu Pont / Csúcs / Széria / Próba) fit at 375 and 320 px. German says “Punkte” as the other
  games do (not the abbreviation “Pkt.”), and the Hungarian streak is “Széria” (“Szó” did not say it was a streak).
- The READMEs listed old stat names (Wörter/Versuch, Szavak, Rekord); they now match the labels in the game.
- Vendored kit (`src/arcade/`) updated: on phones (up to 640 px) a long stat label wraps to two lines and its column widens to
  fit it, instead of being cut off with an ellipsis; the German “best” label is “Rekord” (“Bestwert” was cut off at 375 px).
- Enter did not confirm “Start over?” when it was opened with the keyboard from the hard-mode checkbox (Space toggles it): the
  focused checkbox kept Enter, and a checkbox does nothing with it. The switch is now locked while the card waits, like the
  New game button, and a disabled checkbox passes Enter on to the card.

## [1.0.0] - 2026-12-26

First release.

### Added
- Five-letter word guessing in six tries, in English, Hungarian and German; each guess is marked right place (✓ filled), elsewhere
  (• outlined) or absent (✕ dimmed, dashed), so colour is never the only cue. Repeated letters are marked exactly (right places
  first, then left to right).
- Hungarian digraph letters (`cs dz dzs gy ly ny sz ty zs`) are one letter and one tile; `sz` never matches a lone `s`; typing
  `c` then `s` gives `cs`, Backspace removes a whole letter; on-screen keyboards for all three languages.
- Streak runs with unified arcade scoring (cap 5 000), optional hard mode, Finish early, pause, autosave and resume.
- Rules dialog with a diagram of one guess showing the three marks and every scoring number (and a note on Hungarian digraphs in
  Hungarian).
- Dental mode: secret words from a dental word list, a tooth frame on the grid and a clinic-blue palette; the marks keep their symbols.
- `<WordGuessDemo />` for the portal landing page: an autopilot picks accepted words consistent with every mark so far, types one
  letter per 150 ms and restarts after each round; no input, no stats, no saves, frozen while inactive.
- Word lists: English guesses from SCOWL, Hungarian guesses from Magyar Ispell (MPL-2.0, not MIT: `src/words/hu/LICENSE`), German
  guesses from the Trennmuster wortliste (MIT); answers and dental lists written for this project.
- The rules dialog credits the word lists (SCOWL notice, Magyar Ispell MPL-2.0 with a link to its source form, Trennmuster wortliste MIT
  notice) in English, Hungarian and German; `package.json` declares `(MIT AND MPL-2.0)`.
- `README.md`, `README.hu.md`, `README.de.md`, community files and CI.

### Fixed
- A save whose shuffled word order no longer fits the loaded word lists is discarded instead of crashing the next word.
- The "word list could not be loaded" message goes away once a later load succeeds.
