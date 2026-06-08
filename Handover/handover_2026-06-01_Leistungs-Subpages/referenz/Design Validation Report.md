# Design Validation Report

Stand: 24. Mai 2026 · Geprüft gegen `CLAUDE.md` · Live-Dateien (ohne `handover/`,
`design_handoff_*/`, `preview/`, `src/`, `ui_kits/`)

---

## A · Übersichts-Tabelle

| Kategorie | Landing | Subpage Tpl. | Termin | Datenschutz | Hinweis |
|---|:---:|:---:|:---:|:---:|---|
| **1.1** Kein `apple-cta` | ✓ | ✓ | ✓ | ✓ | Bereinigt 24.05. |
| **1.2** Keine Black-Variant | ✓ | ✓ | ✓ | ✓ | Bereinigt 24.05. |
| **1.3** Primary links, Sekundär rechts | ✓ | ✓ | ✓ | — | |
| **1.4** "Termin vereinbaren"-Label | ✓ | ✓ | ✓ | — | EMSELLA = "Beratungstermin" ✓ |
| **1.5** Phone Desktop/Mobile | ✓ | ✓ | ✓ | — | `.phone-num` / `.phone-action` Toggle |
| **1.6** `<Btn>` als System | ✓ | ✓ | ✓ | — | Außer den apple-cta-Resten |
| **2.1** Keine Punkt-Headlines | ✓ | ✓ | ✓ | ✓ | |
| **2.2** Mittelpunkt `·` für Trennung | ✓ | ✓ | ✓ | — | |
| **2.3** Eine H1 pro Render | ✓ | ✓ | ✓ | ✓ | Landing: 3 H1 im Source, 1 aktiv pro Variante |
| **2.4** Cormorant sparsam | ✓ | — | — | — | Werte-Nr. 01–04 |
| **2.5** Zweizeilige Headlines | ✓ | ✓ | — | — | "Operative Urologie / Mittwochs bei uns" usw. |
| **3.1** Keine Medical Tropes | ✓ | ✓ | ✓ | ✓ | 15 Stellen bereinigt 24.05. |
| **3.2** Default: keine Tile-Icons | ✗ | ✓ | ✓ | — | SERVICES-Array nutzt noch Icons |
| **3.3** Erlaubte Icons | ✓ | ✓ | ✓ | ✓ | |
| **4.1** `var(--section-bg, …)` | ✓ | ✓ | ✓ | ✓ | |
| **4.2** Alternierender Rhythmus | ✓ | ✓ | ✓ | ✓ | `:nth-of-type` aktiv |
| **4.3** `--ps` nicht als Section-BG | ✓ | ✓ | ✓ | ✓ | Nur in Hint-Boxen |
| **4.4** Navy-Vollfläche nur EMSELLA | ✓ | — | — | — | Final-CTA Navy-Gradient ✓ |
| **5.1–5.3** Padding-Skala 14/20/24 | ✓ | ✓ | ✓ | ✓ | `.svc-tile` → 20×22, `.card-lift` → 20×22 |
| **5.4** Keine Off-Werte | ✓ | ✓ | ✓ | ✓ | Bereinigt 24.05. |
| **5.5** Section-Padding gedeckelt | ✓ | ✓ | ✓ | ✓ | Nach letztem Trim einheitlich |
| **6.1–6.3** Glass-Variablen | ✓ | ✓ | ✓ | ✓ | `:root` enthält canonical values |
| **6.4** Keine hartcodierten Glass-Werte | ✓ | ✓ | ✓ | ✓ | `.apple-nav` auf `var(--glass-bg)` umgestellt |
| **7.1** Keine Redundanz | ✓ | ✓ | ✓ | — | EMSELLA Teaser/Detail klar getrennt |
| **7.2** Beleg statt Marketing | ✓ | ✓ | — | — | |
| **7.3** Konkretes statt Imperative | ✓ | ✓ | ✓ | — | |
| **7.4** Keine Emojis | ✓ | ✓ | ✓ | ✓ | |
| **8.1** Title mit "Wolfratshausen" | ✓ | ✓ | ✓ | ✓ | |
| **8.2** Meta-Description + Tel | ✓ | ✓ | ✓ | ⚠ | Datenschutz noindex — Tel bewusst ausgespart |
| **8.3** Open Graph komplett | ✓ | ✓ | ✓ | ✓ | `og:image`, `og:url`, `og:image:width/height/alt` ergänzt 24.05. — `og-default.jpg` muss noch deployed werden |
| **8.4** JSON-LD MedicalBusiness | ✓ | — | — | — | Nur Landing Pflicht |
| **8.5** Alt-Tags mit Standort | ✓ | ✓ | — | — | |
| **9.1** Nur Praxis Wolfratshausen | ✓ | ✓ | ✓ | ✓ | |
| **9.2–9.3** Keine Praxis-Standort-Aussage Starnberg | ✓ | ✓ | ✓ | ✓ | Nur biographisch |
| **9.4** Dudek = Mittwochs | ✓ | — | — | — | "Operative Urologie · Mittwochs bei uns" |
| **9.5** Footer-Anfahrt beide ok | ✓ | ✓ | ✓ | ✓ | Per CLAUDE.md-Update |
| **10.1–10.2** EMSELLA Logik | ✓ | — | — | — | Teaser = Pitch, Detail = Beleg |
| **11.1** Pinned React + Integrity | ✓ | ✓ | ✓ | ✓ | |
| **11.2** Kein `scrollIntoView` | ✓ | ✓ | ✓ | ✓ | |

**Legende:** ✓ Pass · ⚠ Warn · ✗ Fail · — n/a

---

## B · Findings (sortiert nach Severity)

### ✗ FAIL · Buttons — Landing Page Redesign.html:130, 878, 1225, 1226
**Regel:** 1.1 — Kein `apple-cta` in neuem Code · 1.2 — Keine Black-Variant
**Befund:**
- Z. 130–131: `.apple-cta { … background: var(--a); … }` CSS-Definition noch
  vorhanden.
- Z. 878: `<button className="apple-cta">Termin vereinbaren</button>` in Nav
- Z. 1225: `<a className="apple-cta">…08171 999 499</a>` im Mobile-Drawer
- Z. 1226: `<button className="apple-cta" style={{background:'#1d1d1f'}}>` —
  **explizite Black-Variant**, doppelt verboten.
**Empfehlung:** Beide Inline-Uses auf `<Btn>` umstellen (Primary +
`outline`/`glass`). CSS-Klasse `.apple-cta` und `.apple-ctas` aus dem
Stylesheet entfernen, sobald ungenutzt.

---

### ✗ FAIL · Icons — Landing Page Redesign.html:815, 819, 820, 827, 1208, 1254, 1313, 1315, 1420, 1421, 2452, 2494, 2563, 2564
**Regel:** 3.1 — Keine Generic Medical Tropes
**Befund:** Mehrfacher Einsatz der explizit verbotenen Icons:
- `fa-microscope` neben "Diagnostik", "Premium-Diagnostik",
  "Nieren- & Harnsteine", "Behandlungsraum"-Placeholder (6×)
- `fa-syringe` neben "Botox-Therapie" (3×)
- `fa-yin-yang` neben "Akupunktur", "Ganzheitlicher Ansatz" (4×)
- `fa-flask` neben "Wiederkehrende Infekte" (1×) — medizinisches Klischee
**Empfehlung:** SERVICES-/Cards-Datenstrukturen sollten dem Default-Pattern
folgen (Akzentlinie oben statt Icon). Wenn ein Icon zwingend nötig ist:
neutrale Symbole (`fa-check`, `fa-arrow-right`) — keine medizinischen Glyphs.
Betrifft mind. 5 Stellen (Services-Grid, Privatpat.-Cards, Beschwerden-Grid,
EMSELLA-Detail, Placeholders).

---

