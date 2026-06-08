#!/usr/bin/env node
import Anthropic from "@anthropic-ai/sdk";
import lighthouse from "lighthouse";
import * as chromeLauncher from "chrome-launcher";
import https from "https";
import http from "http";
import tls from "tls";
import { URL } from "url";

// ─── Tool Definitions (Anthropic API format) ────────────────────────────────

const tools = [
  {
    name: "run_lighthouse",
    description:
      "Führt einen Lighthouse-Audit durch. Gibt Kategorie-Scores (Performance, Accessibility, Best Practices, SEO), Core Web Vitals und fehlgeschlagene Audits zurück.",
    input_schema: {
      type: "object",
      properties: {
        url: {
          type: "string",
          description: "Die vollständige URL (inkl. https://)",
        },
        categories: {
          type: "array",
          items: {
            type: "string",
            enum: ["performance", "accessibility", "best-practices", "seo"],
          },
          description: "Welche Kategorien geprüft werden sollen. Standard: alle.",
        },
      },
      required: ["url"],
    },
  },
  {
    name: "check_http_headers",
    description:
      "Prüft HTTP-Response-Header: Sicherheitsheader (HSTS, CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy), Komprimierung, Weiterleitungen, Server-Info.",
    input_schema: {
      type: "object",
      properties: {
        url: { type: "string", description: "Die zu prüfende URL" },
      },
      required: ["url"],
    },
  },
  {
    name: "check_seo",
    description:
      "Analysiert On-Page SEO: Title, Meta-Description, Canonical, Open-Graph, Twitter-Cards, JSON-LD, robots.txt, sitemap.xml, Heading-Struktur, Bild-Alt-Texte.",
    input_schema: {
      type: "object",
      properties: {
        url: { type: "string", description: "Die zu analysierende URL" },
      },
      required: ["url"],
    },
  },
  {
    name: "check_broken_links",
    description:
      "Crawlt die Seite und prüft alle Links auf HTTP-Status. Meldet defekte Links (4xx, 5xx), Weiterleitungen (3xx) und unerreichbare URLs.",
    input_schema: {
      type: "object",
      properties: {
        url: { type: "string", description: "Die Startseite" },
        max_links: {
          type: "number",
          description: "Maximale Anzahl zu prüfender Links. Standard: 50.",
        },
      },
      required: ["url"],
    },
  },
  {
    name: "check_ssl",
    description:
      "Prüft SSL/TLS-Zertifikat: Gültigkeit, Ablaufdatum, Aussteller, Protokollversion, SAN-Einträge.",
    input_schema: {
      type: "object",
      properties: {
        url: { type: "string", description: "Die zu prüfende URL" },
      },
      required: ["url"],
    },
  },
  {
    name: "check_spelling",
    description:
      "Lädt eine Seite, extrahiert den sichtbaren Fließtext (ohne Navigation, Footer, Scripts, Styles) und gibt ihn zurück, damit Rechtschreib- und Tippfehler im deutschen Text analysiert werden können.",
    input_schema: {
      type: "object",
      properties: {
        url: { type: "string", description: "Die zu prüfende URL" },
      },
      required: ["url"],
    },
  },
  {
    name: "check_url_variants",
    description:
      "Prüft alle 4 URL-Varianten (http/https × www/non-www): Erreichbarkeit, Weiterleitungskette und ob korrekt auf die kanonische URL weitergeleitet wird.",
    input_schema: {
      type: "object",
      properties: {
        url: { type: "string", description: "Die kanonische URL (z.B. https://www.example.com)" },
      },
      required: ["url"],
    },
  },
];

// ─── Tool Implementations ───────────────────────────────────────────────────

