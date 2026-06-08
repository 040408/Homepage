# Urologie Kurbin — Design-Regeln

> **Farb-Update 2026-05-27 (Warm-Palette — gilt vorrangig):** Die Seite nutzt jetzt eine wärmere „Quiet-Luxury"-Palette. Maßgeblich sind diese Werte (zentral in `src/styles/global.css` + `tailwind.config.mjs`):
> - **Navy** (Überschriften, Logo-SK, `navy.apobank`): `#10243d` (Deep Navy) — ersetzt `#003d6b`.
> - **Basis / Weiß-Flächen:** `#fafaf9` (stone-50) — ersetzt reines `#ffffff`.
> - **Wechsel-Band (grau):** `#f5f5f4` (stone-100) — ersetzt das kühle `#f5f5f7`.
> - **Text:** primär `#1c1917`, sekundär `#57534e` (warm).
> - **Akzent:** weiterhin Amber `#D97706` (Gold zurückgestellt — Weiß-auf-Gold scheitert an WCAG).
> Ältere Hex-Angaben weiter unten (`#003d6b`, kühles `#f5f5f7`, reines Weiß) sind dadurch überholt.

Projekt-Kontext: Landing Page für urologische Praxis in Wolfratshausen (Kasse und Privat).

**Primäre Zielgruppe:** Zahlungskräftige, anspruchsvolle Patienten aus dem
Münchner Süden (Grünwald, Pullach, Starnberg, Bad Tölz, Wolfratshausen).
"Old Money" — diskret, zurückhaltend, expertise-orientiert. Nicht "New Money"
oder Tech-Premium.

**Sekundäre Zielgruppe:** GKV-Standardpatienten — werden willkommen geheißen
und gleichwertig behandelt, aber nicht primär adressiert. Die Tonalität bleibt
auf Privat-Niveau; GKV wird explizit nur dort genannt, wo es relevant ist
(Hero-Eyebrow "Kasse & Privat", PatientSelector, FAQ). Niemals so verstecken,
dass GKV-Patienten denken "ich bin nicht gemeint" — aber auch keine separaten
GKV-Botschaften, die die Premium-Wirkung verwässern.

