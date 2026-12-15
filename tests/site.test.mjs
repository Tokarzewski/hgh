// Static checks for the website/ folder that Cloudflare serves as assets.
// Run: node --test tests/site.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = path.join(import.meta.dirname, "..");
const site = path.join(root, "website");

const files = fs
  .readdirSync(site, { recursive: true })
  .filter((f) => /\.(html|css|js)$/.test(f) && !f.startsWith("vendor"))
  .map((f) => path.join(site, f));

// Local references: src/href/url() values and quoted module specifiers that
// start with / ./ ../ or a top-level site folder; bare imports go through the importmap.
function refs(file) {
  const text = fs.readFileSync(file, "utf8");
  const out = [];
  for (const m of text.matchAll(/(?:src|href)\s*=\s*["']([^"']+)["']|url\(\s*["']?([^"')]+)["']?\s*\)|from\s+["']([^"']+)["']/g))
    out.push(m[1] ?? m[2] ?? m[3]);
  const map = /<script type="importmap">([\s\S]*?)<\/script>/.exec(text);
  const imports = map ? JSON.parse(map[1]).imports : {};
  return out
    .filter((r) => !/^(https?:|mailto:|data:|blob:|#|\/\/)/.test(r))
    .map((r) => {
      if (/^[./]/.test(r)) return r;
      const key = Object.keys(imports).find((k) => r === k || (k.endsWith("/") && r.startsWith(k)));
      return key ? imports[key] + r.slice(key.length) : r;
    });
}

test("every local link, asset and import in website/ resolves", () => {
  const missing = [];
  for (const file of files)
    for (const ref of refs(file)) {
      const clean = decodeURIComponent(ref.split(/[?#]/)[0]);
      const target = clean.startsWith("/") ? path.join(site, clean) : path.join(path.dirname(file), clean);
      if (!fs.existsSync(target)) missing.push(`${path.relative(root, file)} -> ${ref}`);
    }
  assert.deepEqual(missing, []);
});

test("website/vendor/sg-wasm is the current sg-wasm/pkg build", () => {
  for (const f of fs.readdirSync(path.join(root, "sg-wasm", "pkg")))
    assert.ok(
      fs.readFileSync(path.join(root, "sg-wasm", "pkg", f)).equals(fs.readFileSync(path.join(site, "vendor", "sg-wasm", f))),
      `${f} differs`,
    );
});
