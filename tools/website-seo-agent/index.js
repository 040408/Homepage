#!/usr/bin/env node
import Anthropic from "@anthropic-ai/sdk";
import https from "https";
import http from "http";
import { URL } from "url";

// ─── Tool Definitions ────────────────────────────────────────────────────────

const tools = [
  {
    name: "analyze_on_page_seo",
    description:
      "Analysiert On-Page SEO einer URL: Title, Meta-Description, Canonical, Robots-Meta, Hreflang, Open-Graph-Tags, Heading-Struktur (H1–H3 mit Text), Bilder ohne Alt-Text, interne vs. externe Links, SERP-Preview.",
    input_schema: {
      type: "object",
      properties: {
        url: { type: "string", description: "Die zu analysierende URL" },
      },
      required: ["url"],
    },
  },
  {
    name: "analyze_keyword_density",
    description:
      "Prüft wie gut eine Seite für die übergebenen Keywords optimiert ist: Vorkommen in Title, H1, H2, Meta-Description, URL-Pfad, erstem Absatz und Body; berechnet Keyword-Dichte.",
    input_schema: {
      type: "object",
      properties: {
        url: { type: "string", description: "Die zu analysierende URL" },
        keywords: {
          type: "array",
          items: { type: "string" },
          description: "Liste der zu prüfenden Keywords",
        },
      },
      required: ["url", "keywords"],
    },
  },
  {
    name: "extract_structured_data",
    description:
      "Extrahiert und validiert alle JSON-LD-Blöcke: welche @type-Schemas vorhanden sind, ob Pflichtfelder gesetzt sind, und ob die Implementierung Schema.org-konform ist.",
    input_schema: {
      type: "object",
      properties: {
        url: { type: "string", description: "Die zu analysierende URL" },
      },
      required: ["url"],
    },
  },
  {
    name: "analyze_internal_links",
    description:
      "Kartiert alle internen Links einer Seite mit Anchor-Texten. Identifiziert meistverlinkte Seiten, generische Ankertexte (hier, mehr, klicken) und Links ohne Ankertext.",
    input_schema: {
      type: "object",
      properties: {
        url: { type: "string", description: "Die Startseite" },
      },
      required: ["url"],
    },
  },
  {
    name: "crawl_site",
    description:
      "Crawlt alle intern verlinkten Seiten und prüft site-weit auf: doppelte Titles/Descriptions, fehlende Meta-Tags, mehrere H1-Tags, fehlende Canonicals, HTTP-Statusfehler.",
    input_schema: {
      type: "object",
      properties: {
        url: { type: "string", description: "Die Startseite" },
        max_pages: {
          type: "number",
          description: "Maximale Anzahl zu crawlender Seiten. Standard: 20.",
        },
      },
      required: ["url"],
    },
  },
  {
    name: "generate_serp_preview",
    description:
      "Simuliert wie die Seite im Google-Suchergebnis erscheint: Display-URL, gekürzter Title und Description auf SERP-Länge, Keyword-Vorkommen im Snippet, Hinweise auf Abschneidung.",
    input_schema: {
      type: "object",
      properties: {
        url: { type: "string", description: "Die zu prüfende URL" },
        keywords: {
          type: "array",
          items: { type: "string" },
          description: "Keywords die im Snippet hervorgehoben werden sollen",
        },
      },
      required: ["url", "keywords"],
    },
  },
];

// ─── HTTP Helpers ─────────────────────────────────────────────────────────────

