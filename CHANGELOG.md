# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/).

## [Unreleased]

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
