// src/data/practice-data.ts
// Single Source of Truth für Praxis-Stammdaten.
// Konsumenten: SprechzeitenTabelle.astro, BaseLayout (Footer + JSON-LD).
// Bei Änderung von Sprechzeiten / Telefon / Adresse: NUR HIER editieren.

export interface Sprechzeit {
  day: string;
  short: string;
  open: string | null;
  close: string | null;
  note?: string;
}

export const SPRECHZEITEN: Sprechzeit[] = [
  { day: 'Montag',     short: 'Mo', open: '08:00', close: '14:00' },
  { day: 'Dienstag',   short: 'Di', open: '08:00', close: '15:00' },
  { day: 'Mittwoch',   short: 'Mi', open: '08:00', close: '14:00' },
  { day: 'Donnerstag', short: 'Do', open: '08:00', close: '14:00' },
  { day: 'Freitag',    short: 'Fr', open: null,    close: null, note: 'Nach Vereinbarung' },
];

export const NOTFALL = {
  title: 'Notfallsprechstunde',
  rows: [
    'Mo – Do: 9:00 – 10:00 Uhr',
    'Dienstag zusätzlich: 14:00 – 15:00 Uhr',
  ],
};

export const PRIVAT_NOTE =
  'Außerhalb der Sprechzeiten für Privatpatienten nach Vereinbarung.';

export const CONTACT = {
  phone:        '08171 999 499',
  phoneDisplay: '+49 (0) 8171 999 499',
  tel:          '+498171999499',
  email:        'urologie@kurbin.de',        // Geschäftskunden/Partner (retention-archiviert) — nicht an Patienten ausweisen
  emailPatients: 'anmeldung@urologie-wor.de', // Patienten-Kontaktadresse (JSON-LD, Kontaktformular)
  address: {
    street: 'Moosbauerweg 5',
    zip:    '82515',
    city:   'Wolfratshausen',
    lines:  [
      'Urologische Praxis',
      'Dr. med. Sandra Kurbin',
      'Moosbauerweg 5',
      '82515 Wolfratshausen',
    ],
  },
};

const strip0 = (t: string) => t.replace(/^0/, '');

/** Render-ready: { day, short, hours, isNote } — hours ohne "Uhr"-Suffix. */
export function formattedSprechzeiten() {
  return SPRECHZEITEN.map((s) => ({
    day:    s.day,
    short:  s.short,
    hours:  s.note ?? `${strip0(s.open!)} – ${strip0(s.close!)}`,
    isNote: !!s.note,
  }));
}

/** Kurzphrase für Telefon-/Kontakt-Karten, z. B. "Mo, Mi, Do 8–14 · Di 8–15 Uhr". */
export const SPRECHZEITEN_SHORT =
  'Mo, Mi, Do: 8:00 – 14:00 Uhr · Di: 8:00 – 15:00 Uhr · Fr: nach Vereinbarung';