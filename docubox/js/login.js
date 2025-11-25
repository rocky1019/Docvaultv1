import { auth } from "./firebase-init.js";
import {
    signInWithEmailAndPassword,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

// Login form
const loginBtn = document.getElementById("loginBtn");

if (loginBtn) {
    loginBtn.addEventListener("click", async () => {
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();

        try {
            const userCred = await signInWithEmailAndPassword(auth, email, password);

            // Save to LocalStorage profile
            localStorage.setItem("userProfile", JSON.stringify({
                name: email.split("@")[0], // default: username from email
                email: email,
                documents: 0,
                expenses: 0,
                lastSync: "Just now"
            }));

            window.location.href = "index.html";
        } catch (err) {
            alert("Login failed: " + err.message);
        }
    });
}

// Guest login
const guestBtn = document.getElementById("guestBtn");
if (guestBtn) {
    guestBtn.addEventListener("click", () => {
        localStorage.setItem("userProfile", JSON.stringify({
            name: "Guest User",
            email: "guest@local",
            documents: 0,
            expenses: 0,
            lastSync: "Never"
        }));
        window.location.href = "index.html";
    });
}
