import {readFileSync,writeFileSync} from 'node:fs';
for(const [path,lang] of [['zh','zh-CN'],['ja','ja'],['fr','fr']]) {
const file=new URL(`../out/${path}/index.html`,import.meta.url);
const html=readFileSync(file,'utf8');
if(!/<html\b[^>]*lang="en"/.test(html)) throw new Error(`Unexpected language: ${path}`);
writeFileSync(file,html.replace(/(<html\b[^>]*lang=")en"/,`$1${lang}"`));
}
