import { readFileSync } from "node:fs";
const locales = JSON.parse(
  readFileSync(new URL("../lib/languages.json", import.meta.url), "utf8"),
);
for (const [key, { tag: lang, dir }] of Object.entries(locales)) {
  const path = key === "en" ? "" : key + "/";
  const html = readFileSync(
    new URL(`../out/${path}index.html`, import.meta.url),
    "utf8",
  );
  const links = new Set([...html.matchAll(/<a\s[^>]*?href="([^"]+)"/g)].map(match => match[1]));
  for (const suffix of ["", "-Geocalc", "-time", "-SpaceEnv", "-MathLib4", "_web"]) {
    const repo = "https://github.com/spacelibres/STKCraft" + suffix;
    for (const url of [repo, repo + "/issues"]) {
      if (!links.has(url)) throw Error("Missing project link " + url + " in " + lang);
    }
  }
  for (const url of ["https://spacelibres.github.io/STKCraft-time/", "https://github.com/spacelibres/STKCraft/discussions", "https://github.com/spacelibres/STKCraft/tree/main/formal"]) {
    if (!links.has(url)) throw Error("Missing resource " + url + " in " + lang);
  }
  if (!html.split(">")[1].includes(`lang="${lang}"`))
    throw new Error(`Missing document language: ${path}`);
  if (/artcraft|getartcraft|discord\.gg/i.test(html))
    throw new Error(`Legacy promotion in ${path}`);
  for (const target of [
    "https://geocalc.stkcraft.com/",
    "https://github.com/spacelibres/STKCraft-time",
    "/brand/spacelibre/horizontal-light.svg",
    "/brand/spacelibre/horizontal-dark.svg",
  ]) {
    if (!html.includes(target)) throw new Error(`Missing ${target} in ${path}`);
  }
  if (dir === "rtl" && !/<html[^>]*dir="rtl"/.test(html))
    throw Error("Missing RTL " + lang);
  for (const { tag: code } of Object.values(locales)) {
    if (!html.toLowerCase().includes(`hreflang="${code.toLowerCase()}"`))
      throw new Error(`Missing alternate ${code} in ${path}`);
  }
  console.log(
    `${lang}: branding, module links and language alternates verified`,
  );
}
