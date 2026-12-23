# Fruit Pop — Rewarded Ads Launch Checklist

## Current deployment type

Fruit Pop is a static, installable web/PWA game hosted on GitHub Pages. The browser version should use **Google Ad Manager rewarded ads for web** through Google Publisher Tag (GPT). The native AdMob SDK is for a future Android/iOS app wrapper; it is not a drop-in SDK for this website.

Official references:
- https://support.google.com/admanager/answer/9116812
- https://developers.google.com/publisher-tag/samples/display-rewarded-ad

## Publisher setup required

1. Create or sign in to the publisher's Google Ad Manager account.
2. Add and verify rahigamesbd.github.io as the publisher's site/domain as required by the account.
3. Create a rewarded web ad unit for Fruit Pop. Set the reward type to Fruit Pop Reward Coins and choose the approved reward amount (proposed starting value: 25 coins per verified completion).
4. Create eligible line items/demand and confirm the ad unit is eligible to serve rewarded web inventory.
5. Configure the rewarded web Server-Side Verification (SSV) callback to the secure Fruit Pop backend. The callback must identify the player and a one-time server-issued reward session; configure the provider's supported signed callback/verification mechanism. Do not use a client-supplied success flag as proof.
6. Provide the Ad Manager network code and exact ad-unit path to the developer so GPT can be configured.
7. Test with the provider's test tooling / non-production inventory first. Confirm completed ads credit once, closed/incomplete ads credit nothing, replayed callbacks credit nothing, and empty inventory leaves normal play unaffected.
8. Enable production traffic only after privacy, consent, age/region controls and provider review are complete.

## Player experience requirements

- The player explicitly presses Watch ad for 25 coins before an ad request is made.
- Explain the exact reward before the player opts in.
- Declining or closing an ad early gives no ad reward but never blocks normal gameplay.
- Do not force ads between levels or during a match.
- Apply a reasonable per-account frequency cap.
- Keep reward coins virtual and non-transferable unless a separate, lawful cash-prize program is reviewed and published.
- No ads or tracking should be targeted to children. Confirm the correct audience and consent settings with the provider before launch.

## Security requirements

- Never put Supabase service-role keys, provider secrets or SSV signing material in index.html or other public assets.
- The server must create one-time ad reward sessions and associate them with the authenticated player.
- The server must validate provider SSV callbacks, expected ad unit, allowed reward item/amount, timestamp, player/session binding and unique transaction ID.
- Store a unique transaction ID in the reward ledger and credit the wallet atomically exactly once.
- Client-side GPT events are for UI feedback only; they must not directly credit the wallet.
- Log invalid/replayed callbacks and rate-limit reward-session creation.

## Values still needed from the publisher

- Google Ad Manager network code.
- Exact rewarded web ad-unit path (for example, /1234567/fruitpop/rewarded; use the real value from the account, not this example).
- Confirmation that the rewarded web SSV callback is enabled and its documented callback parameters/verification method.
- Publisher confirmation that the account, domain and inventory are approved to serve ads.

Until these are available and the server callback is implemented and tested, rewarded ads must remain disabled. Do not display test ads as real revenue or issue coins for simulated completions.
