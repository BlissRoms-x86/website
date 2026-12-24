import type { Metadata } from "next";

import Projects from "@/features/projects";

import { routes } from "@/config/routes";

import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  routes.projects,
  "Android desktop projects and source code",
  "Explore the Bliss OS platform, Android-Generic, Ānanda Āropa installer, Smart Dock and XTMapper. Find project repositories and contribution links.",
);

export default function Page() {
  return <Projects />;
}
