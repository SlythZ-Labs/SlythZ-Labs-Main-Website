// Firebase configuration
// TODO: Replace the placeholder values below with your real Firebase project credentials.
// You can find these in Firebase Console → Project Settings → General → Your apps → Web app.

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCZ9bqYBk9h96M61XfEbsgy-a3-MZ4FG2s",
  authDomain: "slythz-8f1cb.firebaseapp.com",
  projectId: "slythz-8f1cb",
  storageBucket: "slythz-8f1cb.firebasestorage.app",
  messagingSenderId: "846558787386",
  appId: "1:846558787386:web:2ee6ef269a83fdb5d34203",
  measurementId: "G-CMXFYYB040"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const db = getFirestore(app);
export const auth = getAuth(app);