### ⚠ WARN · Cards — Landing Page Redesign.html:147, 159
**Regel:** 5.1–5.4 — Padding-Skala (14×16 / 20×22 / 24×28), keine Off-Werte
**Befund:**
- Z. 147: `.svc-tile { padding: 26px 22px; }` — 26×22, off-scale
- Z. 159: `.card-lift { padding: 22px; }` — 22×22, off-scale
**Empfehlung:** `.svc-tile` → `padding: 20px 22px` (Medium). `.card-lift`
→ `padding: 20px 22px` (Medium) oder `24px 28px` (Large). `.dudek-card`
mit 36×36 (Z. 243) ist als Premium-Hero-Card okay und nicht verschoben.

---

### ⚠ WARN · Glass — Landing Page Redesign.html:125, 126
**Regel:** 6.4 — Keine hartcodierten Glass-Werte
**Befund:**
- Z. 125: `.apple-nav { background: rgba(255,255,255,0.72); }` — idle:
  weicht von canonical `0.82` ab und nutzt keine Variable.
- Z. 126: `.apple-nav.scrolled { background: rgba(255,255,255,0.82); }` —
  Wert ist canonical, aber per Variable einheitlicher.
**Empfehlung:** Auf `var(--glass-bg)` / `var(--glass-bg-strong)` umstellen.
`.mobile-cta` und Mobile-Drawer (Z. 120, 889) verwenden die Variablen bereits
korrekt — `.apple-nav` ist die letzte Inkonsistenz.

---

### ⚠ WARN · SEO — Subpage Template.html, Terminvereinbarung.html, Datenschutzerklaerung.html
**Regel:** 8.2 — Meta-Description + Tel · 8.3 — Open Graph komplett
**Befund:**
- Subpages haben `og:type`, `og:title`, `og:description`, `og:locale`,
  aber kein `og:image` und kein `og:url`.
- Meta-Description erwähnt die Telefonnummer nicht (Landing tut es).
**Empfehlung:** `og:image` pointing to `assets/og-default.jpg` (oder pro
Seite spezifisch), `og:url` ergänzen. Telefonnummer in Subpage-Descriptions
einarbeiten (z. B. "… in Wolfratshausen · 08171 999 499").

---

### Bemerkung · H1-Anzahl im Source vs. Render
Landing Page Redesign.html enthält im Source 3 `<h1>`-Elemente
(Z. 518, 1763, 2344) — diese gehören zu den Varianten C, D und der
Variant-D-Hero-Definition. Da pro Render nur **eine** Variante aktiv ist
und nur ein Hero zeigt, bleibt die runtime-sichtbare H1-Zahl bei **1**.
Kein Verstoß gegen 2.3.

---

## C · Empfohlene Reihenfolge der Behebung

1. **Landing: `apple-cta` + Black-Variant entfernen** (✗ FAIL, schnell)
2. **Landing: Medical-Tropes-Icons entfernen** (✗ FAIL, größerer Sweep —
   ca. 5 Datenstrukturen anfassen)
3. **Landing: `.apple-nav` auf Glass-Variablen umstellen** (⚠, 2 Zeilen)
4. **Landing: `.svc-tile` und `.card-lift` Padding auf Skala** (⚠, 2 Zeilen)
5. **Subpages: `og:image` + `og:url` + Tel in Description** (⚠, je 3 Zeilen)

Subpages, Termin- und Datenschutz-Seite sind sonst sauber.

---

## D · Befund · Leistungsangebot.html (29.05.2026)

**Geprüfte Datei:** `Leistungsangebot.html` — neue Subpage, Inhalt 1:1 von
`urologie-wor.de/leistungsangebot/` im neuen Subpage-Template.
**Geprüft gegen:** alle 11 Regelkategorien aus `Design Validation Prompt.md`.

### Übersichts-Tabelle

| Kat. | Regel | Status | Hinweis |
|---|---|:---:|---|
| **1.1** | Kein `apple-cta` / Black-Variant | ✓ | `<phone-cta>` + `.btn` |
| **1.3** | Primary links, Sekundär rechts | ✓ | CTA-Closer: Termin links, Telefon rechts |
| **1.4** | "Termin vereinbaren"-Label | ✓ | |
| **1.5** | Phone Desktop/Mobile | ✓ | `<phone-cta>`-Component |
| **2.1** | Keine Punkt-Headlines | ✓ | |
| **2.3** | Eine H1 | ✓ | "Unser Leistungsangebot" |
| **3.1** | Keine Medical Tropes | ✓ | Nur `fa-arrow-right` / `fa-phone` / `fa-calendar-check` |
| **3.2** | Default: keine Tile-Icons | ✓ | Service-Cards mit Akzentlinie (36→64 px) |
| **4.1** | `var(--section-bg, …)` | ✓ | |
| **4.2** | Alternierender Rhythmus | ✓ | `main > *:nth-child(odd/even)` |
| **4.3** | `--ps` nicht als Section-BG | ✓ | Nur Hint-Box + Tag-Pills |
| **5.1–5.4** | Padding-Skala | ✓ | Service-Cards 24×28 (Large), CTA-Closer 24×28 |
| **6.x** | Glass-Variablen | ✓ | `:root` canonical, Mobile-CTA nutzt `var(--glass-*)` |
| **7.1** | Keine Redundanz | ✓ | EMSELLA einmal als Service-Card |
| **7.2** | Beleg statt Marketing | ⚠ | s. u. — 1:1-Content enthält Adjektive |
| **7.4** | Keine Emojis | ✓ | |
| **8.1** | Title mit "Wolfratshausen" | ✓ | |
| **8.2** | Meta-Description + Tel | ✓ | Tel "08171 999 499" in Description |
| **8.3** | Open Graph komplett | ✓ | `og:title/description/type/locale/image/url` + image-Dims/alt |
| **8.4** | JSON-LD MedicalBusiness | ✓ | **Ergänzt 29.05.** — Adresse, openingHours, areaServed, founder |
| **8.5** | Alt-Tags mit Standort | ✓ | Hero-Bild "…in Wolfratshausen" |
| **9.1** | Nur Praxis Wolfratshausen | ✓ | Keine zweite Standort-Adresse |
| **9.2–9.3** | Keine Praxis-Standort-Aussage Starnberg | ⚠ | s. u. — Dudek/Starnberg im 1:1-Content |
| **11.1** | Tech (Web-Components) | ✓ | Saubere Component-Einbindung, kein React nötig |
| **11.2** | Kein `scrollIntoView` | ✓ | |

### Findings

**✗ → ✓ BEHOBEN · SEO — JSON-LD MedicalBusiness fehlte**
Regel 8.4. Template-vererbt (auch `Subpage Template.html` hat keins).
Am 29.05. `<script type="application/ld+json">` mit MedicalBusiness im
`<head>` ergänzt (name, address Moosbauerweg 5/82515, telephone, email,
medicalSpecialty Urology, areaServed, openingHoursSpecification Mo–Do,
founder Dr. Kurbin). Struktur gespiegelt aus Landing-Page-Schema.
→ **Empfehlung:** ins `Subpage Template.html` als Default-Platzhalter
übernehmen, damit künftige Subpages das Schema erben.

**⚠ WARN · Tonalität — Marketing-Adjektive (bewusst 1:1)**
Regel 7.2. Der übernommene Content enthält "moderne Urologie",
"modernste Medizintechnik", "innovative EMSella". Per User-Vorgabe
("Inhalt 1:1 identisch") **bewusst nicht** geändert. Editorial-Entscheidung
liegt beim User: 1:1 belassen vs. nach CLAUDE.md schärfen (Beleg statt
Behauptung).

**⚠ WARN · Dudek/Standorte — grenzwertig, aber kompatibel (bewusst 1:1)**
Regel 9.2–9.3. Der Content nennt (a) Dudek "Leiter der Urologischen
Abteilung am Klinikum Starnberg" als biographischen Titel bei ambulanten
Eingriffen (in der Praxis) — erlaubt; (b) "Stationäre Eingriffe … in
Zusammenarbeit mit dem Klinikum Starnberg, … Garmisch-Partenkirchen,
… Bad Tölz sowie Münchner Kliniken" — listet Starnberg als EINEN von vier
Partnern, **ohne** Dudek daran zu koppeln → kompatibel mit "Partnerkliniken
in der Region". Die wörtlich verbotenen Formulierungen werden NICHT
reproduziert. Bewusste Tension wegen 1:1-Vorgabe — Editorial-Entscheidung
liegt beim User.

