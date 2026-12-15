# Layyah Food Delivery

Foodpanda-style food delivery app for Layyah, Pakistan. Restaurants and shops
register and manage their menus, bike riders register and accept deliveries,
customers order with Cash on Delivery, Easypaisa or JazzCash.

## Roles

- **Customer** — browse Food / Grocery / Medicine / Sweets shops, distance-based
  delivery fee, GPS or area-based location (Layyah City, Chowk Azam, Fateh Pur,
  Karor Lal Esan, Chaubara, Jaman Shah), cart & checkout, live order tracking,
  favourites, one-tap reorder, saved addresses.
- **Shop** — register a shop, open/close toggle, menu management (add / edit /
  delete / availability), minimum order & delivery radius, accept / prepare orders.
- **Rider** — register with bike number, go online/offline, accept deliveries,
  route link, mark delivered, earnings view.

## Login

Phone-number OTP for all three roles. The app ships in **demo OTP mode**
(the code is shown on screen) until Firebase Phone Authentication is connected.

To connect real SMS OTP:

1. Create a Firebase project and add an Android app with package
   `com.layyah.fooddelivery`.
2. Enable **Authentication → Phone** sign-in.
3. Paste the Firebase web config into `FIREBASE_CONFIG` in `lib/auth.js`.
4. Rebuild the APK.

## Data

This test build stores data locally on the phone (AsyncStorage) with sample
shops pre-loaded so the full order flow can be tested on one device by
switching accounts. Production will move shops/orders/riders to Firebase
Firestore so all phones share live data.

## Build

GitHub Actions (`.github/workflows/build-apk.yml`) builds the Android APK on
every push to `main`. Download it from the workflow run's **layyah-food-apk**
artifact.

## Notes

- English only. No promo codes (owner's decision).
- Package: `com.layyah.fooddelivery`
