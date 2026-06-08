# Patch: CSP `frame-src` für CGM / CLICKDOC eServices

**Symptom:** Auf `/termine-online/` bleibt das Buchungs-iframe nach Klick auf
„Terminbuchung laden" **leer/weiß** — aber **nur auf der deployten Seite**, lokal
(`npm run dev` / `npm run preview`) funktioniert es.

**Ursache:** Die `Content-Security-Policy` in `public/.htaccess` wird nur in
Produktion (IONOS/Apache) ausgeliefert; `preview`/`dev` liefern kein `.htaccess`,
deshalb fällt der Fehler lokal nicht auf. Die `frame-src`-Direktive erlaubte nur
`https://home.cgm-life.de`. Aber der Buchungs-Flow navigiert das iframe über
mehrere Hosts:

- `home.cgm-life.de` **302-Redirect →** `clickdoc.de` (nicht erlaubt → Block)
- die CLICKDOC-App bettet `de.cgmlife.com` ein — **`cgmlife.com` ohne Bindestrich**,
  eine andere Domain als `cgm-life.de` (nicht erlaubt → Block)

Browser-Konsole zeigt z. B.:
`Framing 'https://clickdoc.de/' violates ... frame-src https://home.cgm-life.de https://www.google.com. The request has been blocked.`

**Fix:** `frame-src` um die CGM/CLICKDOC-Familien (Apex **und** Wildcard) erweitern:

```
frame-src https://cgm-life.de https://*.cgm-life.de https://cgmlife.com https://*.cgmlife.com https://clickdoc.de https://*.clickdoc.de https://www.google.com
```

## Anwenden

```bash
git apply csp-cgm-clickdoc-fix.patch     # ändert public/.htaccess + dist/.htaccess
npm run build                            # dist/ als PRODUCTION neu bauen (CSP unverändert)
git add public/.htaccess dist/.htaccess
git commit -m "fix(csp): frame-src für CGM/CLICKDOC eServices freigeben"
```

Prüfen, ob es passt, ohne zu schreiben: `git apply --check csp-cgm-clickdoc-fix.patch`

## Falls der Patch NICHT sauber appliziert

Dann weicht die CSP-Zeile in der Kopie ab. Manuell in **`public/.htaccess`**
(die Quelle; `dist/.htaccess` danach per `npm run build` nachziehen) in der
`Content-Security-Policy`-Zeile nur den `frame-src`-Teil ersetzen:

- **alt:** `frame-src https://home.cgm-life.de https://www.google.com;`
- **neu:** `frame-src https://cgm-life.de https://*.cgm-life.de https://cgmlife.com https://*.cgmlife.com https://clickdoc.de https://*.clickdoc.de https://www.google.com;`

(`https://www.google.com` ist für eingebettete Google-Maps; behalten, falls vorhanden.)

## Verifizieren

Lokal greift die CSP nicht. Zum Test eine Mini-Seite mit Meta-CSP nutzen oder nach
dem Deploy auf der Staging-Domain `/termine-online/` durchklicken: Bestandspatient/in →
„Terminbuchung laden" → das **CLICKDOC-eServices**-Widget muss erscheinen, Konsole **0
`frame-src`-Fehler**. Bis zur Terminauswahl/Anmeldung durchklicken und auf weitere
geblockte Hosts prüfen — die Wildcards decken zusätzliche CGM/clickdoc-Subdomains ab.