function fetchUrl(targetUrl, method = "GET", followRedirects = 5) {
  return new Promise((resolve, reject) => {
    const redirectChain = [];

    function doRequest(currentUrl, remaining) {
      const parsed = new URL(currentUrl);
      const mod = parsed.protocol === "https:" ? https : http;
      const req = mod.request(
        {
          hostname: parsed.hostname,
          port: parsed.port || (parsed.protocol === "https:" ? 443 : 80),
          path: parsed.pathname + parsed.search,
          method,
          headers: { "User-Agent": "WebsiteSEOAgent/1.0" },
          timeout: 15000,
        },
        (res) => {
          if ([301, 302, 303, 307, 308].includes(res.statusCode) && remaining > 0) {
            const location = res.headers.location;
            const resolved = location.startsWith("http")
              ? location
              : new URL(location, currentUrl).href;
            redirectChain.push({ from: currentUrl, to: resolved, status: res.statusCode });
            res.resume();
            doRequest(resolved, remaining - 1);
            return;
          }
          let data = "";
          res.setEncoding("utf8");
          res.on("data", (chunk) => (data += chunk));
          res.on("end", () =>
            resolve({ statusCode: res.statusCode, headers: res.headers, body: data, finalUrl: currentUrl, redirectChain })
          );
        }
      );
      req.on("timeout", () => { req.destroy(); reject(new Error("Timeout")); });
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
        headers: { "User-Agent": "WebsiteSEOAgent/1.0" },
        timeout: timeoutMs,
      },
      (res) => { res.resume(); resolve({ statusCode: res.statusCode, headers: res.headers }); }
    );
    req.on("timeout", () => { req.destroy(); reject(new Error("Timeout")); });
    req.on("error", reject);
    req.end();
  });
}

// ─── HTML Utilities ───────────────────────────────────────────────────────────

function stripHtml(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, " ")
    .replace(/&#\d+;/g, " ")
    .replace(/\s+/g, " ").trim();
}

function extractMeta(html, name) {
  return (
    html.match(new RegExp(`<meta[^>]+name=["']${name}["'][^>]+content=["']([^"']*)["']`, "i"))?.[1] ||
    html.match(new RegExp(`<meta[^>]+content=["']([^"']*)["'][^>]+name=["']${name}["']`, "i"))?.[1] ||
    null
  );
}

