// Firebase Web App config: Firebase Console > Project settings > Your apps > Web app.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAbYzItJqG4s-dFsufsRqCS1nuWDQuIOI4",
  authDomain: "faridpur-tutor-zone.firebaseapp.com",
  databaseURL: "https://faridpur-tutor-zone-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "faridpur-tutor-zone",
  storageBucket: "faridpur-tutor-zone.firebasestorage.app",
  messagingSenderId: "387957800357",
  appId: "1:387957800357:web:bf981f5bee973ac77e7c4c",
  measurementId: "G-YDY356BDNH"
};

export const configured = !Object.values(firebaseConfig).some(v => v.startsWith("PASTE_"));
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
