"use client";

import { useSyncExternalStore } from "react";

import Script from "next/script";

import { analyticsId, publisher, shouldLoadSiteScripts } from "@/lib/site-scripts";

// The origin stays fixed for the lifetime of the document.
const subscribe = () => () => {};
const getSnapshot = () => shouldLoadSiteScripts(import.meta.env.PROD, window.location.origin);

export function SiteScripts() {
  // Rendering Script on the server can preload third-party URLs on preview hosts.
  const enabled = useSyncExternalStore(subscribe, getSnapshot, () => false);
  if (!enabled) return null;

  return (
    <>
      <Script
        id="blisslabs-analytics"
        src="https://analytics.blisslabs.org/script.js"
        data-website-id={analyticsId}
        strategy="afterInteractive"
        defer
      />
      <Script
        id="blissos-adsense"
        src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${publisher}`}
        strategy="afterInteractive"
        crossOrigin="anonymous"
        async
      />
    </>
  );
}
