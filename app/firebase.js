// app/firebase.js
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth"; // <--- ITO ANG SOLUSYON (Dapat may ganitong import)

const firebaseConfig = {
  apiKey: "AIzaSyBcvmZ71YA-Z8EACLGDytpBiqlLnAU6VGg",
  authDomain: "farmer-monitoring-system-436f0.firebaseapp.com",
  projectId: "farmer-monitoring-system-436f0",
  storageBucket: "farmer-monitoring-system-436f0.firebasestorage.app",
  messagingSenderId: "219828449746",
  appId: "1:219828449746:web:4e46eed36ff058dfddd80b",
  measurementId: "G-EJ69LMCCFB"
};

// Ginagamit ang logic na ito para hindi mag-initialize ng multiple apps ang Next.js tuwing nag-re-reload
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app); // Ngayon, gagana na ito dahil na-import na sa taas.