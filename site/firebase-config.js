// Local source default. The launcher overrides this and published builds always use Live.
globalThis.RELAY_TESTING = false;
// Set true to start with every cloud feature disabled. Toggle in the app only to opt in.
globalThis.RELAY_LOCAL_ONLY = true;
// Public web identifiers only. Cloud access is enforced by Firebase rules.
globalThis.RELAY_FIREBASE_CONFIG = {
  apiKey: "AIzaSyDqBrO5zi02pFMzcUzwERhdddqAI7gUd5M",
  authDomain: "cosmohack-ed550.firebaseapp.com",
  projectId: "cosmohack-ed550",
  storageBucket: "cosmohack-ed550.firebasestorage.app",
  messagingSenderId: "396059403552",
  appId: "1:396059403552:web:976a5ba5eb6e5133916345",
  measurementId: "G-MPLT0K5VL7",
};

// Hosted Flask origin, e.g. https://chat.example.org. Never put a secret here.
globalThis.RELAY_CHAT_ORIGIN = "";

globalThis.RELAY_CHAT_ORIGIN = "https://cosmo-backend-repo.vercel.app";
