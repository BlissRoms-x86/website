import type { Icon } from "@phosphor-icons/react";
import { FlaskIcon } from "@phosphor-icons/react/dist/ssr/Flask";
import { GithubLogoIcon } from "@phosphor-icons/react/dist/ssr/GithubLogo";
import { HeartIcon } from "@phosphor-icons/react/dist/ssr/Heart";
import { MonitorIcon } from "@phosphor-icons/react/dist/ssr/Monitor";

import { externalRoutes } from "@/config/routes";

type FundingOption = Readonly<{
  name: string;
  body: string;
  href: `https://${string}`;
  icon: Icon;
}>;

export const funds: readonly FundingOption[] = [
  {
    name: "Open Collective",
    body: "One-time or monthly support for Bliss OS.",
    href: externalRoutes.collective,
    icon: HeartIcon,
  },
  {
    name: "GitHub Sponsors",
    body: "Sponsor BlissRoms-x86 directly.",
    href: externalRoutes.sponsors,
    icon: GithubLogoIcon,
  },
  {
    name: "Device Seeding",
    body: "Fund laptops, boards and workstations.",
    href: "https://opencollective.com/device-seeding-program",
    icon: MonitorIcon,
  },
  {
    name: "Research & Development",
    body: "Back installer and Android-Generic experiments.",
    href: "https://opencollective.com/research-and-development",
    icon: FlaskIcon,
  },
];
