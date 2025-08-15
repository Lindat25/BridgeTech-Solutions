// Import the functions you need from the SDKs
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCJIICFQARgiz-uwzGyBUXSOlC91o9gf8U",
  authDomain: "bridgetech-solutions.firebaseapp.com",
  projectId: "bridgetech-solutions",
  storageBucket: "bridgetech-solutions.appspot.com",
  messagingSenderId: "755457540659",
  appId: "1:755457540659:web:c6f037c71e822eaaaa9946",
  measurementId: "G-TM0FTCEB97" // optional
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
