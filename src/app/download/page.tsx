import type { Metadata } from "next";

import Downloads from "@/features/downloads";

import { routes } from "@/config/routes";

import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  routes.download,
  "Download archives and ISO availability",
  "Find archived Bliss OS images on SourceForge, check official ISO availability and read the clean installation guidance before switching builds.",
);

type DownloadPageProps = Readonly<{
  searchParams: Promise<{
    category?: string | string[];
    edition?: string | string[];
    target?: string | string[];
  }>;
}>;

export default async function Page({ searchParams }: DownloadPageProps) {
  const { category, edition, target } = await searchParams;
  return (
    <Downloads
      category={category === "ota" || category === "legacy" ? category : "iso"}
      edition={typeof edition === "string" ? edition : undefined}
      target={typeof target === "string" ? target : undefined}
    />
  );
}
