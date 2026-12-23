import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "https://rahigamesbd.github.io",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Vary": "Origin",
};

function reply(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json", "Cache-Control": "public, max-age=30" },
  });
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "GET") return reply({ error: "Method not allowed" }, 405);
  try {
    const origin = req.headers.get("Origin");
    if (origin && origin !== "https://rahigamesbd.github.io") return reply({ error: "Origin not allowed" }, 403);
    const params = new URL(req.url).searchParams;
    const season = params.get("season") || "";
    const country = (params.get("country") || "WORLD").toUpperCase();
    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(season)) return reply({ error: "Invalid season." }, 400);
    if (country !== "WORLD" && !/^[A-Z]{2}$/.test(country)) return reply({ error: "Invalid country." }, 400);
    const url = Deno.env.get("SUPABASE_URL");
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!url || !serviceKey) return reply({ error: "Championship service unavailable." }, 503);
    const admin = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });
    let query = admin
      .from("tournament_submissions")
      .select("user_id,nickname,country_code,season,score,best_combo,created_at")
      .eq("status", "approved")
      .eq("season", season);
    if (country !== "WORLD") query = query.eq("country_code", country);
    const { data, error } = await query
      .order("score", { ascending: false })
      .order("best_combo", { ascending: false })
      .order("created_at", { ascending: true })
      .limit(1000);
    if (error) throw error;
    const bestByPlayer = new Map<string, typeof data[number]>();
    for (const row of data || []) {
      if (!row.user_id || !row.nickname?.trim()) continue;
      if (!bestByPlayer.has(row.user_id)) bestByPlayer.set(row.user_id, row);
    }
    const rankings = [...bestByPlayer.values()].slice(0, 50).map(({ nickname, country_code, season: rowSeason, score, best_combo, created_at }) => ({
      nickname, country_code, season: rowSeason, score, best_combo, created_at,
    }));
    return reply(rankings);
  } catch (_error) {
    return reply({ error: "Could not load championship rankings." }, 500);
  }
});