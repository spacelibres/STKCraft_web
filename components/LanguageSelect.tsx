"use client";
import type { Lang } from "@/lib/content";
const choices=[{code:"en",name:"English"},{code:"zh",name:"简体中文"},{code:"ja",name:"日本語"},{code:"fr",name:"Français"}];
export function LanguageSelect({lang,label}:{lang:Lang;label:string}) {
return <select className="language-select" aria-label={label} value={lang} onChange={event=>{location.href=(event.target.value==="en"?"/":`/${event.target.value}/`)+location.hash;}}>{choices.map(item=><option key={item.code} value={item.code} lang={item.code}>{item.name}</option>)}</select>;
}
