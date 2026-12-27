/**
 * Builds `src/words/<lang>/accepted.txt` (accepted guesses) from downloaded
 * third-party word lists. The downloads are read as plain data; nothing in them
 * is executed. See `src/words/SOURCES.md` for URLs, licences and filters.
 *
 *   npm run words:build -- --en <scowl>/final --hu <hu_HU.dic> <hu_HU.aff> --de <wortliste>
 *   npm run words:build -- --blocklist
 *
 * Any language may be omitted; only the given ones are rebuilt. Every list also
 * gets the language's hand-curated `answers.txt` and `dental.txt` (if present),
 * so an answer can never be rejected as a guess. The words of `<lang>/blocked.txt`
 * (slurs, obscenities, sexual and violent words) are removed from all three lists.
 * `--blocklist` applies only that removal to the lists in the repository, for
 * every language, without the downloads.
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { toLetters, WORD_LENGTH, type WordLang } from '../src/logic/letters';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

/** Locale-independent order: plain code-unit comparison (= code point order in the BMP). */
const byCodePoint = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);

const isFive = (word: string, lang: WordLang): boolean => toLetters(word, lang).length === WORD_LENGTH;

/** en — SCOWL `final/` files: english/american/british words, size ≤ 50 (no proper-names/upper/abbreviations files). */
export function scowlWords(finalDir: string): string[] {
  const files = readdirSync(finalDir).filter((f) => {
    const m = /^(english|american|british)-words\.(\d+)$/.exec(f);
    return m !== null && Number(m[2]) <= 50;
  });
  if (files.length === 0) throw new Error(`no SCOWL word files in ${finalDir}`);
  const out: string[] = [];
  for (const f of files) {
    // SCOWL files are ISO-8859-1; the a–z filter below drops every non-ASCII entry anyway.
    for (const line of readFileSync(join(finalDir, f), 'latin1').split(/\r?\n/)) {
      if (/^[a-z]{5}$/.test(line)) out.push(line);
    }
  }
  return out;
}

/** Morphological descriptions that are not ordinary base-form words. */
const HU_SKIP_MORPH = /\b(po:(abr|noun_prs|suffix|prefix|punct|i_|ph)\b|is:|st:)/;

/** hu — magyarispell `hu_HU.dic` stems (flags stripped), base forms only. */
export function hunspellHuWords(dicPath: string, affPath: string): string[] {
  const morph = readFileSync(affPath, 'utf8')
    .split(/\r?\n/)
    .filter((l) => l.startsWith('AM '))
    .slice(1) // the first `AM n` line is the count
    .map((l) => l.slice(3));
  const out: string[] = [];
  const lines = readFileSync(dicPath, 'utf8').split(/\r?\n/).slice(1); // line 1 = entry count
  for (const line of lines) {
    const [entry, alias] = line.split('\t');
    if (!entry) continue;
    const stem = entry.split('/')[0].normalize('NFC');
    if (stem !== stem.toLowerCase()) continue; // proper nouns, abbreviations in capitals
    const desc = alias && /^\d+$/.test(alias.trim()) ? (morph[Number(alias) - 1] ?? '') : (alias ?? '');
    if (HU_SKIP_MORPH.test(desc)) continue;
    if (isFive(stem, 'hu')) out.push(stem);
  }
  return out;
}

/** Comment tags in the wortliste that mark names and abbreviations. */
const DE_SKIP_COMMENT = /\b(Name|Abk\.|Markenname|Zahlensuffix|Firmenname|Vorname|Nachname)/;

/**
 * de — Trennmuster `wortliste`: `word;field2;…  # comment`. A word is current
 * standard German when field 2 (all spellings) or field 4 (reformed spelling)
 * holds a hyphenation rather than a `-2-`/`-4-` placeholder (that drops
 * pre-1996-only and Swiss-only spellings). German nouns are capitalised, so the
 * entry is lowercased; entries tagged as names/abbreviations, and entries with
 * a capital after the first letter (acronyms), are dropped.
 */
