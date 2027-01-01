# 🔤 Word Guess

**English** · [Deutsch](README.de.md) · [Magyar](README.hu.md)

A type-safe five-letter word game built with **React 18**, **Vite** and **TypeScript**: find the secret word in six tries, in **English, Hungarian or German**. Every guess is marked letter by letter with a symbol as well as a colour, repeated letters are marked exactly, and Hungarian digraph letters (`cs`, `sz`, `dzs` …) count as one letter. Runs on its own **and** as one of the games of **[Zoltan's Arcade](https://github.com/ZoliQua/Arcade-Game-Center)**.

[![CI](https://github.com/ZoliQua/Word-Guess-Game/actions/workflows/ci.yml/badge.svg)](https://github.com/ZoliQua/Word-Guess-Game/actions/workflows/ci.yml)
![license](https://img.shields.io/badge/license-MIT-green)
![node](https://img.shields.io/badge/node-%E2%89%A520-339933?logo=node.js&logoColor=white)
![react](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=white)
![vite](https://img.shields.io/badge/Vite-5-646cff?logo=vite&logoColor=white)
![typescript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)

---

## 📑 Table of contents

- [The Zoltan's Arcade family](#%EF%B8%8F-the-zoltans-arcade-family)
- [Features](#-features)
- [Quick start](#-quick-start)
- [Rules](#-rules)
- [Controls](#%EF%B8%8F-controls)
- [Scoring & stats](#-scoring--stats)
- [Word lists & licences](#-word-lists--licences)
- [Autosave & resume](#-autosave--resume)
- [Embedding in Arcade-Game-Center](#-embedding-in-arcade-game-center)
- [Scripts](#-scripts)
- [Architecture](#%EF%B8%8F-architecture)
- [Contributing](#-contributing)
- [License](#%EF%B8%8F-license)

## 🕹️ The Zoltan's Arcade family

Every game is a standalone repo that also plugs into the portal. They share one design system, one scoring model and one save format through the vendored [`src/arcade/`](./src/arcade) kit.

| Game | Repo | Genre |
| --- | --- | --- |
| 🏠 **Arcade portal** | [Arcade-Game-Center](https://github.com/ZoliQua/Arcade-Game-Center) | All games in one place, live demos, stats, leaderboard |
| 🧱 Tetris | [Tetris-Game](https://github.com/ZoliQua/Tetris-Game) | Arcade |
| 🐍 Snake | [Snake-Game](https://github.com/ZoliQua/Snake-Game) | Reflex |
| 🔢 2048 | [2048-Game](https://github.com/ZoliQua/2048-Game) | Puzzle |
| 🟡 Pac-Man | [Pac-Man-Game](https://github.com/ZoliQua/Pac-Man-Game) | Maze |
| ⚫ Gomoku | [Gomoku-Game](https://github.com/ZoliQua/Gomoku-Game) | Strategy |
| 🦷 Tic-Tac-Toe | [Tic-Tac-Toe-Game](https://github.com/ZoliQua/Tic-Tac-Toe-Game) | Duel |
| 🏓 Breakout | [Breakout-Game](https://github.com/ZoliQua/Breakout-Game) | Paddle |
| 👾 Space Invaders | [Space-Invaders-Game](https://github.com/ZoliQua/Space-Invaders-Game) | Shooter |
| 🔴 Connect Four | [Connect-Four-Game](https://github.com/ZoliQua/Connect-Four-Game) | Duel |
| 🔩 Nut Sort | [Nut-Sort-Game](https://github.com/ZoliQua/Nut-Sort-Game) | Sorting |
| 🃏 Texas Hold'em | [Texas-Holdem-Game](https://github.com/ZoliQua/Texas-Holdem-Game) | Cards |
| 💣 Minesweeper | [Minesweeper-Game](https://github.com/ZoliQua/Minesweeper-Game) | Logic |
| ♠️ Solitaire | [Solitaire-Game](https://github.com/ZoliQua/Solitaire-Game) | Cards |
| 🎴 Ulti | [Ulti-Game](https://github.com/ZoliQua/Ulti-Game) | Cards |
| 🂡 Snapszer | [Snapszer-Game](https://github.com/ZoliQua/Snapszer-Game) | Cards |
| ♟️ Checkers | [Checkers-Game](https://github.com/ZoliQua/Checkers-Game) | Strategy |
| 🔳 Sudoku | [Sudoku-Game](https://github.com/ZoliQua/Sudoku-Game) | Logic |
| 🖼️ Nonogram | [Nonogram-Game](https://github.com/ZoliQua/Nonogram-Game) | Logic |
| 🌓 Reversi | [Reversi-Game](https://github.com/ZoliQua/Reversi-Game) | Strategy |
| 🀫 Mahjong Solitaire | [Mahjong-Solitaire-Game](https://github.com/ZoliQua/Mahjong-Solitaire-Game) | Puzzle |
| 🔤 **Word Guess** (this repo) | [Word-Guess-Game](https://github.com/ZoliQua/Word-Guess-Game) | Word |
| ⭕ Mill | [Mill-Game](https://github.com/ZoliQua/Mill-Game) | Strategy |
| 🎲 Dice Poker | [Dice-Poker-Game](https://github.com/ZoliQua/Dice-Poker-Game) | Dice |
| 🚀 Missile Defence | [Missile-Defense-Game](https://github.com/ZoliQua/Missile-Defense-Game) | Shooter |

## ✨ Features

- 🔤 **Five letters, six tries**: every guess must be a real word of the list; a refused guess (too short, not in the list, or against the hard-mode rule) costs no try
- 🏷️ **Three marks, never colour alone**: ✓ filled tile = right place, • outlined tile = in the word elsewhere, ✕ dimmed dashed tile = not in the word; the on-screen keys show the best mark of each letter
- 🔁 **Exact repeated letters**: a letter is marked only as often as the secret word has it, right places first, then left to right
- 🇭🇺 **Hungarian letters**: `cs dz dzs gy ly ny sz ty zs` are one letter and one tile; `sz` never matches a lone `s`; typing `c` then `s` gives `cs`, `d` `z` `s` gives `dzs`, Backspace removes the whole letter; the on-screen keyboard has a key for every letter
- 🇩🇪 **German**: QWERTZ with `ä ö ü ß` keys
- 🔥 **Streak runs**: solve a word and the next one comes; fewer tries and a longer streak pay more (up to ×3); the run ends on a missed word
- 🧗 **Hard mode** (optional): every ✓ letter stays in place and every • letter is used again; words pay 25 % more
- 🦷 **Dental mode**: a „Fogas mód” / "Dental mode" / „Zahnmodus” toggle in the settings, off by default (or `?dental=1`), shared across the whole arcade: the secret words come from a dental word list (fixed when a run starts), the grid gets a tooth frame and a clinic-blue palette; the marks keep their symbols
- 📖 **Rules** button: goal with a diagram of one guess showing the three marks, how to play, the rules (with a note on Hungarian digraphs in Hungarian), scoring with every number and, on phones, the touch controls
- 🏁 **Finish early**: ends the run after a confirm and ranks the score shown (even 0)
- ⛶ **Full screen**, 📱 **phone-friendly** (grid and keyboard fit 375 px wide without horizontal scroll), ⏸️ **pause** (Esc, or automatically when the tab is hidden)
- 💾 **Autosave & resume**: the run survives reloads; a save that no longer matches the word lists is discarded
- 🌍 **Three languages**: switch in the top bar or the settings (also `?lang=en|hu|de`); a round in progress keeps its language and a card asks whether to keep it or start new
- 🌗 **Dark / light theme** shared with every arcade game
- 🤖 **Attract-mode demo** (`<WordGuessDemo />`): an autopilot picks, among the words consistent with all marks so far, the one covering the most untried common letters and types one letter per 150 ms
- 🧪 **Tested**: marking, letter units, word lists, rounds, scoring, the save validator, the UI, the rules dialog, dental mode, i18n and the demo

## 🚀 Quick start

Requires **Node ≥ 20** and npm.

```bash
git clone https://github.com/ZoliQua/Word-Guess-Game.git
cd Word-Guess-Game
npm install
npm run dev          # http://localhost:5173
```

Production build: `npm run build && npm run preview`. The build uses relative asset paths, so `dist/` can be served from any sub-folder.

## 🔤 Rules

| | |
| --- | --- |
| Goal | find the secret word of five letters in six tries |
| A guess | five letters forming a word of the list; refused guesses cost no try |
| ✓ filled tile | the letter is in the word and in the right place |
| • outlined tile | the letter is in the word, in another place |
| ✕ dimmed, dashed tile | the letter is not in the word (or all its copies are already marked) |
| Repeated letters | marked only as often as the secret word has the letter: right places first, then left to right |
| Hungarian | `cs dz dzs gy ly ny sz ty zs` are one letter each; `sz` is never matched by `s` |
| Hard mode | every ✓ letter stays in place, every • letter is used again |
| The run | solve a word and the next one comes; it ends when a word is missed in six tries or the list is used up |

## ⌨️ Controls

| Input | Action |
| --- | --- |
| Letter keys | Type a letter (Hungarian: `c` then `s` merges into `cs`) |
| **Backspace** | Delete the last letter |
| **Enter** | Submit the guess |
| **Space** / **Enter** | Start · resume · next word · new run (on a card) |
| **Esc** | Pause / resume |
| 🖱️ On-screen keys | Type, Delete and Enter |

Hotkeys are ignored while you type in a form field or hold Cmd/Ctrl/Alt. Letters belong to the guess, so there is no R shortcut: **New game** and **Rules** are buttons.

### 📱 On a phone

Tap the on-screen keys. **Full screen** in the Game panel hides everything but the game, and **Rules** has an *On mobile* section.

## 🎯 Scoring & stats

```
word   = round(20 × (7 − tries) × streak × (hard ? 1.25 : 1))
streak = min(3, 1 + 0.1 × (words solved in a row − 1))
```

| Solved in try | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| First word | 120 | 100 | 80 | 60 | 40 | 20 |
| At the ×3 streak | 360 | 300 | 240 | 180 | 120 | 60 |

A missed word scores nothing and ends the run; finishing early keeps the points so far. The arcade-wide score cap for Word Guess is **5 000** per run. **Finish** ends the run after an in-page confirm (outcome `finished`).

The stat strip shows **Score**, **Best**, **Words** (the streak), **Try** and **Time**. Every finished run is recorded by the kit under `arcade.stats.wordguess`.

## 📚 Word lists & licences

Each language has three lists: every **accepted guess**, the **secret answers** and the **dental** secret words (details in [`src/words/SOURCES.md`](./src/words/SOURCES.md)). A per-language blocklist (`blocked.txt`) keeps slurs, obscenities and sexual or violent words out of all three, and the landing-page demo guesses only answers and dental words.

| List | Source | Licence |
| --- | --- | --- |
| English guesses | [SCOWL](http://wordlist.aspell.net/) 2020.12.07 | permissive MIT/BSD-style notice, kept in [`src/words/LICENSES/SCOWL.txt`](./src/words/LICENSES/SCOWL.txt) |
| Hungarian guesses | Magyar Ispell (hu_HU Hunspell dictionary) | **MPL-2.0 — this file is NOT MIT**; see [`src/words/hu/LICENSE`](./src/words/hu/LICENSE) |
| German guesses | Trennmuster *wortliste* (Deutschsprachige Trennmustermannschaft) | MIT, notice in [`src/words/LICENSES/wortliste-MIT.txt`](./src/words/LICENSES/wortliste-MIT.txt) |
| Answers and dental lists (all languages) | written for this project | MIT |

Only the Hungarian accepted-guess list is under the MPL-2.0; everything else in the repository is MIT.

## 💾 Autosave & resume

The session is the run (language, mode, the shuffled word order, the round with its guesses and marks) and the play time (key `arcade.session.wordguess`, schema-versioned). A strict validator re-checks every mark against its guess; once the word lists have loaded, a save whose order no longer fits them is discarded. It is saved about once a second and whenever the page is hidden, but only once a letter has been typed. Reloading shows **Welcome back** with the game paused; if the interface language changed meanwhile, a card asks whether to keep the round in its saved language. A finished run is never restored; **Discard** next to the *Autosaved* badge drops the save. The *Hard mode* choice is remembered (`wordguess.setup`).

## 🧩 Embedding in Arcade-Game-Center

```tsx
import { WordGuessGame, WordGuessDemo } from '@arcade/wordguess';

<WordGuessGame
  embedded
  onGameOver={(score, info) => submitScore('wordguess', score, info)}
  onRunEnd={(run) => console.log(run.outcome, run.score)}
  onStatusChange={({ status, score, seconds }) => updateHeader(status, seconds)}
/>
<WordGuessDemo active={cardIsVisible} />  // landing-page attract mode: no input, no stats, no saves
```

Both follow the shared `ArcadeGameProps` / `ArcadeDemoProps` contract from `src/arcade/types.ts`.

## 🧪 Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Vite dev server |
| `npm run build` | Type-check (`tsc -b`) and production build |
| `npm run preview` | Serve the production build |
| `npm run typecheck` | `tsc -b` |
| `npm run lint` | ESLint |
| `npm test` | Vitest (logic + component tests) |
| `npm run check` | lint → typecheck → test → build (what CI runs) |
| `npm run words:build` | Rebuild the accepted-guess lists from the downloaded sources (see `src/words/SOURCES.md`) |

## 🏗️ Architecture

```
src/
  arcade/                 vendored Zoltan's Arcade kit — do not edit here
  logic/                  pure game rules, no React
    letters.ts mark.ts    letter units per language; guess marking
    words.ts              lazy word lists per language
    play.ts scoring.ts    rounds, hard mode, streak; scoring
    session.ts            save shape, validator and list check
    solver.ts example.ts  demo autopilot; the rules diagram's example guesses
  components/             GuessGrid, Keyboard, ToothFrame, Setup, DentalToggle
  words/                  word lists, sources and licences
  rules.tsx               Rules dialog sections and the guess diagram
  demo/WordGuessDemo.tsx  landing-page attract mode
  WordGuessGame.tsx       the embeddable game
  i18n.ts                 en / hu / de strings
  index.ts                package entry used by Arcade-Game-Center
```

## 🤝 Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md), the [Code of Conduct](./CODE_OF_CONDUCT.md) and [SECURITY.md](./SECURITY.md).
Contributors are listed in [CONTRIBUTORS.md](./CONTRIBUTORS.md); changes in [CHANGELOG.md](./CHANGELOG.md).

## ⚖️ License

[MIT](./LICENSE) © 2026 Zoltán Dul — except the Hungarian guess list, which is MPL-2.0 ([`src/words/hu/LICENSE`](./src/words/hu/LICENSE)); the English list carries the SCOWL notice.

---

<p align="center">Made with ❤️ by Zoltán Dul · part of <a href="https://github.com/ZoliQua/Arcade-Game-Center">Zoltan's Arcade</a></p>
