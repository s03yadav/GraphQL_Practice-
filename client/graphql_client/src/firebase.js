import * as firebase from 'firebase';

// Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
  // import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyD5WUbTk-r8BWBFbgonJSqOQcqagbtnahA",
    authDomain: "gqlproject-b7d72.firebaseapp.com",
    projectId: "gqlproject-b7d72",
    storageBucket: "gqlproject-b7d72.firebasestorage.app",
    // messagingSenderId: "643688904057",
    appId: "1:643688904057:web:f597a1473af2eef069eba8",
    measurementId: "G-8L1QK980SG"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
//   const analytics = getAnalytics(app);

export const auth = firebase.auth();
export const googleAuthProvider = new firebase.auth.googleAuthProvider();