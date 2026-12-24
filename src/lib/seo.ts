import type { Metadata } from "next";

import type { PageRoute } from "@/config/routes";
import { site } from "@/config/site";

function socialMetadata(path: PageRoute, title: string, description: string): Metadata {
  const images = [{ ...site.socialImage, url: new URL(site.socialImage.url, site.url).href }];
  const canonical = new URL(path, site.url).href;
  return {
    description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: site.locale,
      title,
      description,
      url: canonical,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export const siteMetadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: "%s · " + site.name },
  applicationName: site.name,
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48 64x64", type: "image/x-icon" },
      { url: "/brand/icons/bliss-os.svg", sizes: "any", type: "image/svg+xml" },
    ],
    apple: { url: "/brand/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
  },
  robots: { index: true, follow: true, googleBot: { "max-image-preview": "large" } },
  ...socialMetadata("/", site.title, site.description),
};

export function pageMetadata(path: PageRoute, title: string, description: string): Metadata {
  return { title, ...socialMetadata(path, title + " · " + site.name, description) };
}

type WebSite = Readonly<{
  "@context": "https://schema.org";
  "@type": "WebSite";
  "@id": string;
  alternateName: string;
  publisher: Readonly<{
    "@type": "Organization";
    name: string;
    url: string;
    logo: string;
  }>;
  name: string;
  url: string;
  inLanguage: string;
  description: string;
}>;

export const homeStructuredData: WebSite = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": site.url + "/#website",
  alternateName: "BlissOS",
  publisher: {
    "@type": "Organization",
    name: "BlissLabs",
    url: "https://blisslabs.org",
    logo: new URL("/brand/blisslabs.svg", site.url).href,
  },
  name: site.name,
  url: site.url,
  inLanguage: site.language,
  description: site.description,
};
