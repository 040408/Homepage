# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Medical practice website for "Urologische Praxis Dr. med. Sandra Kurbin" in Wolfratshausen, Bavaria. Built as a static site with Astro 4, Tailwind CSS 3, and TypeScript (strict mode). All content is in German.

**Design system rules live in [`DESIGN_RULES.md`](./DESIGN_RULES.md)** (synced from the design handover 2026-05-25): tone of voice (Sie-Anrede, generic masculine, "Kasse → Privat" order), icon policy, button sizing, card/section padding, headline patterns, logo, and Dr. Dudek / single-location constraints. Consult it before content or visual changes.

**Practice master data (opening hours, emergency hours, phone, address, email) is centralized in `src/data/practice-data.ts` — the single source of truth.** `SprechzeitenTabelle.astro` and other consumers read from it; never hardcode opening hours again. Edit that file only.

**Acupuncture: only Korean hand acupuncture (koreanische Handakupunktur) is offered.** The practice does **not** perform classical body, ear, or electro-acupuncture as its own service. Content (`/akupunktur/` and any teaser/list) must name only Korean hand acupuncture as the method — fine sterile needles set exclusively on the hand (hand microsystem), patient stays clothed. A comparative note ("gentler than classical body acupuncture") is allowed; "Akupunktur" as a plain category/nav label is fine. Do not advertise body/ear/electro-acupuncture as something the practice does.

## Commands

- `npm run dev` / `npm start` — Dev server at http://localhost:4321
- `npm run build` — Production build (static HTML output)
- `npm run preview` — Preview production build locally

No test or lint commands are configured.

## Deploy Workflow

**IONOS Deploy Now rebuilds in CI on every push** (`.github/workflows/HomepageAstro-orchestration.yaml` → `HomepageAstro-build.yaml` runs `npm ci && npm run build` and uploads the freshly built `dist/`). The deployed artifact is the CI build, **not** the committed `dist/`. We still commit `dist/` (so the repo state matches what ships and diffs stay reviewable), but it is redundant — CI regenerates it. Always build `dist/` as **production** before committing (see note below).

**Two environments, branch-mapped (IONOS Deploy Now branch deployments):**
- `master` → production → **www.urologie-wor.de**
- `dev` → staging → **dev.urologie-wor.de**

The CI build sets `DEPLOY_ENV` per branch (`master` = `production`, any other branch = `staging`). That flag drives SEO safety **in the CI build**:
- **production** → `robots` meta `index, follow`, dynamic `robots.txt` `Allow`, real canonical/OG/JSON-LD URLs.
- **staging** → `robots` meta `noindex, nofollow`, `robots.txt` `Disallow: /` (so `dev.` is never indexed).

URLs are NOT hardcoded: `astro.config.mjs` `site` reads `process.env.SITE_URL` (IONOS injects the per-branch site URL); all pages derive canonical/OG/JSON-LD from `Astro.site`. `src/pages/robots.txt.ts` is the dynamic robots source (there is no static `public/robots.txt`).

**Every change that should go live:**
1. Edit source files in `src/` or `public/`.
2. `npm run build` — regenerates `dist/` (production output; locally `DEPLOY_ENV` is unset → defaults to production).
3. Commit both the source files AND the updated `dist/`.
4. Push (see two-step flow).

**Two-step release flow:**
1. Work on `dev`, `git push origin dev` → CI rebuilds with `DEPLOY_ENV=staging` and deploys to dev.urologie-wor.de for review.
2. Merge `dev` → `master` (PR recommended) → CI rebuilds with `DEPLOY_ENV=production` and deploys to www.urologie-wor.de.

So a change is only ever live on prod after it was on dev first.

> **Wichtig — dev `noindex` hängt am CI-Rebuild.** The `dev` site is kept out of Google **only because CI rebuilds it with `DEPLOY_ENV=staging`**. Always commit a *production*-built `dist/` (never a `DEPLOY_ENV=staging` build) — otherwise a `dev→master` merge could ship a `noindex` `dist/` to production. If IONOS is ever configured to serve the committed `dist/` verbatim instead of rebuilding, dev would inherit the production (indexable) output — verify the CI build runs.

## Architecture

**Stack:** Astro 4 + Tailwind CSS 3 + TypeScript. No JS frameworks — purely static HTML/CSS output with minimal inline vanilla JS.

