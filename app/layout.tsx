import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.stkcraft.com"),
  title: {
    default: "STKCraft — Space mission analysis, in the open",
    template: "%s — STKCraft",
  },
  description:
    "STKCraft is open-source space mission analysis. Build a scenario of satellites, ground stations, sensors and targets, propagate it, and see exactly when one can see another.",
  applicationName: "STKCraft",
  authors: [{ name: "STKCraft contributors" }],
  creator: "spacelibre",
  publisher: "spacelibre",
  other: { license: "MIT OR Apache-2.0" },
  alternates: {
    canonical: "/",
    languages: {
      en: "/",
      "zh-CN": "/zh/", ja: "/ja/", fr: "/fr/",
      "x-default": "/",
    },
  },
  openGraph: {
    type: "website",
    siteName: "STKCraft",
    title: "STKCraft — Know when the sky opens.",
    description:
      "Open-source space mission analysis. Build the scenario, propagate the orbit, and read the access window.",
    url: "https://www.stkcraft.com/",
    images: [
      {
        url: "/og-spacelibre.png",
        width: 1200,
        height: 630,
        alt: "STKCraft — Know when the sky opens.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "STKCraft — Know when the sky opens.",
    description:
      "Open-source space mission analysis. Pure Rust. Native. Agent-ready.",
    images: ["/og-spacelibre.png"],
  },
  icons: {
    icon: [{url:"/brand/spacelibre/icon-light.svg",type:"image/svg+xml"}],
    apple: [{ url: "/spacelibre-apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F1F5F9" },
    { media: "(prefers-color-scheme: dark)", color: "#0D1721" },
  ],
  colorScheme: "light dark",
};

const themeScript = `
(function () {
  try {
    document.documentElement.classList.add('js');
    var stored = localStorage.getItem('stk-theme');
    var dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.dataset.theme = stored || (dark ? 'dark' : 'light');
    document.documentElement.lang = ({zh:'zh-CN',ja:'ja',fr:'fr'})[location.pathname.split('/')[1]] || 'en';
    if (location.pathname === '/zh' || location.pathname.indexOf('/zh/') === 0) {
      document.documentElement.lang = 'zh-CN';
    }
  } catch (_) {}
})();
`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
