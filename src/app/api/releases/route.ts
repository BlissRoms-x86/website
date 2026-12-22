import { cachedReleaseResponse } from "@/services/downloads/cache.server";
import { releases } from "@/services/downloads/catalog.server";
import { categorySchema } from "@/services/downloads/schemas";
import { downloadUrl } from "@/services/downloads/sourceforge";

const categories = categorySchema.array().max(1);
const headers = { "Access-Control-Allow-Origin": "*" };

const catalog = releases.map((release) => ({
  ...release,
  assets: release.assets.map((asset) => ({
    ...asset,
    downloadUrl: downloadUrl(asset.path),
    changelogUrl: asset.changelog ? downloadUrl(asset.changelog) : null,
    checksumUrls: asset.checksums.map(downloadUrl),
  })),
}));

export function GET(request: Request) {
  const result = categories.safeParse(new URL(request.url).searchParams.getAll("category"));
  if (!result.success) {
    return Response.json(
      { error: "Provide at most one category. Valid values are iso, ota and legacy." },
      { status: 400, headers: { ...headers, "Cache-Control": "no-store" } },
    );
  }

  const [category] = result.data;
  const key = new URL("/api/releases", request.url);
  if (category) key.searchParams.set("category", category);
  return cachedReleaseResponse(key, () => {
    const entries = category ? catalog.filter((release) => release.category === category) : catalog;
    return Response.json(
      { releases: entries },
      { headers: { ...headers, "Cache-Control": "public, max-age=60, s-maxage=300" } },
    );
  });
}
