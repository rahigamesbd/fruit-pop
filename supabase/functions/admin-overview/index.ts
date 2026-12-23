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
    headers: { ...corsHeaders, "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "GET") return reply({ error: "Method not allowed" }, 405);
  try {
    const origin = req.headers.get("Origin");
    if (origin && origin !== "https://rahigamesbd.github.io") return reply({ error: "Origin not allowed" }, 403);
    const authorization = req.headers.get("Authorization") || "";
    const token = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";
    if (!token) return reply({ is_admin: false }, 401);

    const url = Deno.env.get("SUPABASE_URL");
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!url || !anonKey || !serviceKey) return reply({ error: "Admin service unavailable" }, 503);

    const auth = createClient(url, anonKey, { auth: { persistSession: false, autoRefreshToken: false } });
    const { data: authData, error: authError } = await auth.auth.getUser(token);
    if (authError || !authData.user) return reply({ is_admin: false }, 401);

    const admin = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });
    const { data: role, error: roleError } = await admin
      .from("admin_users").select("role").eq("user_id", authData.user.id).maybeSingle();
    if (roleError) throw roleError;
    if (!role) return reply({ is_admin: false });

    const [players, scores, tournaments] = await Promise.all([
      admin.from("player_profiles").select("user_id", { count: "exact", head: true }),
      admin.from("score_submissions").select("id", { count: "exact", head: true }).eq("status", "pending_review"),
      admin.from("tournament_submissions").select("id", { count: "exact", head: true }).eq("status", "pending_review"),
    ]);
    if (players.error || scores.error || tournaments.error) throw new Error("Could not load admin overview");
    return reply({
      is_admin: true,
      role: role.role,
      overview: {
        registered_players: players.count ?? 0,
        pending_scores: scores.count ?? 0,
        pending_tournaments: tournaments.count ?? 0,
      },
    });
  } catch (_error) {
    return reply({ error: "Could not verify admin access." }, 500);
  }
});