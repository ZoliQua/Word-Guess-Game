/**
 * Builds `src/words/<lang>/accepted.txt` (accepted guesses) from downloaded
 * third-party word lists. The downloads are read as plain data; nothing in them
 * is executed. See `src/words/SOURCES.md` for URLs, licences and filters.
 *
 *   npm run words:build -- --en <scowl>/final --hu <hu_HU.dic> <hu_HU.aff> --de <wortliste>
 *
 * Any language may be omitted; only the given ones are rebuilt. Every list also
 * gets the language's hand-curated `answers.txt` and `dental.txt` (if present),
 * so an answer can never be rejected as a guess.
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

function readList(path: string): string[] {
  if (!existsSync(path)) return [];
  return readFileSync(path, 'utf8')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);
}

function writeAccepted(lang: WordLang, words: string[]): void {
  const dir = join(ROOT, 'src', 'words', lang);
  const all = [...words, ...readList(join(dir, 'answers.txt')), ...readList(join(dir, 'dental.txt'))].map((w) =>
    w.normalize('NFC'),
  );
  const unique = [...new Set(all)].filter((w) => isFive(w, lang)).sort(byCodePoint);
  writeFileSync(join(dir, 'accepted.txt'), unique.join('\n') + '\n', 'utf8');
  console.log(`${lang}: ${unique.length} accepted words`);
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
  if (!en && !hu && !de) {
    throw new Error('usage: build-wordlists --en <scowl/final> --hu <hu_HU.dic> <hu_HU.aff> --de <wortliste>');
  }
  if (en) writeAccepted('en', scowlWords(en[0]));
  if (hu) writeAccepted('hu', hunspellHuWords(hu[0], hu[1]));
  if (de) writeAccepted('de', wortlisteWords(de[0]));
}

main(process.argv.slice(2));
