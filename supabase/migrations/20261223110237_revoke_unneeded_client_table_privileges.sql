-- Keep public leaderboard read-only from browser clients.
REVOKE INSERT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER
ON TABLE public.leaderboard_entries FROM anon, authenticated;
GRANT SELECT ON TABLE public.leaderboard_entries TO anon, authenticated;

-- Player-owned data remains readable/creatable/updatable only through its
-- existing auth.uid() RLS policies. Remove unnecessary destructive/schema-level
-- privileges from browser roles.
REVOKE DELETE, TRUNCATE, REFERENCES, TRIGGER
ON TABLE public.player_profiles, public.player_game_saves
FROM authenticated;
GRANT SELECT, INSERT, UPDATE
ON TABLE public.player_profiles, public.player_game_saves
TO authenticated;
