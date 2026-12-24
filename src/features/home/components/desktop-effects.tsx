"use client";

import { useEffect } from "react";

import { useWindowEvent } from "@siberiacancode/reactuse";

import { useMotion } from "@/hooks/useMotion";

export function DesktopEffects() {
  const enabled = useMotion();
  function press(e: KeyboardEvent) {
    if (e.type === "keydown" && (e.metaKey || e.ctrlKey || e.altKey || e.repeat)) return;
    document.querySelectorAll(".keyboard kbd").forEach((k) => {
      if (k.textContent === e.key.toUpperCase())
        k.toggleAttribute("data-pressed", e.type === "keydown");
    });
  }
  useWindowEvent("keydown", press);
  useWindowEvent("keyup", press);
  useWindowEvent("blur", () =>
    document.querySelectorAll(".keyboard kbd").forEach((k) => k.removeAttribute("data-pressed")),
  );
  useEffect(() => {
    if (!enabled) return;
    const scope = new AbortController();
    const options = { signal: scope.signal };
    const tray = document.querySelector<HTMLElement>(".tray");
    const icons = Array.from(tray?.querySelectorAll("span") ?? []);
    if (tray) {
      tray.addEventListener(
        "pointermove",
        (e) => {
          if (e.pointerType === "touch") return;
          const bounds = tray.getBoundingClientRect();
          const cursor = (e.clientX - bounds.left) / bounds.width;
          const strength = Math.max(
            0,
            1 - Math.abs(e.clientY - bounds.top - bounds.height / 2) / (bounds.height * 1.5),
          );
          icons.forEach((icon, i) => {
            const distance = cursor - (0.145 + i * 0.1775);
            const gain = Math.exp(-56 * distance * distance) * strength;
            icon.style.transform =
              "translate(" +
              -distance * gain * 130 +
              "%," +
              -gain * 29 +
              "%) scale(" +
              (1 + 0.34 * gain) +
              ")";
          });
        },
        options,
      );
      tray.addEventListener(
        "pointerleave",
        () => icons.forEach((icon) => icon.style.removeProperty("transform")),
        options,
      );
    }
    return () => {
      scope.abort();
      icons.forEach((icon) => icon.style.removeProperty("transform"));
    };
  }, [enabled]);
  return null;
}