function extractInternalLinks(html, baseUrl) {
  const origin = new URL(baseUrl).origin;
  const links = [];
  const hrefRegex = /<a([^>]*)>/gi;
  let m;
  while ((m = hrefRegex.exec(html)) !== null) {
    const attrs = m[1];
    const hrefMatch = attrs.match(/href=["']([^"'#][^"']*)["']/i);
    if (!hrefMatch) continue;
    const raw = hrefMatch[1].trim();
    if (raw.startsWith("mailto:") || raw.startsWith("tel:") || raw.startsWith("javascript:")) continue;
    try {
      const resolved = new URL(raw, baseUrl).href.split("#")[0];
      if (!resolved.startsWith(origin)) continue;
      // Extract anchor text from full tag match context
      const anchorMatch = html.slice(m.index).match(/<a[^>]*>([\s\S]*?)<\/a>/i);
      const anchorText = anchorMatch ? stripHtml(anchorMatch[1]).trim() : "";
      links.push({ href: resolved, anchor: anchorText });
    } catch { /* skip invalid */ }
  }
  return links;
}

// ─── Tool Implementations ─────────────────────────────────────────────────────

async function analyzeOnPageSeo(url) {
  const res = await fetchUrl(url);
  const html = res.body;
  const finalUrl = res.finalUrl;

  const extract = (regex) => html.match(regex)?.[1] ?? null;
  const extractAll = (regex) => {
    const out = [];
    let m;
    const re = new RegExp(regex.source, "gi");
    while ((m = re.exec(html)) !== null) out.push(m[1]);
    return out;
  };

  const title = extract(/<title[^>]*>([\s\S]*?)<\/title>/i)?.trim() ?? null;
  const metaDescription = extractMeta(html, "description");
  const canonical = extract(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']*)["']/i) ||
    extract(/<link[^>]+href=["']([^"']*)["'][^>]+rel=["']canonical["']/i);
  const robotsMeta = extractMeta(html, "robots");

  // Hreflang
  const hreflang = [];
  const hlRegex = /<link[^>]+rel=["']alternate["'][^>]+hreflang=["']([^"']*)["'][^>]+href=["']([^"']*)["']/gi;
  let hlm;
  while ((hlm = hlRegex.exec(html)) !== null) hreflang.push({ lang: hlm[1], href: hlm[2] });

  // Open Graph
  const og = {};
  const ogRegex = /<meta[^>]+property=["'](og:[^"']+)["'][^>]+content=["']([^"']*)["']/gi;
  let ogm;
  while ((ogm = ogRegex.exec(html)) !== null) og[ogm[1]] = ogm[2];
  const ogRequired = ["og:title", "og:description", "og:image", "og:url"];
  const ogMissing = ogRequired.filter((k) => !og[k]);

  // Headings
  const h1s = extractAll(/<h1[^>]*>([\s\S]*?)<\/h1>/i).map((t) => stripHtml(t).trim());
  const h2s = extractAll(/<h2[^>]*>([\s\S]*?)<\/h2>/i).map((t) => stripHtml(t).trim());
  const h3s = extractAll(/<h3[^>]*>([\s\S]*?)<\/h3>/i).map((t) => stripHtml(t).trim());

  // Images
  const totalImages = (html.match(/<img\b/gi) || []).length;
  const imagesWithoutAlt = (html.match(/<img(?![^>]*\balt=)[^>]*>/gi) || []).length;

  // Links
  const internalLinks = extractInternalLinks(html, finalUrl);
  const externalLinkCount = (html.match(/href=["']https?:\/\/(?![^"']*${new URL(finalUrl).hostname})[^"']*/gi) || []).length;

  // Title / description quality checks
  const titleLen = title?.length ?? 0;
  const descLen = metaDescription?.length ?? 0;

  return {
    finalUrl,
    title: title ? { value: title, length: titleLen, optimal: titleLen >= 40 && titleLen <= 60, tooShort: titleLen < 40, tooLong: titleLen > 60 } : null,
    metaDescription: metaDescription ? { value: metaDescription, length: descLen, optimal: descLen >= 120 && descLen <= 155, tooShort: descLen < 120, tooLong: descLen > 155 } : null,
    canonical: canonical ? { value: canonical, matchesFinalUrl: canonical === finalUrl || canonical === finalUrl.replace(/\/$/, "") } : null,
    robotsMeta,
    hreflang,
    openGraph: { tags: og, missing: ogMissing },
    headings: {
      h1Count: h1s.length,
      h1Texts: h1s,
      h2Count: h2s.length,
      h2Texts: h2s.slice(0, 10),
      h3Count: h3s.length,
      multipleH1: h1s.length > 1,
    },
    images: { total: totalImages, withoutAlt: imagesWithoutAlt },
    links: { internalCount: internalLinks.length, externalCount: externalLinkCount },
  };
}

async function analyzeKeywordDensity(url, keywords) {
  const res = await fetchUrl(url);
  const html = res.body;

  const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.trim() ?? "";
  const metaDescription = extractMeta(html, "description") ?? "";
  const h1Text = (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1] ?? "").replace(/<[^>]+>/g, " ").trim();
  const h2Texts = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)]
    .map((m) => m[1].replace(/<[^>]+>/g, " ").trim())
    .join(" ");

  // First paragraph after H1
  const afterH1 = html.slice(html.search(/<h1[^>]*>/i));
  const firstParagraph = afterH1.match(/<p[^>]*>([\s\S]*?)<\/p>/i)?.[1]?.replace(/<[^>]+>/g, " ")?.trim() ?? "";

  // Body text (strip scripts/styles/nav/footer)
  const bodyText = stripHtml(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<nav[\s\S]*?<\/nav>/gi, " ")
      .replace(/<footer[\s\S]*?<\/footer>/gi, " ")
      .replace(/<header[\s\S]*?<\/header>/gi, " ")
  );
  const bodyWords = bodyText.split(/\s+/).filter(Boolean);
  const urlPath = new URL(res.finalUrl).pathname.toLowerCase();

  // Count exact substring occurrences (case-insensitive)
  const countExact = (str, term) => {
    let n = 0, pos = 0;
    const s = str.toLowerCase(), t = term.toLowerCase();
    while ((pos = s.indexOf(t, pos)) !== -1) { n++; pos += t.length; }
    return n;
  };

  // Count proximity occurrences: all words of phrase within WINDOW words of each other
  const PROXIMITY_WINDOW = 5;
  const countProximity = (words, phrase) => {
    const parts = phrase.toLowerCase().split(/\s+/);
    if (parts.length < 2) return countExact(words.join(" "), phrase);
    let hits = 0;
    for (let i = 0; i < words.length; i++) {
      if (words[i].toLowerCase().startsWith(parts[0])) {
        const window = words.slice(i, i + parts.length + PROXIMITY_WINDOW).map(w => w.toLowerCase());
        if (parts.every(p => window.some(w => w.startsWith(p)))) hits++;
      }
    }
    return hits;
  };

  const results = keywords.map((kw) => {
    const isPhrase = kw.includes(" ");
    const bodyExact = countExact(bodyText, kw);
    const bodyProximity = isPhrase ? countProximity(bodyWords, kw) : bodyExact;
    const density = bodyWords.length > 0 ? ((bodyExact / bodyWords.length) * 100).toFixed(2) : "0.00";

    return {
      keyword: kw,
      isPhrase,
      inTitle: countExact(title, kw),
      inH1: countExact(h1Text, kw),
      inH2: countExact(h2Texts, kw),
      inMetaDescription: countExact(metaDescription, kw),
      inUrlPath: urlPath.includes(kw.toLowerCase().replace(/\s+/g, "-")) || urlPath.includes(kw.toLowerCase().replace(/\s+/g, "")) ? 1 : 0,
      inFirstParagraph: countExact(firstParagraph, kw),
      inBodyExact: bodyExact,
      inBodyProximity: bodyProximity,
      bodyWordCount: bodyWords.length,
      densityPercent: parseFloat(density),
      densityOk: parseFloat(density) >= 0.3 && parseFloat(density) <= 2.0,
    };
  });

  // Relative weighting comparison between phrases with shared words
  const phrases = results.filter(r => r.isPhrase);
  let comparison = null;
  if (phrases.length >= 2) {
    const total = phrases.reduce((sum, r) => sum + r.inBodyExact, 0);
    comparison = phrases.map(r => ({
      keyword: r.keyword,
      bodyExact: r.inBodyExact,
      bodyProximity: r.inBodyProximity,
      sharePercent: total > 0 ? ((r.inBodyExact / total) * 100).toFixed(1) : "0.0",
      dominant: r.inBodyExact === Math.max(...phrases.map(p => p.inBodyExact)),
    }));
  }

  return { url: res.finalUrl, keywords: results, phraseComparison: comparison };
}

async function extractStructuredData(url) {
  const res = await fetchUrl(url);
  const html = res.body;

  const REQUIRED = {
    Organization:    ["name", "url"],
    LocalBusiness:   ["name", "address", "telephone"],
    MedicalBusiness: ["name", "address", "telephone"],
    Physician:       ["name"],
    Person:          ["name"],
    WebSite:         ["name", "url"],
    WebPage:         ["name"],
    Article:         ["headline", "author", "datePublished"],
    BlogPosting:     ["headline", "author", "datePublished"],
    Product:         ["name", "offers"],
    FAQPage:         ["mainEntity"],
    BreadcrumbList:  ["itemListElement"],
    Event:           ["name", "startDate", "location"],
  };

  const blockRegex = /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  const schemas = [];
  let parseErrors = 0;
  let m;

  while ((m = blockRegex.exec(html)) !== null) {
    let parsed;
    try {
      parsed = JSON.parse(m[1].trim());
    } catch {
      parseErrors++;
      continue;
    }

    // Flatten @graph arrays
    const items = parsed["@graph"] ? parsed["@graph"] : [parsed];
    for (const item of items) {
      const type = item["@type"] ?? "unknown";
      const required = REQUIRED[type] ?? [];
      const present = required.filter((f) => item[f] != null);
      const missing = required.filter((f) => item[f] == null);
      schemas.push({
        type,
        fieldsPresent: present,
        fieldsMissing: missing,
        topLevelKeys: Object.keys(item).filter((k) => !k.startsWith("@")),
      });
    }
  }

  return { url: res.finalUrl, schemasFound: schemas.length, parseErrors, schemas };
}

async function analyzeInternalLinks(url) {
  const res = await fetchUrl(url);
  const html = res.body;
  const origin = new URL(res.finalUrl).origin;

  const GENERIC_ANCHORS = ["hier", "mehr", "mehr erfahren", "klicken", "weiterlesen",
    "here", "click", "more", "read more", "link", "weiter", "details"];

  const links = extractInternalLinks(html, res.finalUrl);

  // Normalize paths for counting (trailing slash)
  const pathCount = {};
  for (const { href } of links) {
    const path = new URL(href).pathname.replace(/\/$/, "") || "/";
    pathCount[path] = (pathCount[path] ?? 0) + 1;
  }

  const mostLinked = Object.entries(pathCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([path, count]) => ({ path, count }));

  const withoutAnchor = links.filter((l) => !l.anchor).length;
  const genericAnchors = links
    .filter((l) => GENERIC_ANCHORS.includes(l.anchor.toLowerCase()))
    .map((l) => l.anchor);

  const externalLinks = [];
  const extRegex = /href=["'](https?:\/\/[^"']+)["']/gi;
  let em;
  while ((em = extRegex.exec(html)) !== null) {
    const href = em[1];
    if (!href.startsWith(origin)) externalLinks.push(href);
  }

  return {
    url: res.finalUrl,
    totalInternalLinks: links.length,
    uniqueInternalPages: Object.keys(pathCount).length,
    externalLinksCount: externalLinks.length,
    withoutAnchorText: withoutAnchor,
    genericAnchorTexts: [...new Set(genericAnchors)],
    mostLinkedPages: mostLinked,
    sampleLinks: links.slice(0, 30).map((l) => ({ href: new URL(l.href).pathname, anchor: l.anchor || "(kein Text)" })),
  };
}

async function crawlSite(url, maxPages = 20) {
  const origin = new URL(url).origin;
  const visited = new Set();
  const queue = [url.split("#")[0].replace(/\/$/, "") + "/"];
  const pages = [];
  const concurrency = 4;

  while (queue.length > 0 && pages.length < maxPages) {
    const batch = queue.splice(0, concurrency);
    const results = await Promise.all(
      batch.map(async (pageUrl) => {
        const normalized = pageUrl.replace(/\/$/, "") || "/";
        if (visited.has(normalized)) return null;
        visited.add(normalized);
        try {
          const res = await fetchUrl(pageUrl);
          const html = res.body;
          const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.trim() ?? null;
          const desc = extractMeta(html, "description");
          const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => stripHtml(m[1]).trim());
          const canonical = html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']*)["']/i)?.[1] ?? null;

          // Collect new internal links for queue
          const links = extractInternalLinks(html, res.finalUrl);
          for (const { href } of links) {
            const norm = href.replace(/\/$/, "") || "/";
            if (!visited.has(norm) && href.startsWith(origin) && !queue.includes(href)) {
              queue.push(href);
            }
          }

          return {
            url: res.finalUrl,
            status: res.statusCode,
            title,
            titleLength: title?.length ?? 0,
            description: desc,
            descriptionLength: desc?.length ?? 0,
            h1Count: h1s.length,
            h1Text: h1s[0] ?? null,
            canonical,
            issues: [
              ...(!title ? ["Kein Title"] : title.length < 10 ? ["Title zu kurz"] : title.length > 70 ? ["Title zu lang"] : []),
              ...(!desc ? ["Keine Meta-Description"] : desc.length < 50 ? ["Description zu kurz"] : desc.length > 165 ? ["Description zu lang"] : []),
              ...(h1s.length === 0 ? ["Kein H1"] : h1s.length > 1 ? [`${h1s.length}× H1`] : []),
              ...(!canonical ? ["Kein Canonical"] : []),
            ],
          };
        } catch (err) {
          return { url: pageUrl, status: "error", error: err.message, issues: ["Nicht erreichbar"] };
        }
      })
    );
    pages.push(...results.filter(Boolean));
  }

  // Site-wide duplicate detection
  const titleMap = {};
  const descMap = {};
  for (const p of pages) {
    if (p.title) (titleMap[p.title] = titleMap[p.title] ?? []).push(p.url);
    if (p.description) (descMap[p.description] = descMap[p.description] ?? []).push(p.url);
  }
  const duplicateTitles = Object.entries(titleMap).filter(([, urls]) => urls.length > 1).map(([title, urls]) => ({ title, urls }));
  const duplicateDescriptions = Object.entries(descMap).filter(([, urls]) => urls.length > 1).map(([desc, urls]) => ({ description: desc.substring(0, 80) + "…", urls }));

  const pagesWithIssues = pages.filter((p) => p.issues?.length > 0);

  return {
    pagesCrawled: pages.length,
    duplicateTitles,
    duplicateDescriptions,
    pagesWithIssues,
    allPages: pages.map((p) => ({
      url: p.url,
      status: p.status,
      titleLength: p.titleLength,
      descriptionLength: p.descriptionLength,
      h1Count: p.h1Count,
      hasCanonical: !!p.canonical,
      issues: p.issues,
    })),
  };
}

