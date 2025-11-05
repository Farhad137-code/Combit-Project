// firebase.js
// Ye module type file hai, so type='module' se link karni hai

// Import Firebase directly from CDN (no need to install locally)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.3/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.12.3/firebase-analytics.js";

// Your Firebase config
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
const analytics = getAnalytics(app);

console.log("✅ Firebase Connected Successfully!");
