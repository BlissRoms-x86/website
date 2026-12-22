import type { Metadata } from "next";

import Licensing from "@/features/licensing";

import { routes } from "@/config/routes";

import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  routes.licensing,
  "Licensing for devices and distribution",
  "Compare Bliss OS open-source, education and commercial options. Review third-party components, brand resources and contact the licensing team.",
);

export default function Page() {
  return <Licensing />;
}
