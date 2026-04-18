// lib/firebase.ts

import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage"; // 1. Импортируем Storage

const firebaseConfig = {
  apiKey: "AIzaSyDi6GnjI4t9OEfC604q3G6ZkFN7SLyEyU8",
  authDomain: "streetbeat-72be5.firebaseapp.com",
  projectId: "streetbeat-72be5",
  storageBucket: "streetbeat-72be5.appspot.com",
  messagingSenderId: "1007799554811",
  appId: "1:1007799554811:web:f7677d90cfa001db67565e",
  measurementId: "G-6XHRJ3NWSZ"
};

// initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApps()[0];

export const auth = getAuth(app);
export const storage = getStorage(app); // 2. Инициализируем и экспортируем storage

export default app;