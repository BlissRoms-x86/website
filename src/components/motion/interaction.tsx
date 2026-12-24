"use client";

import { useEffect } from "react";

import { usePathname } from "next/navigation";

import { useWindowEvent } from "@siberiacancode/reactuse";

import { useMotion } from "@/hooks/useMotion";

// The parent page stays server-rendered. Only the decorative surfaces are enhanced.

export function Interaction() {
  const pathname = usePathname();
  const enabled = useMotion();
  useWindowEvent("contextmenu", (event) => {
    if (
      event.target instanceof Element &&
      event.target.closest("img, .art, .brand-mark, .hub, .screen")
    )
      event.preventDefault();
  });
  useWindowEvent("copy", (event) => {
    const selection = window.getSelection();
    if (!selection?.rangeCount || selection.isCollapsed) return;
    const content = selection.getRangeAt(0).cloneContents();
    if (!content.querySelector("img")) return;
    event.preventDefault();
    event.clipboardData?.setData("text/plain", selection.toString());
  });
  useEffect(() => {
    if (!enabled) return;
    const reveal = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target;
          const index = Array.from(el.parentElement?.children ?? []).indexOf(el);
          el.animate(
            [
              { opacity: 0.16, translate: "0 20px" },
              { opacity: 1, translate: "0 0" },
            ],
            {
              duration: 500,
              delay: Math.min(index, 3) * 55,
              fill: "backwards",
              easing: "cubic-bezier(.2,.72,.24,1)",
            },
          );
          reveal.unobserve(el);
        }
      },
      { threshold: 0 },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => {
      if (el.getBoundingClientRect().top > innerHeight) reveal.observe(el);
    });
    return () => reveal.disconnect();
  }, [enabled, pathname]);
  return null;
}
