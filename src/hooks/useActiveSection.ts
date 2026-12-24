import { useEffect, useState } from "react";

import { useWindowSize } from "@siberiacancode/reactuse";

type Section = Readonly<{ id: string }>;

export function useActiveSection(items: readonly Section[]) {
  const [active, setActive] = useState(items[0]?.id);
  const { width, height } = useWindowSize({ includeScrollbar: false }).watch();

  useEffect(() => {
    const sections = items.flatMap(({ id }) => document.getElementById(id) ?? []);
    const first = sections[0];
    if (!first || !height) return;

    // Use one reading line for all sections, below the sticky header at each breakpoint.
    const offset = parseFloat(getComputedStyle(first).scrollMarginTop) || 0;
    const line = Math.min(height - 1, Math.max(offset + 12, Math.round(height * 0.25)));
    const update = () => {
      const current = sections.findLast(
        (section) => section.getBoundingClientRect().top <= line + 1,
      );
      setActive((current ?? first).id);
    };
    const observer = new IntersectionObserver(update, {
      rootMargin: `-${line}px 0px -${height - line - 1}px 0px`,
    });
    sections.forEach((section) => observer.observe(section));
    update();
    return () => observer.disconnect();
  }, [items, height, width]);

  return active;
}
