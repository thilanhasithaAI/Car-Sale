// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "turism-vehicles.firebaseapp.com",
  projectId: "turism-vehicles",
  storageBucket: "turism-vehicles.firebasestorage.app",
  messagingSenderId: "841066248217",
  appId: "1:841066248217:web:5bb3046697af27a4405288",
  measurementId: "G-411VHV1XRS"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
export const storage = getStorage(app);