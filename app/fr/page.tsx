import type { Metadata } from "next";
import { SitePage } from "@/components/SitePage";
import { content } from "@/lib/content";
const c=content.fr;
export const metadata:Metadata={title:{absolute:c.meta.title},description:c.meta.description,alternates:{canonical:"/fr/",languages: { en: "/", "zh-CN": "/zh/", ja: "/ja/", fr: "/fr/", "x-default": "/" }},openGraph:{title:c.meta.ogTitle,description:c.meta.ogDescription,locale:"fr_FR",url:"https://www.stkcraft.com/fr/",images:[{url:"/og-spacelibre.png",width:1200,height:630,alt:c.meta.ogTitle}]},twitter:{card:"summary_large_image",title:c.meta.ogTitle,description:c.meta.ogDescription,images:["/og-spacelibre.png"]}};
export default function Page(){return <SitePage lang="fr"/>;}
