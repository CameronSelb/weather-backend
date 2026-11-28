
const CACHE_DURATION = 60 * 60;

export async function cachedFetch<T>(
  key: string,
  fetchData: () => Promise<T>
): Promise<T> {
  const cache = await caches.open("weather-cache");

  const cacheKey = new Request(
    `https://weather-backend.cameronselb.com/weather-cache/${encodeURIComponent(key)}`
  );

  const cached = await cache.match(cacheKey);

  if (cached) {
    return cached.json() as Promise<T>;
  }

  const data = await fetchData();

  const response = new Response(JSON.stringify(data), {
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": `public, max-age=${CACHE_DURATION}`,
    },
  });

  await cache.put(cacheKey, response);

  return data;
}
