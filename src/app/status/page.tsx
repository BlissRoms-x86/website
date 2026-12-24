import type { Metadata } from "next";

import Status from "@/features/status";

import { routes } from "@/config/routes";

import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  routes.status,
  "Release status and installation updates",
  "Follow Bliss OS release milestones, ISO availability and installation requirements. Check what existing users need to know before upgrading.",
);

export default function Page() {
  return <Status />;
}
