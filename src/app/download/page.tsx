import type { Metadata } from "next";

import Downloads from "@/features/downloads";

import { routes } from "@/config/routes";

import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  routes.download,
  "Download archives and ISO availability",
  "Find archived Bliss OS images on SourceForge, check official ISO availability and read the clean installation guidance before switching builds.",
);

// Render the selected filters on direct visits, including shared URLs.
export const dynamic = "force-dynamic";

export default function Page() {
  return <Downloads />;
}
