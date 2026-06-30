// firebase.js

import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDb-jtlI03lxJcS0d8rES-2I_j-1-MGqgc",
  authDomain: "mediaid-ai-d92eb.firebaseapp.com",
  projectId: "mediaid-ai-d92eb",
  storageBucket: "mediaid-ai-d92eb.firebasestorage.app",
  messagingSenderId: "686808185076",
  appId: "1:686808185076:web:e0426669f47f7c70d786a1",
  measurementId: "G-GHF63QRXV5"
};


const app = initializeApp(firebaseConfig);

const analytics = getAnalytics(app);

// Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
export { analytics };