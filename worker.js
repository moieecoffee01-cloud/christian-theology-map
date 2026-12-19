// Christian Theology Atlas (基督教神学地图) v1.0
// Data: theology_v10_data.json (292 theologians, 1,362 verified directed citation edges, 7 Louvain constellations, 15 councils)
// UI: theology_v10_ui.raw.html (Undistorted linear timeline + real citation-coupling vertical spacing + dual-axis H/V zoom)
const UI_ID = "1IE6RRJE8D9zNXr0iOISXP73ZJbEkjSfr";
const DATA_ID = "1XqAUZBXhhnLe6F9bXetaAhmqcXNKU4lg";
const VERSION = "v1.0";

async function fetchDrive(id) {
  const url = `https://drive.usercontent.google.com/download?id=${id}&export=download&confirm=t`;
  const resp = await fetch(url, {
    headers: { "User-Agent": "Mozilla/5.0 (compatible; Cloudflare-Worker)" },
    redirect: "follow"
  });
  if (!resp.ok) throw new Error(`Drive fetch failed: ${resp.status}`);
  return resp;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const cache = caches.default;
    const cacheKey = new Request(url.origin + url.pathname + "?ver=" + VERSION, request);

    if (url.pathname === "/api/atlas" || url.pathname === "/api/atlas.json") {
      let cached = await cache.match(cacheKey);
      if (cached) return cached;
      const upstream = await fetchDrive(DATA_ID);
      const body = await upstream.arrayBuffer();
      const resp = new Response(body, {
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Cache-Control": "public, max-age=3600",
          "Access-Control-Allow-Origin": "*",
          "X-Atlas-Version": VERSION
        }
      });
      ctx.waitUntil(cache.put(cacheKey, resp.clone()));
      return resp;
    }

    if (url.pathname === "/" || url.pathname === "/index.html") {
      let cached = await cache.match(cacheKey);
      if (cached) return cached;
      const upstream = await fetchDrive(UI_ID);
      const html = await upstream.text();
      const resp = new Response(html, {
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "public, max-age=600",
          "X-Atlas-Version": VERSION
        }
      });
      ctx.waitUntil(cache.put(cacheKey, resp.clone()));
      return resp;
    }

    return new Response("Not Found", { status: 404 });
  }
};
