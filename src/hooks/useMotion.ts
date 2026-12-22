"use client";

import { useSyncExternalStore } from "react";

const query = "(prefers-reduced-motion: reduce)";
function subscribe(listener: () => void) {
  const media = matchMedia(query);
  media.addEventListener("change", listener);
  window.addEventListener("bliss-motion", listener);
  return () => {
    media.removeEventListener("change", listener);
    window.removeEventListener("bliss-motion", listener);
  };
}

export function motionAllowed() {
  return !matchMedia(query).matches && document.documentElement.dataset.motion !== "off";
}

export function useMotion() {
  return useSyncExternalStore(subscribe, motionAllowed, () => false);
}
