# Royal Orchard: Match & Conquer — final release checklist

## Current verified project state (2026-12-23)

- GitHub repository: `rahigamesbd/fruit-pop` (public, default branch `main`).
- Supabase project: `Fruit Pop Online`, region `ap-south-1`, PostgreSQL 17, status `ACTIVE_HEALTHY`.
- Eleven public tables are present and all eleven have Row Level Security enabled (checked against the live catalog on 2026-12-23).
- Seventeen database migration versions are recorded in the hosted project.
- Seven Edge Functions are active in the hosted project. Five are mirrored under `supabase/functions/`; `royal-match` and `royal-rewards` still need source export/mirror verification.
- Generated public-schema TypeScript types are in `supabase/database/database.types.ts`.
- A live-catalog schema reference is in `supabase/database/schema-reference.sql`.

## Important backup limitation

The schema-reference SQL is **not a complete backup**. It is not a substitute for `pg_dump`: it does not include table data, Auth users/password hashes, Storage objects, all grants/platform settings, and all database objects/options. The GitHub ZIP is a source-code archive, not a database backup.

Before launch, create a real logical backup from the original Supabase project using the Supabase CLI `supabase db dump` / `pg_dump` with the project's database connection details, and securely store the dump outside this public repository. Do not commit database passwords, access tokens, service-role keys, or user personal data. Verify the dump by restoring it to a separate disposable project before relying on it.

Free-tier projects should regularly export their data and keep off-site backups. Check the Supabase dashboard's Database > Backups section for the actual plan-specific backup availability.

## Security items to review before public/commercial release

1. **Multiplayer room access:** the live catalog currently shows RLS enabled and zero direct RLS policies on `royal_match_rooms` and `royal_match_players`, with no direct `anon` or `authenticated` SELECT grants. This is safer than an open client-write policy, but multiplayer must be tested through the `royal-match` Edge Function to confirm authentication, room-code, host/player checks and rate limits. Do not add broad client policies.
2. **Anonymous-auth advisory:** Supabase flags ownership policies on `player_profiles`, `player_game_saves`, and `score_submissions` because anonymous Auth sessions use the `authenticated` Postgres role. Keep `auth.uid()` ownership checks and test that guest users can only access their own rows.
3. **Private tables:** seven RLS-enabled tables have no policies and no direct `anon`/`authenticated` SELECT grants. Keep them private; do not add policies merely to silence informational linter notices.
4. **Leaked-password protection:** currently disabled. Supabase documentation says this feature is available on Pro plan and above. Enable it only if the project owner chooses a supported plan; do not disable anonymous sign-in because Guest IDs rely on it.
5. **Moderation:** score and tournament submissions start in `pending_review`; verify a trusted admin workflow before promoting scores to official rankings.
6. **Secrets:** keep service-role/secret keys only in Supabase Edge Function secrets. Never place them in `index.html`, GitHub, or the public ZIP.
7. **Copyright/IP:** retain original project files, Git history, dated artwork/audio source, prompt/revision records and any third-party licences or written permissions. Complete a trademark clearance search for “Royal Orchard: Match & Conquer” before publishing.

## Release testing still required

- Test Safari on a real iPhone and Chrome on a real Android device.
- Test offline launch after the first successful online load; verify cache refresh after a new version.
- Test guest play, email sign-in, reconnect/session recovery, leaderboard moderation, tournament tiers, and multiplayer room lifecycle with two separate devices.
- Verify audio playback, accessibility, touch targets, orientation, and performance on low-memory devices.
- A Capacitor Android wrapper and CI build workflow have now been added. The proposed package ID is `com.rahigamesbd.royalorchard`, but it is not yet registered or reserved in Play Console. Build artifacts must be inspected; the default workflow produces an unsigned AAB unless owner-managed signing secrets are configured.
- The PWA manifest currently supplies only an SVG icon. Create and test required Android launcher/adaptive icon assets (including 192×192 and 512×512 PNGs) before store submission.
- Complete privacy policy, terms, age/content disclosures, a monitored support email, screenshots, store metadata, Data safety form, content rating and package-name registration before submitting to Google Play.
- For a new personal Play developer account created after 13 November 2023, meet the closed-test requirement of at least 12 opted-in testers for 14 continuous days before requesting production access.
- **Title clearance:** search “Royal Orchard: Match & Conquer”, “Royal Orchard”, “Royal Orchard Spin”, spelling/phonetic variants and confusingly similar marks in relevant markets/classes. A public Google Play search found an existing fruit puzzle game named “Royal Orchard Spin”. Do not assume the new title is exclusive or cleared; consider a more distinctive name if the DPDT search or legal opinion identifies risk.
- **Copyright registration preparation:** see `COPYRIGHT_APPLICATION_PREP.md`; the official Copyright Office citizen charter lists the e-Copyright filing route, two copies of the work, software usability statement, undertaking, identity/photo documents and BDT 1,000 fee. No application has been filed.
- **Rights evidence:** confirm the actual legal rights holder for each original contribution; collect written assignments/permissions from any human contractor or co-author, and retain licences for third-party material. Consider applying for copyright registration with the Bangladesh Copyright Office; registration is evidence/recordal, not a guarantee against disputes.
- **Google Play IP policy:** use only original assets or documented licensed/permissioned content in the app and store listing. Do not use another game's name, logo, screenshots, music, characters or marketing art.
- Run a final Pages deployment check and confirm the deployed commit matches `main`.

## Status

The source repository and backend function source are prepared, but the project is **not yet certified store-release ready**. Do not mark the remaining security review, complete database backup/restore test, device testing, or store submission as complete until each has actually passed.
