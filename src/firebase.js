
import { initializeApp } from "firebase/app";
import {getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD113FSzd7T1yQUfNZF0fUJ0vL5-iK3kxU",
  authDomain: "my-first-project-af08f.firebaseapp.com",
  projectId: "my-first-project-af08f",
  storageBucket: "my-first-project-af08f.firebasestorage.app",
  messagingSenderId: "79102541849",
  appId: "1:79102541849:web:db55ff555cf2d6a5eaaa88",
  measurementId: "G-LWS7ES06MQ"
};

 const app = initializeApp(firebaseConfig);

export const auth = getAuth(app)
export default app;