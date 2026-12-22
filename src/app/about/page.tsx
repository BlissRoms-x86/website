import type { Metadata } from "next";

import About from "@/features/about";

import { routes } from "@/config/routes";

import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  routes.about,
  "Android on PC and the community",
  "Learn how Bliss OS brings Android apps, desktop windows, keyboard mapping and a taskbar to laptops, tablets and desktop PCs.",
);

export default function Page() {
  return <About />;
}
