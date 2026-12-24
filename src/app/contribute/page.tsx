import type { Metadata } from "next";

import Contribute from "@/features/contribute";

import { routes } from "@/config/routes";

import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  routes.contribute,
  "Contribute code, documentation or hardware reports",
  "Choose a Bliss OS task, find the right repository and learn how to submit changes to Android desktop apps, kernels, installation tools and documentation.",
);

export default function Page() {
  return <Contribute />;
}
