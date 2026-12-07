import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const html = readFileSync(resolve(root, "index.html"), "utf8");
const css = readFileSync(resolve(root, "css/style.css"), "utf8");
const responsiveCss = readFileSync(resolve(root, "css/responsive-fix.css"), "utf8");
const js = readFileSync(resolve(root, "js/script.js"), "utf8");

const allMatches = (source, expression) => [...source.matchAll(expression)];

test("document has a valid language, viewport, title and main landmark", () => {
  assert.match(html, /<html\\s+lang=["']en["']/i);
  assert.match(html, /<meta\\s+name=["']viewport["']/i);
  assert.match(html, /<title>[^<]+<\\/title>/i);
  assert.match(html, /<main\\b[^>]*id=["']main-content["']/i);
});

test("HTML IDs are unique and every in-page link resolves", () => {
  const ids = allMatches(html, /\\bid=["']([^"']+)["']/g).map(match => match[1]);
  assert.equal(ids.length, new Set(ids).size, "Duplicate HTML IDs found");

  const idSet = new Set(ids);
  const missing = allMatches(html, /\\bhref=["']#([^"']+)["']/g)
    .map(match => match[1])
    .filter(id => !idSet.has(id));
  assert.deepEqual(missing, [], "Broken in-page anchor links found");
});

test("all local assets referenced by HTML exist", () => {
  const references = allMatches(html, /\\b(?:href|src)=["']([^"']+)["']/g).map(match => match[1]);
  const missing = references
    .filter(value => value && !/^(?:#|https?:|mailto:|tel:|data:|javascript:)/i.test(value))
    .map(value => value.split(/[?#]/, 1)[0])
    .filter(value => value && !existsSync(resolve(root, decodeURIComponent(value))));
  assert.deepEqual(missing, [], "Missing local asset or page references found");
});

test("interactive controls expose accessible semantics", () => {
  const buttons = allMatches(html, /<button\\b[^>]*>/gi).map(match => match[0]);
  assert.ok(buttons.length > 0);
  assert.ok(buttons.every(button => /\\btype=["']button["']/i.test(button)), "A button is missing an explicit type");

  const newTabLinks = allMatches(html, /<a\\b[^>]*target=["']_blank["'][^>]*>/gi).map(match => match[0]);
  assert.ok(newTabLinks.every(link => /\\brel=["'][^"']*(?:noopener|noreferrer)/i.test(link)), "A new-tab link is missing noopener/noreferrer");

  assert.match(html, /class=["']skip-link["']/);
  assert.match(html, /id=["']mobileMenu["'][^>]*\\binert/);
  assert.match(html, /id=["']commandOverlay["'][^>]*\\binert/);
  assert.match(html, /id=["']commandInput["'][^>]*aria-label=/);
});

test("project filters map to existing project categories", () => {
  const filters = allMatches(html, /data-filter=["']([^"']+)["']/g).map(match => match[1]).filter(value => value !== "all");
  const cardCategories = allMatches(html, /data-category=["']([^"']+)["']/g)
    .flatMap(match => match[1].split(/\\s+/));
  const missing = filters.filter(filter => !cardCategories.includes(filter));
  assert.deepEqual(missing, [], "A project filter has no matching cards");
});

test("reveal observer uses a collection and respects reduced motion", () => {
  assert.doesNotMatch(js, /\\$\\(["']\\.reveal["']\\)\\.forEach/);
  assert.match(js, /querySelectorAll\\(["']\\.reveal["']\\)\\.forEach/);
  assert.match(js, /prefers-reduced-motion/);
  assert.match(responsiveCss, /prefers-reduced-motion/);
});

test("CSS and JavaScript source have balanced block delimiters", () => {
  for (const [name, source] of [["style.css", css], ["responsive-fix.css", responsiveCss], ["script.js", js]]) {
    assert.equal((source.match(/\\{/g) || []).length, (source.match(/\\}/g) || []).length, `Unbalanced braces in ${name}`);
  }
});
