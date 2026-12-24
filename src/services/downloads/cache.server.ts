// Only Workers expose the default edge cache. Local Node previews skip it.
export async function cachedReleaseResponse(
  key: URL,
  load: () => Response | Promise<Response>,
): Promise<Response> {
  const cache = (globalThis.caches as CacheStorage & { default?: Cache })?.default;
  if (!cache) return load();

  const hit = await cache.match(key.href).catch(() => undefined);
  if (hit) return hit;

  const response = await load();
  if (response.status === 200) {
    // A cache write failure must not discard a valid response.
    await cache.put(key.href, response.clone()).catch(() => undefined);
  }
  return response;
}
