"use client";

import { useSyncExternalStore } from "react";

export function replaceUrlHash(id: string) {
  history.replaceState(history.state, "", "#" + id);
  window.dispatchEvent(new Event("app:hashchange"));
}

function subscribe(fn: () => void) {
  window.addEventListener("hashchange", fn);
  window.addEventListener("app:hashchange", fn);
  return () => {
    window.removeEventListener("hashchange", fn);
    window.removeEventListener("app:hashchange", fn);
  };
}

export function useUrlHash() {
  return useSyncExternalStore(
    subscribe,
    () => location.hash.slice(1),
    () => "",
  );
}
