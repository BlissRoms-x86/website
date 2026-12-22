"use client";

import { useEffect, useRef } from "react";

import { usePathname } from "next/navigation";

import { useWindowEvent } from "@siberiacancode/reactuse";

export function NavigationScroll() {
  const pathname = usePathname();
  const previousPathname = useRef(pathname);
  const historyPathname = useRef<string | null>(null);

  useWindowEvent(
    "popstate",
    (): void => {
      historyPathname.current =
        window.location.pathname === previousPathname.current ? null : window.location.pathname;
    },
    { capture: true },
  );

  useEffect(() => {
    if (previousPathname.current === pathname) return;

    previousPathname.current = pathname;
    const isHistoryNavigation = historyPathname.current === pathname;
    historyPathname.current = null;

    // Leave back/forward restoration and fragment navigation to the router.
    if (isHistoryNavigation) return;

    const frame = window.requestAnimationFrame(() => {
      if (!window.location.hash) {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      }
    });

    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  return null;
}
