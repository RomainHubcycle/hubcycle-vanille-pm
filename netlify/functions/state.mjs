import { getStore } from "@netlify/blobs";

export default async (req, context) => {
  const store = getStore({ name: "hubcycle-state", consistency: "strong" });
  const url = new URL(req.url);
  const key = url.searchParams.get("key") || "default";

  // CORS headers
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Content-Type": "application/json",
  };

  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers });
  }

  // GET = load shared state
  if (req.method === "GET") {
    try {
      const data = await store.get(key);
      if (data) {
        return new Response(data, { status: 200, headers });
      }
      return new Response("{}", { status: 200, headers });
    } catch (e) {
      return new Response("{}", { status: 200, headers });
    }
  }

  // POST = save shared state
  if (req.method === "POST") {
    try {
      const body = await req.text();
      await store.set(key, body);
      return new Response(JSON.stringify({ ok: true }), { status: 200, headers });
    } catch (e) {
      return new Response(JSON.stringify({ error: e.message }), { status: 500, headers });
    }
  }

  return new Response("Method not allowed", { status: 405, headers });
};

export const config = {
  path: "/api/state",
};
