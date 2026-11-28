import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDCyCFAf3YlL0d1WpiMruSZpT90raY7K6E",
  authDomain: "artdex-musee.firebaseapp.com",
  projectId: "artdex-musee",
  storageBucket: "artdex-musee.firebasestorage.app",
  messagingSenderId: "635728781410",
  appId: "1:635728781410:web:e707367f54b889ed36713b"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);