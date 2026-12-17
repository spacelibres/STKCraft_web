import {readFileSync} from 'node:fs';
for(const [path,lang] of [['','en'],['zh/','zh-CN'],['ja/','ja'],['fr/','fr']]) {
  const html=readFileSync(new URL(`../out/${path}index.html`,import.meta.url),'utf8');
  if(!html.includes(`lang="${lang}"`)) throw new Error(`Missing document language: ${path}`);
  if(/artcraft|getartcraft|discord\.gg/i.test(html)) throw new Error(`Legacy promotion in ${path}`);
  for(const target of ['https://geocalc.stkcraft.com/','https://github.com/spacelibres/STKCraft-time','/brand/spacelibre/horizontal-light.svg','/brand/spacelibre/horizontal-dark.svg']) {
    if(!html.includes(target)) throw new Error(`Missing ${target} in ${path}`);
  }
  for(const code of ['en','zh-CN','ja','fr']) {
    if(!html.toLowerCase().includes(`hreflang="${code.toLowerCase()}"`)) throw new Error(`Missing alternate ${code} in ${path}`);
  }
  console.log(`${lang}: branding, module links and language alternates verified`);
}
