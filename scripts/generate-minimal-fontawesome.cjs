#!/usr/bin/env node

/**
 * Generate minimal Font Awesome CSS with only used icons
 * Automatically scans all .astro files and extracts icon classes
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Paths
const SRC_DIR = path.join(__dirname, '..', 'src');
const FA_SOURCE = path.join(__dirname, '..', 'public', 'css', 'fontawesome.css');
const FA_OUTPUT = path.join(__dirname, '..', 'public', 'css', 'fontawesome.min.css');

console.log('🔍 Scanning for Font Awesome icons...');

// Extract all fa-* class names from .astro files
const grepCommand = `grep -roh 'fa-[a-z-]\\+' "${SRC_DIR}" | sort -u`;
let usedIcons = [];

try {
  const output = execSync(grepCommand, { encoding: 'utf-8' });
  usedIcons = output.trim().split('\n').filter(icon => icon && icon !== 'fa-');
  console.log(`✅ Found ${usedIcons.length} unique icons`);
} catch (error) {
  console.error('❌ Error scanning for icons:', error.message);
  process.exit(1);
}

if (usedIcons.length === 0) {
  console.error('❌ No Font Awesome icons found!');
  process.exit(1);
}

// Read full Font Awesome CSS
console.log('📖 Reading Font Awesome CSS...');
const fullCSS = fs.readFileSync(FA_SOURCE, 'utf-8');

// Extract base styles (everything before icon definitions)
// Font Awesome 6 uses --fa custom properties
const baseStylesMatch = fullCSS.match(/^([\s\S]*?)\.fa-0[,{]/m);
const baseStyles = baseStylesMatch ? baseStylesMatch[1] : '';

// Extract @font-face declarations (critical for rendering icons!)
console.log('📦 Extracting @font-face declarations...');
const fontFaceRegex = /@font-face\{[^}]+\}/g;
const fontFaceMatches = fullCSS.match(fontFaceRegex) || [];
const fontFaceStyles = fontFaceMatches.join('\n');

// Extract font-weight rules for .fas, .far, .fab
const fontWeightRegex = /\.fa-solid,\.fas\{font-weight:\d+\}|\.fa-regular,\.far\{font-weight:\d+\}|\.fa-brands,\.fab\{font-weight:\d+\}/g;
const fontWeightMatches = fullCSS.match(fontWeightRegex) || [];
const fontWeightStyles = fontWeightMatches.join('');

// Extract CSS variable declarations (:root, :host)
const cssVarsRegex = /:(?:host|root)\{--fa-[^}]+\}/g;
const cssVarsMatches = fullCSS.match(cssVarsRegex) || [];
const cssVarsStyles = cssVarsMatches.join('');

// Extract only the icon definitions we need
console.log('✂️  Extracting used icon styles...');
const iconStyles = new Set();

usedIcons.forEach(icon => {
  // Match Font Awesome 6 format: .fa-icon,.fa-alias{--fa:"\fXXX"}
  // Icons can have multiple selectors separated by commas
  const regex = new RegExp(`[^}]*\\b${icon}\\b[^{]*\\{--fa:"[^"]+?"\\}`, 'g');
  const matches = fullCSS.match(regex);
  if (matches) {
    matches.forEach(match => iconStyles.add(match));
  }
});

// Generate minimal CSS with all required parts
const minimalCSS = baseStyles + cssVarsStyles + fontFaceStyles + fontWeightStyles + '\n' + Array.from(iconStyles).join('');

// Write output
fs.writeFileSync(FA_OUTPUT, minimalCSS, 'utf-8');

const originalSize = (fs.statSync(FA_SOURCE).size / 1024).toFixed(2);
const minimalSize = (fs.statSync(FA_OUTPUT).size / 1024).toFixed(2);
const savings = ((1 - minimalSize / originalSize) * 100).toFixed(1);

console.log(`✅ Generated minimal Font Awesome CSS:`);
console.log(`   Original: ${originalSize} KB`);
console.log(`   Minimal:  ${minimalSize} KB`);
console.log(`   Savings:  ${savings}% (${(originalSize - minimalSize).toFixed(2)} KB)`);
console.log(`\n📝 Output: ${FA_OUTPUT}`);

/* ------------------------------------------------------------------
 * woff2-Subset: die ausgelieferten FA-Fontdateien (fa-solid-900.woff2
 * ist preloaded → kritischer Pfad) enthalten von Haus aus ~1400 Glyphen.
 * Wir subsetten sie auf exakt die oben gefundenen Icon-Codepoints.
 *
 * BEDINGT: läuft nur, wenn `pyftsubset` (fonttools) verfügbar ist —
 * lokal beim Production-Build. Im CI fehlt fonttools; dort wird dieser
 * Schritt übersprungen und die bereits gesubsettete, COMMITTETE woff2
 * aus public/fonts/ verbatim nach dist/ kopiert. Deshalb müssen die
 * subset-woff2 immer mitcommittet werden (wie dist/ auch).
 * Quelle ist node_modules (nach `npm ci` vorhanden, byte-identisch zur
 * committeten Datei) — so bleibt die Vollversion als Re-Subset-Basis.
 * ------------------------------------------------------------------ */
