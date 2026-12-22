"use client";

import { type MouseEvent } from "react";

import { MoonIcon } from "@phosphor-icons/react/dist/ssr/Moon";
import { SunIcon } from "@phosphor-icons/react/dist/ssr/Sun";
import { useTheme } from "next-themes";
import { toast } from "sonner";

import { IconButton } from "@/components/ui/icon-button";

import { site } from "@/config/site";

import { motionAllowed } from "@/hooks/useMotion";

export function ThemeToggle() {
  const { setTheme } = useTheme();
  function toggle(event: MouseEvent<HTMLButtonElement>) {
    const root = document.documentElement;
    const next = root.classList.contains("dark") ? "light" : "dark";
    function applyTheme() {
      setTheme(next);
      // next-themes silently ignores storage failures.
      try {
        if (localStorage.getItem(site.theme.storageKey) === next) return;
      } catch {
        // Browsers can also block reads.
      }
      toast.warning("Couldn’t save your theme. It may reset on reload.", {
        id: "theme-preference",
      });
    }
    if (!document.startViewTransition || !motionAllowed()) {
      applyTheme();
      return;
    }
    const box = event.currentTarget.getBoundingClientRect();
    root.style.setProperty(
      "--origin",
      box.left + box.width / 2 + "px " + (box.top + box.height / 2) + "px",
    );
    const transition = document.startViewTransition(() => {
      root.dataset.themeTransition = "";
      root.classList.toggle("dark", next === "dark");
      root.classList.toggle("light", next === "light");
      applyTheme();
    });
    void transition.finished.finally(() => {
      delete root.dataset.themeTransition;
      root.style.removeProperty("--origin");
    });
  }
  return (
    <IconButton
      type="button"
      className="theme"
      aria-label="Switch light and dark themes"
      onClick={toggle}
    >
      <SunIcon size={21} className="hidden dark:block" />
      <MoonIcon size={21} className="dark:hidden" />
    </IconButton>
  );
}
