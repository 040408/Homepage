#!/usr/bin/env node

/**
 * Versioniert statische Assets (Fonts, Favicons, Logos) per Content-Hash
 * in der URL: /pfad/datei.ext?v=<hash>.
 *
 * Warum: Alle Assets werden mit `cache-control: immutable, max-age=1 Jahr`
 * ausgeliefert, die Dateinamen sind aber NICHT content-gehasht. Ändert sich
 * der Inhalt unter gleichem Namen (neu gesubsettetes FA-woff2, neues Logo,
 * neues Favicon), behalten CDN-Edges und Browser bis zu einem Jahr die alten
 * Bytes — Chromes separater Favicon-Cache ist besonders zäh. Ein an die URL
 * gehängter Content-Hash bricht den Cache exakt dann, wenn sich die Datei
 * wirklich ändert (und ersetzt das fehleranfällige manuelle `?v=4`-Hochzählen).
 *
 * Läuft im `build` NACH generate-minimal-fontawesome.cjs (damit die FA-woff2
 * final gesubsettet sind). Idempotent: schreibt eine Datei nur bei echter
 * Änderung. Reines Node (kein fonttools) → CI-tauglich.
 *
 * WICHTIG: Preload-<link href> und @font-face src derselben Datei bekommen
 * denselben Hash, sonst lädt der Browser den Font doppelt (Preload-Miss).
 */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.join(__dirname, '..');
const PUBLIC = path.join(ROOT, 'public');

const escapeRegExp = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const hashFile = abs => crypto.createHash('sha256').update(fs.readFileSync(abs)).digest('hex').slice(0, 8);

// --- Asset-Inventar: ref (URL-Pfad ab Web-Root) -> Datei in public/ ---
const assets = {}; // ref -> { hash }

// 1) Alle Fonts.
const FONT_DIR = path.join(PUBLIC, 'fonts');
fs.readdirSync(FONT_DIR).filter(f => f.endsWith('.woff2')).forEach(f => {
  assets[`/fonts/${f}`] = { hash: hashFile(path.join(FONT_DIR, f)) };
});

// 2) Favicons + Logos (Pfade relativ zu public/).
const STATICS = [
  'favicon.ico', 'favicon.svg', 'favicon-32x32.png', 'apple-touch-icon.png',
  'components/logo-muted-navy.svg', 'components/logo-footer.svg', 'components/logo-light.svg',
];
STATICS.forEach(rel => {
  const abs = path.join(PUBLIC, rel);
  if (fs.existsSync(abs)) assets[`/${rel}`] = { hash: hashFile(abs) };
});

// --- Ziel-Dateien: alle .astro/.css unter src/ + die inline-FA-min-CSS ---
function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (/\.(astro|css)$/.test(e.name)) out.push(p);
  }
  return out;
}
const targets = [...walk(path.join(ROOT, 'src')), path.join(PUBLIC, 'css', 'fontawesome.min.css')];

console.log('🔖 Versioniere Asset-URLs mit Content-Hash...');

// Längere Refs zuerst ersetzen, damit kein kürzerer Pfad einen längeren anschneidet.
const refs = Object.keys(assets).sort((a, b) => b.length - a.length);

let changedFiles = 0;
targets.forEach(file => {
  if (!fs.existsSync(file)) return;
  let txt = fs.readFileSync(file, 'utf-8');
  const before = txt;
  refs.forEach(ref => {
    const v = assets[ref].hash;
    // /pfad/datei.ext optional gefolgt von ?v=<wert> -> ?v=<hash>
    const re = new RegExp(`${escapeRegExp(ref)}(?:\\?v=[\\w]+)?`, 'g');
    txt = txt.replace(re, `${ref}?v=${v}`);
  });
  if (txt !== before) {
    fs.writeFileSync(file, txt, 'utf-8');
    changedFiles++;
    console.log(`   ✏️  ${path.relative(ROOT, file)}`);
  }
});

refs.sort().forEach(ref => console.log(`   ${ref} → v=${assets[ref].hash}`));
console.log(changedFiles === 0
  ? '   ✅ Alle Asset-URLs bereits aktuell (keine Änderung).'
  : `   ✅ ${changedFiles} Datei(en) aktualisiert.`);
