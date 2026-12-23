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
    if (!token) return reply({ error: "Sign in to submit a score." }, 401);

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    if (!supabaseUrl || !anonKey || !serviceKey) {
      return reply({ error: "Score verification service is not configured." }, 503);
    }

    const authClient = createClient(supabaseUrl, anonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data: authData, error: authError } = await authClient.auth.getUser(token);
    if (authError || !authData.user) return reply({ error: "Your session is invalid. Please sign in again." }, 401);

    const payload = await req.json().catch(() => null);
    if (!payload || !Number.isSafeInteger(payload.score) ||
        !Number.isSafeInteger(payload.level) || !Number.isSafeInteger(payload.stars) ||
        payload.score < 0 || payload.score > 10000000 ||
        payload.level < 1 || payload.level > 10000 ||
        payload.stars < 1 || payload.stars > 3) {
      return reply({ error: "Invalid score data." }, 400);
    }

    const admin = createClient(supabaseUrl, serviceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const since = new Date(Date.now() - 5 * 60 * 1000).toISOString();
    const { count, error: rateError } = await admin
      .from("score_submissions")
      .select("id", { count: "exact", head: true })
      .eq("user_id", authData.user.id)
      .gte("created_at", since);
    if (rateError) throw rateError;
    if ((count ?? 0) >= 5) return reply({ error: "Too many score submissions. Please wait a few minutes." }, 429);

    const { data: profile, error: profileError } = await admin
      .from("player_profiles")
      .select("nickname,country_code")
      .eq("user_id", authData.user.id)
      .maybeSingle();
    if (profileError) throw profileError;
    if (!profile) return reply({ error: "Create your player profile before submitting scores." }, 400);

    const { data: submission, error: insertError } = await admin
      .from("score_submissions")
      .insert({
        user_id: authData.user.id,
        nickname: profile.nickname,
        country_code: profile.country_code,
        score: payload.score,
        level: payload.level,
        stars: payload.stars,
        status: "pending_review",
      })
      .select("id,status,created_at")
      .single();
    if (insertError) throw insertError;

    return reply({
      accepted: true,
      status: submission.status,
      submission_id: submission.id,
      message: "Score received and queued for review. It is not yet part of the official rankings.",
    }, 202);
  } catch (_error) {
    return reply({ error: "Could not submit this score right now. Please try again." }, 500);
  }
});