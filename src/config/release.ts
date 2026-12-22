import { externalRoutes } from "./routes.ts";

type ReleaseConfig = Readonly<{
  updated: string;
  badge: string;
  notice: string;
  availability: string;
  summary: string;
  schedule: string;
  download: Readonly<{
    emphasis: string;
    description: string;
    primaryLabel: string;
    primaryHref: `https://${string}`;
  }>;
}>;

const availability = "Public ISOs are paused";

// Update together when the release team approves a new announcement.
export const release = {
  updated: "August 2026",
  badge: "In development",
  notice: "New ISO releases are paused",
  availability,
  summary: `${availability} while we update guides, secure hosting and test the installer.`,
  schedule: "No release date yet.",
  download: {
    emphasis: "archives.",
    description:
      "No current official ISO. SourceForge hosts older builds without updates or support.",
    primaryLabel: "Open archive",
    primaryHref: externalRoutes.archive,
  },
} as const satisfies ReleaseConfig;
