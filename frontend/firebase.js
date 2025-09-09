// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREABASE_API_KEY,
  authDomain: "vingo-da159.firebaseapp.com",
  projectId: "vingo-da159",
  storageBucket: "vingo-da159.firebasestorage.app",
  messagingSenderId: "622355620443",
  appId: "1:622355620443:web:a40c5dbc94e877ac77557e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export { app, auth };