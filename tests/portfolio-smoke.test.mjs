import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

const html=readFileSync("index.html","utf8");
const app=readFileSync("src/App.jsx","utf8");
const data=readFileSync("src/data.js","utf8");
const css=readFileSync("src/styles.css","utf8");
const pkg=JSON.parse(readFileSync("package.json","utf8"));

test("entry document includes SEO metadata and React mount",()=>{
  assert.match(html,/<html lang="en"/);
  assert.match(html,/name="description"/);
  assert.match(html,/rel="canonical"/);
  assert.match(html,/property="og:image"/);
  assert.match(html,/name="twitter:card"/);
  assert.match(html,/id="root"/);
  assert.match(html,/src="\/src\/main\.jsx"/);
});

test("React 19 and published Astryx packages power the UI",()=>{
  assert.match(pkg.dependencies.react,/^\^19/);
  assert.ok(pkg.dependencies["@astryxdesign/core"]);
  assert.match(app,/@astryxdesign\/core\/Card/);
  assert.match(app,/@astryxdesign\/core\/Badge/);
  assert.match(app,/@astryxdesign\/core\/Text/);
  assert.match(app,/@astryxdesign\/core\/theme/);
});

test("all seven portfolio projects and categories are preserved",()=>{
  const ids=["meemo","mindvault","rgb-remote","laptop-guide","system-monitor","connection-speed","thoughts-drafts"];
  for(const id of ids) assert.ok(data.includes('id:"'+id+'"'));
  for(const name of ["Meemo","MindVault Archive","RGB Remote","Used Laptop Buying Guidelines","System Monitor Premium","Show Connection Speed","ThoughtsDrafts"]) assert.ok(data.includes(name));
  for(const category of ["Android","Productivity","Web","Linux"]) assert.ok(data.includes(category));
});

test("all original content sections remain",()=>{
  for(const id of ["home","about","skills","projects","journey","mind","contact"]) assert.ok(app.includes('id="'+id+'"'));
  assert.match(app,/marufallammahim@yahoo\.com/);
  assert.match(app,/Thakurgaon Polytechnic Institute/);
  assert.match(app,/Sarat Chandra Chattopadhyay/);
});

test("theme, filters, command palette and accessibility are implemented",()=>{
  for(const token of ["setTheme","setFilter","setCommandOpen","aria-pressed","aria-expanded","aria-modal"]) assert.ok(app.includes(token));
  assert.match(css,/prefers-reduced-motion/);
  assert.match(css,/:focus-visible/);
});

test("public assets and Google verification endpoint are copied into Vite output source",()=>{
  for(const path of ["public/assets/profile.jpg","public/assets/favicon.svg","public/google6ab7b05ddb65730b.html","assets/profile.jpg","css/style.css","js/script.js"]) assert.ok(existsSync(path),path);
});

test("external links are protected",()=>{
  assert.match(app,/target="_blank" rel="noopener noreferrer"/);
  assert.match(app,/mailto:marufallammahim@yahoo\.com/);
});
