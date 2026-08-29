import { initializeApp, getApps, getApp, type FirebaseApp } from "firebase/app";
import { getFirestore, type Firestore } from "firebase/firestore";
import { getAuth, type Auth } from "firebase/auth";

// Read Firebase Configuration from environment variables
const env = import.meta.env;

const firebaseConfig = {
  apiKey: env["VITE_FIREBASE_API_KEY"] || "",
  authDomain: env["VITE_FIREBASE_AUTH_DOMAIN"] || "",
  projectId: env["VITE_FIREBASE_PROJECT_ID"] || "",
  storageBucket: env["VITE_FIREBASE_STORAGE_BUCKET"] || "",
  messagingSenderId: env["VITE_FIREBASE_MESSAGING_SENDER_ID"] || "",
  appId: env["VITE_FIREBASE_APP_ID"] || "",
};

// Check if Firebase keys are configured
export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
  firebaseConfig.projectId &&
  firebaseConfig.apiKey !== "YOUR_FIREBASE_API_KEY",
);

let app: FirebaseApp | null = null;
let db: Firestore | null = null;
let auth: Auth | null = null;

if (isFirebaseConfigured) {
  try {
    app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
    db = getFirestore(app);
    auth = getAuth(app);
    console.log("🔥 Firebase initialized successfully!");
  } catch (error) {
    console.error("Failed to initialize Firebase:", error);
  }
} else {
  console.warn(
    "⚠️ Firebase configuration missing in environment variables. Operating in Local Storage fallback mode.",
  );
}

export { app, db, auth };
