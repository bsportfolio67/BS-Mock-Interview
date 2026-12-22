/*
  1. Copy this file as firebase-config.js
  2. Fill in values from Firebase Console > Project settings > Your apps > Web app
  3. Add this line before the Firebase CDN scripts in interview.html:
     <script src="firebase-config.js"></script>

  Firestore recommended rule:
  match /users/{userId}/history/{historyId} {
    allow read, write: if request.auth != null && request.auth.uid == userId;
  }
*/
window.TCAS_FIREBASE_CONFIG = {
  apiKey: "PASTE_YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.firebasestorage.app",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