console.log(`\n🔤 Subsetting woff2 fonts...`);

// Codepoints aus den generierten Icon-Regeln ziehen: --fa:"\fXXX"
const codepoints = new Set();
const cpRegex = /--fa:"\\([0-9a-fA-F]+)"/g;
let cpMatch;
while ((cpMatch = cpRegex.exec(minimalCSS)) !== null) {
  codepoints.add(cpMatch[1].toLowerCase());
}
const unicodes = Array.from(codepoints).sort().join(',');

const FA_WEBFONTS = path.join(__dirname, '..', 'node_modules', '@fortawesome', 'fontawesome-free', 'webfonts');
const FONT_OUT_DIR = path.join(__dirname, '..', 'public', 'fonts');
// Beide Familien mit der GLEICHEN Codepoint-Menge subsetten: jede Datei
// behält nur ihre eigenen Glyphen (pyftsubset ignoriert fehlende stillschweigend).
// fa-brands wird aktuell von keinem Icon genutzt → schrumpft auf einen Stub,
// heilt sich aber selbst, sobald ein Brand-Icon dazukommt.
const FONTS = ['fa-solid-900.woff2', 'fa-brands-400.woff2'];

let pyftsubsetOk = true;
try {
  execSync('pyftsubset --help', { stdio: 'ignore' });
} catch (e) {
  pyftsubsetOk = false;
}

if (!pyftsubsetOk) {
  console.log(`   ⏭️  pyftsubset (fonttools) nicht gefunden — überspringe woff2-Subset.`);
  console.log(`      (Erwartet im CI; die committete subset-woff2 wird unverändert ausgeliefert.)`);
} else if (codepoints.size === 0) {
  console.log(`   ⏭️  Keine Codepoints gefunden — überspringe woff2-Subset.`);
} else {
  FONTS.forEach(file => {
    const src = path.join(FA_WEBFONTS, file);
    const dest = path.join(FONT_OUT_DIR, file);
    if (!fs.existsSync(src)) {
      console.log(`   ⚠️  Quelle fehlt: ${src} — übersprungen.`);
      return;
    }
    const before = (fs.statSync(dest).size / 1024).toFixed(1);
    execSync(
      `pyftsubset "${src}" --unicodes="${unicodes}" --flavor=woff2 ` +
      `--no-hinting --desubroutinize --layout-features='' --notdef-outline ` +
      `--output-file="${dest}"`,
      { stdio: 'ignore' }
    );
    const after = (fs.statSync(dest).size / 1024).toFixed(1);
    console.log(`   ${file}: ${before} KB → ${after} KB`);
  });
  console.log(`   (${codepoints.size} Glyphen behalten)`);
}

console.log(`\n💡 Update your HTML to use /css/fontawesome.min.css instead of /css/fontawesome.css`);
