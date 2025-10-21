// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB3bkRXZPjtANmV36MZIDw-5ISe_OUwY3c",
  authDomain: "peer-support-dev-project.firebaseapp.com",
  projectId: "peer-support-dev-project",
  storageBucket: "peer-support-dev-project.firebasestorage.app",
  messagingSenderId: "213678516827",
  appId: "1:213678516827:web:a77fea9cc6f139cafced7e",
  measurementId: "G-8CZNNFPDNX"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = firebase.firestore();
const auth = firebase.auth();

