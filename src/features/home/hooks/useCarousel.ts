import { type KeyboardEvent, useEffect, useRef, useState } from "react";

import { useDebounceCallback } from "@siberiacancode/reactuse";

import { useMotion } from "@/hooks/useMotion";

export function useCarousel(count: number) {
  const motion = useMotion();
  const [active, setActive] = useState(0);
  const viewport = useRef<HTMLDivElement>(null);

  // A smooth jump can pass several slides. Only commit the settled position.
  function onScrollEnd() {
    const rail = viewport.current;
    if (count && rail?.clientWidth)
      setActive(Math.max(0, Math.min(count - 1, Math.round(rail.scrollLeft / rail.clientWidth))));
  }

  // Older browsers may only dispatch scroll events.
  const settle = useDebounceCallback(onScrollEnd, 100);
  useEffect(() => settle.cancel, [settle]);

  function onScroll() {
    if (!("onscrollend" in window)) settle();
  }

  function select(index: number, smooth = motion) {
    if (!count) return;
    const next = ((index % count) + count) % count;
    settle.cancel();
    setActive(next);
    const rail = viewport.current;
    if (rail)
      rail.scrollTo({ left: rail.clientWidth * next, behavior: smooth ? "smooth" : "instant" });
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (!count || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
    event.preventDefault();
    const next = (active + (event.key === "ArrowRight" ? 1 : -1) + count) % count;
    const rail = viewport.current;
    if (event.target instanceof Element && rail?.contains(event.target)) {
      rail.querySelectorAll("button")[next]?.focus({ preventScroll: true });
    }
    select(next);
  }

  return { motion, active, viewport, select, onScroll, onScrollEnd, onKeyDown };
}