async function runLighthouse(url, categories) {
  const chrome = await chromeLauncher.launch({
    chromeFlags: ["--headless=new", "--no-sandbox", "--disable-gpu"],
  });
  try {
    const opts = {
      port: chrome.port,
      output: "json",
      onlyCategories: categories || [
        "performance",
        "accessibility",
        "best-practices",
        "seo",
      ],
    };
    const result = await lighthouse(url, opts);
    const lhr = result.lhr;

    const categoryScores = {};
    for (const [key, cat] of Object.entries(lhr.categories)) {
      categoryScores[key] = {
        title: cat.title,
        score: cat.score !== null ? Math.round(cat.score * 100) : null,
      };
    }

    const metricIds = [
      "first-contentful-paint",
      "largest-contentful-paint",
      "total-blocking-time",
      "cumulative-layout-shift",
      "speed-index",
      "interactive",
      "server-response-time",
    ];
    const metrics = {};
    for (const id of metricIds) {
      const audit = lhr.audits[id];
      if (audit) {
        metrics[id] = {
          title: audit.title,
          displayValue: audit.displayValue || "n/a",
          score: audit.score !== null ? Math.round(audit.score * 100) : null,
          numericValue: audit.numericValue,
        };
      }
    }

    const failedAudits = Object.values(lhr.audits)
      .filter(
        (a) =>
          a.score !== null &&
          a.score < 0.9 &&
          !["notApplicable", "informative", "manual"].includes(
            a.scoreDisplayMode
          )
      )
      .map((a) => ({
        id: a.id,
        title: a.title,
        score: Math.round(a.score * 100),
        displayValue: a.displayValue || "",
      }))
      .sort((a, b) => a.score - b.score)
      .slice(0, 20);

    const opportunities = Object.values(lhr.audits)
      .filter(
        (a) =>
          a.details?.type === "opportunity" &&
          a.details?.overallSavingsMs > 100
      )
      .map((a) => ({
        title: a.title,
        savingsMs: Math.round(a.details.overallSavingsMs),
      }))
      .sort((a, b) => b.savingsMs - a.savingsMs);

    return { categoryScores, metrics, failedAudits, opportunities };
  } finally {
    await chrome.kill();
  }
}

function fetchUrl(targetUrl, method = "GET", followRedirects = 5) {
  return new Promise((resolve, reject) => {
    const redirectChain = [];

    function doRequest(currentUrl, remaining) {
      const parsed = new URL(currentUrl);
      const mod = parsed.protocol === "https:" ? https : http;
      const opts = {
        hostname: parsed.hostname,
        port: parsed.port || (parsed.protocol === "https:" ? 443 : 80),
        path: parsed.pathname + parsed.search,
        method,
        headers: {
          "User-Agent": "WebsiteQualityAgent/1.0",
        },
        timeout: 15000,
      };

      const req = mod.request(opts, (res) => {
        if ([301, 302, 303, 307, 308].includes(res.statusCode) && remaining > 0) {
          const location = res.headers.location;
          const resolved = location.startsWith("http")
            ? location
            : new URL(location, currentUrl).href;
          redirectChain.push({
            from: currentUrl,
            to: resolved,
            status: res.statusCode,
          });
          res.resume();
          doRequest(resolved, remaining - 1);
          return;
        }

        let data = "";
        res.setEncoding("utf8");
        res.on("data", (chunk) => (data += chunk));
        res.on("end", () =>
          resolve({
            statusCode: res.statusCode,
            headers: res.headers,
            body: data,
            finalUrl: currentUrl,
            redirectChain,
          })
        );
      });
      req.on("timeout", () => {
        req.destroy();
        reject(new Error("Timeout"));
      });
      req.on("error", reject);
      req.end();
    }

    doRequest(targetUrl, followRedirects);
  });
}

function headUrl(targetUrl, timeoutMs = 10000) {
  return new Promise((resolve, reject) => {
    const parsed = new URL(targetUrl);
    const mod = parsed.protocol === "https:" ? https : http;
    const req = mod.request(
      {
        hostname: parsed.hostname,
        port: parsed.port || (parsed.protocol === "https:" ? 443 : 80),
        path: parsed.pathname + parsed.search,
        method: "HEAD",
        headers: { "User-Agent": "WebsiteQualityAgent/1.0" },
        timeout: timeoutMs,
      },
      (res) => {
        res.resume();
        resolve({ statusCode: res.statusCode, headers: res.headers });
      }
    );
    req.on("timeout", () => {
      req.destroy();
      reject(new Error("Timeout"));
    });
    req.on("error", reject);
    req.end();
  });
}

