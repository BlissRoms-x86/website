import type { Icon } from "@phosphor-icons/react";
import { AndroidLogoIcon } from "@phosphor-icons/react/dist/ssr/AndroidLogo";
import { CodeIcon } from "@phosphor-icons/react/dist/ssr/Code";
import { DiscIcon } from "@phosphor-icons/react/dist/ssr/Disc";
import { GitBranchIcon } from "@phosphor-icons/react/dist/ssr/GitBranch";
import { HandHeartIcon } from "@phosphor-icons/react/dist/ssr/HandHeart";
import { ScalesIcon } from "@phosphor-icons/react/dist/ssr/Scales";
import { TimerIcon } from "@phosphor-icons/react/dist/ssr/Timer";

import { release } from "@/config/release";
import { type InternalRoute, externalRoutes, type pageRoutes, routes } from "@/config/routes";

export type Topic = Exclude<keyof typeof pageRoutes, "home">;
type IntroHref = InternalRoute | `#${string}` | `https://${string}`;
type PageIntroduction = Readonly<{
  icon: Icon;
  label: string;
  title: string;
  emphasis: string;
  description: string;
  primaryLabel: string;
  primaryHref: IntroHref;
  secondaryLabel: string;
  secondaryHref: IntroHref;
}>;

export const intros = {
  about: {
    icon: AndroidLogoIcon,
    label: "About Bliss OS",
    title: "Built for PCs.",
    emphasis: "By people.",
    description: "A community building open-source Android for laptops, desktops and tablets.",
    primaryLabel: "Meet the projects",
    primaryHref: "#projects",
    secondaryLabel: "Get involved",
    secondaryHref: routes.contribute,
  },
  projects: {
    icon: GitBranchIcon,
    label: "Projects",
    title: "Inside",
    emphasis: "Bliss OS.",
    description: "Explore the projects behind Android on PC.",
    primaryLabel: "Explore the core",
    primaryHref: "#core",
    secondaryLabel: "Desktop apps",
    secondaryHref: "#apps",
  },
  status: {
    icon: TimerIcon,
    label: `Status · ${release.updated}`,
    title: "The road to",
    emphasis: "release.",
    description: release.summary,
    primaryLabel: "View milestones",
    primaryHref: "#milestones",
    secondaryLabel: "Help out",
    secondaryHref: routes.contribute,
  },
  support: {
    icon: HandHeartIcon,
    label: "Support Bliss OS",
    title: "Power the",
    emphasis: "next build.",
    description: "Help bring back nightly builds with hardware, hosting or funding.",
    primaryLabel: "Ways to donate",
    primaryHref: "#donate",
    secondaryLabel: "Offer hardware",
    secondaryHref: "#offer",
  },
  contribute: {
    icon: CodeIcon,
    label: "Contribute",
    title: "Build with",
    emphasis: "us.",
    description: "Fix a bug, test your laptop or improve a guide.",
    primaryLabel: "Find a task",
    primaryHref: "#tasks",
    secondaryLabel: "Join Matrix",
    secondaryHref: externalRoutes.matrix,
  },
  licensing: {
    icon: ScalesIcon,
    label: "Licensing",
    title: "Open source.",
    emphasis: "Clear terms.",
    description: "Compare licenses and check distribution terms for your build.",
    primaryLabel: "See licenses",
    primaryHref: "#options",
    secondaryLabel: "Ask a question",
    secondaryHref: "#contact",
  },
  download: {
    icon: DiscIcon,
    label: "Downloads",
    title: "Bliss OS",
    ...release.download,
    secondaryLabel: "Release status",
    secondaryHref: routes.status,
  },
} as const satisfies Readonly<Record<Topic, PageIntroduction>>;
