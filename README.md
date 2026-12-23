# Fruit Pop — Sweet Match by Rahi Games

A mobile-friendly, installable match-3 fruit puzzle game with a royal palace theme.

## Play and source

- Live project: https://rahigamesbd.github.io/fruit-pop/
- Repository: https://github.com/rahigamesbd/fruit-pop
- Full source ZIP: https://github.com/rahigamesbd/fruit-pop/archive/refs/heads/main.zip

## Included game systems

- Match-3 fruit gameplay, special fruit combinations, score, moves and level progression.
- Ten themed worlds and the Royal Kingdom Atlas.
- Three-star level goals, boss stages, rewards and collectible progress.
- Daily challenges, trophy room and Royal Tournament tiers.
- Personal leaderboard saved on the device.
- Guest and email account flows, player profiles and cloud game-save support.
- Online score submissions and championship rankings through Supabase Edge Functions.
- Secure Royal Reward Wallet with server-verified daily streak claims and an append-only reward ledger.
- Royal Match room multiplayer support.
- Responsive mobile layout, installable PWA manifest and service-worker offline caching.

## Rewarded ads readiness

Fruit Pop is currently a static web/PWA game. For browser-based rewarded ads, use Google Ad Manager rewarded ads for web through Google Publisher Tag (GPT), not the native AdMob SDK. Before enabling ads, the publisher must own an approved Google Ad Manager account, create a rewarded web ad unit and line items, configure the rewarded-web SSV callback, and provide the network code and ad-unit path. The client must never award coins from a button click or client-only event; only a verified server callback may credit the wallet. Until those account-specific values and SSV configuration are supplied and tested, rewarded ads remain disabled. Native Android/iOS wrappers would use the respective AdMob SDKs separately.

See ADS_SETUP.md for the release checklist.

## Run locally

This is a static web app. You can serve the repository root with any static HTTP server. For example:

```bash
python3 -m http.server 8080
```

Then open http://localhost:8080 in a browser. The service worker and installable PWA features require a secure context (HTTPS, or localhost). Open the game online once before testing offline mode so the service worker can cache the app shell.

## Deployment

The repository is configured for GitHub Pages at the live project URL above. Push changes to the `main` branch and allow GitHub Pages to finish publishing. If an older build remains visible on a phone, close the old tab, reopen the site, and refresh; the service worker cache version is maintained in `sw.js`.

## Online services and security

The online account, profile, save, score, tournament and room systems use the Supabase project configured in `index.html`. The browser uses a publishable key only; never place a Supabase secret or service-role key in client-side code. Privileged score and championship writes are handled by Edge Functions.

The official score/championship lists are moderation-based: new submissions are queued as `pending_review` and are not official ranking entries until approved. This is intentional to reduce leaderboard cheating.

The Supabase project also has Auth password-protection and anonymous-access advisories that should be reviewed in the Supabase dashboard before a public launch. Anonymous Auth is used for Guest IDs; policies must continue to scope each player's profile/save to their own authenticated user ID. Do not loosen row-level security to silence an advisory.

## Public promotion readiness

- Public game URL: https://rahigamesbd.github.io/fruit-pop/
- Public privacy policy: https://rahigamesbd.github.io/fruit-pop/privacy.html
- Public terms: https://rahigamesbd.github.io/fruit-pop/terms.html
- Social sharing metadata (Open Graph and Twitter summary) is included in the game page.
- Support and issue reporting: https://github.com/rahigamesbd/fruit-pop/issues

## Before store release

- Test the deployed build on current iOS Safari and Android Chrome.
- Verify Guest ID creation, sign-in, profile/save sync, score submission, tournament submission and room multiplayer using real test accounts.
- Confirm offline play after the first successful online load.
- Confirm the public privacy policy accurately reflects all current data processing and add a monitored support email/contact if desired.
- Configure the app-store listing, age rating and required screenshots.
- Review Supabase Auth settings, RLS policies, Edge Function logs, abuse limits and moderation workflow.

## Project files

- `index.html` — game UI, gameplay logic and client-side integrations.
- `manifest.json` — installable PWA metadata.
- `sw.js` — app-shell caching and offline support.
- `icon.svg` — app icon.
- `supabase/` — exported Edge Function source and project configuration; see `supabase/README.md` for database recreation notes.
