"use client";

import { useRef, useSyncExternalStore } from "react";

import { Menu } from "@base-ui/react/menu";
import type { Icon } from "@phosphor-icons/react";
import { CheckIcon } from "@phosphor-icons/react/dist/csr/Check";
import { DesktopIcon } from "@phosphor-icons/react/dist/csr/Desktop";
import { MoonIcon } from "@phosphor-icons/react/dist/csr/Moon";
import { SunIcon } from "@phosphor-icons/react/dist/csr/Sun";
import { useTheme } from "next-themes";
import { flushSync } from "react-dom";
import { toast } from "sonner";

import { IconButton } from "@/components/ui/icon-button";

import { type ThemePreference, site } from "@/config/site";

import { motionAllowed } from "@/hooks/useMotion";

type ThemeOption = Readonly<{ value: ThemePreference; label: string; icon: Icon }>;

const options: readonly ThemeOption[] = [
  { value: "light", label: "Light", icon: SunIcon },
  { value: "dark", label: "Dark", icon: MoonIcon },
  { value: "system", label: "System", icon: DesktopIcon },
];

// The saved preference is only available after hydration.
const subscribe = () => () => undefined;

export function ThemeToggle() {
  const trigger = useRef<HTMLButtonElement>(null);
  const { theme, systemTheme, resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const selected = mounted ? theme : site.theme.defaultTheme;
  const active = options.find(({ value }) => value === selected);
  const ActiveIcon = active?.icon ?? DesktopIcon;

  function changeTheme(next: ThemePreference) {
    if (next === selected) return;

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

    const nextResolved = next === "system" ? systemTheme : next;
    if (
      !trigger.current ||
      !document.startViewTransition ||
      !motionAllowed() ||
      nextResolved === resolvedTheme
    ) {
      applyTheme();
      return;
    }

    const root = document.documentElement;
    const box = trigger.current.getBoundingClientRect();
    root.style.setProperty(
      "--origin",
      `${box.left + box.width / 2}px ${box.top + box.height / 2}px`,
    );
    const transition = document.startViewTransition(() => {
      root.dataset.themeTransition = "";
      flushSync(applyTheme);
    });
    void transition.ready.catch(() => undefined);
    void transition.finished.finally(() => {
      delete root.dataset.themeTransition;
      root.style.removeProperty("--origin");
    });
  }

  return (
    <Menu.Root modal={false}>
      <Menu.Trigger
        ref={trigger}
        render={
          <IconButton
            className="theme"
            aria-label={`Change theme, currently ${active?.label ?? "System"}`}
          />
        }
      >
        <ActiveIcon size={21} aria-hidden="true" />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner align="end" sideOffset={8} className="z-60">
          <Menu.Popup className="min-w-40 rounded-2xl border border-line bg-surface p-1 text-sm text-ink shadow-lg outline-none">
            <Menu.RadioGroup<ThemePreference>
              aria-label="Theme"
              value={active?.value ?? site.theme.defaultTheme}
              onValueChange={changeTheme}
            >
              {options.map(({ value, label, icon: Icon }) => (
                <Menu.RadioItem
                  key={value}
                  value={value}
                  closeOnClick
                  className="flex min-h-10 cursor-pointer items-center gap-2 rounded-xl px-3 outline-none select-none data-highlighted:bg-soft pointer-coarse:min-h-11"
                >
                  <Icon size={18} aria-hidden="true" />
                  {label}
                  <Menu.RadioItemIndicator className="ml-auto text-brand">
                    <CheckIcon size={16} weight="bold" aria-hidden="true" />
                  </Menu.RadioItemIndicator>
                </Menu.RadioItem>
              ))}
            </Menu.RadioGroup>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
