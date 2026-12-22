import type { ReactNode } from "react";

import type { Metadata, Viewport } from "next";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { NavigationScroll } from "@/components/layout/navigation-scroll";
import { Interaction } from "@/components/motion/interaction";
import { QueryProvider } from "@/components/providers/query-provider";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { Toaster } from "@/components/ui/sonner";

import { site } from "@/config/site";

import { siteMetadata } from "@/lib/seo";

import { SiteScripts } from "./_components/site-scripts";
import { fontVariables } from "./fonts";

import "./globals.css";
import "@/components/motion/motion.css";

export const metadata: Metadata = siteMetadata;
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: site.themeColor },
    { media: "(prefers-color-scheme: dark)", color: "#061923" },
  ],
};

type RootLayoutProps = Readonly<{ children: ReactNode }>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      data-scroll-behavior="smooth"
      lang={site.language}
      className={fontVariables}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.getItem('bliss-motion')==='off')document.documentElement.dataset.motion='off';}catch{}",
          }}
        />
      </head>
      <body>
        <a className="absolute -top-20 z-50 bg-surface p-3 focus:top-0" href="#main-content">
          Skip to content
        </a>
        <ThemeProvider>
          <QueryProvider>
            <NavigationScroll />
            <Header />
            <main id="main-content" tabIndex={-1}>
              {children}
            </main>
            <Footer />
            <Interaction />
            <SiteScripts />
            <Toaster />
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
