import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "https://rahigamesbd.github.io",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Vary": "Origin",
};

function reply(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return reply({ error: "Method not allowed" }, 405);

  try {
    const authorization = req.headers.get("Authorization") || "";
    const token = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";
    if (!token) return reply({ error: "Create a Guest Account or sign in to enter the global championship." }, 401);

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    if (!supabaseUrl || !anonKey || !serviceKey) {
      return reply({ error: "Championship service is not configured." }, 503);
    }

    const authClient = createClient(supabaseUrl, anonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data: authData, error: authError } = await authClient.auth.getUser(token);
    if (authError || !authData.user) return reply({ error: "Your session is invalid. Please sign in again." }, 401);

    const payload = await req.json().catch(() => null);
    if (!payload || !Number.isSafeInteger(payload.score) ||
        !Number.isSafeInteger(payload.best_combo) ||
        payload.score < 0 || payload.score > 10000000 ||
        payload.best_combo < 0 || payload.best_combo > 999) {
      return reply({ error: "Invalid tournament score." }, 400);
    }

    const admin = createClient(supabaseUrl, serviceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const since = new Date(Date.now() - 10 * 60 * 1000).toISOString();
    const { count, error: rateError } = await admin
      .from("tournament_submissions")
      .select("id", { count: "exact", head: true })
      .eq("user_id", authData.user.id)
      .gte("created_at", since);
    if (rateError) throw rateError;
    if ((count ?? 0) >= 5) return reply({ error: "Too many entries. Please wait a few minutes." }, 429);

    const { data: profile, error: profileError } = await admin
      .from("player_profiles")
      .select("nickname,country_code")
      .eq("user_id", authData.user.id)
      .maybeSingle();
    if (profileError) throw profileError;
    if (!profile) return reply({ error: "Create your player profile before entering." }, 400);

    const now = new Date();
    const season = now.getUTCFullYear() + "-" + String(now.getUTCMonth() + 1).padStart(2, "0");
    const { data: entry, error: insertError } = await admin
      .from("tournament_submissions")
      .insert({
        user_id: authData.user.id,
        nickname: profile.nickname,
        country_code: profile.country_code,
        season,
        score: payload.score,
        best_combo: payload.best_combo,
        status: "pending_review",
      })
      .select("id,status,season")
      .single();
    if (insertError) throw insertError;

    return reply({
      accepted: true,
      status: entry.status,
      season: entry.season,
      message: "Championship score received for review. It will appear in official rankings only after approval.",
    }, 202);
  } catch (_error) {
    return reply({ error: "Could not submit this championship entry right now." }, 500);
  }
});