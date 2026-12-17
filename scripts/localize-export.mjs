import { readFileSync, writeFileSync } from "node:fs";
const locales = JSON.parse(
  readFileSync(new URL("../lib/languages.json", import.meta.url), "utf8"),
);
for (const [path, { tag, dir }] of Object.entries(locales)) {
  if (path === "en") continue;
  const file = new URL(`../out/${path}/index.html`, import.meta.url);
  const html = readFileSync(file, "utf8");
  if (!/<html\b[^>]*lang="en"/.test(html))
    throw new Error(`Unexpected language: ${path}`);
  writeFileSync(
    file,
    html.replace(/(<html\b[^>]*lang=")en"/, `$1${tag}" dir="${dir}"`),
  );
}