**Layout:** Single shared layout `src/layouts/BaseLayout.astro` provides the full HTML shell: sticky header with desktop/mobile navigation, footer, floating CTA buttons ("Online Reception", "Back to Top"), and mobile CTA bar. All pages import and wrap content with this layout, passing `title` and `description` props.

**Pages:** ~20 `.astro` files in `src/pages/`, each a self-contained page with inline content (no CMS, no markdown, no content collections). Pages include: service pages (leistungsangebot, emsella, vorsorge, diagnostik, etc.), practice info (die-praxis, sprechzeiten), contact/appointments (kontakt, termine-online), legal (impressum, datenschutz), and FAQ.

**Contact/Sprechzeiten IA (resolved 2026-06-02):** `/kontakt/` is the single "Kontakt & Anfahrt" hub (KI-phone first, compact Sprechzeiten via `SprechzeitenTabelle variant="compact"` → link to `/sprechzeiten/`, Anfahrt **Wolfratshausen only**, secondary contact form). The Kontakt nav dropdown has exactly two entries: *Kontakt & Anfahrt* (`/kontakt/`) · *Die Praxis* (`/die-praxis/`). Two former pages are now **301 redirects** (`redirects` in `astro.config.mjs`): `/kontaktdaten-wolfratshausen/` → `/kontakt/`, `/urologie-starnberg/` → `/stationaere-eingriffe/#anfahrt`. **One Sprechstunden location: Wolfratshausen.** Starnberg is OP-venue only (Dr. Dudek, Chefarzt) within a partner-clinic network (e.g. Bad Tölz) — never a second practice/Sprechstunden location, no nav entry, no SEO landing page. The footer-Anfahrt keeps both addresses (patient travel info). The phone/SMS channel on `/kontakt/` is branded **"Digitale Rezeption"** (warm umbrella for the AI phone assistant + SMS; "KI" only in body copy, not as a headline buzzword). Project-wide alignment of this term (footer "KI-Telefonsystem", `practice-data`, `rezeption-launcher`) is a separate follow-up — currently only `/kontakt/` uses it. **Patient email runs through `anmeldung@urologie-wor.de`** — that is the only patient-facing email address; the business inboxes `urologie@`/`rechnung@kurbin.de` are for Geschäftskunden/Partner only (retention-archived) and must never be advertised to patients. Beyond email, patient contact runs primarily through the form/phone; the contact form is currently a `mailto:` placeholder, so any "deletable form" / Art. 17 claim must wait for a real, deletable form backend (legal review pending). In the Impressum the Kontakt block separates these: patient email = `anmeldung@urologie-wor.de`, Geschäftskunden/Partner = `urologie@kurbin.de`/`rechnung@kurbin.de`.

**Components:** The `src/components/` directory exists but is empty. All UI is inline within pages and the layout.

**Static assets:** Favicons and icons in `public/`. Images are referenced via paths in `public/` or external URLs.

## Design System (tailwind.config.mjs)

Custom color tokens extended in Tailwind config:
- `primary`: #7EC4DB (medical blue) with `primary-light` and `primary-dark` variants
- `accent`: #F7931E (orange, used for CTAs) with light/dark variants
- `navy`: Multiple shades including #003d6b (apobank navy)

Visual patterns used throughout: Apple Glass effect (backdrop-filter blur), gradient backgrounds (blue-50 to white), rounded corners, box shadows, smooth cubic-bezier transitions.

**Text contrast (WCAG AA, audience 55+):** Meta/caption text that carries content (address, phone, opening status) must be at least `--g600` on white. `--g500` fails WCAG AA (~3.6:1) and is too weak for the target audience — reserve it for purely decorative micro-labels. Fix contrast via color only; never shrink below the 13px (`0.8125rem`) meta baseline.

## Key Patterns

