export type ThemePreference = "light" | "dark" | "system";

type SiteConfig = Readonly<{
  name: string;
  title: string;
  url: `https://${string}`;
  description: string;
  language: string;
  locale: string;
  themeColor: string;
  backgroundColor: string;
  manifestDisplay: "browser" | "standalone" | "minimal-ui" | "fullscreen";
  theme: Readonly<{ defaultTheme: ThemePreference; storageKey: string }>;
  socialImage: Readonly<{
    url: `/${string}`;
    width: number;
    height: number;
    alt: string;
  }>;
  repository: `https://${string}`;
}>;

export const site = {
  name: "Bliss OS",
  title: "Bliss OS — Open-source Android for PCs",
  url: "https://blissos.org",
  description:
    "Explore Bliss OS, an open-source Android desktop for PCs and laptops. See the interface, follow development and find documentation and archived builds.",
  language: "en",
  locale: "en_US",
  themeColor: "#0060aa",
  backgroundColor: "#fbfcff",
  manifestDisplay: "browser",
  theme: { defaultTheme: "system", storageKey: "bliss-theme" },
  socialImage: {
    url: "/images/screenshots/bliss-os-15-desktop.webp",
    width: 1920,
    height: 1080,
    alt: "Bliss OS 15 desktop",
  },
  repository: "https://github.com/BlissRoms-x86/website",
} as const satisfies SiteConfig;
