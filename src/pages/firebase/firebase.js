import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAic_J1Da2NDIbxJhz6fnKEIFf9W3Ibl40",
  authDomain: "todo-app-e2122.firebaseapp.com",
  projectId: "todo-app-e2122",
  storageBucket: "todo-app-e2122.firebasestorage.app",
  messagingSenderId: "905487933888",
  appId: "1:905487933888:web:ab3b6a4e9fe3646324e825"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;