# 🔤 Worträtsel

[English](README.md) · **Deutsch** · [Magyar](README.hu.md)

Ein typsicheres Fünf-Buchstaben-Wortspiel mit **React 18**, **Vite** und **TypeScript**: Finde das geheime Wort in sechs Versuchen, auf **Englisch, Ungarisch oder Deutsch**. Jeder Tipp wird Buchstabe für Buchstabe mit Symbol und Farbe markiert, doppelte Buchstaben werden exakt behandelt, und ungarische Mehrfachbuchstaben (`cs`, `sz`, `dzs` …) zählen als ein Buchstabe. Läuft eigenständig **und** als eines der Spiele von **[Zoltan's Arcade](https://github.com/ZoliQua/Arcade-Game-Center)**.

[![CI](https://github.com/ZoliQua/Word-Guess-Game/actions/workflows/ci.yml/badge.svg)](https://github.com/ZoliQua/Word-Guess-Game/actions/workflows/ci.yml)
![license](https://img.shields.io/badge/license-MIT-green)
![node](https://img.shields.io/badge/node-%E2%89%A520-339933?logo=node.js&logoColor=white)
![react](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=white)
![vite](https://img.shields.io/badge/Vite-5-646cff?logo=vite&logoColor=white)
![typescript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)

---

## 📑 Inhaltsverzeichnis

- [Die Zoltan's-Arcade-Familie](#%EF%B8%8F-die-zoltans-arcade-familie)
- [Funktionen](#-funktionen)
- [Schnellstart](#-schnellstart)
- [Regeln](#-regeln)
- [Steuerung](#%EF%B8%8F-steuerung)
- [Wertung & Statistik](#-wertung--statistik)
- [Wortlisten & Lizenzen](#-wortlisten--lizenzen)
- [Automatisches Speichern & Fortsetzen](#-automatisches-speichern--fortsetzen)
- [Einbindung in Arcade-Game-Center](#-einbindung-in-arcade-game-center)
- [Skripte](#-skripte)
- [Architektur](#%EF%B8%8F-architektur)
- [Mitwirken](#-mitwirken)
- [Lizenz](#%EF%B8%8F-lizenz)

## 🕹️ Die Zoltan's-Arcade-Familie

Jedes Spiel ist ein eigenständiges Repo, das sich auch ins Portal einklinkt. Sie teilen ein Designsystem, ein Wertungsmodell und ein Speicherformat über das eingebundene [`src/arcade/`](./src/arcade)-Kit.

| Spiel | Repository | Genre |
| --- | --- | --- |
| 🏠 **Arcade-Portal** | [Arcade-Game-Center](https://github.com/ZoliQua/Arcade-Game-Center) | Alle Spiele an einem Ort, Live-Demos, Statistik, Bestenliste |
| 🧱 Tetris | [Tetris-Game](https://github.com/ZoliQua/Tetris-Game) | Arcade |
| 🐍 Snake | [Snake-Game](https://github.com/ZoliQua/Snake-Game) | Reaktion |
| 🔢 2048 | [2048-Game](https://github.com/ZoliQua/2048-Game) | Puzzle |
| 🟡 Pac-Man | [Pac-Man-Game](https://github.com/ZoliQua/Pac-Man-Game) | Labyrinth |
| ⚫ Gomoku | [Gomoku-Game](https://github.com/ZoliQua/Gomoku-Game) | Strategie |
| 🦷 Tic-Tac-Toe | [Tic-Tac-Toe-Game](https://github.com/ZoliQua/Tic-Tac-Toe-Game) | Duell |
| 🏓 Breakout | [Breakout-Game](https://github.com/ZoliQua/Breakout-Game) | Schläger |
| 👾 Space Invaders | [Space-Invaders-Game](https://github.com/ZoliQua/Space-Invaders-Game) | Shooter |
| 🔴 Connect Four | [Connect-Four-Game](https://github.com/ZoliQua/Connect-Four-Game) | Duell |
| 🔩 Nut Sort | [Nut-Sort-Game](https://github.com/ZoliQua/Nut-Sort-Game) | Sortieren |
| 🃏 Texas Hold'em | [Texas-Holdem-Game](https://github.com/ZoliQua/Texas-Holdem-Game) | Karten |
| 💣 Minesweeper | [Minesweeper-Game](https://github.com/ZoliQua/Minesweeper-Game) | Logik |
| ♠️ Solitaire | [Solitaire-Game](https://github.com/ZoliQua/Solitaire-Game) | Karten |
| 🎴 Ulti | [Ulti-Game](https://github.com/ZoliQua/Ulti-Game) | Karten |
| 🂡 Snapszer | [Snapszer-Game](https://github.com/ZoliQua/Snapszer-Game) | Karten |
| ♟️ Dame | [Checkers-Game](https://github.com/ZoliQua/Checkers-Game) | Strategie |
| 🔳 Sudoku | [Sudoku-Game](https://github.com/ZoliQua/Sudoku-Game) | Logik |
| 🖼️ Nonogramm | [Nonogram-Game](https://github.com/ZoliQua/Nonogram-Game) | Logik |
| 🌓 Reversi | [Reversi-Game](https://github.com/ZoliQua/Reversi-Game) | Strategie |
| 🀫 Mahjong-Solitär | [Mahjong-Solitaire-Game](https://github.com/ZoliQua/Mahjong-Solitaire-Game) | Puzzle |
| 🔤 **Worträtsel** (dieses Repo) | [Word-Guess-Game](https://github.com/ZoliQua/Word-Guess-Game) | Wortspiel |
| ⭕ Mühle | [Mill-Game](https://github.com/ZoliQua/Mill-Game) | Strategie |
| 🎲 Würfelpoker | [Dice-Poker-Game](https://github.com/ZoliQua/Dice-Poker-Game) | Würfel |
| 🚀 Raketenabwehr | [Missile-Defense-Game](https://github.com/ZoliQua/Missile-Defense-Game) | Shooter |

## ✨ Funktionen

- 🔤 **Fünf Buchstaben, sechs Versuche**: Jeder Tipp muss ein echtes Wort der Liste sein; ein abgelehnter Tipp (zu kurz, nicht in der Liste oder gegen die Regel des schweren Modus) kostet keinen Versuch
- 🏷️ **Drei Zeichen, nie nur Farbe**: ✓ gefülltes Feld = richtiger Platz, • umrandetes Feld = im Wort, aber woanders, ✕ blasses, gestricheltes Feld = nicht im Wort; die Bildschirmtasten zeigen das beste Zeichen jedes Buchstabens
- 🔁 **Exakte doppelte Buchstaben**: Ein Buchstabe wird nur so oft markiert, wie das geheime Wort ihn hat, erst die richtigen Plätze, dann von links nach rechts
- 🇭🇺 **Ungarische Buchstaben**: `cs dz dzs gy ly ny sz ty zs` sind ein Buchstabe und ein Feld; `sz` passt nie zu einem einzelnen `s`; `c` dann `s` ergibt `cs`, `d` `z` `s` ergibt `dzs`, Backspace entfernt den ganzen Buchstaben; die Bildschirmtastatur hat für jeden Buchstaben eine Taste
- 🇩🇪 **Deutsch**: QWERTZ mit den Tasten `ä ö ü ß`
- 🔥 **Serien-Durchgänge**: Löst du ein Wort, kommt das nächste; weniger Versuche und eine längere Serie zahlen mehr (bis ×3); ein verfehltes Wort beendet den Durchgang
- 🧗 **Schwerer Modus** (optional): Jeder ✓-Buchstabe bleibt an seinem Platz und jeder •-Buchstabe wird wieder verwendet; Wörter zahlen 25 % mehr
- 🦷 **Zahnmodus**: Schalter „Fogas mód” / "Dental mode" / „Zahnmodus” in den Einstellungen, standardmäßig aus (oder `?dental=1`), arcade-weit geteilt: Die geheimen Wörter stammen aus einer Zahnwortliste (beim Start eines Durchgangs festgelegt), das Ratefeld bekommt einen Zahnrahmen und eine klinikblaue Palette; die Zeichen behalten ihre Symbole
- 📖 **Regeln**-Taste: Ziel mit einem Diagramm eines Tipps mit den drei Zeichen, Spielweise, Regeln (auf Ungarisch mit einem Hinweis zu den Mehrfachbuchstaben), Wertung mit allen Zahlen und auf dem Handy die Touch-Steuerung
- 🏁 **Vorzeitig beenden**: beendet den Durchgang nach einer Bestätigung und wertet die angezeigte Punktzahl (auch 0)
- ⛶ **Vollbild**, 📱 **handytauglich** (Ratefeld und Tastatur passen ohne horizontales Scrollen auf 375 px), ⏸️ **Pause** (Esc, oder automatisch, wenn der Tab verborgen wird)
- 💾 **Automatisches Speichern & Fortsetzen**: Der Durchgang überlebt ein Neuladen; ein Spielstand, der nicht mehr zu den Wortlisten passt, wird verworfen
- 🌍 **Drei Sprachen**: Wechsel in der Kopfleiste oder den Einstellungen (auch `?lang=en|hu|de`); eine laufende Runde behält ihre Sprache, und eine Karte fragt, ob du sie behältst oder neu beginnst
- 🌗 **Dunkles / helles Thema**, mit allen Arcade-Spielen geteilt
- 🤖 **Demo** (`<WordGuessDemo />`): Ein Autopilot wählt unter den zu allen bisherigen Zeichen passenden Wörtern dasjenige, das die meisten noch nicht probierten häufigen Buchstaben abdeckt, und tippt alle 150 ms einen Buchstaben
- 🧪 **Getestet**: Markierung, Buchstabeneinheiten, Wortlisten, Runden, Wertung, Spielstand-Prüfer, Oberfläche, Regeldialog, Zahnmodus, i18n und die Demo

## 🚀 Schnellstart

Benötigt **Node ≥ 20** und npm.

```bash
git clone https://github.com/ZoliQua/Word-Guess-Game.git
cd Word-Guess-Game
npm install
npm run dev          # http://localhost:5173
```

Produktions-Build: `npm run build && npm run preview`. Der Build nutzt relative Pfade, `dist/` lässt sich also aus jedem Unterordner ausliefern.

## 🔤 Regeln

| | |
| --- | --- |
| Ziel | das geheime Wort mit fünf Buchstaben in sechs Versuchen finden |
| Ein Tipp | fünf Buchstaben, die ein Wort der Liste bilden; abgelehnte Tipps kosten keinen Versuch |
| ✓ gefülltes Feld | Der Buchstabe ist im Wort und am richtigen Platz |
| • umrandetes Feld | Der Buchstabe ist im Wort, aber an anderer Stelle |
| ✕ blasses, gestricheltes Feld | Der Buchstabe ist nicht im Wort (oder alle Exemplare sind schon markiert) |
| Doppelte Buchstaben | nur so oft markiert, wie das geheime Wort den Buchstaben hat: erst die richtigen Plätze, dann von links nach rechts |
| Ungarisch | `cs dz dzs gy ly ny sz ty zs` sind je ein Buchstabe; `sz` wird nie von `s` getroffen |
| Schwerer Modus | Jeder ✓-Buchstabe bleibt an seinem Platz, jeder •-Buchstabe wird wieder verwendet |
| Der Durchgang | Löst du ein Wort, kommt das nächste; er endet, wenn ein Wort in sechs Versuchen verfehlt wird oder die Liste aufgebraucht ist |

## ⌨️ Steuerung

| Eingabe | Aktion |
| --- | --- |
| Buchstabentasten | Buchstaben eingeben (Ungarisch: `c` dann `s` wird zu `cs`) |
| **Backspace** | Letzten Buchstaben löschen |
| **Enter** | Tipp abgeben |
| **Leertaste** / **Enter** | Start · fortsetzen · nächstes Wort · neuer Durchgang (auf einer Karte) |
| **Esc** | Pause / fortsetzen |
| 🖱️ Bildschirmtasten | Schreiben, Löschen und Enter |

Hotkeys werden ignoriert, solange du in ein Formularfeld tippst oder Cmd/Strg/Alt hältst. Buchstaben gehören zum Tipp, daher gibt es keinen R-Hotkey: **Neues Spiel** und **Regeln** sind Tasten.

### 📱 Auf dem Handy

Tippe auf die Bildschirmtasten. **Vollbild** im Spiel-Panel blendet alles außer dem Spiel aus, und die **Regeln** haben einen Abschnitt *Auf dem Handy*.

## 🎯 Wertung & Statistik

```
Wort  = round(20 × (7 − Versuche) × Serie × (schwer ? 1,25 : 1))
Serie = min(3, 1 + 0,1 × (Wörter in Folge gelöst − 1))
```

| Gelöst im Versuch | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| Erstes Wort | 120 | 100 | 80 | 60 | 40 | 20 |
| Bei ×3-Serie | 360 | 300 | 240 | 180 | 120 | 60 |

Ein verfehltes Wort bringt nichts und beendet den Durchgang; vorzeitiges Beenden behält die bisherigen Punkte. Das arcade-weite Punktelimit für Worträtsel beträgt **5 000** pro Durchgang. **Beenden** schließt den Durchgang nach einer Bestätigung auf der Seite ab (Ergebnis `finished`).

Die Statistikleiste zeigt **Punkte**, **Beste**, **Serie**, **Tipp** (der Versuch) und **Zeit**. Jeder beendete Durchgang wird vom Kit unter `arcade.stats.wordguess` erfasst.

## 📚 Wortlisten & Lizenzen

Jede Sprache hat drei Listen: alle **zulässigen Tipps**, die **geheimen Wörter** und die **Zahn-Geheimwörter** (Details in [`src/words/SOURCES.md`](./src/words/SOURCES.md)). Eine Sperrliste je Sprache (`blocked.txt`) hält Beleidigungen, Obszönitäten sowie sexuelle und gewalttätige Wörter aus allen drei Listen heraus, und die Demo der Startseite rät nur geheime Wörter und Zahnwörter.

| Liste | Quelle | Lizenz |
| --- | --- | --- |
| Englische Tipps | [SCOWL](http://wordlist.aspell.net/) 2020.12.07 | freizügiger Hinweis im MIT/BSD-Stil: [`src/words/LICENSES/SCOWL.txt`](./src/words/LICENSES/SCOWL.txt) |
| Ungarische Tipps | Magyar Ispell (Hunspell-Wörterbuch hu_HU) | **MPL-2.0 — diese Datei ist NICHT MIT**; siehe [`src/words/hu/LICENSE`](./src/words/hu/LICENSE) |
| Deutsche Tipps | Trennmuster *wortliste* (Deutschsprachige Trennmustermannschaft) | MIT, Hinweis in [`src/words/LICENSES/wortliste-MIT.txt`](./src/words/LICENSES/wortliste-MIT.txt) |
| Geheim- und Zahnwörter (alle Sprachen) | für dieses Projekt geschrieben | MIT |

Nur die ungarische Liste zulässiger Tipps steht unter der MPL-2.0; alles andere im Repository ist MIT.

## 💾 Automatisches Speichern & Fortsetzen

Der Spielstand ist der Durchgang (Sprache, Modus, die gemischte Wortreihenfolge, die Runde mit Tipps und Zeichen) und die Spielzeit (Schlüssel `arcade.session.wordguess`, mit Schema-Version). Ein strenger Prüfer berechnet jedes Zeichen aus seinem Tipp neu; sobald die Wortlisten geladen sind, wird ein Spielstand verworfen, dessen Reihenfolge nicht mehr zu ihnen passt. Gespeichert wird etwa einmal pro Sekunde und wenn die Seite verborgen wird, aber erst nach dem ersten getippten Buchstaben. Beim Neuladen erscheint **Willkommen zurück** bei pausiertem Spiel; hat sich inzwischen die Oberflächensprache geändert, fragt eine Karte, ob die Runde in ihrer gespeicherten Sprache bleiben soll. Ein beendeter Durchgang wird nie wiederhergestellt; **Verwerfen** neben dem Badge *Gespeichert* löscht den Spielstand. Die Wahl *Schwerer Modus* wird gemerkt (`wordguess.setup`).

## 🧩 Einbindung in Arcade-Game-Center

```tsx
import { WordGuessGame, WordGuessDemo } from '@arcade/wordguess';

<WordGuessGame
  embedded
  onGameOver={(score, info) => submitScore('wordguess', score, info)}
  onRunEnd={(run) => console.log(run.outcome, run.score)}
  onStatusChange={({ status, score, seconds }) => updateHeader(status, seconds)}
/>
<WordGuessDemo active={cardIsVisible} />  // Attract-Modus der Startseite: keine Eingabe, keine Statistik, kein Speichern
```

Beide folgen dem gemeinsamen Vertrag `ArcadeGameProps` / `ArcadeDemoProps` aus `src/arcade/types.ts`.

## 🧪 Skripte

| Skript | Zweck |
| --- | --- |
| `npm run dev` | Vite-Entwicklungsserver |
| `npm run build` | Typprüfung (`tsc -b`) und Produktions-Build |
| `npm run preview` | Produktions-Build ausliefern |
| `npm run typecheck` | `tsc -b` |
| `npm run lint` | ESLint |
| `npm test` | Vitest (Logik- und Komponententests) |
| `npm run check` | lint → typecheck → test → build (was die CI ausführt) |
| `npm run words:build` | Listen zulässiger Tipps aus den heruntergeladenen Quellen neu bauen (siehe `src/words/SOURCES.md`) |

## 🏗️ Architektur

```
src/
  arcade/                 eingebundenes Zoltan's-Arcade-Kit — hier nicht bearbeiten
  logic/                  reine Spielregeln, ohne React
    letters.ts mark.ts    Buchstabeneinheiten je Sprache; Tipp markieren
    words.ts              bei Bedarf geladene Wortlisten je Sprache
    play.ts scoring.ts    Runden, schwerer Modus, Serie; Wertung
    session.ts            Form des Spielstands, Prüfer und Listenprüfung
    solver.ts example.ts  Autopilot der Demo; Beispieltipps des Regeldiagramms
  components/             GuessGrid, Keyboard, ToothFrame, Setup, DentalToggle
  words/                  Wortlisten, Quellen und Lizenzen
  rules.tsx               Abschnitte des Regeldialogs und das Tippdiagramm
  demo/WordGuessDemo.tsx  Attract-Modus der Startseite
  WordGuessGame.tsx       das einbettbare Spiel
  i18n.ts                 en / hu / de Texte
  index.ts                Paket-Einstieg für Arcade-Game-Center
```

## 🤝 Mitwirken

Siehe [CONTRIBUTING.md](./CONTRIBUTING.md), den [Verhaltenskodex](./CODE_OF_CONDUCT.md) und [SECURITY.md](./SECURITY.md).
Mitwirkende stehen in [CONTRIBUTORS.md](./CONTRIBUTORS.md); Änderungen in [CHANGELOG.md](./CHANGELOG.md).

## ⚖️ Lizenz

[MIT](./LICENSE) © 2026 Zoltán Dul — außer der ungarischen Tippliste, die unter der MPL-2.0 steht ([`src/words/hu/LICENSE`](./src/words/hu/LICENSE)); die englische Liste trägt den SCOWL-Hinweis.

---

<p align="center">Mit ❤️ gemacht von Zoltán Dul · Teil von <a href="https://github.com/ZoliQua/Arcade-Game-Center">Zoltan's Arcade</a></p>
