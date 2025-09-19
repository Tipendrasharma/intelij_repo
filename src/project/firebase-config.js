// Firebase Configuration
// Replace with your actual Firebase config
const firebaseConfig = {
    apiKey: "your-api-key-here",
    authDomain: "smart-litter-spotter.firebaseapp.com",
    projectId: "smart-litter-spotter",
    storageBucket: "smart-litter-spotter.appspot.com",
    messagingSenderId: "123456789",
    appId: "your-app-id-here"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Initialize Firestore and Storage
const db = firebase.firestore();
const storage = firebase.storage();

// Export for use in other files
window.db = db;
window.storage = storage;

console.log("Firebase initialized successfully!");