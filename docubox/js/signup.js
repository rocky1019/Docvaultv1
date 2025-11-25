import { auth } from "./firebase-init.js";
import {
    createUserWithEmailAndPassword,
    updateProfile
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

const signupBtn = document.getElementById("signupBtn");

signupBtn.addEventListener("click", async () => {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    try {
        const userCred = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCred.user;

        await updateProfile(user, { displayName: name });

        // save to local storage for profile page
        localStorage.setItem("userProfile", JSON.stringify({
            name: name,
            email: email,
            documents: 0,
            expenses: 0,
            lastSync: "Never"
        }));

        window.location.href = "index.html";
    } catch (err) {
        alert("Signup failed: " + err.message);
    }
});