async function generateSerpPreview(url, keywords) {
  const res = await fetchUrl(url);
  const html = res.body;
  const finalUrl = res.finalUrl;
  const parsed = new URL(finalUrl);

  const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.trim() ?? "";
  const desc = extractMeta(html, "description") ?? "";

  // Display URL: hostname › path segments
  const pathParts = parsed.pathname.split("/").filter(Boolean);
  const displayUrl = pathParts.length > 0
    ? `${parsed.hostname} › ${pathParts.join(" › ")}`
    : parsed.hostname;

  // Truncation (character approximation: title ~60, description ~155)
  const TITLE_LIMIT = 60;
  const DESC_LIMIT = 155;
  const titleDisplayed = title.length > TITLE_LIMIT ? title.slice(0, TITLE_LIMIT - 1) + "…" : title;
  const descDisplayed = desc.length > DESC_LIMIT ? desc.slice(0, DESC_LIMIT - 1) + "…" : desc;

  // Keyword presence in snippet
  const kwLower = keywords.map((k) => k.toLowerCase());
  const inTitle = kwLower.filter((k) => title.toLowerCase().includes(k));
  const inDesc = kwLower.filter((k) => desc.toLowerCase().includes(k));
  const inUrl = kwLower.filter((k) => parsed.pathname.toLowerCase().includes(k));
  const missing = kwLower.filter((k) => !inTitle.includes(k) && !inDesc.includes(k));

  const issues = [
    ...(title.length > TITLE_LIMIT ? [`Title (${title.length} Zeichen) wird bei ~${TITLE_LIMIT} Zeichen abgeschnitten`] : []),
    ...(title.length < 30 ? [`Title (${title.length} Zeichen) ist sehr kurz`] : []),
    ...(!desc ? ["Keine Meta-Description – Google generiert Snippet automatisch"] : []),
    ...(desc.length > DESC_LIMIT ? [`Description (${desc.length} Zeichen) wird bei ~${DESC_LIMIT} Zeichen abgeschnitten`] : []),
    ...(missing.length > 0 ? [`Keyword(s) nicht im Snippet: ${missing.join(", ")}`] : []),
    ...(!html.includes("og:image") ? ["og:image fehlt – kein Bild-Rich-Snippet möglich"] : []),
  ];

  return {
    url: finalUrl,
    serpPreview: {
      displayUrl,
      titleDisplayed,
      titleTruncated: title.length > TITLE_LIMIT,
      descriptionDisplayed: descDisplayed || "(Google generiert Snippet automatisch)",
      descriptionTruncated: desc.length > DESC_LIMIT,
    },
    keywordInTitle: inTitle,
    keywordInDescription: inDesc,
    keywordInUrl: inUrl,
    keywordsMissingFromSnippet: missing,
    issues,
  };
}

