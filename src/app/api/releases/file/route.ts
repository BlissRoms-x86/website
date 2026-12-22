import { releaseFile } from "@/services/downloads/release-file.server";

export async function GET(request: Request) {
  const path = new URL(request.url).searchParams.get("path");
  if (!path) return new Response(null, { status: 400 });
  try {
    const file = await releaseFile(path);
    if (!file) return new Response(null, { status: 404 });
    return Response.json(file, {
      headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400" },
    });
  } catch {
    return new Response(null, { status: 502, headers: { "Cache-Control": "no-store" } });
  }
}
