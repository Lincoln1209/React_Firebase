// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBQao74Psb_ZSydscgH4BhKwEmOM5P4uy0",
  authDomain: "todo-app-75079.firebaseapp.com",
  projectId: "todo-app-75079",
  storageBucket: "todo-app-75079.firebasestorage.app",
  messagingSenderId: "944389419005",
  appId: "1:944389419005:web:42e3cc4c2bfef2dc80b394",
  measurementId: "G-48YB5850NT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);


export default firebaseConfig;