// ─── Tool Dispatcher ──────────────────────────────────────────────────────────

async function executeTool(name, input) {
  try {
    switch (name) {
      case "analyze_on_page_seo":       return await analyzeOnPageSeo(input.url);
      case "analyze_keyword_density":   return await analyzeKeywordDensity(input.url, input.keywords);
      case "extract_structured_data":   return await extractStructuredData(input.url);
      case "analyze_internal_links":    return await analyzeInternalLinks(input.url);
      case "crawl_site":                return await crawlSite(input.url, input.max_pages ?? 20);
      case "generate_serp_preview":     return await generateSerpPreview(input.url, input.keywords);
      default: return { error: `Unbekanntes Tool: ${name}` };
    }
  } catch (err) {
    return { error: `${name} fehlgeschlagen: ${err.message}` };
  }
}

// ─── Agent Loop ───────────────────────────────────────────────────────────────

const SYSTEM_PROMPT = `Du bist ein erfahrener SEO-Analyst. Du erhältst eine URL und eine Liste von Ziel-Keywords und führst eine umfassende SEO-Analyse durch.

Du hast folgende Werkzeuge:
- analyze_on_page_seo: Title, Meta-Description, Headings, Canonical, OG-Tags, Bilder ohne Alt-Text
- analyze_keyword_density: Keyword-Vorkommen und -Dichte in allen relevanten Seitenelementen
- extract_structured_data: JSON-LD Schemas extrahieren und auf Vollständigkeit prüfen
- analyze_internal_links: Interne Verlinkungsstruktur und Anchor-Texte
- crawl_site: Site-weite SEO-Probleme (Duplikate, fehlende Tags, H1-Fehler)
- generate_serp_preview: SERP-Snippet-Simulation und Keyword-Abdeckung

## Aufgabe:
1. Rufe in Iteration 1 PARALLEL auf: analyze_on_page_seo + analyze_keyword_density + extract_structured_data
2. Rufe in Iteration 2 PARALLEL auf: analyze_internal_links + crawl_site
3. Rufe in Iteration 3 auf: generate_serp_preview
4. Erstelle dann den vollständigen Bericht.

## Ausgabeformat (Markdown, auf Deutsch):

# SEO-Analyse: [URL]
**Keywords:** [keywords]
**Datum:** [heutiges Datum]

## Zusammenfassung
[Ampel-Tabelle: 🟢 gut, 🟡 verbesserungswürdig, 🔴 kritisch]

## 1. Keyword-Analyse
[Tabelle: Keyword/Phrase | Title | H1 | H2 | Meta-Desc | Body (exakt) | Body (Proximity) | Dichte | Bewertung]

### 1.1 Gewichtungsvergleich ähnlicher Phrasen
[Wenn phraseComparison vorhanden: Tabelle mit Phrase | Exact-Vorkommen | Proximity | Anteil % | Dominant — erkläre was die Gewichtung für SEO bedeutet und welche Phrase bevorzugt optimiert werden sollte]

## 2. On-Page SEO
[Title, Meta-Description, Headings, Canonical, OG-Tags mit ✅/❌ und konkreten Werten]

## 3. SERP-Vorschau
[Simulierter Google-Snippet, Hinweise auf Abschneidung, fehlende Keywords]

## 4. Strukturierte Daten
[Gefundene Schemas, Pflichtfelder-Check, Verbesserungshinweise]

## 5. Interne Verlinkung
[Meistverlinkte Seiten, Anchor-Text-Analyse, generische Ankertexte]

## 6. Site-weite SEO-Probleme
[Duplikate, fehlende Tags, H1-Fehler – als Tabelle mit betroffenen URLs]

## 7. Priorisierte Empfehlungen
[🔴 Kritisch / 🟡 Wichtig / 🟢 Nice-to-have]

Sei konkret, zahlenbasiert und praxisorientiert. Bewerte Keywords-spezifisch.`;

