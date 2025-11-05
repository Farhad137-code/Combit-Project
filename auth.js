// auth.js

// Import Firebase SDKs from CDN instead of import statements (for browser use)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from "https://www.gstatic.com/firebasejs/10.14.0/firebase-auth.js";

// Firebase configuration (same as your firebaseConfig)
const firebaseConfig = {
  apiKey: "AIzaSyAF0V1nSsBZpkKHWbYgNR-UCMkVOFLKIBQ",
  authDomain: "study-circle-a6cd2.firebaseapp.com",
  projectId: "study-circle-a6cd2",
  storageBucket: "study-circle-a6cd2.firebasestorage.app",
  messagingSenderId: "47344215059",
  appId: "1:47344215059:web:3cd6d63989bf905e7f4be6",
  measurementId: "G-6SMM29YR5P",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// ====================== SIGNUP ==========================
document.getElementById("signupForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("signupName").value;
  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPassword").value;

  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
    await updateProfile(userCredential.user, { displayName: name });
    alert("Signup Successful ✅");
    window.location.href = "login.html";
  } catch (error) {
    alert("Error: " + error.message);
  }
});

// ====================== LOGIN ==========================
document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  try {
    await signInWithEmailAndPassword(auth, email, password);
    alert("Login Successful ✅");
    window.location.href = "dashboard.html";
  } catch (error) {
    alert("Error: " + error.message);
  }
});
