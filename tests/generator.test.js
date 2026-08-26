"use strict";

const assert = require("assert");
const path = require("path");
const generator = require(path.join(__dirname, "..", "docs", "generator", "generator.js"));

assert.strictEqual(
  generator.escapeHTML(`<script>alert(1)</script> & "quoted" 'single'`),
  "&lt;script&gt;alert(1)&lt;/script&gt; &amp; &quot;quoted&quot; &#39;single&#39;"
);

const attack = "<script>alert(1)</script>";
const html = generator.renderDocument({
  subject: attack,
  number: `\"><img src=x onerror=alert(1)>`,
  author: attack,
  approvalRequest: attack,
  background: attack,
  summary: attack,
  amount: attack,
  effect: attack,
  period: attack,
  note: attack,
  options: [attack, "案B", "", ""],
  axes: [{ name: attack, cells: [attack, attack, "", ""] }],
  recommendation: attack,
  recommendationReason: attack,
  alternative: attack,
  alternativeReason: attack,
  rejected: attack,
  rejectedReason: attack,
  cost: attack,
  noAction: attack,
  risk: attack
});

assert(!html.includes(attack), "raw script input must not remain in rendered HTML");
assert(!html.includes("<img src=x"), "raw HTML attribute injection must not remain");
assert(html.includes("&lt;script&gt;alert(1)&lt;/script&gt;"), "escaped script text is missing");
assert(html.includes("<style>"), "paper CSS must be embedded");
assert(!html.includes("@import"), "generated HTML must not import remote CSS");
assert(
  html.includes('<link rel="stylesheet" href="https://fonts.googleapis.com/'),
  "generated HTML must link the extracted Google Fonts stylesheet"
);

const styleMatch = html.match(/<style>([\s\S]*?)<\/style>/);
assert(styleMatch, "embedded paper CSS is missing");
const paperCSS = styleMatch[1];
const rootIndex = paperCSS.indexOf(":root{");
assert(rootIndex >= 0, "paper CSS must contain :root{");
const beforeRoot = paperCSS.slice(0, rootIndex);
assert(!beforeRoot.includes("&family="), "font URL fragment must not precede :root{");
assert(!beforeRoot.includes("wght@"), "font weight fragment must not precede :root{");
assert(paperCSS.includes("--shu:#c8301e"), "paper CSS must contain the vermilion color token");

[
  "sheet", "masthead", "kicker", "meta", "lead", "grid", "stat", "table",
  "options", "rec", "reason", "approval", "hanko", "byline", "foot"
].forEach((className) => {
  if (className === "table") {
    assert(html.includes("<table"), "table structure is missing");
  } else {
    assert(new RegExp(`class=\\"[^\\"]*\\b${className}\\b`).test(html), `class ${className} is missing`);
  }
});

const normalized = generator.normalizeData({
  options: ["1", "2", "3", "4", "5"],
  axes: Array.from({ length: 7 }, (_, row) => ({ name: String(row), cells: ["a", "b", "c", "d", "e"] }))
});
assert.strictEqual(normalized.options.length, 4, "options must be limited to four");
assert.strictEqual(normalized.axes.length, 6, "axes must be limited to six");
assert(normalized.axes.every((axis) => axis.cells.length === 4), "each axis must be limited to four cells");

console.log("PASS: escape, XSS-safe render, embedded CSS, class structure, and table limits");
