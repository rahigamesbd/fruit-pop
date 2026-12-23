# Supabase backend source

This folder mirrors the active Edge Function source from the Fruit Pop Online Supabase project.

## Functions

- `get-championship-rankings` — public read-only approved championship rankings.
- `admin-overview` — authenticated administration overview.
- `get-my-championship-entry` — authenticated player's own championship entry.
- `submit-championship-score` — authenticated championship score submission; entries start in review.
- `submit-score` — authenticated level score submission; entries start in review.

The matching `verify_jwt` settings are recorded in `config.toml`. Deploy functions with the Supabase CLI after linking the project and configuring the required Supabase environment secrets. Never copy a service-role key into this repository or browser code.

## Database reference files

- `database/database.types.ts` — generated TypeScript types for the live public schema.
- `database/schema-reference.sql` — catalog-derived schema reference, **not a full restorable backup**.
- The hosted project currently has 8 public tables: `leaderboard_entries`, `royal_match_rooms`, `royal_match_players`, `player_profiles`, `player_game_saves`, `score_submissions`, `tournament_submissions`, and `admin_users`. RLS is enabled on all eight.
- The hosted project has 17 migration versions recorded in Supabase. The live migration SQL bodies have not been exported into this repository.

## Backup warning

A GitHub source ZIP does not back up the live database. The schema reference omits user/table data, Auth users, Storage objects, all grants and platform settings, and may need manual review for identity/index/view options. Before recreating the backend elsewhere, make a real logical dump using Supabase CLI `supabase db dump` / `pg_dump` from the original project, store it securely outside this public repository, and test restoring it to a disposable project. Never commit passwords, access tokens, service-role keys, or private user data.

## Security review

- Keep service-role secrets only in Supabase Edge Function secrets.
- Keep RLS enabled and preserve per-user ownership policies for player profiles and game saves.
- Public rankings are intended to expose approved leaderboard data only.
- Score and tournament submissions are queued for moderation before appearing in official rankings.
- **Important:** current multiplayer room and player policies allow unconditional public `ALL` operations for `anon` and `authenticated`. Restrict these to host/player-scoped operations before public/commercial launch, after validating the guest multiplayer design.
- Supabase's anonymous-access advisory is raised for some user-owned tables because anonymous Auth sessions use the `authenticated` Postgres role; test ownership isolation.
- Leaked-password protection is currently disabled. Supabase documentation says it is available on Pro plan and above.

See the repository root `RELEASE_CHECKLIST.md` for device, backup, security, and store-launch checks.
