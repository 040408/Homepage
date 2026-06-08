// src/lib/hyphenate.ts
// Weiche Trennstellen (Soft-Hyphens, U+00AD) für lange deutsche Komposita.
// Override-Schicht zur globalen CSS-Regel `hyphens: auto` (global.css) — setzt
// die Trennung an semantisch korrekten Stellen (Becken­boden­therapie statt
// Becken­bodentherapie). Reihenfolge: LÄNGSTE Wörter zuerst, sonst greift ein
// kürzeres Muster in einem bereits behandelten längeren Wort doppelt.
//
// Verwendung in .astro:
//   ---
//   import { shy } from '../lib/hyphenate';
//   ---
//   <p set:html={shy('Beckenbodentherapie für Frauen und Männer')}></p>

const S = '­'; // Soft-Hyphen

const SUBS: [RegExp, string][] = [
  [/Privatpatientensprechstunde/g, `Privat${S}patienten${S}sprech${S}stunde`],
  [/Vorsorgeuntersuchungen/g, `Vor${S}sorge${S}unter${S}suchungen`],
  [/Vorsorgeuntersuchung/g, `Vor${S}sorge${S}unter${S}suchung`],
  [/Mittwochssprechstunde/g, `Mittwochs${S}sprech${S}stunde`],
  [/Beckenbodentherapie/g, `Becken${S}boden${S}therapie`],
  [/Beckenbodenschwäche/g, `Becken${S}boden${S}schwäche`],
  [/Beckenbodentraining/g, `Becken${S}boden${S}training`],
  [/Blasenentzündungen/g, `Blasen${S}ent${S}zündungen`],
  [/Komplementärmedizin/g, `Komple${S}mentär${S}medizin`],
  [/Naturheilkundliche/g, `Natur${S}heil${S}kund${S}liche`],
  [/Erektionsstörungen/g, `Erek${S}tions${S}störungen`],
  [/Blasenentzündung/g, `Blasen${S}ent${S}zündung`],
  [/Psychosomatische/g, `Psycho${S}somatische`],
  [/Privatliquidation/g, `Privat${S}liquidation`],
  [/Voruntersuchung/g, `Vor${S}unter${S}suchung`],
  [/Beratungstermine/g, `Beratungs${S}termine`],
  [/Naturheilkunde/g, `Natur${S}heil${S}kunde`],
  [/Privatpatienten/g, `Privat${S}patienten`],
  [/Harnwegsinfekt/g, `Harn${S}wegs${S}infekt`],
  [/Spezialgebiete/g, `Spezial${S}gebiete`],
  [/Beratungstermin/g, `Beratungs${S}termin`],
  [/Psychosomatik/g, `Psycho${S}somatik`],
  [/Spezialgebiet/g, `Spezial${S}gebiet`],
  [/Telefonsystem/g, `Telefon${S}system`],
  [/Fachärztliche/g, `Fach${S}ärzt${S}liche`],
  [/Sprechstunden/g, `Sprech${S}stunden`],
  [/Beckenboden/g, `Becken${S}boden`],
  [/Selbstzahler/g, `Selbst${S}zahler`],
  [/Sprechstunde/g, `Sprech${S}stunde`],
  [/Inkontinenz/g, `In${S}konti${S}nenz`],
  [/Fachärztin/g, `Fach${S}ärztin`],
  [/Facharzt/g, `Fach${S}arzt`],
];

/** Fügt weiche Trennstellen in bekannte lange Komposita ein. */
export function shy(text: string): string {
  return SUBS.reduce((s, [re, to]) => s.replace(re, to), text);
}
