import { initializeApp, getApp, getApps } from "firebase/app";

const firebaseConfig = {
  "projectId": "devglass",
  "appId": "1:582077257237:web:02978af9374eabdfcf601c",
  "storageBucket": "devglass.firebasestorage.app",
  "apiKey": "AIzaSyCGZNrEMWjMs8xqvIWWyeunysLPVUXFxck",
  "authDomain": "devglass.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "582077257237"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export { app };
