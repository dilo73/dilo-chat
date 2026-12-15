# APK build — one-time GitHub setup (5 minutes)

The Muse GitHub App cannot create repositories or workflow files
(GitHub returns 403 "Resource not accessible by integration" for both),
so this one-time setup must be done by the repo owner on github.com.
After that, every code push builds the APK automatically.

## Steps

1. Go to https://github.com/new and create a repository named
   **layyah-food-app** (public; do NOT tick "Add a README").
2. Open the new repo → **Add file → Upload files** and upload everything
   from the `layyah-food-app` project folder (including the hidden
   `.github` folder — if upload hides it, do step 3 separately).
   Icons are generated in CI, so the `assets/*.png` files are optional.
3. If `.github/workflows/build-apk.yml` did not upload: in the repo click
   **Add file → Create new file**, type the path
   `.github/workflows/build-apk.yml`, paste the workflow content from
   `.github/workflows/build-apk.yml` in this project, and commit.
4. The push triggers **Actions → Build Android APK** automatically
   (~10–15 minutes). The first run also creates the release keystore and
   commits it back, so signing fingerprints stay stable.
5. When it finishes, the APK is published as a public download:
   `https://github.com/dilo73/layyah-food-app/releases/download/v1.0.0/layyah-food-delivery.apk`
   Send that link on WhatsApp; it installs directly on Android.

## Already done

- Full Expo project ready at `~/workspace/layyah-food-app/` (Metro bundle
  validated locally: 684 modules, Hermes bytecode OK).
- Same code pushed to branch `layyah-food-app` of `dilo73/dilo-chat`
  (main branch untouched) as backup:
  https://github.com/dilo73/dilo-chat/tree/layyah-food-app

## Firebase (real SMS OTP + cloud sync) — console steps

Firebase project **app33-e5f16** is already wired in `lib/auth.js`.
In the Firebase Console:

1. Authentication → Sign-in method → **Phone → Enable**.
2. Project settings → Your apps → Add app → Android,
   package `com.layyah.fooddelivery`, add the **SHA-1 / SHA-256**
   fingerprints from the GitHub Release notes (`fingerprints.txt`).
3. Firestore Database → Rules → paste `firestore.rules` → Publish
   (enables cloud sync between phones; without it the app works
   on-phone only and shows a "cloud sync off" banner).
4. Set `PHONE_AUTH_ENABLED = true` in `lib/auth.js`, push, rebuild.

Until then the app shows a clearly-labelled demo OTP on screen for
testing, and demo shops are marked "DEMO" (removable in
Profile → Owner tools).
