// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDb-jtlI03lxJcS0d8rES-2I_j-1-MGqgc",
  authDomain: "mediaid-ai-d92eb.firebaseapp.com",
  projectId: "mediaid-ai-d92eb",
  storageBucket: "mediaid-ai-d92eb.firebasestorage.app",
  messagingSenderId: "686808185076",
  appId: "1:686808185076:web:e0426669f47f7c70d786a1",
  measurementId: "G-GHF63QRXV5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);



export default app;
export { analytics };