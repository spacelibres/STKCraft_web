import type { SiteContent } from "@/lib/content";
import { BrandMark } from "./BrandMark";
export function FamilySection({family}:{family:SiteContent["family"]}) {
return <section id="family" className="section frame organization-section" aria-labelledby="family-title"><header className="section-head"><span className="mono">{family.kicker}</span><span className="mono">{family.meta}</span></header><div className="section-body"><a className="organization-logo" href="https://github.com/spacelibres"><BrandMark/></a><h2 id="family-title" data-reveal>{family.title}</h2><p className="section-lede" data-reveal>{family.lede}</p><p className="organization-note">{family.note}</p><a className="button button--primary" href="https://github.com/spacelibres">{family.seeAll} ↗</a></div></section>;
}
