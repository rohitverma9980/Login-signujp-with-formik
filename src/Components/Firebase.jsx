import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";  // ✅ Firestore जोड़ो

// ✅ तुम्हारा Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyCwWWy22wmfNY27jW0guy_z7NRTVtyJHJQ",
  authDomain: "login-0auth-ec550.firebaseapp.com",
  projectId: "login-0auth-ec550",
  storageBucket: "login-0auth-ec550.firebasestorage.app",
  messagingSenderId: "561796945997",
  appId: "1:561796945997:web:0923f060d28b68b8c32404",
  measurementId: "G-Q0SP9NF82T"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);  
export const auth = getAuth(app);     
export const analytics = getAnalytics(app);

export default app;