**Verdict:** Nach JSON-LD-Ergänzung **keine ✗-Fails mehr**. Zwei ⚠-Warns
sind bewusste 1:1-Content-Übernahmen, dem User zur Entscheidung vorgelegt.

---

## E · Audit deployte Production `/leistungsangebot/` (31.05.2026)

Geprüft: vom User eingefügter Production-HTML-Snapshot der Astro-Route
`/leistungsangebot/`. Verglichen gegen CLAUDE.md (11 Kategorien).

| # | Kategorie | Status | Befund |
|---|---|:---:|---|
| 1 | Buttons & CTAs | ✓ | Primär orange, Sekundär `--ps`-getönt, Hierarchie korrekt, Nav-CTA 10×18/.8125rem/700, Mobile-Phone-Label ✓ |
| 2 | Typografie | ⚠ | Eyebrows `.subpage-eyebrow`/`.faq-eyebrow`/`.cta-closer p.lead`/`.lead-side h4` auf `.7rem` (11,2 px) < 12,5-px-Versal-Grenze (Typografie 55+). Nur `.sec-label` gepatcht. |
| 3 | Icons | ✓ | Tiles ohne Icons (Akzentlinie), nur funktionale Icons, keine Medical-Tropes |
| 4 | Section-BG | ⚠ | Foto-Band = Section 2 → `--g50` (grau); Hero/Lead = `--bg`. Oberes Editorial-Band nicht durchgehend. |
| 5 | Cards & Paddings | ✓ | 24×28 / 20×22 / 10×18 — im System |
| 6 | Apple-Glass | ✓ | Top-Bar-Ausnahme korrekt (`saturate(180%) blur(20px)` / `#fafaf9d1`) |
| 7 | Content & Tonalität | ⚠ | „High-End-Ultraschall" = Anglizismus/Adjektiv-Inflation. Order Kasse→Privat ✓, Maskulin/Urologin ✓, PVS-Wording ✓ |
| 8 | SEO | ✓ | Title/Desc/Telefon, OG vollständig, JSON-LD Breadcrumb+MedicalBusiness+FAQPage, Alt mit Standort. Offen: `og-default.jpg` deployen |
| 9 | Dr. Dudek / Standorte | ✓ | Tile „stationäre OPs **im Klinikum Starnberg** und Partnerkliniken" — **regelkonform** nach CLAUDE.md-Update 31.05.: Starnberg darf als Dudeks OP-Ort genannt werden; verboten bleibt nur Starnberg als Sprechstunden-/Behandlungsort der Praxis. Footer-Anfahrt Starnberg ✓ |
| 10 | EMSELLA-Logik | ✓ | Nur Navi-Tile + FAQ-Verweis, kein Marketing, keine Redundanz |
| 11 | Tech | ✓ | Kein `scrollIntoView`, Web Components sauber, Rez-Launcher `hidden`/`aria-expanded`, Urlaubsnotiz inaktiv |

**Behoben (Patch — Audit-Fixes Leistungsangebot.md, 31.05.):**
- #7 „High-End-Ultraschall" → „Hochauflösender Ultraschall" (Mockup direkt gepatcht; Production via Patch)
- #2 Eyebrows `.7rem` → `.78125rem` (Production-Patch; Mockup war bereits ≥ 12,5 px)
- #4 `.photo-band` Hintergrund fest auf `var(--bg)` (Production-Patch; Mockup war bereits `#fff`)

**Offen zur User-Entscheidung:**
- ~~#9 Starnberg-Formulierung~~ — **aufgelöst** durch CLAUDE.md-Regeländerung
  (31.05.): Dudek operiert in Starnberg = zulässige Aussage; verboten bleibt
  nur Starnberg als Sprechstunden-/Behandlungsort. Tile-Text bleibt unverändert.

**Verdict:** Deployment **korrekt**; alle Patches angekommen. Drei ⚠ behoben
(Patch), #9 durch Regelpräzisierung aufgelöst. Keine ✗-Fails.

---

## F · Neue Seite `EMSELLA.html` (01.06.2026)

Geprüft: neu erstellte EMSELLA-Subpage (`EMSELLA.html`), Inhalt adaptiert
aus der Production-Route `/emsella/`, aufgebaut aus Design-System-
Komponenten (`<subpage-hero>`, `<accent-tiles>`, `<phone-cta>`,
`<site-footer>`, `<top-bar>`). Verglichen gegen CLAUDE.md (11 Kategorien).

