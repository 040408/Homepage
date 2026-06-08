#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import https from "https";
import querystring from "querystring";

const MATOMO_HOST = "urologiewor.matomo.cloud";
const MATOMO_TOKEN = "85bff7d8e9992529f4cbc1c23bb2237a";
const SITE_ID = "1";

function matomoPost(params) {
  return new Promise((resolve, reject) => {
    const body = querystring.stringify({
      token_auth: MATOMO_TOKEN,
      idSite: SITE_ID,
      format: "JSON",
      ...params,
    });
    const options = {
      hostname: MATOMO_HOST,
      path: "/index.php",
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        "Content-Length": Buffer.byteLength(body),
      },
    };
    const req = https.request(options, (res) => {
      let data = "";
      res.on("data", (chunk) => (data += chunk));
      res.on("end", () => {
        try { resolve(JSON.parse(data)); }
        catch { reject(new Error("Invalid JSON: " + data)); }
      });
    });
    req.on("error", reject);
    req.write(body);
    req.end();
  });
}

const server = new McpServer({ name: "matomo", version: "1.0.0" });

server.tool(
  "get_visits_summary",
  "Get visits, pageviews, bounce rate, avg time on site for a given period",
  {
    period: z.enum(["day", "week", "month", "year"]).default("week").describe("Time period"),
    date: z.string().default("last1").describe("Date or range, e.g. 'last1', 'last4', 'yesterday', '2026-03-01,2026-03-31'"),
  },
  async ({ period, date }) => {
    const data = await matomoPost({ module: "API", method: "VisitsSummary.get", period, date });
    return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
  }
);

server.tool(
  "get_top_pages",
  "Get most visited pages ranked by pageviews",
  {
    period: z.enum(["day", "week", "month", "year"]).default("week").describe("Time period"),
    date: z.string().default("last1").describe("Date or range"),
    limit: z.number().default(10).describe("Number of results"),
  },
  async ({ period, date, limit }) => {
    const data = await matomoPost({ module: "API", method: "Actions.getPageUrls", period, date, filter_limit: limit });
    return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
  }
);

server.tool(
  "get_referrers",
  "Get traffic sources (search engines, websites, direct)",
  {
    period: z.enum(["day", "week", "month", "year"]).default("week").describe("Time period"),
    date: z.string().default("last1").describe("Date or range"),
  },
  async ({ period, date }) => {
    const data = await matomoPost({ module: "API", method: "Referrers.getAll", period, date });
    return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
  }
);

server.tool(
  "get_search_keywords",
  "Get search engine keywords driving traffic",
  {
    period: z.enum(["day", "week", "month", "year"]).default("week").describe("Time period"),
    date: z.string().default("last1").describe("Date or range"),
    limit: z.number().default(20).describe("Number of results"),
  },
  async ({ period, date, limit }) => {
    const data = await matomoPost({ module: "API", method: "Referrers.getKeywords", period, date, filter_limit: limit });
    return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
  }
);

server.tool(
  "get_devices",
  "Get visitor breakdown by device type (desktop, mobile, tablet)",
  {
    period: z.enum(["day", "week", "month", "year"]).default("week").describe("Time period"),
    date: z.string().default("last1").describe("Date or range"),
  },
  async ({ period, date }) => {
    const data = await matomoPost({ module: "API", method: "DevicesDetection.getType", period, date });
    return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
  }
);

server.tool(
  "get_visits_over_time",
  "Get daily/weekly/monthly visit trend over multiple periods",
  {
    period: z.enum(["day", "week", "month"]).default("day").describe("Granularity of each data point"),
    date: z.string().default("last30").describe("Range, e.g. 'last30', 'last12', '2026-01-01,2026-03-31'"),
  },
  async ({ period, date }) => {
    const data = await matomoPost({ module: "API", method: "VisitsSummary.getVisits", period, date });
    return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);
