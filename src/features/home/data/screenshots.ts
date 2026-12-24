import type { Icon } from "@phosphor-icons/react";
import { BrowsersIcon } from "@phosphor-icons/react/dist/ssr/Browsers";
import { DesktopIcon } from "@phosphor-icons/react/dist/ssr/Desktop";
import { GearIcon } from "@phosphor-icons/react/dist/ssr/Gear";
import { SquaresFourIcon } from "@phosphor-icons/react/dist/ssr/SquaresFour";

type Screenshot = Readonly<{
  name: string;
  src: string;
  icon: Icon;
  alt: string;
  width: number;
  height: number;
}>;

export const shots = [
  {
    name: "Desktop",
    src: "/images/screenshots/bliss-os-15-desktop.webp",
    icon: DesktopIcon,
    alt: "Bliss OS 15 home screen and dock",
    width: 1920,
    height: 1080,
  },
  {
    name: "Apps",
    src: "/images/screenshots/bliss-os-15-launcher.webp",
    icon: SquaresFourIcon,
    alt: "Bliss OS 15 app launcher",
    width: 600,
    height: 309,
  },
  {
    name: "Windows",
    src: "/images/screenshots/bliss-os-15-windows.webp",
    icon: BrowsersIcon,
    alt: "Bliss OS 15 with two apps open side by side",
    width: 768,
    height: 432,
  },
  {
    name: "Settings",
    src: "/images/screenshots/bliss-os-15-settings.webp",
    icon: GearIcon,
    alt: "Bliss OS 15 system settings",
    width: 600,
    height: 338,
  },
] as const satisfies readonly Screenshot[];
