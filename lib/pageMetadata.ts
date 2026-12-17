import type { Metadata } from "next";
import { content, type Lang } from "./content";
import languages from "./languages.json";

function path(code: string) {
  return code === "en" ? "/" : `/${code}/`;
}
export const alternates = {
  ...Object.fromEntries(
    Object.entries(languages).map(([code, item]) => [item.tag, path(code)]),
  ),
  "x-default": "/",
};

export function pageMetadata(lang: Lang): Metadata {
  const { title, description, ogTitle, ogDescription } = content[lang].meta;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path(lang), languages: alternates },
    openGraph: {
      type: "website",
      siteName: "STKCraft",
      title: ogTitle,
      description: ogDescription,
      locale: languages[lang].og,
      url: path(lang),
      images: [
        { url: "/og-spacelibre.png", width: 1200, height: 630, alt: ogTitle },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      images: ["/og-spacelibre.png"],
    },
  };
}
