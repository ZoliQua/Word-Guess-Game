# 🔤 Szókitaláló

[English](README.md) · [Deutsch](README.de.md) · **Magyar**

Típusbiztos ötbetűs szójáték **React 18**, **Vite** és **TypeScript** alapokon: találd ki a titkos szót hat próbából **angolul, magyarul vagy németül**. Minden tippet betűnként jelöl a játék, színnel és szimbólummal is, az ismétlődő betűket pontosan kezeli, a magyar kettős és hármas betűk (`cs`, `sz`, `dzs` …) pedig egy betűnek számítanak. Önállóan is fut, **és** a **[Zoltan's Arcade](https://github.com/ZoliQua/Arcade-Game-Center)** egyik játéka.

[![CI](https://github.com/ZoliQua/Word-Guess-Game/actions/workflows/ci.yml/badge.svg)](https://github.com/ZoliQua/Word-Guess-Game/actions/workflows/ci.yml)
![license](https://img.shields.io/badge/license-MIT-green)
![node](https://img.shields.io/badge/node-%E2%89%A520-339933?logo=node.js&logoColor=white)
![react](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=white)
![vite](https://img.shields.io/badge/Vite-5-646cff?logo=vite&logoColor=white)
![typescript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)

---

## 📑 Tartalom

- [A Zoltan's Arcade család](#%EF%B8%8F-a-zoltans-arcade-család)
- [Funkciók](#-funkciók)
- [Gyors kezdés](#-gyors-kezdés)
- [Szabályok](#-szabályok)
- [Irányítás](#%EF%B8%8F-irányítás)
- [Pontozás és statisztika](#-pontozás-és-statisztika)
- [Szólisták és licencek](#-szólisták-és-licencek)
- [Automatikus mentés és folytatás](#-automatikus-mentés-és-folytatás)
- [Beágyazás az Arcade-Game-Centerbe](#-beágyazás-az-arcade-game-centerbe)
- [Szkriptek](#-szkriptek)
- [Felépítés](#%EF%B8%8F-felépítés)
- [Közreműködés](#-közreműködés)
- [Licenc](#%EF%B8%8F-licenc)

## 🕹️ A Zoltan's Arcade család

Minden játék önálló repó, amely a portálba is becsatlakozik. Egy dizájnrendszeren, egy pontozási modellen és egy mentési formátumon osztoznak a beépített [`src/arcade/`](./src/arcade) készleten keresztül.

| Játék | Repó | Műfaj |
| --- | --- | --- |
| 🏠 **Arcade-portál** | [Arcade-Game-Center](https://github.com/ZoliQua/Arcade-Game-Center) | Minden játék egy helyen, élő demók, statisztika, ranglista |
| 🧱 Tetris | [Tetris-Game](https://github.com/ZoliQua/Tetris-Game) | Arcade |
| 🐍 Snake | [Snake-Game](https://github.com/ZoliQua/Snake-Game) | Reflex |
| 🔢 2048 | [2048-Game](https://github.com/ZoliQua/2048-Game) | Fejtörő |
| 🟡 Pac-Man | [Pac-Man-Game](https://github.com/ZoliQua/Pac-Man-Game) | Labirintus |
| ⚫ Gomoku | [Gomoku-Game](https://github.com/ZoliQua/Gomoku-Game) | Stratégia |
| 🦷 Tic-Tac-Toe | [Tic-Tac-Toe-Game](https://github.com/ZoliQua/Tic-Tac-Toe-Game) | Párbaj |
| 🏓 Breakout | [Breakout-Game](https://github.com/ZoliQua/Breakout-Game) | Ütős |
| 👾 Space Invaders | [Space-Invaders-Game](https://github.com/ZoliQua/Space-Invaders-Game) | Lövöldözős |
| 🔴 Connect Four | [Connect-Four-Game](https://github.com/ZoliQua/Connect-Four-Game) | Párbaj |
| 🔩 Nut Sort | [Nut-Sort-Game](https://github.com/ZoliQua/Nut-Sort-Game) | Rendezős |
| 🃏 Texas Hold'em | [Texas-Holdem-Game](https://github.com/ZoliQua/Texas-Holdem-Game) | Kártya |
| 💣 Minesweeper | [Minesweeper-Game](https://github.com/ZoliQua/Minesweeper-Game) | Logikai |
| ♠️ Solitaire | [Solitaire-Game](https://github.com/ZoliQua/Solitaire-Game) | Kártya |
| 🎴 Ulti | [Ulti-Game](https://github.com/ZoliQua/Ulti-Game) | Kártya |
| 🂡 Snapszer | [Snapszer-Game](https://github.com/ZoliQua/Snapszer-Game) | Kártya |
| ♟️ Dáma | [Checkers-Game](https://github.com/ZoliQua/Checkers-Game) | Stratégia |
| 🔳 Szudoku | [Sudoku-Game](https://github.com/ZoliQua/Sudoku-Game) | Logikai |
| 🖼️ Nonogram | [Nonogram-Game](https://github.com/ZoliQua/Nonogram-Game) | Logikai |
| 🌓 Reversi | [Reversi-Game](https://github.com/ZoliQua/Reversi-Game) | Stratégia |
| 🀫 Mahjong pasziánsz | [Mahjong-Solitaire-Game](https://github.com/ZoliQua/Mahjong-Solitaire-Game) | Logikai |
| 🔤 **Szókitaláló** (ez a repó) | [Word-Guess-Game](https://github.com/ZoliQua/Word-Guess-Game) | Szójáték |
| ⭕ Malom | [Mill-Game](https://github.com/ZoliQua/Mill-Game) | Stratégia |
| 🎲 Kockapóker | [Dice-Poker-Game](https://github.com/ZoliQua/Dice-Poker-Game) | Kocka |
| 🚀 Rakétavédelem | [Missile-Defense-Game](https://github.com/ZoliQua/Missile-Defense-Game) | Lövöldözős |

## ✨ Funkciók

- 🔤 **Öt betű, hat próba**: minden tippnek a lista valódi szavának kell lennie; az elutasított tipp (rövid, nincs a listában, vagy sérti a nehéz mód szabályát) nem von le próbát
- 🏷️ **Három jel, sosem csak szín**: ✓ kitöltött mező = jó helyen, • körvonalas mező = benne van a szóban, de máshol, ✕ halvány, szaggatott szélű mező = nincs benne; a képernyő-billentyűk minden betű legjobb jelét mutatják
- 🔁 **Pontos ismétlődő betűk**: egy betűt csak annyiszor jelöl, ahányszor a titkos szóban szerepel, előbb a jó helyeket, aztán balról jobbra
- 🇭🇺 **Magyar betűk**: a `cs dz dzs gy ly ny sz ty zs` egy betű és egy mező; az `sz` sosem egyezik egy különálló `s`-sel; a `c`, majd `s` lenyomása `cs`-t ad, a `d` `z` `s` `dzs`-t, a Backspace az egész betűt törli; a képernyő-billentyűzeten minden betűnek van gombja
- 🇩🇪 **Német**: QWERTZ `ä ö ü ß` gombokkal
- 🔥 **Sorozat-menetek**: ha kitalálsz egy szót, jön a következő; kevesebb próba és hosszabb sorozat többet ér (legfeljebb ×3); a menet egy eltévesztett szóval ér véget
- 🧗 **Nehéz mód** (opcionális): minden ✓ betű a helyén marad, minden • betűt újra fel kell használni; a szavak 25 %-kal többet érnek
- 🦷 **Fogas mód**: „Fogas mód” / "Dental mode" / „Zahnmodus” kapcsoló a beállításokban, alapból kikapcsolva (vagy `?dental=1`), az egész arcade-ban közös: a titkos szavak fogászati szólistából jönnek (a menet indulásakor rögzül), a rács fogkeretet és klinikakék színeket kap; a jelek megtartják a szimbólumukat
- 📖 **Szabályok** gomb: cél, egy tipp ábrája a három jellel, hogyan kell játszani, a szabályok (magyarul a kettős betűkről szóló megjegyzéssel), a pontozás minden számmal, telefonon pedig az érintős vezérlés
- 🏁 **Befejezés**: megerősítés után lezárja a menetet, és a látható pontszámot rangsorolja (0-t is)
- ⛶ **Teljes képernyő**, 📱 **telefonbarát** (a rács és a billentyűzet 375 px szélesen is elfér vízszintes görgetés nélkül), ⏸️ **szünet** (Esc, vagy automatikusan, ha a lap rejtetté válik)
- 💾 **Automatikus mentés és folytatás**: a menet túléli az újratöltést; a szólistákhoz már nem illő mentést eldobja
- 🌍 **Három nyelv**: váltás a felső sávban vagy a beállításokban (a `?lang=en|hu|de` is működik); a folyamatban lévő kör megtartja a nyelvét, és egy kártya kérdezi, megtartod-e vagy újat kezdesz
- 🌗 **Sötét / világos téma**, az összes arcade játékkal közös
- 🤖 **Demó** (`<WordGuessDemo />`): egy autopilot a minden eddigi jellel egyező szavak közül azt választja, amelyik a legtöbb ki nem próbált gyakori betűt fedi le, és 150 ms-onként ír egy betűt
- 🧪 **Tesztelt**: jelölés, betűegységek, szólisták, körök, pontozás, mentés-ellenőrző, felület, szabálydialógus, fogas mód, i18n és a demó

## 🚀 Gyors kezdés

**Node ≥ 20** és npm szükséges.

```bash
git clone https://github.com/ZoliQua/Word-Guess-Game.git
cd Word-Guess-Game
npm install
npm run dev          # http://localhost:5173
```

Éles build: `npm run build && npm run preview`. A build relatív útvonalakat használ, így a `dist/` bármely almappából kiszolgálható.

## 🔤 Szabályok

| | |
| --- | --- |
| Cél | kitalálni az ötbetűs titkos szót hat próbából |
| Tipp | öt betű, amely a lista egy szava; az elutasított tipp nem von le próbát |
| ✓ kitöltött mező | a betű benne van a szóban, és jó helyen áll |
| • körvonalas mező | a betű benne van a szóban, de máshol |
| ✕ halvány, szaggatott mező | a betű nincs a szóban (vagy minden példánya már meg van jelölve) |
| Ismétlődő betűk | csak annyiszor jelölt, ahányszor a titkos szóban szerepel: előbb a jó helyek, aztán balról jobbra |
| Magyar | a `cs dz dzs gy ly ny sz ty zs` egy-egy betű; az `sz`-t az `s` sosem találja el |
| Nehéz mód | minden ✓ betű a helyén marad, minden • betűt újra fel kell használni |
| A menet | kitalálsz egy szót, jön a következő; akkor ér véget, ha hat próbából nem találsz el egy szót, vagy elfogyott a lista |

## ⌨️ Irányítás

| Bemenet | Művelet |
| --- | --- |
| Betűbillentyűk | Betű beírása (magyarul: `c`, majd `s` összeolvad `cs`-sé) |
| **Backspace** | Utolsó betű törlése |
| **Enter** | Tipp beküldése |
| **Szóköz** / **Enter** | Indítás · folytatás · következő szó · új menet (kártyán) |
| **Esc** | Szünet / folytatás |
| 🖱️ Képernyő-billentyűk | Írás, Törlés és Enter |

A gyorsbillentyűk figyelmen kívül maradnak, amíg űrlapmezőbe írsz, vagy Cmd/Ctrl/Alt le van nyomva. A betűk a tippé, ezért nincs R gyorsbillentyű: az **Új játék** és a **Szabályok** gombok.

### 📱 Telefonon

Koppints a képernyő-billentyűkre. A Játék panel **Teljes képernyő** gombja minden mást elrejt a játékon kívül, a **Szabályok** pedig tartalmaz egy *Mobilon* szakaszt.

## 🎯 Pontozás és statisztika

```
szó    = kerekít(20 × (7 − próbák) × sorozat × (nehéz ? 1,25 : 1))
sorozat = min(3, 1 + 0,1 × (egymás utáni kitalált szavak − 1))
```

| Kitalálva a próbából | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| Az első szó | 120 | 100 | 80 | 60 | 40 | 20 |
| ×3 sorozatnál | 360 | 300 | 240 | 180 | 120 | 60 |

Az eltévesztett szó nem ér pontot, és véget vet a menetnek; az idő előtti befejezés megtartja az addigi pontokat. A Szókitaláló arcade-szintű pontplafonja menetenként **5 000**. A **Befejezés** oldalon belüli megerősítés után zárja le a menetet (kimenet: `finished`).

A statisztikasáv mutatja a **Pont**, **Csúcs**, **Széria** (a sorozat), **Próba** és **Idő** értékeket. Minden befejezett menetet a készlet rögzít az `arcade.stats.wordguess` kulcs alatt.

## 📚 Szólisták és licencek

Minden nyelvhez három lista tartozik: az összes **elfogadott tipp**, a **titkos szavak** és a **fogászati** titkos szavak (részletek: [`src/words/SOURCES.md`](./src/words/SOURCES.md)). Nyelvenként egy tiltólista (`blocked.txt`) tartja távol mindhárom listától a sértő, trágár, szexuális és erőszakos szavakat, a nyitóoldali bemutató pedig csak titkos és fogászati szavakat tippel.

| Lista | Forrás | Licenc |
| --- | --- | --- |
| Angol tippek | [SCOWL](http://wordlist.aspell.net/) 2020.12.07 | megengedő, MIT/BSD-szerű közlemény: [`src/words/LICENSES/SCOWL.txt`](./src/words/LICENSES/SCOWL.txt) |
| Magyar tippek | Magyar Ispell (hu_HU Hunspell-szótár) | **MPL-2.0 — ez a fájl NEM MIT**; lásd [`src/words/hu/LICENSE`](./src/words/hu/LICENSE) |
| Német tippek | Trennmuster *wortliste* (Deutschsprachige Trennmustermannschaft) | MIT, közlemény: [`src/words/LICENSES/wortliste-MIT.txt`](./src/words/LICENSES/wortliste-MIT.txt) |
| Titkos és fogászati szavak (minden nyelven) | ehhez a projekthez írva | MIT |

Csak a magyar elfogadott-tipp lista áll MPL-2.0 alatt; a repó minden más része MIT.

## 💾 Automatikus mentés és folytatás

A munkamenet a menet (nyelv, mód, a megkevert szósorrend, a kör tippjeivel és jeleivel) és a játékidő (kulcs: `arcade.session.wordguess`, sémaverzióval). A szigorú ellenőrző minden jelet újraszámol a tippjéhez; a szólisták betöltése után az olyan mentés, amelynek sorrendje már nem illik hozzájuk, eldobódik. Nagyjából másodpercenként, és amikor a lap rejtetté válik, mentődik, de csak az első beírt betű után. Az újratöltés az **Üdv újra!** kártyát mutatja szüneteltetett játékkal; ha közben megváltozott a felület nyelve, egy kártya kérdezi, megtartod-e a kört a mentett nyelvén. A befejezett menet sosem áll vissza; az *Elmentve* jelvény melletti **Elvetés** törli a mentést. A *Nehéz mód* választása megmarad (`wordguess.setup`).

## 🧩 Beágyazás az Arcade-Game-Centerbe

```tsx
import { WordGuessGame, WordGuessDemo } from '@arcade/wordguess';

<WordGuessGame
  embedded
  onGameOver={(score, info) => submitScore('wordguess', score, info)}
  onRunEnd={(run) => console.log(run.outcome, run.score)}
  onStatusChange={({ status, score, seconds }) => updateHeader(status, seconds)}
/>
<WordGuessDemo active={cardIsVisible} />  // nyitóoldali demó: nincs bemenet, statisztika és mentés
```

Mindkettő a `src/arcade/types.ts` közös `ArcadeGameProps` / `ArcadeDemoProps` szerződését követi.

## 🧪 Szkriptek

| Szkript | Cél |
| --- | --- |
| `npm run dev` | Vite fejlesztői szerver |
| `npm run build` | Típusellenőrzés (`tsc -b`) és éles build |
| `npm run preview` | Az éles build kiszolgálása |
| `npm run typecheck` | `tsc -b` |
| `npm run lint` | ESLint |
| `npm test` | Vitest (logikai + komponensteszt) |
| `npm run check` | lint → typecheck → test → build (amit a CI futtat) |
| `npm run words:build` | Az elfogadott-tipp listák újraépítése a letöltött forrásokból (lásd `src/words/SOURCES.md`) |

## 🏗️ Felépítés

```
src/
  arcade/                 beépített Zoltan's Arcade készlet — itt ne szerkeszd
  logic/                  tiszta játékszabályok, React nélkül
    letters.ts mark.ts    betűegységek nyelvenként; tipp jelölése
    words.ts              lusta szólisták nyelvenként
    play.ts scoring.ts    körök, nehéz mód, sorozat; pontozás
    session.ts            mentés alakja, ellenőrzője és listaellenőrzés
    solver.ts example.ts  a demó autopilotja; a szabályábra példatippjei
  components/             GuessGrid, Keyboard, ToothFrame, Setup, DentalToggle
  words/                  szólisták, források és licencek
  rules.tsx               a szabálydialógus szakaszai és a tippábra
  demo/WordGuessDemo.tsx  nyitóoldali demó
  WordGuessGame.tsx       a beágyazható játék
  i18n.ts                 en / hu / de szövegek
  index.ts                az Arcade-Game-Center által használt csomagbelépő
```

## 🤝 Közreműködés

Lásd: [CONTRIBUTING.md](./CONTRIBUTING.md), [Magatartási kódex](./CODE_OF_CONDUCT.md) és [SECURITY.md](./SECURITY.md).
A közreműködők a [CONTRIBUTORS.md](./CONTRIBUTORS.md) fájlban, a változások a [CHANGELOG.md](./CHANGELOG.md) fájlban találhatók.

## ⚖️ Licenc

[MIT](./LICENSE) © 2026 Zoltán Dul — kivéve a magyar tipplistát, amely MPL-2.0 alatt áll ([`src/words/hu/LICENSE`](./src/words/hu/LICENSE)); az angol lista a SCOWL közleményét hordozza.

---

<p align="center">Készítette ❤️-del Zoltán Dul · a <a href="https://github.com/ZoliQua/Arcade-Game-Center">Zoltan's Arcade</a> része</p>
