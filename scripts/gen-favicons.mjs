// Generiert die Raster-Icons aus public/favicon.svg (SK-Monogramm, Deep Navy).
// Aufruf aus dem Repo-Root:  node scripts/gen-favicons.mjs
// Benötigt sharp (ist als Astro-Abhängigkeit vorhanden).
import sharp from 'sharp';
import { readFileSync, writeFileSync } from 'node:fs';

const svg = readFileSync('public/favicon.svg');
const transparent = { r: 0, g: 0, b: 0, alpha: 0 };
const render = (size) => sharp(svg, { density: 700 }).resize(size, size, { fit: 'contain', background: transparent });

// Transparente PNGs (Tab-Favicon + Android)
await render(32).png().toFile('public/favicon-32x32.png');
await render(192).png().toFile('public/android-chrome-192x192.png');

// apple-touch-icon: warmer Hintergrund (#fafaf9) statt transparent —
// iOS hinterlegt transparente Touch-Icons sonst schwarz. Etwas Rand für die
// gerundeten Ecken.
await sharp(svg, { density: 700 })
  .resize(150, 150, { fit: 'contain', background: transparent })
  .extend({ top: 15, bottom: 15, left: 15, right: 15, background: '#fafaf9' })
  .flatten({ background: '#fafaf9' })
  .png()
  .toFile('public/apple-touch-icon.png');

// favicon.ico — eine 32×32-PNG in einen ICO-Container gewickelt (PNG-in-ICO,
// von modernen Browsern unterstützt). sharp kann .ico nicht direkt schreiben.
const png32 = await render(32).png().toBuffer();
const ico = Buffer.alloc(22 + png32.length);
ico.writeUInt16LE(0, 0);   // reserved
ico.writeUInt16LE(1, 2);   // type = icon
ico.writeUInt16LE(1, 4);   // image count
ico.writeUInt8(32, 6);     // width
ico.writeUInt8(32, 7);     // height
ico.writeUInt8(0, 8);      // palette
ico.writeUInt8(0, 9);      // reserved
ico.writeUInt16LE(1, 10);  // color planes
ico.writeUInt16LE(32, 12); // bits per pixel
ico.writeUInt32LE(png32.length, 14); // size of PNG
ico.writeUInt32LE(22, 18);            // offset of PNG
png32.copy(ico, 22);
writeFileSync('public/favicon.ico', ico);

console.log('Favicons generiert: favicon-32x32.png, android-chrome-192x192.png, apple-touch-icon.png, favicon.ico');