async function main() {
  const args = process.argv.slice(2);
  if (args.length < 2) {
    console.error("Verwendung: node index.js <URL> <keyword1|phrase+kombination> [keyword2] ...");
    console.error("Beispiel:   node index.js https://www.urologie-wor.de Urologe+Wolfratshausen Urologie+Wolfratshausen PSA");
    console.error("            + verbindet Wörter zu einer Phrase: Urologe+Wolfratshausen → \"Urologe Wolfratshausen\"");
    process.exit(1);
  }

  const url = args[0];
  // Parse + as phrase separator: "Urologe+Wolfratshausen" → "Urologe Wolfratshausen"
  const keywords = args.slice(1).map(arg => arg.replace(/\+/g, " "));

  if (!process.env.ANTHROPIC_API_KEY) {
    console.error("Fehler: ANTHROPIC_API_KEY ist nicht gesetzt.");
    process.exit(1);
  }

  const client = new Anthropic();
  const messages = [
    {
      role: "user",
      content: `Analysiere die folgende Website für die Keywords/Phrasen: ${keywords.map(k => `"${k}"`).join(", ")}\n\nURL: ${url}\n\nHinweis: Mehrwörtige Phrasen (z.B. "Urologe Wolfratshausen") sollen als Ganzes analysiert werden – prüfe Exact-Match, Proximity und Gewichtung im Vergleich zu ähnlichen Phrasen.`,
    },
  ];

  const MAX_ITERATIONS = 12;
  let iteration = 0;

  process.stderr.write(`\n🔍 SEO-Analyse gestartet für: ${url}\n`);
  process.stderr.write(`📌 Keywords: ${keywords.map(k => k.includes(" ") ? `"${k}"` : k).join(", ")}\n\n`);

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
      const text = response.content.filter((b) => b.type === "text").map((b) => b.text).join("\n");
      console.log(text);
      break;
    }

    const toolUses = response.content.filter((b) => b.type === "tool_use");
    if (toolUses.length === 0) {
      const text = response.content.filter((b) => b.type === "text").map((b) => b.text).join("\n");
      console.log(text);
      break;
    }

    messages.push({ role: "assistant", content: response.content });

    const toolResults = await Promise.all(
      toolUses.map(async (toolUse) => {
        process.stderr.write(`  ⚙️  ${toolUse.name} wird ausgeführt...\n`);
        const result = await executeTool(toolUse.name, toolUse.input);
        process.stderr.write(`  ✅ ${toolUse.name} abgeschlossen\n`);
        return { type: "tool_result", tool_use_id: toolUse.id, content: JSON.stringify(result) };
      })
    );

    messages.push({ role: "user", content: toolResults });
  }

  if (iteration >= MAX_ITERATIONS) {
    process.stderr.write("⚠️  Maximale Iterationen erreicht.\n");
  }

  process.stderr.write("\n✨ SEO-Analyse abgeschlossen.\n");
}

main().catch((err) => {
  console.error("Fehler:", err.message);
  process.exit(1);
});
