// config/firebaseConfig.ts
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBUSdTsmSLqLT1gdJa-g4PUVv4cVbXvW3M",
  authDomain: "campuslostandfound-5c6c6.firebaseapp.com",
  projectId: "campuslostandfound-5c6c6",
  storageBucket: "campuslostandfound-5c6c6.firebasestorage.app",
  messagingSenderId: "726153839439",
  appId: "1:726153839439:web:270a47f5025e1de3c2fb3a"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);