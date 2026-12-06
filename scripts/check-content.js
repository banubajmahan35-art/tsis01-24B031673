// Checks that kk, ru and en have exactly the same content keys and list lengths,
// and reports remaining TODO placeholders. Usage: node scripts/check-content.js
const fs = require("fs");
const vm = require("vm");
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(__dirname + "/../src/js/content.js", "utf8"), ctx);
const c = ctx.window.SITE_CONTENT;
function shape(o, p = "") {
  if (Array.isArray(o)) return [p + "[" + o.length + "]"].concat(...o.map((x, i) => shape(x, p + "[" + i + "]")));
  if (o && typeof o === "object") return [].concat(...Object.keys(o).sort().map(k => shape(o[k], p + "." + k)));
  return [p];
}
const base = JSON.stringify(shape(c.en));
let ok = true;
for (const l of ["kk", "ru"]) {
  if (JSON.stringify(shape(c[l])) !== base) { ok = false; console.log("MISMATCH in", l); }
}
const todos = (fs.readFileSync(__dirname + "/../src/js/content.js", "utf8").match(/TODO/g) || []).length;
console.log(ok ? "OK: kk, ru, en have identical structure" : "FAIL: structure differs");
console.log("TODO placeholders left:", todos);
if (!ok) process.exitCode = 1;

// English fallback text written in index.html must match content.js (en), so the
// no-JavaScript version never drifts from the real content (review finding R-10).
const html = fs.readFileSync(__dirname + "/../src/index.html", "utf8");
const get = (o, p) => p.split(".").reduce((a, k) => (a == null ? undefined : a[k]), o);
let drift = 0;
for (const m of html.matchAll(/data-i18n="([^"]+)"[^>]*>([^<]*)</g)) {
  const expected = get(c.en, m[1]);
  const actual = m[2].trim().replace(/&amp;/g, "&");
  if (typeof expected === "string" && actual && actual !== expected) { drift++; console.log("DRIFT", m[1], "| html:", actual, "| en:", expected); }
}
console.log(drift ? "FAIL: index.html fallback text differs from content.js" : "OK: index.html fallback text matches content.js (en)");
if (drift) process.exitCode = 1;
