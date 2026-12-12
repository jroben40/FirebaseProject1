import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

// Your Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDsKAWdkpxjX-itUH0yKrlVC5EO0PcqBdg",
  authDomain: "project-1-8677b.firebaseapp.com",
  projectId: "project-1-8677b",
  storageBucket: "project-1-8677b.firebasestorage.app",
  messagingSenderId: "990834323592",
  appId: "1:990834323592:web:2b8d560dd428ec55466f3d",
  measurementId: "G-1NF7KSSHB6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Analytics
const analytics = getAnalytics(app);

console.log("Firebase initialized successfully!");