| # | Kategorie | Status | Befund |
|---|---|:---:|---|
| 1 | Buttons & CTAs | ✓ | Primary orange links, Sekundär `<phone-cta>` (btn-outline) rechts; Hero/CTA `.btn` 13×26/.9375rem/700; CTA-Closer-Label „Termin vereinbaren"; Phone Desktop/Mobile-Toggle vorhanden. Kein `apple-cta`, keine Black-Variant. |
| 2 | Typografie | ✓ | Keine Headline-Punkte; eine H1; zweizeilige H2 mit Split-Logik („Was EMSELLA® ist / Und für wen"); Cormorant nur für Ablauf-Nr. 01–04; Mittelpunkt `·` in Hero-Meta. |
| 3 | Icons | ✓ | Tiles ohne Icons (Akzentlinie via `accent-tiles.js`); nur funktionale Icons (`fa-check`, `fa-phone`, `fa-calendar-check`, FAQ `+/−`). Keine Medical-Tropes. |
| 4 | Section-BG | ✓ | Alle Sektionen lesen `var(--section-bg)`, alternierender `nth-child`-Rhythmus über 8 Sektionen; `--ps` nur in Hint-Box/Lead-Side, nie als Section-BG; keine Navy-Vollfläche. |
| 5 | Cards & Paddings | ✓ | Lead-Side/Tiles/Step-Cards 20×22, Ultraschall-Card/Hint/CTA-Closer 24×28. Keine Off-Werte. |
| 6 | Apple-Glass | ✓ | `:root` enthält canonical `--glass-*`; Mobile-CTA-Bar nutzt `var(--glass-bg)`/`var(--glass-blur)`; keine hartcodierten rgba-Glass-Werte. |
| 7 | Content & Tonalität | ✓ | 0 Marketing-Adjektive (revolutionär/innovativ/modern entfernt), Beleg statt Behauptung (Stat-Zeilen, Ultraschall), Sie-Form, keine Emojis, Reihenfolge Kasse→Privat (FAQ-Kosten), EMSELLA® durchgängig mit ®. |
| 8 | SEO | ✓ | Title mit „Wolfratshausen"; Meta-Desc + Telefon; OG komplett (title/desc/type/locale/url/image+width/height/alt); JSON-LD MedicalBusiness + MedicalProcedure (NoninvasiveProcedure); Alt-Tags mit Standort. Offen: `og-default.jpg` deployen. |
| 9 | Dr. Dudek / Standorte | ✓ | Kein Starnberg als Praxis-Standort; nur Wolfratshausen genannt. |
| 10 | EMSELLA-Logik | ✓ | Dedizierte Subpage — Pitch (Lead) und Beleg (HIFEM-Stats, Ultraschall) klar getrennt, keine interne Redundanz. |
| 11 | Tech | ✓ | Kein `scrollIntoView`; Web-Components sauber eingebunden; Ladereihenfolge `practice-data → sprechzeiten → site-footer`; keine Console-Errors, alle Assets geladen. |

**Verdict:** Keine ✗-Fails, keine ⚠-Warns. Seite ist regelkonform.

**Update 01.06.2026 — Content-Ausbau (4 neue Sektionen, erneut geprüft):**
- **„So verändert sich Ihr Beckenboden"** — 3 echte Anatomie-Grafiken
  (`assets/emsella-anatomie-vorher/waehrend/nachher.webp`, aus
  `uploads/dist/_astro` importiert). Grid 3 Spalten, Karten gleich hoch,
  `object-fit:contain`, Padding 20×22. Erklärt patientennah „was im Körper
  passiert" (distinkt von HIFEM = Gerät, Ultraschall = Beleg).
- **Ablauf-Phasen** „Was in der Sitzung passiert" (10/15/3 Min.) +
  Vorbereitungs-Box (`--ps`, Padding 20×22). Quelle: Behandlungsprotokoll
  der Fachpersonal-Seite, patientengerecht reduziert.
- **Selbsttest** „Könnte EMSELLA® infrage kommen?" — 4 Fragen-Karten,
  **0 dekorative Icons** (Akzent über `border-left`), li-Padding 14×16,
  neutrale Tonalität (kein Imperativ — bewusste Abkehr vom Broschüren-Ton
  „Sagen Sie JA / Machen Sie den Test").
- **+2 FAQ** (Spirale/Implantate, Vorbereitung) → 8 Items; **expert-link**
  → `fuer-experten.html`.
- **Bewusst NICHT übernommen** (Hersteller-Marketing, tonalitätswidrig):
  BTL-Testimonials (anonym/nicht lokal), Tesla/Hz-Specs, Studien-PDF-Dump,
  „revolutioniert/Durchbruch"-Wording. Bleiben Footer-Downloads bzw.
  Material der Experten-Seite.
- **Re-Audit (Verifier 01.06.):** alle 11 Kategorien ✓, keine
  Console-Errors, EMSELLA® 23× mit ® / 0× ohne, kein H-Overflow.

**Offen (projektweit, nicht seitenspezifisch):**
- `og-default.jpg` muss noch deployed werden (gilt für alle Seiten).
- ~~Studien-Download-Block~~ — **entschieden:** bleibt auf „Für Fachpersonal";
  Patientenseite verlinkt dorthin (expert-link). Footer-PDFs unverändert.
- `fuer-experten.html` existiert im Mockup noch nicht (Link zeigt vorerst
  ins Leere — akzeptiert, da Mockup = Design-Vorschau).

---

## G · Neue Seite `Diagnostik.html` (01.06.2026)

Geprüft: neu gebaute Diagnostik-Subpage (`Diagnostik.html`), Redesign der
deployten `/diagnostik/`-Seite. Inhalt aus der Production-Route adaptiert und
nach Bewertung überarbeitet (FAQ-Ausbau, Adjektiv-Bereinigung, Akzent-Tiles +
Bild, SEO). Aufgebaut aus Design-System-Komponenten (`<subpage-hero>`,
`<key-facts>`, `<accent-tiles>`, `<phone-cta>`, `<site-footer>`, `<top-bar>`).

| # | Kategorie | Status | Befund |
|---|---|:---:|---|
| 1 | Buttons & CTAs | ✓ | Primary orange links, `<phone-cta>` (outline) rechts; CTA-Closer-Label „Termin vereinbaren"; Phone Desktop/Mobile-Toggle. Kein `apple-cta`/Black. |
| 2 | Typografie | ✓ | Eine H1 „Urologische Diagnostik"; keine Headline-Punkte; zweizeilige H2 mit Split-Logik („Diagnostik mit Augenmaß / Gründlich, aber nie zu viel"). |
| 3 | Icons | ✓ | 4 Verfahren-Tiles **ohne Icons** (Akzentlinie); nur funktionale Icons (Phone, Kalender, FAQ +/−). |
| 4 | Section-BG | ✓ | `var(--section-bg)` durchgängig; nth-child weiß/grau alternierend, kein Doppel; `--ps` nur in key-facts/Hint. |
| 5 | Cards & Paddings | ✓ | key-facts 20×22, Tiles 20×22, CTA-Closer/Hint 24×28. Keine Off-Werte. |
| 6 | Apple-Glass | ✓ | `:root`-Variablen; Mobile-CTA-Bar nutzt `var(--glass-*)`. |
| 7 | Content & Tonalität | ✓ | **„modern/moderne" vollständig entfernt** (Hauptbefund der Altseite behoben); Beleg statt Behauptung; Sie-Form; keine Emojis; Reihenfolge **Kasse → Privat** im CTA-Closer. |
| 8 | SEO | ✓ | Title mit „Wolfratshausen"; Meta-Description **mit Telefon**; lokale Orte im Body (Geretsried, Bad Tölz, Penzberg, Münchner Süden); OG komplett; JSON-LD MedicalBusiness + DiagnosticProcedure. |
| 9 | Dr. Dudek / Standorte | ✓ | Nur Wolfratshausen; CT/MRT „über kooperierende Radiologen" — kein Starnberg-Praxisstandort. |
| 10 | EMSELLA-Logik | — | n/a (Diagnostik-Seite). |
| 11 | Tech | ✓ | Web-Components sauber, kein `scrollIntoView`, keine Console-Errors, alle Assets geladen. |

**Umgesetzte Empfehlungen aus der Seitenbewertung:**
- FAQ **1 → 6** Fragen (Zystoskopie, Vorbereitung/Nüchternheit, TRUS-Ablauf,
  Ultraschall/Strahlung, PSA-Kostenübernahme, Ergebnis-Zeitpunkt).
- Adjektiv-Inflation „modern/moderne" entfernt.
- Editorial: Lead-Intro + `<key-facts>` + 4 Akzent-Tiles + Ultraschall-Hero-Bild
  (statt flacher Bullet-Listen).
- SEO: Telefon in Meta-Description, lokale Orte im Fließtext.

**Verdict:** Keine ✗-Fails, keine ⚠-Warns. Seite ist regelkonform.

**Offen:** Wie bei EMSELLA — Mockup-Links (`Terminvereinbarung.html`,
`Leistungsangebot.html`) zeigen im Mockup ins Leere (Astro-Routes erst in
Production); `og-default.jpg` projektweit noch zu deployen.

---

## H · Neue Seite `Vorsorge.html` (01.06.2026)

Geprüft: neu gebaute Vorsorge-Subpage (`Vorsorge.html`), Redesign der deployten
`/vorsorge/`-Route. Inhalt 1:1 aus der Production-Route übernommen (gesetzliche
Krebsvorsorge, drei IGeL-Pakete, 4 FAQ) und nach dem Diagnostik-Muster aus
Design-System-Komponenten aufgebaut (`<subpage-hero>`, `<key-facts>`,
`<phone-cta>`, `<site-footer>`, `<top-bar>`, `<praxis-sprechzimmer>`-Hero-Bild).

| # | Kategorie | Status | Befund |
|---|---|:---:|---|
| 1 | Buttons & CTAs | ✓ | `.btn-primary` 13×26 links, `<phone-cta>` rechts; CTA-Closer-Label „Termin vereinbaren"; Mobile-Sticky „Termin". Kein `apple-cta`/Black-Variant. |
| 2 | Typografie | ✓ | Genau 1 H1 („Urologische Vorsorge"); keine Headline-Punkte (h1/h2/h3); zweizeilige Lead-H2 mit Navy/Grau-Split („Vorsorge mit Sorgfalt / Zeit für eine persönliche Beratung"); kein Cormorant-Missbrauch. |
| 3 | Icons | ✓ | Keine Generic-Medical-Tropes; nur erlaubte Marker: `fa-check` (Status „enthalten" in Paket-Listen), `fa-calendar-check`/`fa-phone`/`fa-bars`/`fa-file-pdf`/`fa-map-marker-alt` (UI/funktional, aus geteilten Komponenten). |
| 4 | Section-BG | ✓ | Durchgängig `var(--section-bg, fallback)`; nth-child odd/even-Rhythmus; `--ps` nur für closing-note-Hintbox, nie als Section-BG. |
| 5 | Cards & Paddings | ✓ | `.paket` 20×22, `.key-facts` 20×22, `.closing-note-inner` 24×28, `.cta-closer-inner` 24×28. Keine Off-Werte. |
| 6 | Apple-Glass | ✓ | Nur `--glass-bg`/`--glass-blur`; keine hartkodierten rgba/saturate-Werte im neuen Code. |
| 7 | Content & Tonalität | ✓ | Keine Marketing-Adjektive (innovativ/revolutionär/ganzheitlich nicht vorhanden); kein Imperativ-Marketing (CTA-H2 „Vorsorge frühzeitig wahrnehmen", neutral); kein „Privatpraxis"; Versicherungsreihenfolge **Kasse → Privat**; keine Emojis. |
| 8 | SEO | ✓ | Title + Meta-Description mit „Wolfratshausen" + Telefon 08171 999 499; vollständiges OG (title/description/type/locale/image/url/image:alt mit Standort); JSON-LD MedicalBusiness mit Adresse/Öffnungszeiten/areaServed + DiagnosticProcedure; Bild-Alt mit Standort. |
| 9 | Dr. Dudek / Standorte | ✓ | Weder Dudek noch Starnberg erwähnt; keine Standort-Aussage-Verletzung. |
| 10 | EMSELLA-Logik | ✓ | EMSELLA nur als Querverweis-Link in der closing-note; keine Redundanz. |
| 11 | Tech | ✓ | Kein `scrollIntoView`; saubere Web-Component-Einbindung; FontAwesome via CDN; keine Console-Errors; Hero-Bild (`assets/praxis-sprechzimmer.jpg`, 2048×1368) lädt. |

**Struktur:** 3 Pakete (Basis/Standard/Komplett), Komplett = `.paket--featured`
mit „Empfohlen"-Badge; Lead + `<key-facts>` „Gesetzliche Krebsvorsorge";
Frauen-Brücke als ps-Hinweisbox mit Querverweisen (Diagnostik, EMSELLA®);
4 FAQ-Items; Footer/Top-Bar gerendert.

**Verdict:** Keine ✗-Fails, keine ⚠-Warns. Seite ist regelkonform.

**Offen:** Wie bei Diagnostik/EMSELLA — Mockup-Links (`Terminvereinbarung.html`,
`Leistungsangebot.html`, `Diagnostik.html`, `EMSELLA.html`) sind Mockup-relativ,
Astro-Routes folgen in Production; `og-default.jpg` projektweit noch zu deployen.
Nächster Schritt nach Akzeptanz: Migration in die Astro-App (`/vorsorge/`).

---

## I · Neue Seite `Ambulantes-Operieren.html` (01.06.2026)

Geprüft: neu gebaute Subpage (`Ambulantes-Operieren.html`), Redesign der
deployten `/ambulantes-operieren/`-Route. Inhalt 1:1 aus Production übernommen,
nach dem Diagnostik/Vorsorge-Muster aus Design-System-Komponenten aufgebaut
(`<subpage-hero>` split mit Dudek-Porträt, `<key-facts>`, `<accent-tiles>`,
`<phone-cta>`, `<site-footer>`, `<top-bar>`).

| # | Kategorie | Status | Befund |
|---|---|:---:|---|
| 1 | Buttons & CTAs | ✓ | `.btn-primary` 13×26 links, `<phone-cta>` rechts; „Termin vereinbaren"; Mobile-Sticky „Termin". Kein `apple-cta`/Black. |
| 2 | Typografie | ✓ | Genau 1 H1; keine Headline-Punkte; zweizeilige Lead-H2 mit Split („Ambulant operieren / Beratung bei uns, OP in Starnberg"). |
| 3 | Icons | ✓ | 5 Verfahren-Tiles **ohne Icons** (Akzentlinie); `fa-check` nur in key-facts (Status-Marker); sonst nur funktionale Icons (Kalender/Phone/FAQ). |
| 4 | Section-BG | ✓ | `var(--section-bg)` durchgängig; nth-child-Rhythmus; `--ps` nur in closing-note. |
| 5 | Cards & Paddings | ✓ | key-facts 20×22, .tile 20×22, closing-note 24×28, cta-closer 24×28. |
| 6 | Apple-Glass | ✓ | Nur `--glass-*`-Variablen. |
| 7 | Content & Tonalität | ✓ | Keine Marketing-Adjektive; kein Imperativ; Reihenfolge **Kasse → Privat** (CTA + FAQ); keine Emojis. |
| 8 | SEO | ✓ | Title + Meta mit „Wolfratshausen" + Telefon; OG komplett; JSON-LD MedicalBusiness + SurgicalProcedure; Bild-Alt mit Standort. |
| 9 | **Dr. Dudek / Standorte** | ✓ | **Kritisch geprüft:** Starnberg ausschließlich als Dudeks OP-Ort + Chefarzt-Titel (biografisch); durchgehend kombiniert mit „Beratung/Voruntersuchung/Nachsorge in Wolfratshausen" + „mittwochs bei uns". Keine Darstellung als Praxis-/Sprechstunden-Standort. |
| 10 | EMSELLA-Logik | — | n/a. |
| 11 | Tech | ✓ | Kein `scrollIntoView`; saubere Web-Components; Hero `assets/dr-dudek.jpg` (400×400) lädt; keine Console-Errors. |

**Verdict:** Keine ✗-Fails, keine ⚠-Warns. Seite ist regelkonform.

---

## J · Neue Seite `Stationaere-Eingriffe.html` (01.06.2026)

Geprüft: neu gebaute Subpage (`Stationaere-Eingriffe.html`), Redesign der
deployten `/stationaere-eingriffe/`-Route. Inhalt 1:1 aus Production; gleiches
Komponenten-Set + CSS-Skelett wie Ambulant. 10 Verfahren als `<accent-tiles
columns="2">`.

| # | Kategorie | Status | Befund |
|---|---|:---:|---|
| 1 | Buttons & CTAs | ✓ | Wie Ambulant — „Termin vereinbaren" links, `<phone-cta>` rechts; kein `apple-cta`/Black. |
| 2 | Typografie | ✓ | Genau 1 H1 („Stationäre Eingriffe"); keine Headline-Punkte; zweizeilige Lead-H2 („Operative Versorgung / Das volle Spektrum bei Dr. Dudek"). |
| 3 | Icons | ✓ | 10 Verfahren-Tiles **ohne Icons** (Akzentlinie); `fa-check` nur in key-facts. |
| 4 | Section-BG | ✓ | `var(--section-bg)`-Rhythmus durchgängig; `--ps` nur in closing-note. |
| 5 | Cards & Paddings | ✓ | key-facts 20×22, .tile 20×22, closing-note 24×28, cta-closer 24×28. |
| 6 | Apple-Glass | ✓ | Nur `--glass-*`-Variablen. |
| 7 | Content & Tonalität | ✓ | „langjährige operative Erfahrung" = Beleg, keine Adjektiv-Inflation; kein Imperativ; **Kasse → Privat**; keine Emojis. |
| 8 | SEO | ✓ | Title + Meta mit „Wolfratshausen" + Telefon; OG komplett; JSON-LD + SurgicalProcedure; Bild-Alt mit Standort. |
| 9 | **Dr. Dudek / Standorte** | ✓ | **Kritisch geprüft:** „Operiert wird am Klinikum Starnberg, beraten in Wolfratshausen"; alle Eingriffe von Dudek persönlich am Klinikum; Beratung/Nachsorge mittwochs in der Praxis. Starnberg = OP-Ort, kein Praxis-/Sprechstunden-Standort. |
| 10 | EMSELLA-Logik | — | n/a. |
| 11 | Tech | ✓ | Kein `scrollIntoView`; saubere Web-Components; keine Console-Errors. |

**Verdict:** Keine ✗-Fails, keine ⚠-Warns. Seite ist regelkonform.

---

## K · Neue Seite `Botox-Therapie.html` (01.06.2026)

Geprüft: neu gebaute Subpage (`Botox-Therapie.html`), Redesign der deployten
`/therapie-der-blase-mit-botox/`-Route. Inhalt 1:1 aus Production, Marketing-
Adjektive geschärft. Text-only `<subpage-hero>` (kein Bild), `<key-facts>`,
`<accent-tiles columns="2">` (4 Anwendungsgebiete), closing-note mit
Kostenübernahme + EMSELLA-Brücke, 4 FAQ.

| # | Kategorie | Status | Befund |
|---|---|:---:|---|
| 1 | Buttons & CTAs | ✓ | „Termin vereinbaren" links (kein „Beratungstermin" — der ist EMSELLA-Teaser vorbehalten), `<phone-cta>` rechts; kein `apple-cta`/Black. |
| 2 | Typografie | ✓ | Genau 1 H1 („Botox-Therapie der Harnblase"); keine Headline-Punkte; zweizeilige Lead-H2 („Botox für die Blase / Wenn Medikamente nicht ausreichen"). |
| 3 | Icons | ✓ | 4 Anwendungsgebiet-Tiles ohne Icons; `fa-check` nur in key-facts. |
| 4 | Section-BG | ✓ | `var(--section-bg)`-Rhythmus; `--ps` nur in closing-note. |
| 5 | Cards & Paddings | ✓ | key-facts 20×22, .tile 20×22, closing-note 24×28, cta-closer 24×28. |
| 6 | Apple-Glass | ✓ | Nur `--glass-*`-Variablen. |
| 7 | Content & Tonalität | ✓ | **Adjektiv-Bereinigung:** Original-„effektiv/modernste/höchste Standards/etabliert-sicher" entfernt bzw. zu belegenden Aussagen umformuliert (Wirkdauer, Ablauf, Indikation); kein Imperativ; **Kasse → Privat** (CTA + 2 FAQ); keine Emojis. |
| 8 | SEO | ✓ | Title + Meta mit „Wolfratshausen" + Telefon; OG komplett; JSON-LD + TherapeuticProcedure; OG-Image-Alt mit Standort. |
| 9 | Dr. Dudek / Standorte | — | n/a — Seite erwähnt weder Dudek noch Starnberg. |
| 10 | EMSELLA-Logik | ✓ | EMSELLA nur als Querverweis (Beckenboden/Inkontinenz-Brücke) in der closing-note; keine Redundanz mit der EMSELLA-Seite. |
| 11 | Tech | ✓ | Kein `scrollIntoView`; saubere Web-Components; Text-only-Hero rendert; keine Console-Errors. |

**Verdict:** Keine ✗-Fails, keine ⚠-Warns. Seite ist regelkonform.

**Offen (alle drei Seiten):** Mockup-Links (`Terminvereinbarung.html`,
`Leistungsangebot.html`, `Diagnostik.html`, `EMSELLA.html`,
`Ambulantes-Operieren.html`, `Stationaere-Eingriffe.html`) sind Mockup-relativ
→ in Astro echte Slugs (`/ambulantes-operieren/`, `/stationaere-eingriffe/`,
`/therapie-der-blase-mit-botox/`). `og-default.jpg` projektweit noch zu
deployen. YMYL-Gegenlese der OP-/Kosten-/Indikations-Aussagen vor Go-Live.

---

## L · Neue Seite `Akupunktur.html` (01.06.2026)

Geprüft: neu gebaute Subpage (`Akupunktur.html`), Redesign der deployten
`/akupunktur/`-Route. Inhalt 1:1 aus Production. Text-only `<subpage-hero>`,
`<key-facts>`, `<accent-tiles columns="3">` (3 Methoden), Indikationen-
Checkliste (12), Abrechnungs-Hinweis (GOÄ), 8 FAQ.

| # | Kategorie | Status | Befund |
|---|---|:---:|---|
| 1 | Buttons & CTAs | ✓ | „Termin vereinbaren" links, `<phone-cta>` rechts; kein `apple-cta`/Black. |
| 2 | Typografie | ✓ | Genau 1 H1 („Akupunktur in der Urologie"); keine Headline-Punkte; zweizeilige Lead-H2 mit Split. |
| 3 | Icons | ✓ | 3 Methoden-Tiles ohne Icons (Akzentlinie, tileIcons=0); `fa-check` (17×) nur als Status-Marker in key-facts (5) + Indikationen-Checkliste (12). |
| 4 | Section-BG | ✓ | `var(--section-bg)`-Rhythmus sauber alternierend über 7 Sektionen. |
| 5 | Cards & Paddings | ✓ | key-facts 20×22, .tile 20×22, closing-note 24×28, cta 24×28. |
| 6 | Apple-Glass | ✓ | Nur `--glass-*`-Variablen. |
| 7 | Content & Tonalität | ✓ | GOÄ/Privatleistung-Formulierung zulässig (Akupunktur ist reine Privatleistung); keine Marketing-Adjektive; keine Emojis. |
| 8 | SEO | ✓ | Title + Meta mit „Wolfratshausen" + Telefon; JSON-LD TherapeuticProcedure; OG komplett. |
| 9 | Dr. Dudek / Standorte | — | n/a. |
| 10 | EMSELLA-Logik | ✓ | EMSELLA nur Querverweis im Abrechnungs-Hinweis. |
| 11 | Tech | ✓ | Kein `scrollIntoView`; saubere Web-Components; keine Console-Errors. |

**Verdict:** Keine ✗-Fails, keine ⚠-Warns. Seite ist regelkonform.

---

## M · Neue Seite `Psychosomatik.html` (01.06.2026)

Geprüft: neu gebaute Subpage (`Psychosomatik.html`), Redesign der deployten
`/psychosomatik/`-Route. Inhalt 1:1 aus Production, Ich-Stimme von Dr. Kurbin.
`<subpage-hero>` split mit Kurbin-Porträt, Lead + `<key-facts>`, Cormorant-
Pull-Quote, `<accent-tiles columns="2">` (Warum + Angebot), Beschwerdebilder-
Grid (4 Karten mit Listen), zwei closing-notes (Abklärung, Vertraulichkeit/
Kosten).

| # | Kategorie | Status | Befund |
|---|---|:---:|---|
| 1 | Buttons & CTAs | ✓ | „Termin vereinbaren" links, `<phone-cta>` rechts. |
| 2 | Typografie | ✓ | Genau 1 H1; keine Headline-Punkte; Cormorant Garamond Italic **ausschließlich** im Pull-Quote — sparsam, zulässig. |
| 3 | Icons | ✓ | bw-card-Listen (4 Karten, 15 li) mit `fa-check` als Status-Marker; Warum-/Angebot-Tiles ohne Icons. |
| 4 | Section-BG | ✓ | 9 Sektionen, `var(--section-bg)` alternierend sauber. |
| 5 | Cards & Paddings | ✓ | key-facts 20×22, bw-card 20×22, .tile 20×22, closing-note 24×28, cta 24×28. |
| 6 | Apple-Glass | ✓ | Nur `--glass-*`-Variablen. |
| 7 | Content & Tonalität | ✓ | Ich-Stimme Dr. Kurbin (gewollt, personenbezogene Seite); „Kassenleistung" vorhanden; keine Marketing-Adjektive; keine Emojis. |
| 8 | SEO | ✓ | Title + Meta mit „Wolfratshausen" + Telefon; OG komplett; JSON-LD TherapeuticProcedure. |
| 9 | Dr. Dudek / Standorte | — | n/a. |
| 10 | EMSELLA-Logik | ✓ | EMSELLA nur als Querverweise (Therapieplanung, Schluss-Note). |
| 11 | Tech | ✓ | Hero-Bild `dr-kurbin-sharpbox.jpg` lädt (1100px, complete); keine Console-Errors. |

**Verdict:** Keine ✗-Fails, keine ⚠-Warns. Seite ist regelkonform.

---

## N · Neue Seite `Fuer-Fachpersonal.html` (01.06.2026)

Geprüft: neu gebaute B2B-/Evidenzseite (`Fuer-Fachpersonal.html`), Redesign der
deployten `/fuer-experten/`-Route. Inhalt 1:1 aus Production. Text-only
`<subpage-hero>`, Sprung-Navigation (Anker), HIFEM-Technologie + Spec-Tabelle,
8 Studien-Downloads, Indikationen (Frauen/Männer), Behandlungsprotokoll
(Stat-Tiles), Kontraindikationen, Kollegen-CTA.

| # | Kategorie | Status | Befund |
|---|---|:---:|---|
| 1 | Buttons & CTAs | ✓ | Kollegen-CTA: `<phone-cta>` + `btn-outline` E-Mail (`mailto:urologie@kurbin.de` — kanonisch, nicht das Live-`info@`). |
| 2 | Typografie | ✓ | Genau 1 H1; keine Headline-Punkte. |
| 3 | Icons | ✓ | `fa-file-pdf` (8 Downloads) + `fa-envelope`/`fa-phone` funktional; Kontraindikationen mit Dash-Marker (`.list-dash`, 0 `fa-check`); Indikationen/Protokoll `fa-check` als Status. |
| 4 | Section-BG | ✓ | `var(--section-bg)`-Rhythmus; jump-nav explizit weiß mit border-bottom. |
| 5 | Cards & Paddings | ✓ | feat-card 20×22, study-card 20×22, colleague 24×28; spec-table/proto-stats sauber. |
| 6 | Apple-Glass | ✓ | Nur Token-Definition in `:root` (rgba im `--glass-bg` ist die kanonische Definition, keine hartkodierte Nutzung). |
| 7 | Content & Tonalität | ✓ | Studien-Prozentwerte (95 % etc.) sind Studien-Belege, keine Marketing-Adjektive; keine Emojis. |
| 8 | SEO | ✓ | Title mit „Wolfratshausen"; Meta + Telefon; OG vollständig (alle 7 geprüft); JSON-LD vorhanden. |
| 9 | Dr. Dudek / Standorte | ✓ | KEIN Dudek; „Starnberg" NICHT im Seiteninhalt (`starnbergInMain=false`) — nur in geteilter Top-Bar-Nav + Footer-Anfahrt (beides per CLAUDE.md erlaubt). |
| 10 | EMSELLA-Logik | — | Fachinfo-Seite; n/a (kein Teaser/Detail-Konflikt). |
| 11 | Tech | ✓ | Jump-Nav nutzt Anker-Links `#id` mit gültigen Zielen (5/5) + `scroll-margin-top:88px` — KEIN `scrollIntoView`; kein horizontaler Overflow; keine Console-Errors. |

**Verdict:** Keine ✗-Fails, keine ⚠-Warns. Seite ist regelkonform.

**Offen (alle drei Seiten):** Mockup-Links → echte Astro-Slugs (`/akupunktur/`,
`/psychosomatik/`, `/fuer-experten/`); Studien-PDFs sind als absolute
Live-URLs (`urologie-wor.de/Studien/…`) verlinkt — in Astro auf den
Production-Pfad mappen. `og-default.jpg` projektweit noch zu deployen.
Pixelprüfung (Pull-Quote, spec-table) bei nächster Gelegenheit visuell
bestätigen — Preview-Pane war beim Audit umgebungsbedingt aus.

---

## Block O — Live-Astro-Re-Validierung der 6 Leistungs-Subpages (2026-06-03)

Re-Audit gegen die **migrierten Astro-Seiten** (`src/pages/…`, nicht Mockups),
11 Kategorien aus `Design Validation Prompt.md` + YMYL-Gegenlese. Build grün
(23 Seiten). Geprüft: ambulantes-operieren, stationaere-eingriffe,
therapie-der-blase-mit-botox, akupunktur, psychosomatik, fuer-experten.

Legende: ✓ Pass · ⚠ Warn · ✗ Fail · — n/a. (Amb=Ambulant, Stat=Stationär,
Btx=Botox, Aku=Akupunktur, Psy=Psychosomatik, FxP=Fachpersonal)

| # | Kategorie | Amb | Stat | Btx | Aku | Psy | FxP | Hinweis |
|---|---|:--:|:--:|:--:|:--:|:--:|:--:|---|
| 1 | Buttons & CTAs | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | Label aktueller Standard „Termin"/„Anrufen" (CLAUDE.md-Update 02.06); FxP korrekt Kollegen-CTA (Tel + `mailto:urologie@kurbin.de`), kein Patienten-Termin. |
| 2 | Typografie | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | Je genau 1 H1; keine Headline-Punkte; Cormorant nur Psy-Pull-Quote. |
| 3 | Icons | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | Keine Generic-Medical-Tropes; nur funktionale Icons (check/pdf/phone/envelope). |
| 4 | Section-BG | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | `var(--section-bg)`-Rhythmus; `--ps` nur Hinweis-Boxen. |
| 5 | Cards & Paddings | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | Padding-System eingehalten (Stichprobe). |
| 6 | Apple-Glass | — | — | — | — | — | — | Glass nur in Layout/TopBar (geteilt), nicht seitenspezifisch. |
| 7 | Content & Tonalität | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | Btx adjektivbereinigt; FxP-Studienzahlen = Belege; keine Emojis. |
| 8 | SEO | ✓ | ✓ | ✓ | ✓ | ✓ | ✗→✓ | FxP-Title fehlte „Wolfratshausen" → behoben (jetzt alle 6 ✓); JSON-LD `procedureType` je Seite korrekt; Alt-Tags lokalisiert. |
| 9 | Dr. Dudek / Standorte | ✓ | ✓ | — | — | — | ✓ | Amb/Stat: Starnberg strikt = Dudeks OP-Ort, Beratung/Nachsorge in WOR, mittwochs in der Praxis. FxP: kein Dudek/Starnberg im Inhalt (nur `areaServed`-Geo). |
| 10 | EMSELLA-Logik | — | — | — | — | — | — | Teaser/Detail-Logik nur auf der Landing relevant. |
| 11 | Tech | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | Kein `scrollIntoView`; FxP Jump-Nav nativ (5/5 Anker + `scroll-margin-top:88px` in subpage.css); Studien-PDFs auf Production-Pfad `/Studien/` (Dateien in `public/Studien/`). |

**YMYL-Gegenlese:** OP-/Kosten-/Indikations-/Kontraindikations-Aussagen geprüft.
FxP-Kontraindikationen vollständig und korrekt (Schwangerschaft, Schrittmacher/
ICD, Becken-Metallimplantate, Kupfer-/Metall-IUP, aktive Becken-Malignome);
Protokoll-Kennzahlen evidenzbasiert; Akupunktur als GOÄ-Privatleistung
ausgewiesen; Botox ohne Heilversprechen. Keine Beanstandung.

### ✗ → behoben · 8.1 SEO — fuer-experten.astro:38
**Regel:** 8.1 — `<title>` enthält „Urologie Wolfratshausen".
**Befund:** Migrierter Title lautete „Für Fachpersonal & Überweiser — EMSELLA®
Evidenz | Dr. med. Sandra Kurbin" — ohne Ort (Regression ggü. Mockup-Audit,
das den Ort noch führte). Übrige 5 Seiten ✓.
**Behebung:** Title → „… | Urologie Wolfratshausen · Dr. med. Sandra Kurbin"
(B2B-Framing erhalten). Build grün; alle 6 Titles enthalten jetzt den Ort.

**Verdict:** Nach Behebung des Title-Fails **keine offenen ✗-Fails, keine
⚠-Warns**. Die 6 migrierten Leistungs-Subpages sind regelkonform.

---

## Block P — /sprechzeiten/ Redesign (2026-06-03)

Audit der überarbeiteten Seite (handover_2026-06-03_Sprechzeiten-Seite) gegen
die 11 CLAUDE.md-Kategorien. Build grün, 0 Konsolenfehler.

| # | Kategorie | Status | Hinweis |
|---|---|:--:|---|
| 1 | Buttons & CTAs | ✓ | CTA-Closer Termin (primary, links) + Telefon (outline, rechts); Label „Termin"/„Anrufen". |
| 2 | Typografie | ✓ | Genau 1 H1; keine Headline-Punkte; „Unsere Sprechzeiten" zentriert; „Jetzt" aus CTA-H2 entfernt. |
| 3 | Icons | ✓ | Trope-Icons entfernt (fa-ambulance/fa-laptop-medical raus; full-Tabelle ohne fa-exclamation-circle). Nur fa-check (Liste) + fa-phone (Tel) im Seiteninhalt. Footer-Compact (out of scope) unverändert. |
| 4 | Section-BG | ✓ | `var(--section-bg)`-Rhythmus; `--ps` nur in Hinweis-Boxen, nie als Section-BG. |
| 5 | Cards & Paddings | ✓ | Box-Rezept überall identisch (`--ps` + 1px rgba(126,196,219,0.2)); p-4 (Notfall/Dudek), p-5 (Cards), p-6 (Hinweise). Kein Gradient/Left-Border mehr. |
| 6 | Apple-Glass | — | Nur Layout/TopBar (geteilt). |
| 7 | Content & Tonalität | ✓ | Keine Marketing-Adjektive; keine Emojis; data-driven (keine Inline-Tabelle). |
| 8 | SEO | ✓ | Title „Sprechzeiten \| Urologie Wolfratshausen — Dr. Kurbin"; Meta + Tel; OG (BaseLayout, 7 Props); JSON-LD MedicalClinic + 4× openingHoursSpecification (aus practice-data abgeleitet) + areaServed. |
| 9 | Dr. Dudek / Standorte | ✓ | Ein Sprechstunden-Standort Wolfratshausen; Dudek-Block ohne Starnberg; „Starnberg" nur in JSON-LD areaServed (Geo) + Footer-Anfahrt (CLAUDE-erlaubt). |
| 10 | EMSELLA-Logik | — | n/a. |
| 11 | Tech | ✓ | Kein scrollIntoView; kein !important; SprechzeitenTabelle data-driven (practice-data); compact/Footer unverändert. |

**Verdict:** Keine ✗-Fails, keine ⚠-Warns. Seite regelkonform.

---

## Block Q — /die-praxis/ Neustrukturierung (2026-06-03)

GESAMT-Paket Teil C. Audit der neu strukturierten Über-uns-Seite gegen die 11
CLAUDE.md-Kategorien. Build grün, 0 Konsolenfehler. (Teil A /kontakt/ + Teil B
/sprechzeiten/ waren bereits installiert — siehe Commits + frühere Blöcke.)

| # | Kategorie | Status | Hinweis |
|---|---|:--:|---|
| 1 | Buttons & CTAs | ✓ | CTA-Closer Termin (primary, links) + Telefon (outline, rechts), Label „Termin"/„Anrufen". |
| 2 | Typografie | ✓ | Genau 1 H1; zweizeilige H2 navy+grau; keine Headline-Punkte. |
| 3 | Icons | ✓ | Nur fa-check (Auf-einen-Blick-Liste) + fa-phone/fa-calendar (CTA). Keine Trope-Icons. |
| 4 | Section-BG | ✓ | `var(--section-bg)`-Rhythmus; firstvisit liest `--section-bg`. `--ps` nur in lead-side/fv-Akzent, nie als Section-BG. |
| 5 | Cards & Paddings | ✓ | lead-side 20×22 (Medium); fv-card 24×28 (Large). Box-Rezept --ps in lead-side. |
| 6 | Apple-Glass | — | Nur Layout/TopBar (geteilt). |
| 7 | Content & Tonalität | ✓ | „modernste" entfernt (0 Treffer); keine Marketing-Adjektive; konkrete Ausstattung (High-End-Ultraschall, HD-Videoendoskopie). Entfernt: „Was uns ausmacht"-Tiles, Qualifikation, „Bitte mitbringen" (Redundanz). Keine Emojis. |
| 8 | SEO | ✓ | Title „Die Praxis \| Urologie Wolfratshausen — Dr. med. Sandra Kurbin"; Meta „Wolfratshausen" + „Kasse und Privat"; OG (BaseLayout); JSON-LD MedicalBusiness + founder Physician. |
| 9 | Dr. Dudek / Standorte | ✓ | Dudek auf dieser Seite nicht mehr erwähnt; ein Standort Wolfratshausen; Starnberg nur in JSON-LD areaServed (Geo) + Footer. |
| 10 | EMSELLA-Logik | — | n/a. |
| 11 | Tech | ✓ | Kein scrollIntoView/!important; SubpageHero-Bild-Hero (layout=split, frameRatio 4/3); Launcher kontaktUrl bereits „/kontakt/"; active=kontakt via BaseLayout-Map. |

**YMYL:** Ausstattungs-/Ablauf-Aussagen sachlich (Ultraschall strahlenfrei,
HD-Videoendoskopie); kein Heilversprechen. Keine Beanstandung.

**Verdict:** Keine ✗-Fails, keine ⚠-Warns. Seite regelkonform. Damit GESAMT
(Kontakt + Sprechzeiten + Die Praxis) vollständig auf dev validiert.

---

## Block R — /akupunktur/ Faktum-Korrektur (2026-06-03)

handover_2026-06-03_Akupunktur-Handakupunktur. Sachliche Korrektur: die Praxis
führt **ausschließlich koreanische Handakupunktur** durch. Build grün.

**Geändert (§1–§6):**
- JSON-LD `availableService`: name „Koreanische Handakupunktur in der Urologie",
  howPerformed „ausschließlich an der Hand".
- Methoden-Sektion → „Was die koreanische Handakupunktur ausmacht" (Tiles:
  Nur an der Hand · Mikrosystem der Hand · Besonders sanft).
- Lead-Absatz 2: „ausschließlich an der Hand", „Meridiane"-Formulierung entschärft.
- KeyFacts: neuer erster Punkt „Punkte ausschließlich an der Hand — Sie bleiben bekleidet".
- FAQ: „Unterschied Körper/Hand/Ohr" → „Warum gerade an der Hand?"; „Methoden
  ohne Nadeln" (Elektroakupunktur) entfernt.
- Meta-Description war bereits korrekt (nur Handakupunktur).

**Content/Tonalität (Kat. 7):** ✓ — keine Fremdmethode (Körper-/Ohr-/Elektro-
akupunktur) mehr als Eigenangebot. Einzige verbliebene Erwähnung „klassische
Körperakupunktur" ist eine **erlaubte Vergleichs-Abgrenzung** („verträglicher
als …"), kein Eigenangebot. Site-weite Gegenprüfung (src/, ohne Archiv): sauber.
CLAUDE.md-Regel entsprechend korrigiert (zuvor irrtümlich „Elektroakupunktur").

**Verdict:** Keine ✗-Fails, keine ⚠-Warns.

---

## Block S — CLAUDE-Audit-Fixes index/termine-online/404 (2026-06-03)

handover_2026-06-03_CLAUDE-Audit-Fixes. Behebung dreier CLAUDE.md-Verstöße.
Build grün, 0 Konsolenfehler (Quell-Ebene verifiziert).

- **index.astro (§1):** Avatar-Icon `fa-user-md` (verbotener Generic-Medical-Trope)
  → SK-Monogramm in Cormorant Italic (`--pd`). Avatar-Kreis (40px, --ps, 2px --p)
  unverändert.
- **termine-online.astro (§2):**
  - „Wichtige Hinweise"-Box: Gradient + `border-l-4 border-accent` (AI-Slop) →
    `--ps`-Box; `fa-info-circle` Leading-Icon + `flex items-center` entfernt.
  - „Online-Rezeption"-Card: `fa-laptop-medical`-Icon-Chip entfernt (Titel trägt
    die Karte); `fa-envelope` am CTA bleibt (funktional).
  - „Gut zu wissen"-Box: `fa-info-circle` entfernt + auf `--ps` vereinheitlicht.
  - `fa-check`-Listen bleiben (Status-Marker).
- **404.astro (§3):** Gradient-Section-BG → `bg-white` (flach). **Abweichung:** Der
  Patch nennt primär `--ps`, das aber laut CLAUDE nie Section-Background sein darf
  → `bg-white` (vom Patch als Alternative genannt) gewählt.

**Verifikation (Quell-Grep, ohne Archiv):** `fa-user-md`, `fa-laptop-medical`,
`fa-info-circle`-Usages, `bg-gradient-to`, `border-l-4 border-accent` → **0 Treffer**
auf Live-Seiten. (Inline-FA/Tailwind-CSS-Klassendefinitionen im dist sind keine
Nutzungen.)

**Verdict:** Keine ✗-Fails, keine ⚠-Warns.