async function checkHttpHeaders(url) {
  // Fetch with Accept-Encoding to test compression support
  const parsed = new URL(url);
  const mod = parsed.protocol === "https:" ? https : http;
  const result = await new Promise((resolve, reject) => {
    const req = mod.request({
      hostname: parsed.hostname,
      path: parsed.pathname + parsed.search,
      method: "GET",
      headers: { "User-Agent": "WebsiteQualityAgent/1.0", "Accept-Encoding": "gzip, deflate, br" },
      timeout: 15000,
    }, (res) => {
      res.resume();
      res.on("end", () => resolve({ statusCode: res.statusCode, headers: res.headers }));
    });
    req.on("timeout", () => { req.destroy(); reject(new Error("Timeout")); });
    req.on("error", reject);
    req.end();
  });

  const securityHeaders = {
    "strict-transport-security": {
      value: result.headers["strict-transport-security"] || null,
      present: !!result.headers["strict-transport-security"],
      recommendation: "Sollte gesetzt sein mit max-age >= 31536000",
    },
    "content-security-policy": {
      value: result.headers["content-security-policy"]
        ? `(${result.headers["content-security-policy"].length} Zeichen)`
        : null,
      present: !!result.headers["content-security-policy"],
      recommendation: "Sollte gesetzt sein um XSS zu verhindern",
    },
    "x-frame-options": {
      value: result.headers["x-frame-options"] || null,
      present: !!result.headers["x-frame-options"],
      recommendation: "DENY oder SAMEORIGIN",
    },
    "x-content-type-options": {
      value: result.headers["x-content-type-options"] || null,
      present: !!result.headers["x-content-type-options"],
      recommendation: 'Sollte "nosniff" sein',
    },
    "referrer-policy": {
      value: result.headers["referrer-policy"] || null,
      present: !!result.headers["referrer-policy"],
      recommendation: "strict-origin-when-cross-origin empfohlen",
    },
    "permissions-policy": {
      value: result.headers["permissions-policy"] || null,
      present: !!result.headers["permissions-policy"],
      recommendation: "Sollte gesetzt sein um Browser-Features einzuschränken",
    },
  };

  const compression = result.headers["content-encoding"] || "keine";
  const server = result.headers["server"] || "nicht angegeben";
  const xPoweredBy = result.headers["x-powered-by"] || null;

  return {
    statusCode: result.statusCode,
    redirectChain: result.redirectChain,
    securityHeaders,
    compression,
    server,
    xPoweredBy: xPoweredBy
      ? { value: xPoweredBy, warning: "Sollte entfernt werden (Information Leakage)" }
      : null,
  };
}

