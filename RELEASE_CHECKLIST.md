# Fruit Pop — final release checklist

## Current verified project state (2026-12-23)

- GitHub repository: `rahigamesbd/fruit-pop` (public, default branch `main`).
- Supabase project: `Fruit Pop Online`, region `ap-south-1`, PostgreSQL 17, status `ACTIVE_HEALTHY`.
- Eight public tables are present and all eight have Row Level Security enabled.
- Seventeen database migration versions are recorded in the hosted project.
- Five Edge Functions are active and their source files are mirrored under `supabase/functions/`.
- Generated public-schema TypeScript types are in `supabase/database/database.types.ts`.
- A live-catalog schema reference is in `supabase/database/schema-reference.sql`.

## Important backup limitation

The schema-reference SQL is **not a complete backup**. It is not a substitute for `pg_dump`: it does not include table data, Auth users/password hashes, Storage objects, all grants/platform settings, and all database objects/options. The GitHub ZIP is a source-code archive, not a database backup.

Before launch, create a real logical backup from the original Supabase project using the Supabase CLI `supabase db dump` / `pg_dump` with the project's database connection details, and securely store the dump outside this public repository. Do not commit database passwords, access tokens, service-role keys, or user personal data. Verify the dump by restoring it to a separate disposable project before relying on it.

Free-tier projects should regularly export their data and keep off-site backups. Check the Supabase dashboard's Database > Backups section for the actual plan-specific backup availability.

## Security items to review before public/commercial release

1. **Multiplayer room policies:** current RLS policies named `Public royal rooms access` and `Public royal match players access` allow `ALL` operations to both `anon` and `authenticated` with unconditional `USING (true)` / `WITH CHECK (true)`. This permits arbitrary public room/player writes. Replace with narrowly scoped room-code/host/player rules after confirming the intended guest multiplayer flow; do not expose private room state or allow arbitrary score changes.
2. **Anonymous-auth advisory:** Supabase flags policies on player profiles, game saves, and score submissions because anonymous Auth users use the `authenticated` Postgres role. Current policies compare `auth.uid()` with `user_id`; confirm guest sign-in is intentional and test that users can only access their own rows.
3. **Leaked-password protection:** currently disabled. Supabase documentation says this feature is available on Pro plan and above. Enable it in Auth settings if the plan supports it; do not promise this control is active on the current plan.
4. **Moderation:** score and tournament submissions start in `pending_review`; verify a trusted admin workflow before promoting scores to official rankings.
5. **Secrets:** keep service-role/secret keys only in Supabase Edge Function secrets. Never place them in `index.html`, GitHub, or the public ZIP.

## Release testing still required

- Test Safari on a real iPhone and Chrome on a real Android device.
- Test offline launch after the first successful online load; verify cache refresh after a new version.
- Test guest play, email sign-in, reconnect/session recovery, leaderboard moderation, tournament tiers, and multiplayer room lifecycle with two separate devices.
- Verify audio playback, accessibility, touch targets, orientation, and performance on low-memory devices.
- Complete privacy policy, terms, age/content disclosures, support contact, app icon/screenshots, and store metadata before submitting to Google Play or Apple App Store.
- Run a final Pages deployment check and confirm the deployed commit matches `main`.

## Status

The source repository and backend function source are prepared, but the project is **not yet certified store-release ready**. Do not mark the remaining security review, complete database backup/restore test, device testing, or store submission as complete until each has actually passed.
