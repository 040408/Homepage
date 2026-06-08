# Tools

CLI-Werkzeuge für Analyse und Monitoring der Praxis-Website.

## Website Quality Agents

Autonomer Agent, der eine beliebige Website technisch analysiert und einen priorisierten Bericht auf Deutsch erstellt.

### Prüfungen

| Prüfung | Was wird geprüft |
|---|---|
| Lighthouse | Performance, Accessibility, Best Practices, SEO, Core Web Vitals |
| HTTP-Header | HSTS, CSP, X-Frame-Options, Komprimierung, Redirects |
| SEO | Title, Description, Canonical, Open Graph, JSON-LD, Sitemap, Alt-Texte |
| Rechtschreibung | Deutscher Fließtext auf Tipp- und Rechtschreibfehler |
| URL-Varianten | Alle 4 Kombinationen (http/https × www/non-www) auf korrekte Weiterleitung |
| Links | Defekte Links (4xx/5xx), Weiterleitungen (3xx) |
| SSL/TLS | Zertifikat, Ablaufdatum, Protokollversion |

### Setup

```bash
cd tools/website-quality-agent
npm install
```

### Verwendung

```bash
# API-Key setzen (einmalig pro Terminal-Session)
export ANTHROPIC_API_KEY="sk-ant-..."

# Analyse starten
node index.js https://www.urologie-wor.de

# Bericht als Datei speichern
node index.js https://www.urologie-wor.de > report.md 2>/dev/null

# Vergleich mit Wettbewerber
node index.js https://www.urologie-oberland.de > vergleich.md 2>/dev/null
```

Der Agent ruft alle 7 Prüfungen automatisch auf und erstellt einen Markdown-Bericht mit Ampelsystem und priorisierten Handlungsempfehlungen. Dauer: ca. 30–60 Sekunden.

### Voraussetzungen

- Node.js >= 18
- Google Chrome (für Lighthouse)
- `ANTHROPIC_API_KEY` als Environment-Variable

---

## Website SEO Agent

Autonomer Agent, der eine Website keyword-spezifisch auf SEO analysiert und einen priorisierten Bericht auf Deutsch erstellt.

### Prüfungen

| Prüfung | Was wird geprüft |
|---|---|
| Keyword-Analyse | Vorkommen in Title, H1, H2, Meta-Description, URL, erstem Absatz, Body; Keyword-Dichte |
| On-Page SEO | Title-Länge, Meta-Description, Headings, Canonical, Open Graph, Robots-Meta, Hreflang |
| SERP-Vorschau | Simulierter Google-Snippet, Abschneidung, Keyword-Abdeckung im Snippet |
| Strukturierte Daten | JSON-LD-Schemas extrahieren und Pflichtfelder validieren |
| Interne Verlinkung | Anchor-Texte, meistverlinkte Seiten, generische Ankertexte |
| Site-Crawl | Alle Unterseiten auf Duplikate, fehlende Tags, mehrfache H1, fehlende Canonicals |

### Setup

```bash
cd tools/website-seo-agent
npm install
```

### Verwendung

```bash
# API-Key setzen (einmalig pro Terminal-Session)
export ANTHROPIC_API_KEY="sk-ant-..."

# Analyse starten
node index.js https://www.urologie-wor.de Urologe Wolfratshausen PSA

# Bericht als Datei speichern
node index.js https://www.urologie-wor.de Urologe Wolfratshausen > seo-report.md 2>/dev/null

# Wettbewerber vergleichen
node index.js https://www.urologie-oberland.de Urologe Wolfratshausen > seo-wettbewerb.md 2>/dev/null
```

Erster Parameter: URL. Alle weiteren Parameter werden als Keywords verwendet. Dauer: ca. 60–90 Sekunden.

### Voraussetzungen

- Node.js >= 18
- `ANTHROPIC_API_KEY` als Environment-Variable (kein Chrome nötig)

---

## Matomo MCP Server

MCP-Server für Claude Code, der Zugriff auf die Matomo-Analytics-Daten von urologie-wor.de gibt.

### Setup

```bash
cd tools/matomo-mcp
npm install
```

### Registrierung in Claude Code

In `~/.claude/settings.json`:

```json
{
  "mcpServers": {
    "matomo": {
      "command": "node",
      "args": ["tools/matomo-mcp/index.js"]
    }
  }
}
```

Nach Neustart von Claude Code stehen folgende Tools zur Verfügung:

| Tool | Beschreibung |
|---|---|
| `get_visits_summary` | Besuche, Absprungrate, Verweildauer |
| `get_top_pages` | Meistbesuchte Seiten |
| `get_referrers` | Traffic-Quellen |
| `get_search_keywords` | Suchbegriffe |
| `get_devices` | Desktop / Mobile / Tablet |
| `get_visits_over_time` | Besuchstrend über Zeit |

### Beispiel-Abfragen in Claude Code

- "Wie viele Besucher hatte die Seite letzte Woche?"
- "Zeig mir die Top-10 Seiten diesen Monat"
- "Welche Suchbegriffe bringen Traffic?"
- "Wie ist der Desktop/Mobile-Split?"