**Reihenfolge der Versicherungsarten:** Wenn beide Versicherungsarten in einer
Phrase erscheinen, **immer in der Reihenfolge "Kasse" → "Privat"** ("Kasse &
Privat", "gesetzlich und privatärztlich versichert", "Kassen- und
Privatpatienten"). Diese Reihenfolge signalisiert Inklusion — Privat als
Zusatz, nicht als Default. Reine Privat-Sektionen (Premium-Concierge-Pitch,
Privatpatienten-Sprechstunde) bleiben Privat-formuliert; die Reihenfolge-Regel
betrifft nur die Praxis-Positionierung als Ganzes (Heros, Footer-Trust-Strip,
PatientSelector-Intro, FAQ).

Zwei Frauen-fokussierte Schwerpunkte: **Urologin auch für Frauen** und
**EMSELLA-Beckenbodentherapie**. Beides sind klare Differentiatoren gegenüber
dem lokalen Wettbewerber Urologie Oberland (zwei männliche Urologen,
allgemeinurologische Gemeinschaftspraxis ohne EMSELLA).

Aktive Variante: **D** ("Klinisch Klar + Bild"). Andere Varianten (A/B/C) bleiben
zum Vergleich bestehen, werden aber nicht aktiv weiterentwickelt.

---

## Komponenten: TileGrid vs. CheckList (Stand 2026-05-27)

> **Grundregel — erst Komponente prüfen, dann bauen:** Vor neuem Inline-Markup
> immer prüfen, ob in [`src/components/`](./src/components/) bereits eine
> passende wiederverwendbare Komponente existiert, und diese **nach Möglichkeit
> verwenden** statt Markup zu duplizieren. Verfügbar u. a.: `SectionHeading`,
> `TileGrid`, `CheckList` sowie die Web-Components `<top-bar>`, `<site-footer>`,
> `<primary-cta-button>`. Gibt es keine passende Komponente, aber ein
> wiederkehrendes Muster, dieses als neue Komponente extrahieren (mit
> Doc-Kommentar + Beispielaufruf) statt es mehrfach inline zu pflegen.

Aufzählungen und Kachel-Raster laufen über zwei wiederverwendbare Komponenten.
**Maßgeblich für die Wahl sind die Entscheidungs-Doku-Kommentare in
[`src/components/TileGrid.astro`](./src/components/TileGrid.astro) und
[`src/components/CheckList.astro`](./src/components/CheckList.astro)** — kurz:

- **CheckList** — der Block wird als **Aufzählung/Liste** gelesen (Indikationen,
  Verfahren, Erkrankungen, Kontraindikationen, Vorbereitungs-Punkte): nur
  Begriff oder Begriff + kurzer Zusatz. Icon: `fa-check` für positive Listen,
  `icon="fas fa-ban"` für **Kontraindikationen/Ausschlüsse** (ein Häkchen daneben
  läse sich falsch).
- **TileGrid** — überfliegbare **Karten-Übersicht** mit Beschreibungs-Mehrwert
  (Angebote, Features, Pakete). `variant="cards"` (Default) überall;
  `variant="panel"` nur für ein dichtes Schaufenster-Raster vieler kurzer,
  gleichförmiger Einträge (aktuell nur Startseite „Leistungsangebot").

**Aktuelle Verwendung (auditiert):**

| Seite | Abschnitt | Komponente |
|---|---|---|
| index | Unser Leistungsangebot | TileGrid · **panel** |
| index | Häufige Beschwerden | TileGrid · cards |
| ambulantes-operieren | Eingriffe | **CheckList** |
| ambulantes-operieren | Vorteile ambulanter OPs | TileGrid · cards |
| stationaere-eingriffe | Operatives Spektrum | TileGrid · cards |
| emsella | Vorteile auf einen Blick | TileGrid · cards |
| psychosomatik | Warum … wichtig | TileGrid · cards |
| vorsorge | erweiterte Vorsorge (Pakete) | TileGrid · cards + `badge` |
| vorsorge | Gesetzliche Krebsvorsorge | CheckList |
| therapie-der-blase-mit-botox | Anwendungsgebiete | CheckList |
| diagnostik | Labor / Ultraschall / Endoskopie / Röntgen | CheckList ×4 |
| akupunktur | Beschwerdebilder | CheckList |
| fuer-experten | 8 Abschnitte (Kontraindikationen mit `fa-ban`) | CheckList ×8 |

**Bewusst NICHT auf diese Komponenten umgestellt** (passen nicht): leistungsangebot
(Kacheln mit Keyword-Tags), emsella (Statistik-/Download-/Bild-Kacheln),
psychosomatik (Kategorie + Unterlisten je Kachel).

---

## Praxis-Stammdaten (kanonisch)

Diese Werte sind die **einzige Wahrheit**. Bei Änderung an *einer* Stelle
müssen alle Vorkommen synchron aktualisiert werden — am besten zentral
(Footer + Subpage-Hero + Termin-Seite + JSON-LD).

**Bezeichnung:** Urologische Praxis Dr. med. Sandra Kurbin
*(niemals "Privatpraxis" — die Praxis versorgt Kasse und Privat.
Das Wort "Privatpraxis" ist als Eigenpositionierung **verboten**.)*

**Adresse:** Moosbauerweg 5 · 82515 Wolfratshausen
**Telefon:** 08171 999 499 · `tel:+498171999499`
**E-Mail:** urologie@kurbin.de

**Sprechzeiten** (durchgehend, keine Mittagspause):

| Tag | Sprechzeit |
|---|---|
| Montag | 8:00 – 14:00 |
| Dienstag | 8:00 – 15:00 |
| Mittwoch | 8:00 – 14:00 |
| Donnerstag | 8:00 – 14:00 |
| Freitag | *Nach Vereinbarung* |

Freitag wird in gedämpftem Grau dargestellt — semantisch unterschieden
von einer regulären Uhrzeit. Kein Italic, da das eine optische Höhen-Asymmetrie
zu den Numeric-Zeilen erzeugt (vgl. Notiz 25.05.2026).

**Notfallsprechstunde:**
- Mo – Do: 9:00 – 10:00 Uhr
- Dienstag zusätzlich: 14:00 – 15:00 Uhr

**Standort der Praxis:** Sprechstunde und Behandlung ausschließlich in
Wolfratshausen. Klinikum Starnberg ist **kein Praxis-/Sprechstunden-Standort**
— dort *operiert* lediglich Dr. Dudek (siehe Dudek-Regeln am Dokumentende).

---

## Buttons & CTAs

- **Hierarchie:** Primärer Conversion-CTA (orange Primary) **links**, sekundäre
  Aktion (Outline / Glass) **rechts**. Gilt für alle Button-Paare.
- **Beschriftung Termin:** "Termin vereinbaren" überall. Ausnahmen:
  - EMSELLA-Teaser: "Beratungstermin" (semantisch eigener Termintyp)
  - Mobile Sticky: "Termin" (Platz)
- **Beschriftung Telefon:**
  - Desktop: Telefonnummer sichtbar ("08171 999 499")
  - Mobile: "Jetzt Anrufen" (Tel-Link)
- **Button-System:** `<Btn>` für alles. `outline` für Sekundär hell, `glass` für
  Sekundär auf dunkel. Niemals `apple-cta` oder Black-Variants in neuen Stellen.

### Button-Sizing (verbindlich)

| Wo | Variante | Padding | Font-Size | Font-Weight |
|---|---|---|---|---|
| Nav-CTA | `<Btn small>` / `.nav-cta` | `10×18` | `0.8125rem` | `700` |
| Hero / Section-CTA / Closer | `<Btn>` / `.btn` | `13×26` | `0.9375rem` | `700` |

**Strikt einhalten** — verschiedene Subpages hatten zwischenzeitlich `7×16` /
`weight 600` im Nav-CTA, was 24.05.2026 vereinheitlicht wurde. Diese
zwei Größen sind das gesamte Button-System; keine Off-Werte erfinden.

### Mobile-Sticky-Bar
Eigener Button-Stil (Grid 1fr-1fr, padding `10px 0`, font `0.8125rem`).
Das ist der einzige Ort, an dem das Termin-Label auf "Termin" gekürzt werden
darf (Platzmangel).

## Typografie

- **Keine Punkte hinter Headlines.** Apple-Style passt nicht zu Old-Money-Code.
  Deutsche Grammatik-Konvention: Überschriften ohne Schlusspunkt.
- Mittelpunkt `·` für visuelle Trennung von Phrasen ("Schmerzfrei · 28 Minuten").
- H1 nur einmal pro Seite. H2 für Section-Titel, H3 für Card/Block-Titel.
- Cormorant Garamond Italic nur sehr sparsam (Werte-Nummerierung 01–04). Sonst
  bleibt es bei Apple-Sans (SF Pro Display).

### Zweizeilige Section-Headlines

H2-Section-Headlines dürfen optional zweizeilig sein, mit semantischer Split-Logik:

- **Zeile 1** in `var(--navy)`: das *Was* (Subjekt / Hauptbegriff)
- **Zeile 2** via `<br/>` + `<span style="color: var(--g600)">` in Grau:
  der *erläuternde Aspekt / die Verdichtung*

```jsx
<h2 className="apple-h2">
  Operative Urologie<br/>
  <span style={{color:'#6e6e73'}}>Unser Partner</span>
</h2>
```

Etablierte Beispiele auf der Landing Page:
- "Ihr Leistungsspektrum / Alles aus einer Hand"
- "Operative Urologie / Unser Partner"
- "Was uns Patienten / zurückkommen lässt"
- "Zentral gelegen / Gut erreichbar"

**Wann anwenden:**
- Section-Titel hat einen Untertitel-Charakter / kann sinnvoll geteilt werden
- Beide Teile sind ≤ 4 Wörter und stehen auf eigenen Zeilen lesbar

**Nicht erzwingen:** Wo nur ein knapper Titel sinnvoll ist
("Anwendungsbereiche", "Sprechzeiten", "FAQ"), einzeilig bleiben. Pattern ist
ein Werkzeug, keine Pflicht.

### Section-Headline-Ausrichtung

Zwei zulässige Layouts — strikt davon abhängig, was unter der Headline kommt:

| Pattern | Ausrichtung | Verwendung |
|---|---|---|
| **A · Zentriert** (`.head-c`) | `text-align: center` | Headlines, die ein Grid/Karten-Layout, eine Tabelle oder mittig-zentrierten Content einleiten |
| **B · Linksbündig im 2-Spalter** | default (`text-align: left`) | Headlines im Text+Bild-Zweispalter — sie sitzen funktional neben einem Bild und folgen dem Lese-Fluss der Text-Spalte |

**Pattern A ist der Default** für Section-Starter (Leistungen, Häufige
Beschwerden, Testimonials, Spezialgebiete, EMSELLA-Detail, Für wen wir da
sind, Zentral gelegen, Privatpatienten-Concierge etc.).

**Pattern B nur** wenn die Headline integraler Teil eines 2-Spalters mit
Bild ist (Philosophie + Foto, Operative Urologie + Dudek-Card,
Sprechzeiten + Standort-Karte).

**Verboten: Pattern C — Split-Layout** (Titel links, Sub rechts mit
`.section-header` + `.section-header-sub`). Erzeugt eine dritte
Inkonsistenz-Stimme und wurde 24.05.2026 für alle Live-Vorkommen
("Unser Leistungsangebot", "Spezialgebiete") auf Pattern A umgestellt.

## Sprache & Anrede

- **Anrede: "Sie"** (förmlich). Niemals Duzen. Patriziärer Code, nicht
  Wellness-Studio-Code.
- **Generisches Maskulin als Default.** "Patienten" steht für alle Geschlechter
  (keine Doppelpunkte, Sternchen, Binnen-I). Old-Money-Zielgruppe liest
  Gendersprache häufig als politische Positionierung — die Praxis bleibt
  bewusst neutral. Beispiele:
  - ✓ "Diskretion und Zeit für unsere Patienten"
  - ✓ "Stimmen unserer Patienten"
  - ✗ "Patient:innen" / "Patient*innen" / "PatientInnen"
- **Weibliche Form nur wo inhaltlich tragend.** Drei zulässige Ausnahmen:
  - Die Berufsbezeichnung **"Urologin"** für Dr. Kurbin (gendersensibel,
    Differentiator gegen männlich besetzte Konkurrenz)
  - In der Sektion **"Urologin auch für Frauen"** wird "Patientinnen" explizit
    adressiert, weil die Botschaft *gezielt* Frauen anspricht
  - In Testimonial-Zitaten, wenn die Quelle eine weibliche Form gewählt hat
    ("Patientin, Bad Tölz")
- **Versicherungsarten — Reihenfolge "Kasse" → "Privat"** (siehe Zielgruppen-
  Block am Dokumentanfang). Gilt für Heros, Trust-Strip, PatientSelector,
  FAQ. Reine Privat-Sektionen (Concierge-Pitch, Privatpatienten-Sprechstunde)
  bleiben Privat-formuliert.
- **Kein Imperativ-Marketing.** "Jetzt buchen!" / "Sichern Sie sich…" / "Nur
  heute!" gibt es nicht. Konkretes ("08171 999 499") schlägt Aufforderung
  ("Jetzt anrufen!") — siehe Buttons-Sektion.
- **Keine Adjektiv-Inflation.** "Modern", "innovativ", "revolutionär",
  "ganzheitlich" sind Werbung, keine Information. Belegen, nicht behaupten.
- **Keine Anglizismen ohne Not.** "Termin" statt "Appointment", "Beratung"
  statt "Consultation". Ausnahmen für Eigennamen (EMSELLA®, GOÄ) und
  etablierte Fachbegriffe.

## Icons

**Grundregel: sparsam einsetzen, nur bei Mehrwert.** Jedes Icon muss vor
Aufnahme die folgende Prüfung bestehen — erfüllt es **keinen** der Punkte,
fliegt es raus:

1. **UI-Affordance** — das Icon signalisiert eine Interaktions-Möglichkeit,
   die der Text allein nicht kommuniziert. Beispiele:
   - Hamburger-Menü (`fa-bars`/`fa-xmark`) — ohne Icon kein Open/Close-Signal
   - Pfeile (`fa-arrow-right`/`-left`) — Richtungs-Affordance
   - Loading-Spinner (`fa-spinner fa-spin`) — Process-State

2. **Funktionaler Hinweis** — das Icon kommuniziert eine technische Eigenschaft,
   die der Label nicht offensichtlich macht:
   - `fa-phone` neben Tel-Link — macht klar "wird zum Wählen geöffnet"
   - `fa-envelope` neben Mail-Link — macht klar "E-Mail-Schema"
   - `fa-file-pdf` neben Downloads — Dateityp-Information
   - `fa-map-marker-alt` neben Adresse — Standort-Affordance

3. **Status-/Wert-Marker** — das Icon übermittelt einen semantischen Marker,
   der textuell aufwändiger wäre:
   - `fa-check` in Feature-Listen — "ist enthalten"
   - Sterne in Testimonials — Rating-Visualisierung
   - Chevron in FAQ-Toggles — Expand/Collapse-State

4. **Visuelle Differenzierung gleichwertiger Optionen** — zwei oder mehr
   Choice-Cards, bei denen das Icon das Scannen erleichtert
   (z. B. "Bestandspatient" vs. "Neupatient" auf der Termin-Seite).

**Verboten** (zusätzlich zur Generic-Medical-Tropes-Liste unten):

- **Dekoration neben klaren Labels.** Ein Icon, das nur das wiederholt, was die
  Headline oder ein `<strong>`-Lead bereits sagt, ist Rauschen. „Verantwortlich“
  + `fa-user-shield`, „Stand:“ + `fa-circle-info`, EMSELLA-Pill + `fa-person-rays`
  — alle drei haben das Label dabei, das Icon trommelt nur mit.
- **Icons als Eyebrow-Schmuck.** Eyebrow-Pills sind schon visuell
  hervorgehoben (Hintergrund, Border, Versal-Typo). Ein Icon doppelt das.
- **Hint-Box-Icons.** Hint-Boxen tragen ihre „Box-ness“ über Layout (Border,
  Hintergrund, Margins). Ein zusätzliches Leading-Icon vor `<strong>`-Lead
  ist redundant. Gilt besonders auf YMYL-Seiten (Datenschutz, Termin) — die
  sollen **gelesen** werden, nicht gescannt.
- **Generic Medical Tropes** in Content-Tiles: `fa-microscope`, `fa-syringe`,
  `fa-yin-yang`, `fa-stethoscope`, `fa-pills`, `fa-heartbeat`, `fa-user-md`,
  `fa-notes-medical`. Das sind FontAwesome-Kliches, keine Information.

- **Default in Content-Tiles: keine Icons.** Stattdessen Akzentlinie oben
  (36px, Hover 64px, Farbe `--p`). Gilt für: Services, Privatpatienten-Cards,
  Häufige Beschwerden, Zentral-gelegen-Tiles.

## Section-Backgrounds

Alternierend weiß / `--g50` grau für lesbaren Scroll-Rhythmus. EMSELLA-Teaser
ist die einzige Navy-Vollfläche (bewusster Akzent). Online-Termin-CTA am Ende
nutzt Navy-Gradient.

`--ps` (helles Medical-Blau) ist semantisch reserviert für **Hinweis-Boxen**
(eGK-Notiz, Phone-Hinweis, Sprechstunden-Box). Niemals als Section-Background.

**Implementierung:** Sections lesen `var(--section-bg, fallback)`. Der Wert
wird zentral per `main > *:nth-child(odd|even)` gesetzt — Sections haben
keine hartcodierten Backgrounds. Vorteil: beim Hinzufügen, Löschen oder
Umsortieren von Sections passt der Rhythmus sich automatisch an. Gilt auch
durch Custom Elements (`<subpage-hero>`, `<accent-tiles>`) hindurch, da
diese `display:contents` nutzen.

Ausnahmen mit eigenem Background (EMSELLA-Teaser Navy, Final-CTA
Navy-Gradient) brechen den Rhythmus bewusst und überschreiben
`--section-bg` per direkter `background`-Deklaration.

## Layout-Rhythmus

- Bilder + Text alternieren links/rechts (editorialer Magazin-Rhythmus).
- Praxisbilder kommen aus `assets/` (echte Originale, keine FontAwesome-Placeholder).
- Bildverhältnis 4:3, `border-radius:16px`, weicher Schatten.

## Card / Tile / Box-Padding

Cards, Tiles und Info-Boxen sollen **knapp** geschnitten sein — Old-Money-Code
ist effizient, nicht aufgeblasen. Großzügige Card-Paddings (30 px+) wirken
schnell Web-2.0-SaaS.

**Drei einheitliche Werte** (vertikal × horizontal):

| Größe        | Padding   | Typische Verwendung                              |
|--------------|-----------|--------------------------------------------------|
| **Small**    | `14 × 16` | Stat-Zeilen, Sprechzeit-Eintrag, Pills           |
| **Medium**   | `20 × 22` | Tiles, Service-Cards, Anfahrts-Cards             |
| **Large**    | `24 × 28` | Testimonials, Hint-Boxen, CTA-Closer, Premium-Cards |

Diese drei Werte sind **verbindlich** — keine Ein-Zoff-Paddings wie `22×26`,
`18×16×14` etc. Wenn eine Card eine eigene Größe will, ist die nächstkleinere
Klasse die richtige.

Faustregel: **lieber Small als Medium, lieber Medium als Large.** Inhalt darf
an die innere Card-Kante atmen — der Schatten/Border macht den Container,
nicht das Padding.

Ausnahmen: Hero-Karten und der EMSELLA-Navy-Teaser dürfen mehr Padding haben,
da sie als visuelle Schwerpunkte funktionieren sollen.

## Section-Padding (vertikal)

Sections sind in der Höhe knapp gehalten — der Old-Money-Code ist **dichter
Rhythmus, weniger Atemraum**, nicht Web-2.0-SaaS-Großzügigkeit.

| Section-Typ | clamp(min, vw, max) | Stand |
|---|---|---|
| **Subpage Hero** | `clamp(28px, 4vw, 56px)` top / `clamp(32px, 5vw, 56px)` bottom | Subpage Template, Termin, Datenschutz |
| **Subpage Content** (lead/alt/faq/cta-closer) | `clamp(40px, 6vw, 72px)` | überall in Subpages |
| **Landing-Page-Sections** | `clamp(56px, 8vw, 96px)` (max 96, NICHT 120) | Variant D inline |
| **Landing-Page-Variant-D-inline** | `clamp(40px, 5vw, 72px)` | spezifische Sections in D |

**Nicht** verwenden: max-Padding > 96px (Subpages) bzw. > 120px (Landing).
Die Trim am 24.05.2026 hat Subpages von 96 auf 72 reduziert und die
Subpage-Heros von 80 auf 56 — weil die Nav (72px sticky) plus generöses
Hero-Top zu großen Lücken zwischen Nav-Text und Hero-Eyebrow führte.

Hero-Backgrounds bleiben **weiß** — kein Grau-Hero. Old-Money-Code gibt dem
Page-Entry maximale Autorität, nicht minimale.

## Content-Prinzipien

- **Keine redundanten Sektionen.** Wenn Information schon woanders steht: nicht
  wiederholen. Wenn etwas dreimal gesagt wird, gewinnt die prägnanteste Stelle.
- **Beleg statt Marketing.** Lieber Zahlen, echte Google-Bewertungen,
  Vorher/Nachher-Daten als Adjektive ("revolutionär", "modern", "innovativ").
- **Konkretes statt Imperative.** Telefonnummer zeigen statt "Jetzt anrufen!"
  schreien. Visitenkartensprache schlägt Werbesprache.

## SEO

Primär-Keywords: **"Urologie Wolfratshausen"**, **"Urologe Wolfratshausen"**.
Lokale Entitäten regelmäßig nennen: Wolfratshausen, Geretsried, Bad Tölz,
Starnberg, Penzberg, Holzkirchen, Münchner Süden, Kreisklinik Wolfratshausen.

`<head>` enthält:
- Title mit "Urologie Wolfratshausen"
- Meta description mit Keywords + Telefon
- Open Graph
- JSON-LD MedicalBusiness Schema (Adresse, Öffnungszeiten, areaServed)

Alt-Tags der Bilder beinhalten Standort ("…in Wolfratshausen").

## Dr. Dudek

Bleibt als **eigene Sektion** ("Operative Urologie · Mittwochs bei uns"). Dudek ist
Chefarzt Klinikum Starnberg UND Angestellter mit Mittwoch-Sprechstunde in der
Praxis Wolfratshausen. Diese Doppelfunktion rechtfertigt prominente Platzierung.

**Wichtig — strikt einhalten in allen Seiten und Texten (präzisiert 31.05.2026):**
- Die Praxis hat **nur einen Sprechstunden-/Behandlungs-Standort**:
  Wolfratshausen. Alle Sprechstunden, Beratungen und Behandlungen finden
  ausschließlich in Wolfratshausen statt.
- **Dr. Dudek operiert am Klinikum Starnberg** — ambulante und stationäre
  Eingriffe, als Chefarzt. Das **darf** kommuniziert werden; auch dass
  operative/stationäre Eingriffe dort stattfinden, ist eine zulässige
  Tatsachenaussage über seine OP-Tätigkeit.
- **Aber: In Starnberg gibt es keine Sprechstunde der Praxis.** Dudek behandelt
  dort **keine Kassenpatienten im Rahmen einer Praxis-Sprechstunde**. Starnberg
  ist sein **OP-Ort**, kein Sprechstunden-/Beratungsort der Praxis —
  berufsrechtlich getrennt von seiner Tätigkeit in unserer Praxis.
- Seine Funktion in der Praxis = Mittwochs-Sprechstunde in Wolfratshausen für
  operative urologische **Beratung, Voruntersuchung und Nachsorge**, sowie für
  Patienten, die einen männlichen Urologen wünschen.
- **Erlaubt:** *"Dr. Dudek, Chefarzt am Klinikum Starnberg"*,
  *"operative/stationäre Eingriffe am Klinikum Starnberg"* als Beschreibung der
  OP-Tätigkeit, Chefarzt-Titel als biographische Qualifikation.
- **Nicht erlaubt:** Starnberg als zweiten **Praxis-/Sprechstunden-Standort**
  (*"Unsere Praxisstandorte: Wolfratshausen + Starnberg"*, *"Sprechstunde in
  Starnberg"*); suggerieren, Praxis-/Kassenpatienten würden dort **beraten oder
  in einer Sprechstunde behandelt** (statt operiert).
- Notfall-/Klinik-Hinweise (Bereitschaft, Klinikadresse) allgemein halten,
  **nicht** an eine Praxis-Sprechstunde in Starnberg knüpfen.

**Standorte-Sektion (auf der Landing Page):** zeigt nur Praxis Wolfratshausen.
Klinikum Starnberg taucht hier weder als zweite Adress-Karte noch als zweiter
Anfahrts-Link auf — die Landing Page kommuniziert die Praxis als
Ein-Standort-Betrieb.

**Footer-Anfahrt-Block:** Hier sind **beide** Anfahrtsziele erlaubt — Praxis
Wolfratshausen *und* Klinikum Starnberg. Begründung: die EMSELLA-/Anfahrts-
Unterlagen, die im Footer verlinkt sind, beschreiben explizit operative Wege
zum Klinikum Starnberg (wo Dr. Dudek als Chefarzt tätig ist und Praxispatienten
für stationäre Eingriffe hingewiesen werden). Der Footer dient als
Service-Verzeichnis, nicht als Standort-Aussage. Der semantische Unterschied:
in Hero/Anfahrts-Sektion = "wo ist meine Praxis" (nur Wolfratshausen); im
Footer unter "Anfahrt" = "welche Orte muss ich als Patient ggf. ansteuern"
(beide).

## EMSELLA — Zwei-Sektionen-Logik

- **EMSELLA Teaser** (Navy-Vollfläche, Hochpunkt der Seite): Pitch.
- **EMSELLA Detail** ("Wirkung & Anwendung"): Beleg (Vorher/Nachher,
  Detail-Stats). Kein Marketing-Wording mehr, keine CTA — die kommt im Navy
  Final-CTA am Seitenende.

Beide Sektionen nicht redundant — sie spielen unterschiedliche Rollen.

## Apple-Style Glass

Frosted-Glass-Flächen (Nav, Mobile-CTA-Bar, Drawer, Hero-Cards) nutzen ein
einheitliches Rezept. Werte zentral in `:root`:

```css
--glass-bg:        rgba(255,255,255,0.82);   /* idle, durchsichtiger */
--glass-bg-strong: rgba(255,255,255,0.96);   /* scrolled / drawer    */
--glass-blur:      saturate(200%) blur(30px);
```

Anwendung:
```css
.surface {
  background: var(--glass-bg);
  backdrop-filter: var(--glass-blur);
  -webkit-backdrop-filter: var(--glass-blur);
}
```

**Nicht** hartcodieren — keine `rgba(255,255,255,0.72)` oder
`saturate(180%) blur(20px)` mehr in neuem Code. Die Werte entsprechen dem
aktuellen macOS Sequoia / iOS 18 Toolbar-Look.

Die Variablen sind in `colors_and_type.css` und in jedem HTML-Template
(`Landing Page Redesign.html`, `Subpage Template.html`,
`Terminvereinbarung.html`) gespiegelt — sie müssen synchron bleiben.

## Was NICHT tun

- Keine Section-Längen kürzen, um "Landing Page-konformer" zu sein. Medizin =
  YMYL, längere Seiten ranken besser bei lokalen Keywords.
- Keine Hover-Animationen, die nach Web-2.0-Bootstrap aussehen
  (Hover-Lift mit Shadow + transform:translateY ist ok, nicht mehr).
- Keine Gradients als Section-Backgrounds außer dem finalen Navy-CTA.
- Keine Emojis. Niemals.

## Logo

- **Default-Variante:** `assets/logo-muted-navy.svg` (Stufe 1c).
  SK in Site-Navy `#10243d` (Warm-Update, war `#003d6b`), Wortmarke in Site-Amber `#D97706`, Pastell-Swoosh
  in passender Navy-Tönung `#8CA8BD`. Begründung siehe Logo-Vergleich.html:
  maximaler Old-Money-Code bei höchster Wiedererkennung zum Original.
- **Footer-Variante (auf Navy-Hintergrund):** `assets/logo-light-tight.svg`
  (ohne Swoosh, weiße Schrift, getightetes Spacing).
- **Höhen:** Nav 72px (Logo 44px) · Footer 34px · niemals kleiner als 28px
  (Lesbarkeit der Cormorant-Wortmarke).
- **SK als Träger des Weiblichkeits-Signals.** Die kalligrafischen
  Schwünge im SK-Monogramm sind die strategische Differenzierung gegenüber
  der männlich besetzten Konkurrenz. Niemals durch eine reine Sans-Wortmarke
  ersetzen, ohne die Weiblichkeits-Codierung an anderer Stelle zu
  kompensieren.
- **Tweak-Optionen** (4 strategisch relevante): `original` (Native),
  `original-muted` (Stufe 1 — gedeckt), `muted-navy` (Stufe 1c · Default),
  `navy-sk` (Stufe 2c · ohne Swoosh). Andere SVGs in `assets/` sind Archiv.

## Footer

Drei Spalten, **alle top-aligned** (`items-start`):

1. **Brand + Kontakt:** Logo (`logo-light-tight.svg`, 34px) + Adresse +
   Telefon (mit KI-Telefon-Hinweis) + E-Mail. **Kein** "Anfahrt &
   Routenplaner"-Link mehr (redundant zur Spalte 3).
2. **Sprechzeiten:** `<praxis-sprechzeiten light>` (= 2-spaltige Tabelle
   Tag/Sprechzeit + Notfallsprechstunde-Block + "Außerhalb der Sprechzeiten
   für Privatpatienten nach Vereinbarung"). Component holt Daten aus
   `practice-data.js`.
3. **Unterlagen + Anfahrt** (zwei Sub-Sektionen):
   - **Unterlagen EMSELLA®** (Icon: `fa-file-pdf`): Broschüre Frauen,
     Broschüre Männer, Kurzinfo Frauen, Kurzinfo Patienten, "Bin ich
     geeignet?"
   - **Anfahrt** (Icon: `fa-map-marker-alt`): Praxis Wolfratshausen,
     Klinikum Starnberg (beide laut Footer-Anfahrts-Lockerung erlaubt —
     siehe Dudek-Regeln).

**Sub-Sektion-Titel:** 11px Versal Weight 700 Letter-Spacing 0.07em.
**Section-Spacing zwischen Sub-Sektionen:** 22px.

**Quelle der Wahrheit:** `site-footer.js` (Mockup-Web-Component) und
`handover_2026-05-24/astro_components/Footer.astro` (Astro-Produktion).

## Praxis-Daten & geteilte Komponenten

Stammdaten und wiederkehrende UI-Blöcke werden **zentral** definiert. Drei
Ebenen, in dieser Reihenfolge zu laden:

```html
<script src="practice-data.js"></script>       <!-- 1. Daten  -->
<script src="sprechzeiten.js"></script>        <!-- 2. UI-Component -->
<script src="site-footer.js"></script>         <!-- 3. Konsument -->
```

### 1. `practice-data.js` — Single Source of Truth
Exponiert `window.PRACTICE_DATA` mit:
- `sprechzeiten[]` (Tag + open/close + optional `note`)
- `notfall` (Title + rows-Array)
- `privatNote` (String)
- `contact` (phone, tel, email, address)
- `slotsForStatus` (für Live-"Jetzt geöffnet"-Indikator)
- `formatted()` (render-ready Array für UI)

Bei Änderung von Sprechzeiten / Telefon / Adresse: **NUR HIER editieren** —
alle Konsumenten aktualisieren sich automatisch.

### 2. `<praxis-sprechzeiten>` — Web Component
Reusable Sprechzeiten-Rendering. Liest aus `PRACTICE_DATA`. Funktioniert in
HTML, JSX (React verarbeitet Custom Elements direkt) und Astro.

```html
<praxis-sprechzeiten></praxis-sprechzeiten>                              <!-- full -->
<praxis-sprechzeiten light></praxis-sprechzeiten>                        <!-- für Navy-Footer -->
<praxis-sprechzeiten variant="compact"></praxis-sprechzeiten>            <!-- 2-Col-Grid -->
<praxis-sprechzeiten no-notfall="" no-note=""></praxis-sprechzeiten>     <!-- nur Tabelle -->
```

Attribute (JSX braucht explizite leere String-Werte: `no-notfall=""`):
- `variant` — `"full"` (default) oder `"compact"`
- `light` — helle Schrift auf dunklem Hintergrund
- `no-notfall` — Notfallsprechstunde-Block ausblenden
- `no-note` — Privat-Note ausblenden

**Inline-Sprechzeiten-Tabellen sind verboten.** Wenn ein neuer Kontext
Sprechzeiten braucht: `<praxis-sprechzeiten>` einsetzen, nicht eigene
Tabelle bauen.

### 3. `<site-footer>` — Web Component
Renders kompletter Footer. Konsumiert `<praxis-sprechzeiten>` intern.
Quellen: siehe Footer-Section oben.

### Migrations-Pfad nach Astro
In Astro-Produktion wird daraus:
- `practice-data.ts` (TypeScript-Konstante, exportiert)
- `Sprechzeiten.astro` (importiert practice-data)
- `Footer.astro` (importiert Sprechzeiten + practice-data)

Pattern bleibt identisch: eine Datenquelle, mehrere Konsumenten.

## Tech

- Inline-React + Babel (pinned Versions, kein Build-Step im Mockup).
- Astro-Site läuft separat — siehe `design_handoff_astro_site/`.
  Layout-Anpassungen aus dem Mockup müssen in Astro-Components migriert werden.
- Bilder im Mockup unoptimiert; Astro `<Image>` macht Optimierung beim Build.

## Verifikation bei neuen Seiten

Wenn eine **neue HTML-Seite** zum Live-Set hinzukommt (z. B. eine weitere
Subpage, eine Landingpage-Variante oder eine Patienten-Info-Seite), gilt
zusätzlich zum normalen `done` + `fork_verifier_agent`-Lauf folgender
verpflichtender Validierungsschritt:

**Vor dem Abschluss** (also bevor du sagst "fertig") rufe
`fork_verifier_agent` mit einer Directed-Task auf, die den vollständigen
Design-System-Audit gegen die neue Seite ausführt:

```
fork_verifier_agent({
  task: "Vollständige Design-System-Validierung von <Neue Seite>.html
         gegen die Regeln in Design Validation Prompt.md.
         Erzeuge eine Tabelle nach dem Schema dort,
         pflege die Befunde als neuen Block in
         Design Validation Report.md ein
         (Datum, geprüfte Datei, Findings)."
})
```

Der Verifier muss alle 11 Regelkategorien aus
`Design Validation Prompt.md` prüfen:

1. **Buttons & CTAs** — kein `apple-cta`, keine Black-Variants,
   `<Btn>`-System, Termin-/Phone-Labels korrekt
2. **Typografie** — keine Headline-Punkte, eine sichtbare H1,
   Cormorant sparsam, zweizeilige Headlines mit Split-Logik
3. **Icons** — keine Generic Medical Tropes
   (`fa-microscope`/`-syringe`/`-yin-yang`/`-stethoscope`/`-flask`),
   Default: Akzentlinie statt Icon in Tiles
4. **Section-Backgrounds** — `var(--section-bg, fallback)` durchgängig,
   alternierender `nth-of-type`-Rhythmus, `--ps` nie als Section-BG
5. **Cards & Paddings** — strikt 14×16 / 20×22 / 24×28, keine Off-Werte
6. **Apple-Glass** — Variablen statt hartcodierter `rgba(255,255,255,…)`
7. **Content & Tonalität** — keine Redundanz, keine Marketing-Adjektive,
   keine Emojis
8. **SEO** — Title mit "Wolfratshausen", Meta-Description + Telefon,
   vollständiges Open Graph (`og:title`/`description`/`type`/`locale`/
   `image`/`url`), Alt-Tags mit Standort
9. **Dr. Dudek / Standorte** — Wolfratshausen ist einziger Praxis-/
   Sprechstunden-Standort; Starnberg darf als **Dudeks OP-Ort** und
   biographisch genannt werden (auch „stationäre Eingriffe am Klinikum
   Starnberg"), **nicht** als Sprechstunden-/Behandlungsort der Praxis
10. **EMSELLA-Logik** — falls EMSELLA vorkommt: Teaser=Pitch, Detail=Beleg,
    keine Redundanz
11. **Tech** — pinned React + Integrity-Hashes, kein `scrollIntoView`,
    saubere Web-Component-Einbindung

**Output-Anforderung:** Verifier liefert die Tabelle direkt im Verdict
und schreibt parallel den Befund-Block in `Design Validation Report.md`
(Append, mit Datum und Seitenname als Überschrift).

**Severity-Schwelle:** Bei **✗-Fails** muss der Verifier `needs_work`
verdict liefern, damit die Issues vor dem Abschluss behoben werden.
**⚠-Warns** dürfen `done` zurückgeben, müssen aber explizit im Verdict
genannt werden.

**Geltungsbereich:** Live-Dateien im Projekt-Root.
`handover/`, `design_handoff_*/`, `preview/`, `src/`, `ui_kits/` sind
Archiv und werden nicht geprüft.
