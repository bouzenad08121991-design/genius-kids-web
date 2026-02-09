import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-storage.js";

const firebaseConfig = {
    apiKey: "AIzaSyAWrJ0mipJp3SqpwNTr4bVWIEs42SIi3Ps",
    authDomain: "web-app-cef41.firebaseapp.com",
    projectId: "web-app-cef41",
    storageBucket: "web-app-cef41.firebasestorage.app",
    messagingSenderId: "705242372677",
    appId: "1:705242372677:web:978410488e7256020aa12c"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app);
