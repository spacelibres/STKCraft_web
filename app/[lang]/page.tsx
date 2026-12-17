import { SitePage } from "@/components/SitePage";
import { type Lang } from "@/lib/content";
import languages from "@/lib/languages.json";
import { pageMetadata } from "@/lib/pageMetadata";

type Props = { params: Promise<{ lang: Lang }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(languages)
    .filter((lang) => lang !== "en")
    .map((lang) => ({ lang }));
}
export async function generateMetadata({ params }: Props) {
  return pageMetadata((await params).lang);
}
export default async function Page({ params }: Props) {
  return <SitePage lang={(await params).lang} />;
}
