const siteOrigin = "https://patriciaamaralcriativa.github.io";
Deno.serve(async (request) => {
  const origin = request.headers.get("Origin");
  const headers = {
    "Access-Control-Allow-Origin": siteOrigin,
    "Access-Control-Allow-Headers": "authorization",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Cache-Control": "no-store",
    "Content-Type": "application/json",
    "Vary": "Origin",
  };
  const reply = (status: number, allowed = false) =>
    new Response(JSON.stringify({ allowed }), { status, headers });
  if (origin && origin !== siteOrigin) return reply(403);
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
  if (request.method !== "GET") return reply(405);
  const authorization = request.headers.get("Authorization");
  if (!authorization?.startsWith("Bearer ")) return reply(401);
  const url = Deno.env.get("SUPABASE_URL");
  const apikey = Deno.env.get("SUPABASE_ANON_KEY");
  if (!url || !apikey) return reply(503);
  try {
    const authHeaders = { authorization, apikey };
    const authenticated = await fetch(url + "/auth/v1/user", { headers: authHeaders });
    if (!authenticated.ok) return reply(authenticated.status >= 500 ? 503 : 401);
    const user = await authenticated.json();
    if (!user.id || user.is_anonymous) return reply(403);
    const query = new URLSearchParams({ select: "ativo", user_id: "eq." + user.id, ativo: "eq.true" });
    const response = await fetch(url + "/rest/v1/sala_membros?" + query, { headers: authHeaders });
    if (!response.ok) return reply(503);
    const rows = await response.json();
    return rows.some((row: { ativo: boolean }) => row.ativo === true) ? reply(200, true) : reply(403);
  } catch {
    return reply(503);
  }
});
