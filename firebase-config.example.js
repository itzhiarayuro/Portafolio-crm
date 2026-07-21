// Copy this file to firebase-config.js and replace every placeholder.
// firebase-config.js is gitignored — never commit real values.
//
// SECURITY MODEL
// ──────────────
// These values are PUBLIC identifiers, not secrets. Firebase explicitly
// documents that the client config is safe to expose:
//   https://firebase.google.com/docs/projects/api-keys
//
// Your real protection is firestore.rules (server-side enforcement):
//   • Anyone may submit a contact form (write, validated fields only).
//   • Nobody can read, update, or delete contact records without admin auth.
//   • All other collections are locked by default.
//
// What IS secret and must NEVER appear in this file or any frontend code:
//   • Firebase Admin SDK service-account private keys
//   • Any server-side credentials
//   Those belong only in a secure backend / Cloud Functions environment.

export const firebaseConfig = {
  apiKey:            "YOUR_API_KEY",
  authDomain:        "YOUR_PROJECT_ID.firebaseapp.com",
  projectId:         "YOUR_PROJECT_ID",
  storageBucket:     "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId:             "YOUR_APP_ID",
};
