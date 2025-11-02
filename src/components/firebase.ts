// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
// const firebaseConfig = {
//   apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
//   authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
//   projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
//   storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
//   messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
//   appId: process.env.REACT_APP_FIREBASE_APP_ID,
//   measurementId: process.env.REACT_APP_FIREBASE_MEASUREMENT_ID,
// };
// console.log(process.env.REACT_APP_FIREBASE_API_KEY);
const firebaseConfig = {
  apiKey: "AIzaSyC4giLrPmpe73pxOnh-f4fqFSgzIVzGB_0",
  authDomain: "expensetracker-5f4a8.firebaseapp.com",
  projectId: "expensetracker-5f4a8",
  storageBucket: "expensetracker-5f4a8.firebasestorage.app",
  messagingSenderId: "463612813042",
  appId: "1:463612813042:web:d139f92c7132e07bac7a6b",
  measurementId: "G-P442X3YNRH",
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth();
export default app;
