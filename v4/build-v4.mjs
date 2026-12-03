// Build the v3 front page: validate data-v4.json, render template-v4.mjs
// into render-v4.html, then screenshot it at exactly 1024x1024 into
// entry-v4.png (or the path given as the first argument).
// No network, no downloads: everything is local.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { renderPage } from "./template-v4.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const dataPath = join(here, "data-v4.json");
const pagePath = join(here, "render-v4.html");
const outPath = resolve(process.argv[2] || join(here, "entry-v4.png"));

function fail(msg) {
  console.error("build: " + msg);
  process.exit(1);
}

const doc = JSON.parse(readFileSync(dataPath, "utf8"));
const cards = doc.cards || [];
const also = doc.also || [];
const big = cards.filter((c) => c.size === "big");
const small = cards.filter((c) => c.size === "small");
if (cards.length !== 13) fail("expected 13 cards, got " + cards.length);
if (big.length !== 3) fail("expected 3 big cards, got " + big.length);
if (small.length !== 10) fail("expected 10 small cards, got " + small.length);
if (also.length !== 22) fail("expected 22 also-on items, got " + also.length);
if (cards.length + also.length !== 35) fail("expected 35 stories total");
if ((doc.pins || []).length !== 12) fail("expected 12 map pins");
if ((doc.meta.timeline || []).length !== 5) fail("expected 5 timeline segments");
if ((doc.meta.numbers || []).length !== 5) fail("expected 5 day-in-numbers");
if ((doc.meta.chips || []).length !== 12) fail("expected 12 region chips");
const chipSum = doc.meta.chips.reduce((acc, pair) => acc + pair[1], 0);
if (chipSum !== 35) fail("region chips sum to " + chipSum + ", not 35");
// Cross-check: no story that appears as a card or list item may appear in
// the DATE CHECK left-out line (one status per event).
const leftOut = (doc.datecheck.left_out || "").toLowerCase();
if (leftOut.includes("mauritania") || leftOut.includes("lebanon")) {
  fail("DATE CHECK left-out mentions a card story (Mauritania/Lebanon)");
}
if (!doc.datecheck.discipline.includes("184 of 350")) fail("DATE CHECK missing Spain seats");
if (!doc.datecheck.discipline.includes("PP 132")) fail("DATE CHECK missing PP 132");
if (cards[2].tag !== "SCHEDULED") fail("hero 3 Clipper must be SCHEDULED, not " + cards[2].tag);
const seen = new Set();
for (const c of cards) {
  if (seen.has(c.n)) fail("duplicate card number " + c.n);
  seen.add(c.n);
  const words = c.headline.trim().split(/\s+/).length;
  if (words > 6) fail("headline over 6 words: " + c.headline);
  if (c.deck.length > 120) fail("deck too long (" + c.deck.length + "): " + c.headline);
  if (!c.deck || !c.why || !c.source || !c.city || !c.region || !c.tag || !c.art) {
    fail("card " + c.n + " is missing a field");
  }
  if (c.size === "small" && c.deck.length > 72) fail("small deck too long: " + c.headline);
}
for (const item of also) {
  if (seen.has(item.n)) fail("duplicate story number " + item.n);
  seen.add(item.n);
  if (!item.text || !item.source || !item.region) fail("also-on " + item.n + " is missing a field");
  if (item.text.length > 30) fail("also-on too long (" + item.text.length + "): " + item.text);
  const line = item.n + " " + item.text + " (" + item.source + ")";
  if (line.length > 34) fail("also-on line over 34 chars (" + line.length + "): " + line);
}
// Region counts in the chips must match the stories themselves.
const counts = {};
for (const c of cards) counts[c.region] = (counts[c.region] || 0) + 1;
for (const it of also) counts[it.region] = (counts[it.region] || 0) + 1;
for (const [name, n] of doc.meta.chips) {
  if (counts[name] !== n) fail("chip " + name + " says " + n + " but stories count " + (counts[name] || 0));
}

const page = renderPage(doc);
writeFileSync(pagePath, page);
if (!page.includes("Thursday 3 December 2026")) fail("render is missing the masthead");
if (!page.includes("DATE CHECK")) fail("render is missing DATE CHECK");
if (!page.includes("224 dead as migrant boat capsizes")) fail("render is missing hero 2");

const home = process.env.HOME || "";
const candidates = [
  process.env.CHROMIUM_PATH || "",
  join(home, ".cache", "ms-playwright", "chromium-1255", "chrome-linux64", "chrome"),
  join(home, ".cache", "ms-playwright", "chromium_headless_shell-1255", "chrome-linux", "headless_shell"),
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
  "/usr/bin/google-chrome",
].filter(Boolean);
const browser = candidates.find((p) => existsSync(p));
if (!browser) fail("no Chromium binary found; set CHROMIUM_PATH");

execFileSync(browser, [
  "--headless=new",
  "--disable-gpu",
  "--no-sandbox",
  "--hide-scrollbars",
  "--force-device-scale-factor=1",
  "--screenshot=" + outPath,
  "--window-size=1024,1024",
  "file://" + pagePath,
], { stdio: "pipe" });

const png = readFileSync(outPath);
if (png.length < 8 || png.toString("ascii", 1, 4) !== "PNG") fail("output is not a PNG");
const width = png.readUInt32BE(16);
const height = png.readUInt32BE(20);
if (width !== 1024 || height !== 1024) fail("output is " + width + "x" + height + ", not 1024x1024");
if (png.length > 1024 * 1024) fail("output is over 1 MiB: " + png.length + " bytes");
const sha = createHash("sha256").update(png).digest("hex");
console.log("build: wrote " + outPath);
console.log("build: 1024x1024, " + png.length + " bytes, sha256 " + sha);
console.log("build: 35 stories, 13 cards (3 big + 10 small), 22 also-on, 12 pins, 12 regions — all checks passed");
