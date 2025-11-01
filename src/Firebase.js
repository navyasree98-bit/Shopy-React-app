import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {
  apiKey: "AIzaSyCHGLW_0DyqE9iC0Gp5eN7wubnR9TSuYXI",
  authDomain: "shopy-fd294.firebaseapp.com",
  projectId: "shopy-fd294",
  storageBucket: "shopy-fd294.firebasestorage.app",
  messagingSenderId: "638059478749",
  appId: "1:638059478749:web:f29b85bde8968286a66534",
  measurementId: "G-JLVFXL5DN9",
};

const firebaseApp = initializeApp(firebaseConfig);

const db = getFirestore();

const auth = getAuth();

export { db, auth };
