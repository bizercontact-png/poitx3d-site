import { initializeApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";

const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY?.trim() ?? "",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN?.trim() ?? "",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID?.trim() ?? "",
  appId: import.meta.env.VITE_FIREBASE_APP_ID?.trim() ?? ""
};

export const firebaseConfigured = Object.values(config).every(
  (value) => value.length > 0 && !value.startsWith("YOUR_")
);

let firebaseAuth: Auth | null = null;

if (firebaseConfigured) {
  const app = initializeApp(config);
  firebaseAuth = getAuth(app);
}

export const auth = firebaseAuth;