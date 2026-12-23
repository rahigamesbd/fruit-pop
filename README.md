# Royal Orchard: Match & Conquer — Rahi Games

A mobile-friendly, installable match-3 fruit puzzle game with a royal palace theme. Former working title: Fruit Pop.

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

## Advertising status

The current public release is **ad-free**. No advertising SDK, ad requests or rewarded-ad placements are enabled. In-game coins and daily rewards are virtual, non-cash game points. Advertising will not be introduced unless the project owner explicitly chooses to add it in a future release.

## Copyright and licence

Copyright © 2026 Rahi Games. All rights reserved in the project's original materials to the extent protected by applicable law. This public repository is provided for viewing and evaluation; no open-source licence or general permission to reuse, redistribute, modify, or commercially exploit the game is granted. Third-party platform names and services remain owned by their respective providers. See [COPYRIGHT.md](./COPYRIGHT.md) for asset/provenance notes and release requirements, and [COPYRIGHT_APPLICATION_PREP.md](./COPYRIGHT_APPLICATION_PREP.md) for Bangladesh registration preparation.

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

The live release has been checked against the Supabase Security, Performance and Health advisors. Guest IDs depend on Supabase anonymous sign-in, so do not disable anonymous sign-ins or remove the ownership-scoped profile/save policies. Seven RLS-enabled tables intentionally have no direct client policies or `anon`/`authenticated` SELECT grants; privileged access is handled by server-side Edge Functions. Do not add broad policies merely to silence informational linter notices.

Supabase currently reports leaked-password protection as disabled. Supabase makes that Have I Been Pwned check available on Pro plans and above; the connected organization is on the Free plan, so this setting cannot be enabled without an owner-approved paid-plan upgrade. This is a known platform limitation, not evidence that a project password has leaked. Keep this item open until the owner chooses to upgrade and enables the setting.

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


## Android packaging

The repository now includes a Capacitor Android wrapper and a GitHub Actions workflow that builds a debug APK and a release AAB artifact. See [ANDROID_RELEASE.md](./ANDROID_RELEASE.md), [DEVICE_TEST_PLAN.md](./DEVICE_TEST_PLAN.md), and [PLAY_STORE_LISTING.md](./PLAY_STORE_LISTING.md). The proposed application ID is `com.rahigamesbd.royalorchard`; it is not yet registered in Play Console. CI output is not automatically a signed, device-tested or Play-approved release.
