import { initializeApp, getApps } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAXUjujY-xZ6oERI4WlJVWNzeibUvxW_6M",
  authDomain: "nkoukouma.firebaseapp.com",
  projectId: "nkoukouma",
  storageBucket: "nkoukouma.firebasestorage.app",
  messagingSenderId: "971774176827",
  appId: "1:971774176827:web:411b571ba91aeaf2dfb61e",
  measurementId: "G-PXGP9B98YT"
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { app, auth, googleProvider, signInWithPopup };

export async function signInWithGoogle(): Promise<{ user?: import("firebase/auth").User; error?: string }> {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return { user: result.user };
  } catch (error: unknown) {
    const e = error as Error;
    return { error: e.message };
  }
}