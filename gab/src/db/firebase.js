// src/db/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyBdlD43a02whZgchu0_2lJYilpJLsj0pMg",
    authDomain: "gabron-d1c6c.firebaseapp.com",
    projectId: "gabron-d1c6c",
    storageBucket: "gabron-d1c6c.firebasestorage.app",
    messagingSenderId: "9108254930",
    appId: "1:9108254930:web:120a166c80545de0d9bd0b",
    measurementId: "G-0J08E5T1M7"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
