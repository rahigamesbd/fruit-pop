# Android release readiness audit — 23 December 2026

Repository: `rahigamesbd/fruit-pop`
Application ID: `com.rahigamesbd.royalorchard`
Workflow run: Android build #11 (`51335222999`)

## Verified build results

- GitHub Actions workflow completed successfully.
- Debug APK and release AAB were produced.
- APK size: 4,831,024 bytes.
- AAB size: 1,628,157 bytes.
- AAB package identifier: `com.rahigamesbd.royalorchard`.
- AAB version name: `1.0`.
- AAB contains the bundled game web assets, privacy page and terms page.
- Workflow log explicitly reports `RELEASE_BUNDLE=UNSIGNED`; the AAB is not ready for Play Console upload.

## Release blockers / owner actions

1. Create and securely back up the upload keystore. Add the four required GitHub Actions repository secrets; never send credentials or the keystore through chat or commit them.
2. Run a new Android build and verify that the release AAB is signed with the intended upload certificate.
3. Replace the default Capacitor launcher icon with final Rahi Games / Royal Orchard artwork. The APK from build #11 contains the default Capacitor blue icon, not the game's final branding.
4. Confirm Android target SDK and current Play requirement before submission.
5. Install and test on physical Android devices. No physical-device test has been performed as part of this audit.
6. Complete Play Console app setup, Data safety, content rating, target audience, app access and ads declaration using accurate owner-confirmed information.
7. Add a monitored support email and final store screenshots / feature graphic.
8. Confirm the privacy policy accurately describes the Android app and all SDK/data flows.
9. Complete rights/title clearance and retain evidence of original assets and third-party permissions.
10. If the developer account is subject to Google's closed-testing requirement, complete the required test before requesting production access.

## Important limitations

A successful CI build does not mean the app has been installed or tested on a physical phone, that the AAB is signed, that Play Console accepted the app, or that the app is published. Build #11's AAB is unsigned. The generated debug APK is for testing only.

## Store artwork

A proposed 512×512 Royal Orchard icon has been prepared separately for owner review. It has not yet been integrated into the Android project or validated as the final launcher icon. Do not treat it as an installed app icon until a new APK/AAB build confirms it.