export function wortlisteWords(path: string): string[] {
  const out: string[] = [];
  for (const raw of readFileSync(path, 'utf8').split(/\r?\n/)) {
    const hash = raw.indexOf('#');
    const comment = hash >= 0 ? raw.slice(hash + 1) : '';
    if (DE_SKIP_COMMENT.test(comment)) continue;
    const fields = (hash >= 0 ? raw.slice(0, hash) : raw).trim().split(';');
    if (fields.length < 2) continue;
    const current =
      (fields[1] !== undefined && !/^-\d-$/.test(fields[1])) ||
      (fields[3] !== undefined && !/^-\d-$/.test(fields[3]));
    if (!current) continue;
    const word = fields[0].normalize('NFC');
    if (/\p{Lu}/u.test(word.slice(1))) continue;
    const lower = word.toLowerCase();
    if (isFive(lower, 'de')) out.push(lower);
  }
  return out;
}

/** One word per line; blank lines and `#` comment lines are skipped. */
function parseList(text: string): string[] {
  return text
    .split('\n')
    .map((l) => l.trim().normalize('NFC'))
    .filter((l) => l !== '' && !l.startsWith('#'));
}

function readList(path: string): string[] {
  return existsSync(path) ? parseList(readFileSync(path, 'utf8')) : [];
}

const LANGS: readonly WordLang[] = ['en', 'hu', 'de'];
const dirOf = (lang: WordLang): string => join(ROOT, 'src', 'words', lang);

/** Removes the blocked words from a list, keeping its order. */
const withoutBlocked = (words: readonly string[], blocked: ReadonlySet<string>): string[] =>
  words.filter((w) => !blocked.has(w.normalize('NFC')));

/** Rewrites `answers.txt` and `dental.txt` without the blocked words (their curated order kept). */
function filterCurated(lang: WordLang, blocked: ReadonlySet<string>): void {
  for (const name of ['answers.txt', 'dental.txt']) {
    const path = join(dirOf(lang), name);
    if (!existsSync(path)) continue;
    const words = readList(path);
    const kept = withoutBlocked(words, blocked);
    if (kept.length !== words.length) {
      writeFileSync(path, kept.join('\n') + '\n', 'utf8');
      console.log(`${lang}/${name}: removed ${words.length - kept.length} blocked word(s)`);
    }
  }
}

function writeAccepted(lang: WordLang, words: string[]): void {
  const dir = dirOf(lang);
  const blocked = new Set(readList(join(dir, 'blocked.txt')));
  filterCurated(lang, blocked);
  const all = [...words, ...readList(join(dir, 'answers.txt')), ...readList(join(dir, 'dental.txt'))].map((w) =>
    w.normalize('NFC'),
  );
  const unique = withoutBlocked([...new Set(all)], blocked)
    .filter((w) => isFive(w, lang))
    .sort(byCodePoint);
  writeFileSync(join(dir, 'accepted.txt'), unique.join('\n') + '\n', 'utf8');
  console.log(`${lang}: ${unique.length} accepted words (${blocked.size} blocked)`);
}

function main(argv: string[]): void {
  const arg = (flag: string, count: number): string[] | undefined => {
    const i = argv.indexOf(flag);
    if (i < 0) return undefined;
    const values = argv.slice(i + 1, i + 1 + count);
    if (values.length !== count || values.some((v) => v.startsWith('--'))) {
      throw new Error(`${flag} needs ${count} path(s)`);
    }
    return values;
  };
  const en = arg('--en', 1);
  const hu = arg('--hu', 2);
  const de = arg('--de', 1);
  if (argv.includes('--blocklist')) {
    // The accepted lists in the repository already hold the curated words: re-filter them as they are.
    for (const lang of LANGS) writeAccepted(lang, readList(join(dirOf(lang), 'accepted.txt')));
    return;
  }
  if (!en && !hu && !de) {
    throw new Error('usage: build-wordlists --en <scowl/final> --hu <hu_HU.dic> <hu_HU.aff> --de <wortliste> | --blocklist');
  }
  if (en) writeAccepted('en', scowlWords(en[0]));
  if (hu) writeAccepted('hu', hunspellHuWords(hu[0], hu[1]));
  if (de) writeAccepted('de', wortlisteWords(de[0]));
}

main(process.argv.slice(2));
