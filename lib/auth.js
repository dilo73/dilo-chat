// ─────────────────────────────────────────────────────────────────────────────
// Layyah Food Delivery — phone OTP auth
//
// HOW TO CONNECT REAL SMS OTP (Firebase Phone Authentication):
//   1. Create a Firebase project at https://console.firebase.google.com
//   2. Add an Android app with package name: com.layyah.fooddelivery
//   3. Authentication → Sign-in method → enable "Phone"
//   4. Paste your Firebase web config into FIREBASE_CONFIG below
//      (Project settings → Your apps → Web app → SDK setup and configuration)
//   5. Rebuild the APK. Real SMS codes will then be sent by Firebase.
//
// Until FIREBASE_CONFIG is filled in, the app runs in DEMO OTP mode:
// a 6-digit code is generated on the phone and shown on screen so the
// full registration flow can be tested end to end. No real SMS is sent.
// ─────────────────────────────────────────────────────────────────────────────

export const FIREBASE_CONFIG = null;
// Example shape (fill with YOUR project values — never invent keys):
// export const FIREBASE_CONFIG = {
//   apiKey: '...',
//   authDomain: 'your-project.firebaseapp.com',
//   projectId: 'your-project',
//   storageBucket: 'your-project.appspot.com',
//   messagingSenderId: '...',
//   appId: '...',
// };

export const FIREBASE_CONNECTED = !!FIREBASE_CONFIG;

let pendingDemoCode = null;
let pendingPhone = null;

function makeCode() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

// Sends an OTP to the phone number.
// Returns { mode: 'firebase' | 'demo', demoCode?: string }
export async function sendOtp(phone) {
  if (FIREBASE_CONNECTED) {
    // Real Firebase Phone Auth path.
    // NOTE: React Native phone auth needs a reCAPTCHA verifier
    // (expo-firebase-recaptcha) or @react-native-firebase/auth in a
    // dev/production build. Wire the verifier here when connecting.
    const { initializeApp } = await import('firebase/app');
    const { getAuth, signInWithPhoneNumber } = await import('firebase/auth');
    const app = initializeApp(FIREBASE_CONFIG);
    const auth = getAuth(app);
    // global.__recaptchaVerifier must be set by the recaptcha component.
    const confirmation = await signInWithPhoneNumber(
      auth,
      phone,
      global.__recaptchaVerifier
    );
    global.__otpConfirmation = confirmation;
    return { mode: 'firebase' };
  }
  // Demo fallback: generate the code locally and show it on screen.
  pendingPhone = phone;
  pendingDemoCode = makeCode();
  return { mode: 'demo', demoCode: pendingDemoCode };
}

// Verifies the OTP. Returns true on success.
export async function verifyOtp(phone, code) {
  if (FIREBASE_CONNECTED) {
    const confirmation = global.__otpConfirmation;
    if (!confirmation) return false;
    try {
      await confirmation.confirm(code);
      return true;
    } catch (e) {
      return false;
    }
  }
  return phone === pendingPhone && code === pendingDemoCode;
}

export function normalizePhone(raw) {
  let p = String(raw || '').replace(/[\s-]/g, '');
  if (p.startsWith('0')) p = '+92' + p.slice(1);
  if (p.startsWith('92')) p = '+' + p;
  return p;
}

export function isValidPkMobile(raw) {
  const p = normalizePhone(raw);
  return /^\+923\d{9}$/.test(p);
}
