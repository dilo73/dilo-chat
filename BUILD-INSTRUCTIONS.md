# APK build — one-time GitHub setup (5 minutes)

The Muse GitHub App cannot create repositories or workflow files
(GitHub returns 403 "Resource not accessible by integration" for both),
so this one-time setup must be done by the repo owner on github.com.
After that, every code push builds the APK automatically.

## Steps

1. Go to https://github.com/new and create a repository named
   **layyah-food-app** (public is fine; do NOT tick "Add a README").
2. Open the new repo → **Add file → Upload files** and upload everything
   from the `layyah-food-app` project folder (including the hidden
   `.github` folder — if upload hides it, do step 3 separately).
3. If `.github/workflows/build-apk.yml` did not upload: in the repo click
   **Add file → Create new file**, type the path
   `.github/workflows/build-apk.yml`, paste the workflow content from
   `.github/workflows/build-apk.yml` in this project, and commit.
4. The push triggers **Actions → Build Android APK** automatically
   (takes ~10–15 minutes).
5. When it finishes, the APK is published as a public download:
   `https://github.com/dilo73/layyah-food-app/releases/download/layyah-food-v1.0.0/layyah-food-delivery.apk`
   Send that link on WhatsApp; it installs directly on Android.

## Already done

- Full Expo project is ready at `~/workspace/layyah-food-app/`.
- The same code is also pushed to branch `layyah-food-app` of
  `dilo73/dilo-chat` (main branch untouched) as a backup:
  https://github.com/dilo73/dilo-chat/tree/layyah-food-app
- Icons are generated in CI by `scripts/make-assets.js`, so no binary
  files need uploading.

## Firebase (real SMS OTP) — later

Create a Firebase project, enable Phone sign-in, paste the web config
into `FIREBASE_CONFIG` in `lib/auth.js`, push again. Until then the app
shows the demo OTP on screen for testing.
