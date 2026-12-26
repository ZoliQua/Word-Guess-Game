# Word Guess Game — CLAUDE.md

## Project Facts

* **Repository**: https://github.com/ZoliQua/Word-Guess-Game (package `word-guess-game`)
* **Portal**: https://github.com/ZoliQua/Arcade-Game-Center — arcade id **`wordguess`**; the same `src/` is mirrored into `Arcade-Game-Center/apps/wordguess/`.
* **Stack**: React 18.3, Vite 5.4, TypeScript 5.6, CSS Modules on the shared arcade tokens. No other runtime dependencies.
* **Package manager**: npm. **Node**: >=20.
* **Scripts**: `dev`, `build` (`tsc -b && vite build`), `typecheck`, `lint`, `test` (Vitest, jsdom), `check` (lint → typecheck → test → build, same as CI).
* **Engine** (`src/logic/`, pure, no React): `letters.ts` (`WordLang`, `ALPHABET`, `toLetters` greedy longest-match units — Hungarian digraphs `cs dz dzs gy ly ny sz ty zs` are one letter —, `typeLetter`, `backspace`), `mark.ts` (`markGuess`: right place first, then left to right while unmatched copies remain).
* **UI**: `WordGuessGame.tsx`, `rules.tsx` (Rules dialog + guess diagram), `demo/WordGuessDemo.tsx` (autopilot attract mode, `logic/solver.ts`), dental skin in `components/ToothFrame.tsx`. Never call the game by a commercial name.
* **Word lists**: `src/words/` — English from SCOWL, German from the Trennmuster wortliste (MIT), Hungarian guesses from Magyar Ispell under **MPL-2.0** (not MIT; `src/words/hu/LICENSE`).
* **Languages**: en / hu / de through the kit's `useMessages`; dental mode via `useDental()`. Never colour-only meaning.
* **Communication**: respond to the user in **Hungarian** in chat, even though this file and the codebase are in English.

**Priority order**: correctness → truthfulness → verification → small diffs → maintainability → polish.

The vendored kit in `src/arcade/` is never edited here; change it in Arcade-Game-Center and sync.

---

## Git & Commit Rules

- Commit **only** as `Zoltán Dul <zoltan.dul@gmail.com>` (the global git identity).
- **Never** add `Co-Authored-By: Claude …`, "Generated with Claude Code" or any AI attribution
  to commit messages or pull-request descriptions.
- Conventional Commits (`feat:`, `fix:`, `docs:`, `test:`, `refactor:`, `chore:`).