- **SEO:** Index page has extensive meta tags, Open Graph, JSON-LD structured data (`@type: MedicalBusiness`), local SEO geo tags, and canonical URLs.
- **Responsive:** Mobile-first with Tailwind breakpoints. Mobile hamburger menu with JS toggle. iOS safe area insets and `-webkit-` optimizations.
- **Mobile grid collapse:** Collapse grids on mobile via `grid-template-columns` directly — never via `--tg-cols` or any custom property. An inline value (`style="--tg-cols:N"`, or `SubpageHero`'s `splitCols` → `--split-cols`) or a later variant rule (`.x--split{… 1fr 1fr}`) otherwise out-prioritizes the media query (inline beats stylesheets; equal-specificity later rules win). Put the collapse rule **after** the base/variant declaration, and have variants read columns from a variable (`grid-template-columns:var(--split-cols, 1fr 1fr)`) so the inline only sets the variable, not the property. No `!important`.
- **Icons:** Font Awesome 6.7.2, **self-hosted + doppelt subset** — `scripts/generate-minimal-fontawesome.cjs` erzeugt (a) ein ~10 KB CSS-Subset (`public/css/fontawesome.min.css`, build-time inline) **und** (b) subsettet die **woff2-Dateien** in `public/fonts/` (`fa-solid-900.woff2`, `fa-brands-400.woff2`) auf exakt die verwendeten Icon-Glyphen (solid: ~155 KB → ~7 KB; brands ungenutzt → Stub). Quelle der Vollversion ist `node_modules/@fortawesome/fontawesome-free/webfonts/` (byte-identisch zur committeten Datei), sodass Re-Subsetting idempotent ist. **Das woff2-Subsetting braucht `pyftsubset` (`pip install fonttools brotli`) und läuft nur lokal** — im CI fehlt fonttools, dort überspringt das Script den Schritt und liefert die **committete** subset-woff2 verbatim aus. Deshalb: subset-woff2 immer mitcommitten (wie `dist/`); neues Icon hinzufügen ⇒ lokal `npm run build` (oder `npm run optimize-fa`) mit installiertem fonttools, sonst fehlt die Glyphe. No CDN, no kit.
- **Fonts — all self-hosted, no external CDNs (HARD RULE).** Never load fonts from Google Fonts, gstatic, Typekit, or any third-party host (DSGVO / no third-party requests / offline-robust). Every `@font-face` must point to a woff2 in `public/fonts/` via an **absolute** `/fonts/…` path (relative `fonts/…` breaks after Astro bundles the CSS). Current inventory: **Cormorant Garamond** (OFL, decorative Italic 500/600 pull-quotes & counter digits — `@font-face` in `src/styles/global.css`, subsets latin + latin-ext), **ITC Samuel** (`landing.css`, `.samuel` helper), **Font Awesome** (see Icons above). System/UI text uses the native font stack (`-apple-system, …`) — no web font needed. When adding a font: drop the woff2 in `public/fonts/`, add a self-hosted `@font-face` (in `global.css` if used site-wide), and download only the weights/subsets actually used.
- **Asset-Cache-Busting (`scripts/version-assets.cjs`).** Alle statischen Assets werden mit `cache-control: immutable, max-age=1 Jahr` ausgeliefert, die Dateinamen sind aber **nicht** content-gehasht — ohne Maßnahme behielten CDN/Browser eine geänderte gleichnamige Datei bis zu einem Jahr (Chromes **separater Favicon-Cache** ist besonders zäh und ignoriert „Cache leeren" oft). Daher stempelt der `build` (nach dem FA-Subsetting) per `version-assets.cjs` an **jede** versionierte Asset-URL einen 8-stelligen Content-Hash `?v=<hash>`: **Fonts** (`/fonts/*.woff2`), **Favicons** (`favicon.ico/.svg/-32x32.png`, `apple-touch-icon.png`) und **Logos** (`/components/logo-*.svg`). Bearbeitet werden alle `.astro`/`.css` unter `src/` + `public/css/fontawesome.min.css` (inline-FA). Idempotent (schreibt nur bei echter Inhaltsänderung), läuft auch im CI (reines Node, kein fonttools nötig). **Preload-`href` und `@font-face src` derselben Datei teilen denselben Hash** — sonst lädt der Browser den Font doppelt. **Nie `?v=` von Hand setzen** (das früher manuell gepflegte `?v=4` an den Favicons blieb genau deshalb stale); das Script erledigt das aus dem Dateiinhalt. Astro URL-kodiert Leerzeichen in Dateinamen zu `%20` und behält den Query.
- **Multi-location:** Site references both the Wolfratshausen main office and Starnberg clinic (separate contact pages for each).
- **Astro frontmatter:** Each page uses the `---` fenced section for imports and props interface definition.