async function checkSeo(url) {
  const result = await fetchUrl(url);
  const html = result.body;
  const origin = new URL(url).origin;

  const extract = (regex) => {
    const m = html.match(regex);
    return m ? m[1] : null;
  };
  const extractAll = (regex) => {
    const matches = [];
    let m;
    const re = new RegExp(regex.source, regex.flags.includes("g") ? regex.flags : regex.flags + "g");
    while ((m = re.exec(html)) !== null) matches.push(m[1]);
    return matches;
  };

  const title = extract(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const metaDescription = extract(/<meta[^>]+name=["']description["'][^>]+content=["']([\s\S]*?)["']/i)
    || extract(/<meta[^>]+content=["']([\s\S]*?)["'][^>]+name=["']description["']/i);
  const canonical = extract(/<link[^>]+rel=["']canonical["'][^>]+href=["']([\s\S]*?)["']/i)
    || extract(/<link[^>]+href=["']([\s\S]*?)["'][^>]+rel=["']canonical["']/i);

  const ogTags = {};
  const ogRegex = /<meta[^>]+property=["'](og:[^"']+)["'][^>]+content=["']([^"']*)["']/gi;
  let m;
  while ((m = ogRegex.exec(html)) !== null) ogTags[m[1]] = m[2];

  const twitterTags = {};
  const twRegex = /<meta[^>]+name=["'](twitter:[^"']+)["'][^>]+content=["']([^"']*)["']/gi;
  while ((m = twRegex.exec(html)) !== null) twitterTags[m[1]] = m[2];

  const jsonLdBlocks = extractAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi);
  const jsonLdTypes = jsonLdBlocks.map((block) => {
    try {
      const parsed = JSON.parse(block);
      return parsed["@type"] || "unknown";
    } catch {
      return "parse_error";
    }
  });

  const headings = {};
  for (let i = 1; i <= 6; i++) {
    const re = new RegExp(`<h${i}[^>]*>`, "gi");
    headings[`h${i}`] = (html.match(re) || []).length;
  }

  const totalImages = (html.match(/<img\b/gi) || []).length;
  // Only count images missing the alt attribute entirely — alt="" is valid for decorative images (WCAG)
  const imagesWithoutAlt = (html.match(/<img(?![^>]*\balt=)[^>]*>/gi) || []).length;

  let robotsTxt = null;
  try {
    const r = await fetchUrl(`${origin}/robots.txt`);
    robotsTxt = { status: r.statusCode, accessible: r.statusCode === 200 };
  } catch {
    robotsTxt = { status: "error", accessible: false };
  }

  let sitemap = null;
  for (const path of ["/sitemap-index.xml", "/sitemap.xml"]) {
    try {
      const r = await fetchUrl(`${origin}${path}`);
      if (r.statusCode === 200) {
        sitemap = { status: r.statusCode, accessible: true, url: `${origin}${path}` };
        break;
      }
    } catch { /* try next */ }
  }
  if (!sitemap) sitemap = { status: 404, accessible: false };

  return {
    title: title ? { value: title.trim(), length: title.trim().length } : null,
    metaDescription: metaDescription
      ? { value: metaDescription.substring(0, 200), length: metaDescription.length }
      : null,
    canonical,
    openGraph: ogTags,
    twitterCards: twitterTags,
    jsonLd: { count: jsonLdBlocks.length, types: jsonLdTypes },
    headings,
    images: { total: totalImages, withoutAlt: imagesWithoutAlt },
    robotsTxt,
    sitemap,
  };
}

async function checkBrokenLinks(url, maxLinks = 50) {
  const result = await fetchUrl(url);
  const html = result.body;

  const hrefRegex = /<a[^>]+href=["']([^"'#]+?)["']/gi;
  const hrefs = new Set();
  let m;
  while ((m = hrefRegex.exec(html)) !== null) {
    const href = m[1].trim();
    if (href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("javascript:")) continue;
    try {
      const resolved = new URL(href, url).href;
      hrefs.add(resolved);
    } catch { /* skip invalid */ }
  }

  const links = [...hrefs].slice(0, maxLinks);
  const concurrency = 5;
  const results = [];
  let index = 0;

  async function worker() {
    while (index < links.length) {
      const i = index++;
      const link = links[i];
      try {
        const res = await headUrl(link);
        results.push({ url: link, status: res.statusCode });
      } catch (err) {
        results.push({ url: link, status: "error", error: err.message });
      }
    }
  }

  await Promise.all(Array.from({ length: Math.min(concurrency, links.length) }, worker));

  const ok = results.filter((r) => r.status >= 200 && r.status < 300);
  const redirects = results.filter((r) => r.status >= 300 && r.status < 400);
  const broken = results.filter((r) => typeof r.status === "number" && r.status >= 400);
  const errors = results.filter((r) => r.status === "error");

  return {
    totalChecked: results.length,
    ok: ok.length,
    redirects: redirects.length,
    broken: broken.length,
    errors: errors.length,
    brokenDetails: broken.map((r) => ({ url: r.url, status: r.status })),
    errorDetails: errors.map((r) => ({ url: r.url, error: r.error })),
    redirectDetails: redirects.map((r) => ({ url: r.url, status: r.status })),
  };
}

async function checkSsl(url) {
  const hostname = new URL(url).hostname;
  return new Promise((resolve, reject) => {
    const socket = tls.connect(443, hostname, { servername: hostname }, () => {
      const cert = socket.getPeerCertificate(true);
      const protocol = socket.getProtocol();

      const validFrom = new Date(cert.valid_from);
      const validTo = new Date(cert.valid_to);
      const daysUntilExpiry = Math.floor((validTo - Date.now()) / 86400000);

      let chainDepth = 0;
      let current = cert;
      while (current && current.issuerCertificate && current.issuerCertificate !== current) {
        chainDepth++;
        current = current.issuerCertificate;
        if (chainDepth > 10) break;
      }

      const san = cert.subjectaltname
        ? cert.subjectaltname.split(",").map((s) => s.trim())
        : [];

      socket.destroy();
      resolve({
        subject: cert.subject?.CN || cert.subject?.O || "unknown",
        issuer: cert.issuer?.O || cert.issuer?.CN || "unknown",
        validFrom: validFrom.toISOString(),
        validTo: validTo.toISOString(),
        daysUntilExpiry,
        expiryWarning: daysUntilExpiry < 30,
        protocol,
        san,
        chainDepth,
        serialNumber: cert.serialNumber,
      });
    });

    socket.on("error", (err) => reject(err));
    socket.setTimeout(10000, () => {
      socket.destroy();
      reject(new Error("SSL connection timeout"));
    });
  });
}

async function checkSpelling(url) {
  const result = await fetchUrl(url);
  let html = result.body;

  // Remove non-visible blocks entirely
  html = html.replace(/<script[\s\S]*?<\/script>/gi, " ");
  html = html.replace(/<style[\s\S]*?<\/style>/gi, " ");
  html = html.replace(/<nav[\s\S]*?<\/nav>/gi, " ");
  html = html.replace(/<footer[\s\S]*?<\/footer>/gi, " ");
  html = html.replace(/<!--[\s\S]*?-->/g, " ");

  // Strip remaining tags
  html = html.replace(/<[^>]+>/g, " ");

  // Decode common HTML entities
  html = html
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&#\d+;/g, " ");

  // Collapse whitespace and trim
  const text = html.replace(/\s+/g, " ").trim();

  return { url, textLength: text.length, text };
}

async function checkUrlVariants(url) {
  const parsed = new URL(url);
  const hostname = parsed.hostname; // e.g. www.example.com
  const bare = hostname.startsWith("www.") ? hostname.slice(4) : hostname;
  const www = hostname.startsWith("www.") ? hostname : `www.${hostname}`;

  const variants = [
    { label: "http://non-www", url: `http://${bare}/` },
    { label: "http://www",     url: `http://${www}/` },
    { label: "https://non-www", url: `https://${bare}/` },
    { label: "https://www",    url: `https://${www}/` },
  ];

  const canonical = url.endsWith("/") ? url : url + "/";

  const results = await Promise.all(variants.map(async ({ label, url: variantUrl }) => {
    try {
      const res = await fetchUrl(variantUrl, "GET", 5);
      const redirectsToCanonical =
        res.finalUrl === canonical ||
        res.finalUrl === canonical.replace(/\/$/, "") ||
        res.redirectChain.some(r => r.to === canonical || r.to === canonical.replace(/\/$/, ""));
      return {
        label,
        url: variantUrl,
        status: res.statusCode,
        finalUrl: res.finalUrl,
        redirectChain: res.redirectChain,
        redirectsToCanonical,
      };
    } catch (err) {
      return { label, url: variantUrl, status: "error", error: err.message, redirectsToCanonical: false };
    }
  }));

  const allOk = results.every(r => r.redirectsToCanonical);
  return { canonical, variants: results, allRedirectCorrectly: allOk };
}

// ─── Tool Dispatcher ────────────────────────────────────────────────────────

async function executeTool(name, input) {
  try {
    switch (name) {
      case "run_lighthouse":
        return await runLighthouse(input.url, input.categories);
      case "check_http_headers":
        return await checkHttpHeaders(input.url);
      case "check_seo":
        return await checkSeo(input.url);
      case "check_broken_links":
        return await checkBrokenLinks(input.url, input.max_links);
      case "check_ssl":
        return await checkSsl(input.url);
      case "check_spelling":
        return await checkSpelling(input.url);
      case "check_url_variants":
        return await checkUrlVariants(input.url);
      default:
        return { error: `Unbekanntes Tool: ${name}` };
    }
  } catch (err) {
    return { error: `${name} fehlgeschlagen: ${err.message}` };
  }
}

// ─── Agent Loop ─────────────────────────────────────────────────────────────

const SYSTEM_PROMPT = `Du bist ein Website-Qualitätsanalyst. Du erhältst eine URL und führst eine umfassende technische Qualitätsanalyse durch.

Du hast folgende Werkzeuge:
- run_lighthouse: Lighthouse-Audit (Performance, Accessibility, Best Practices, SEO, Core Web Vitals)
- check_http_headers: Sicherheits- und Server-Header prüfen
- check_seo: On-Page SEO-Analyse
- check_broken_links: Defekte Links finden
- check_ssl: SSL/TLS-Zertifikat prüfen
- check_spelling: Extrahiert den sichtbaren Fließtext einer Seite für Rechtschreibprüfung
- check_url_variants: Prüft alle 4 URL-Varianten (http/https × www/non-www) auf Erreichbarkeit und korrekte Weiterleitung zur kanonischen URL

## Aufgabe:
1. Führe ALLE 7 Prüfungen für die URL durch.
2. Du kannst mehrere Tools gleichzeitig aufrufen.
3. Rufe jedes Werkzeug genau einmal auf.
4. Für check_spelling: Analysiere den zurückgegebenen Text auf Rechtschreib- und Tippfehler im Deutschen.
   - Ignoriere: medizinische Fachbegriffe, Eigennamen, Abkürzungen (PSA, HPV etc.), Markennamen, URLs
   - Melde nur eindeutige Tipp- oder Rechtschreibfehler mit Fundstelle und Korrekturvorschlag

## Ausgabeformat:
Erstelle einen Bericht auf Deutsch im Markdown-Format:

# Website-Qualitätsbericht: [URL]
**Datum:** [heutiges Datum]

## Zusammenfassung
[Kurze Zusammenfassung mit Ampelsystem: 🟢 gut, 🟡 verbesserungswürdig, 🔴 kritisch]

## 1. Performance & Core Web Vitals
[Scores und Metriken als Tabelle]

## 2. Barrierefreiheit (Accessibility)
[Score und wichtigste Probleme]

## 3. Sicherheit
### 3.1 SSL/TLS
[Zertifikatsinformationen]
### 3.2 HTTP-Sicherheitsheader
[Header-Analyse als Tabelle mit ✅/❌]

## 4. SEO
[On-Page SEO-Ergebnisse]

## 5. Rechtschreibprüfung
[Gefundene Fehler als Tabelle: Fehler | Korrektur | Kontext — oder "Keine Fehler gefunden"]

## 6. URL-Varianten & Weiterleitungen
[Tabelle mit allen 4 Varianten: http/https × www/non-www, Status, Ziel-URL, korrekte Weiterleitung ✅/❌]

## 7. Defekte Links
[Ergebnisse der Link-Prüfung]

## 8. Empfehlungen
[Priorisierte, konkrete Handlungsempfehlungen]

Verwende konkrete Zahlen und Fakten. Sei präzise und praxisorientiert.`;

async function main() {
  const url = process.argv[2];
  if (!url) {
    console.error("Verwendung: node index.js <URL>");
    console.error("Beispiel:   node index.js https://www.example.com");
    process.exit(1);
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    console.error("Fehler: ANTHROPIC_API_KEY ist nicht gesetzt.");
    console.error("export ANTHROPIC_API_KEY='sk-ant-...'");
    process.exit(1);
  }

  const client = new Anthropic();
  const messages = [
    {
      role: "user",
      content: `Analysiere die folgende Website: ${url}`,
    },
  ];

  const MAX_ITERATIONS = 10;
  let iteration = 0;

  process.stderr.write(`\n🔍 Website-Qualitätsanalyse gestartet für: ${url}\n\n`);

  while (iteration < MAX_ITERATIONS) {
    iteration++;
    process.stderr.write(`[Iteration ${iteration}] Claude denkt nach...\n`);

    const response = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 8192,
      system: SYSTEM_PROMPT,
      tools,
      messages,
    });

    if (response.stop_reason === "end_turn") {
      const text = response.content
        .filter((b) => b.type === "text")
        .map((b) => b.text)
        .join("\n");
      console.log(text);
      break;
    }

    // Collect tool uses
    const toolUses = response.content.filter((b) => b.type === "tool_use");
    if (toolUses.length === 0) {
      const text = response.content
        .filter((b) => b.type === "text")
        .map((b) => b.text)
        .join("\n");
      console.log(text);
      break;
    }

    // Add assistant response to messages
    messages.push({ role: "assistant", content: response.content });

    // Execute all tool calls (parallel if multiple)
    const toolResults = await Promise.all(
      toolUses.map(async (toolUse) => {
        process.stderr.write(`  ⚙️  ${toolUse.name} wird ausgeführt...\n`);
        const result = await executeTool(toolUse.name, toolUse.input);
        process.stderr.write(`  ✅ ${toolUse.name} abgeschlossen\n`);
        return {
          type: "tool_result",
          tool_use_id: toolUse.id,
          content: JSON.stringify(result),
        };
      })
    );

    messages.push({ role: "user", content: toolResults });
  }

  if (iteration >= MAX_ITERATIONS) {
    process.stderr.write("⚠️  Maximale Iterationen erreicht.\n");
  }

  process.stderr.write("\n✨ Analyse abgeschlossen.\n");
}

main().catch((err) => {
  console.error("Fehler:", err.message);
  process.exit(1);
});
