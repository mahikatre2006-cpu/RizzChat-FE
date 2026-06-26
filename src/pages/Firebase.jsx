// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAcq8VvdpjI3zsmItrkoknFJHUniMex2S4",
  authDomain: "auth-1706.firebaseapp.com",
  projectId: "auth-1706",
  storageBucket: "auth-1706.firebasestorage.app",
  messagingSenderId: "99423546224",
  appId: "1:99423546224:web:89cae8333a276883503db5",
  measurementId: "G-ESX82TGK5E"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);


export default app;

