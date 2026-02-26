// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAkR2GQZVvWhhRrljSa2nfnWGv0a8n2rik",
  authDomain: "store-f3015.firebaseapp.com",
  databaseURL: "https://store-f3015-default-rtdb.firebaseio.com",
  projectId: "store-f3015",
  storageBucket: "store-f3015.appspot.com",
  messagingSenderId: "1050610670356",
  appId: "1:1050610670356:web:bbd55c825dfebffa6fc001"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider };