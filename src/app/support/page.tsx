import type { Metadata } from "next";

import Support from "@/features/support";

import { routes } from "@/config/routes";

import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  routes.support,
  "Support Android PC development",
  "Help fund Bliss OS builds or offer a build server, storage, an ISO mirror or hardware for testing. Find the official donation channels.",
);

export default function Page() {
  return <Support />;
}
