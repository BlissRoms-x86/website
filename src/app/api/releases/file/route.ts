import { cachedReleaseResponse } from "@/services/downloads/cache.server";
import { findReleaseFile } from "@/services/downloads/release-file.server";

function errorResponse(status: number) {
  return new Response(null, { status, headers: { "Cache-Control": "no-store" } });
}

export async function GET(request: Request) {
  const path = new URL(request.url).searchParams.get("path");
  if (!path) return errorResponse(400);

  // Check membership before lookup so a removed file cannot survive a catalog update.
  const load = findReleaseFile(path);
  if (!load) return errorResponse(404);

  const key = new URL("/api/releases/file", request.url);
  key.searchParams.set("path", path);
  return cachedReleaseResponse(key, async () => {
    try {
      return Response.json(await load(), {
        headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400" },
      });
    } catch {
      return errorResponse(502);
    }
  });
}
