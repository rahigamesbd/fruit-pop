# Android release preparation — Royal Orchard: Match & Conquer

## Current setup

- Wrapper: Capacitor Android, with the game bundled locally for offline-first launch.
- Display name: Royal Orchard: Match & Conquer.
- Android application ID: `com.rahigamesbd.royalorchard` (approved by the project owner on 23 December 2026; it still must be created/reserved in Play Console because package IDs are permanent).
- Target SDK: the CI build should be reviewed against Google Play's current target API requirement before every upload.
- Workflow: `.github/workflows/android-build.yml` builds a debug APK and a release AAB artifact.

## Run locally

```bash
npm install
npm run prepare:web
npx cap add android
npx cap sync android
cd android
./gradlew assembleDebug bundleRelease
```

## Signed Play upload bundle

The workflow creates an unsigned AAB unless all four GitHub Actions repository secrets are configured:

- `ANDROID_KEYSTORE_BASE64` — base64-encoded upload keystore file.
- `ANDROID_KEY_ALIAS` — upload-key alias.
- `ANDROID_KEY_PASSWORD` — key password.
- `ANDROID_STORE_PASSWORD` — keystore password.

Generate and retain the upload key securely under the owner's control. Never commit the keystore or passwords to the repository. Keep an encrypted offline backup. The Play App Signing key and upload key are distinct concepts; follow Play Console's current signing setup. Do not share the private keystore in chat.

## Before Play submission

1. Create the Play Console app using the owner-approved application ID above.
2. Complete the Play App Signing and app integrity setup.
3. Confirm the latest required target API level and build-tool compatibility.
4. Configure the four signing secrets in GitHub Actions, then run the Android build workflow and verify the signed AAB artifact.
5. Test the debug/internal build on real Android phones, including offline start, audio, guest auth, save/score sync, reconnect, and multiplayer.
6. The CI pipeline installs a custom Android adaptive launcher icon (royal purple background, gold crown and ruby apple). Verify it on Android 8+ and retain the separate 512×512 PNG for store/PWA artwork.
7. Complete store listing, privacy policy, Data safety, content rating, target audience, ads declaration (current release is ad-free), app access instructions and a monitored support email.
8. For a new personal developer account created after 13 November 2023, verify the current closed-testing requirement in Play Console before requesting production access.
9. Upload only a signed release AAB after all policy, rights, title and device-test gates pass.

A successful CI build is not a Play approval, signed release, physical-device test or store submission.
