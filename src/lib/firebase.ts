// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  "projectId": "verdecap",
  "appId": "1:537914867460:web:49155cda7be0b4b9ff5a51",
  "storageBucket": "verdecap.firebasestorage.app",
  "apiKey": "AIzaSyC3DqK4s1cRCtIDlEg9uLvoiEWCMaiUvTk",
  "authDomain": "verdecap.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "537914867460"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
