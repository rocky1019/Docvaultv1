// firebase-init.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyCLaq8PZ0ZY2PDmxUidsepqjIkuwdc0n0g",
    authDomain: "docvault-ef578.firebaseapp.com",
    projectId: "docvault-ef578",
    storageBucket: "docvault-ef578.firebasestorage.app",
    messagingSenderId: "963744842128",
    appId: "1:963744842128:web:37ff4720173139e0b83315",
    measurementId: "G-PH6ZZ5487B"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
