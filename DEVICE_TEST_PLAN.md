# Device acceptance test — Royal Orchard: Match & Conquer

Record device model, Android/iOS version, browser/app build number, date, tester initials, pass/fail and evidence. Do not record passwords, full email addresses or personal data.

## Android app
- [ ] Install debug APK on a real Android phone; launch and complete first-run startup.
- [ ] Confirm app name, strawberry icon, orientation, safe areas and back-button behaviour.
- [ ] Play several levels; test swaps, cascades, boosters, boss stages, 3-star scoring and sound.
- [ ] Close/reopen the app; confirm local progress persists.
- [ ] Enable airplane mode after first load; confirm offline gameplay works.
- [ ] Restore network; confirm reconnect does not duplicate score/reward submissions.
- [ ] Create a guest account; verify Guest ID and profile are stable after app restart.
- [ ] Test email sign-in and session recovery using a dedicated test account.
- [ ] Verify cloud save, leaderboard submission and pending-review moderation.
- [ ] Verify tournament score and reward flows; ensure rewards are server-verified.
- [ ] Test multiplayer with two separate devices, including invalid room code, host departure and reconnect.
- [ ] Check low-memory behaviour, app resume, audio interruption and touch target usability.

## Web/PWA
- [ ] iOS Safari: install/add to Home Screen, launch, play and resume.
- [ ] Android Chrome: install PWA, launch, play and resume.
- [ ] Offline launch after a successful online load.
- [ ] Upgrade from the previous cached version; verify current title, legal pages and app shell update.
- [ ] Confirm external links open safely and the game remains ad-free.

## Sign-off
- [ ] No crash or blocking defect.
- [ ] No duplicate score/reward submission.
- [ ] Guest ownership isolation verified.
- [ ] Multiplayer room authorization and rate limits verified.
- [ ] Privacy disclosures match actual network traffic and stored data.
- [ ] Tester sign-off recorded before any Play Store production release.
