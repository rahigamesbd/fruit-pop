# Supabase backend source

This folder mirrors the active Edge Function source from the Fruit Pop Online Supabase project.

## Functions

- `get-championship-rankings` — public read-only approved championship rankings.
- `admin-overview` — authenticated administration overview.
- `get-my-championship-entry` — authenticated player's own championship entry.
- `submit-championship-score` — authenticated championship score submission; entries start in review.
- `submit-score` — authenticated level score submission; entries start in review.

The matching `verify_jwt` settings are recorded in `config.toml`. Deploy functions with the Supabase CLI after linking the project and configuring the required Supabase environment secrets. Never copy a service-role key into this repository or browser code.

## Hosted database

The connected project currently has these public tables: `leaderboard_entries`, `royal_match_rooms`, `royal_match_players`, `player_profiles`, `player_game_saves`, `score_submissions`, `tournament_submissions`, and `admin_users`. Row-level security is enabled on all of them.

The hosted project has migration history recorded in Supabase. This repository does not yet contain a verified SQL dump of that live schema. Before recreating the backend in a different Supabase project, pull and review the schema/migration history from the original project; do not assume these Edge Function files alone recreate the database.

## Security notes

- Keep service-role secrets only in Supabase Edge Function secrets.
- Keep RLS enabled and preserve per-user ownership policies for player profiles and game saves.
- Public rankings intentionally expose approved leaderboard data only.
- Score and tournament submissions are queued for moderation before appearing in official rankings.
- Review Supabase Auth advisories (including leaked-password protection) and the multiplayer room access policies before a public commercial launch.
