// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAECcU5uxrnDq4FofsmH1cL--1h5MV0cks",
  authDomain: "hackatoon-d90ec.firebaseapp.com",
  projectId: "hackatoon-d90ec",
  storageBucket: "hackatoon-d90ec.firebasestorage.app",
  messagingSenderId: "541647684563",
  appId: "1:541647684563:web:a935e1431985391b17a526",
  measurementId: "G-Q17YDPR31Y"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export {
  auth
}