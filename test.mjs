import { readFileSync, existsSync, readdirSync } from "node:fs";
import assert from "node:assert/strict";
const read = (path) => readFileSync(path, "utf8");
const home = read("out/index.html");
const pages = readdirSync("out").filter(
  (p) =>
    !["404", "_not-found"].includes(p) &&
    existsSync("out/" + p + "/index.html"),
);
assert.ok(pages.length >= 15);
for (const target of [
  "accueil",
  "profil",
  "experience",
  "competences",
  "projets",
  "services",
  "formation",
  "entrepreneuriat",
  "blog",
  "contact",
]) {
  assert.ok(home.includes('id="' + target + '"'), target);
}
for (const page of ["", ...pages]) {
  const html = read("out/" + page + "/index.html");
  for (const [, href] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    const path = href.split(/[?#]/)[0];
    assert.ok(existsSync("out" + decodeURIComponent(path)), page + " " + path);
  }
  for (const [, anchor] of html.matchAll(/href="#([^"]+)"/g))
    assert.ok(html.includes('id="' + anchor + '"'), anchor);
}
for (const lang of ["fr", "en"])
  assert.equal(read("out/CV-Adou-JAK-" + lang + ".pdf").slice(0, 5), "%PDF-");
console.log(
  pages.length +
    " detail pages, internal URLs, sections, anchors and CVs checked",
);
for (const url of [
  "mailto:jesusadou@outlook.com",
  "https://wa.me/240222740891",
  "https://wa.me/2250778416267",
  "https://www.linkedin.com/in/adou-jesus/",
])
  assert.ok(home.includes('href="' + url + '"'), url);
console.log("Contact URLs checked");
const links = home.match(/<a\b[^>]*>/g) || [];
const french = "CV-Adou-JAK-fr.pdf";
assert.ok(
  links.filter(
    (a) =>
      a.includes('href="/' + french + '"') &&
      a.includes('download="' + french + '"'),
  ).length >= 2,
  "Missing direct CV downloads",
);
for (const lang of ["fr", "en"]) {
  const pdf = "CV-Adou-JAK-" + lang + ".pdf";
  assert.deepEqual(readFileSync("out/" + pdf), readFileSync("public/" + pdf));
}
console.log("Both direct download links and PDF copies checked");
