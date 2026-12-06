// =====================================================
// Bangali Tech - Firebase Google Login (script.js)
// এই ফাইলটা সব রিপোজিটরিতে (laptops, monitors...) একই কোড দিয়ে বসাবেন
// =====================================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
    getAuth,
    GoogleAuthProvider,
    signInWithPopup,
    signOut,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// Firebase config
const firebaseConfig = {
    apiKey: "AIzaSyClKCk_oy7Xdh22SUD0HaGl6eC1l8xV5x4",
    authDomain: "bangali-tech.firebaseapp.com",
    projectId: "bangali-tech",
    storageBucket: "bangali-tech.firebasestorage.app",
    messagingSenderId: "517817211225",
    appId: "1:517817211225:web:8511bb68f3ba5fec0d9448"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

const authArea = document.getElementById("auth-area");

function showLoggedOut() {
    authArea.innerHTML = `
        <button class="auth-btn" id="login-btn">
            <span class="g-icon">G</span> গুগল দিয়ে সাইন ইন
        </button>
    `;
    document.getElementById("login-btn").addEventListener("click", login);
}

function showLoggedIn(user) {
    const name = (user.displayName || "ইউজার").split(" ")[0];
    const photo = user.photoURL || "";
    authArea.innerHTML = `
        <div class="user-box">
            ${photo ? `<img class="user-photo" src="${photo}" alt="" referrerpolicy="no-referrer">` : ""}
            <span class="user-name">${name}</span>
            <button class="auth-btn logout" id="logout-btn">লগ আউট</button>
        </div>
    `;
    document.getElementById("logout-btn").addEventListener("click", logout);
}

async function login() {
    try {
        await signInWithPopup(auth, provider);
    } catch (error) {
        if (error.code !== "auth/popup-closed-by-user") {
            alert("সাইন ইন করা যায়নি: " + error.code);
            console.error(error);
        }
    }
}

async function logout() {
    try {
        await signOut(auth);
    } catch (error) {
        console.error(error);
    }
}

// লগ ইন স্ট্যাটাস বদলালেই বাটন নিজে থেকে বদলে যাবে
onAuthStateChanged(auth, (user) => {
    if (user) {
        showLoggedIn(user);
    } else {
        showLoggedOut();
    }
});
