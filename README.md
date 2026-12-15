# Layyah Food Delivery

Foodpanda-style food delivery app for Layyah, Pakistan. Restaurants and shops
register and manage their menus, bike riders register and accept deliveries,
customers order with Cash on Delivery, Easypaisa or JazzCash.

## Roles

- **Customer** — browse Food / Grocery / Medicine / Sweets shops with real food
  photos, distance-based delivery fee (base fee covers 2 km, then Rs 30/km),
  GPS or area-based location (Layyah City, Chowk Azam, Fateh Pur, Karor Lal
  Esan, Chaubara, Jaman Shah), cart & checkout, live order tracking,
  favourites, one-tap reorder, saved addresses.
- **Shop** — register a shop, open/close toggle, menu management (add / edit /
  delete / availability), minimum order, delivery radius & base fee,
  accept / prepare orders, today's sales.
- **Rider** — register with bike number, go online/offline, accept deliveries,
  Google Maps route link, mark delivered, earnings view.

## Login & Firebase

Phone-number OTP for all three roles. Firebase project: **app33-e5f16**
(config already in `lib/auth.js`). The app ships in **demo OTP mode** (the
code is shown on screen, clearly labelled) until Phone sign-in is enabled.

To switch on real SMS OTP:

1. Firebase Console → project `app33-e5f16` → Authentication →
   Sign-in method → **Phone → Enable**.
2. Project settings → Your apps → **Add app → Android**, package
   `com.layyah.fooddelivery`, and add the **SHA-1 / SHA-256** fingerprints
   from the GitHub Release notes (`fingerprints.txt`).
3. Firestore Database → Rules → paste `firestore.rules` → Publish
   (needed for cloud sync; without it the app works on-phone only and
   shows a "cloud sync off" banner).
4. Set `PHONE_AUTH_ENABLED = true` in `lib/auth.js` and rebuild the APK.

## Data

Shops, menus, orders, users and support messages sync through Firestore
(collections `lfd_shops`, `lfd_menu`, `lfd_orders`, `lfd_users`,
`lfd_support`, `lfd_meta`) with an on-phone cache for offline use.

The app starts with clearly-labelled **Demo** shops so the full order flow
can be tested. Remove them any time from Profile → Owner tools →
"Remove demo shops". Real shops appear as they register.

## Build

GitHub Actions (`.github/workflows/build-apk.yml`) builds the Android APK on
every push to `main` and publishes it to the **v1.0.0 GitHub Release** as
`layyah-food-delivery.apk` (public download link), together with
`fingerprints.txt`. The release keystore is generated once by CI and
committed to `keystore/` so the signing fingerprints stay stable.

## Notes

- English only. No promo codes (owner's decision). Light theme, real photos.
- Package: `com.layyah.fooddelivery`
- The committed keystore uses a test password (`layyah123`). Replace it with
  a private keystore + GitHub Actions secrets before any Play Store release.
