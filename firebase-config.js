import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAbC3kaPnMISyqW7lEFOTIgaUDXErqsypI",
  authDomain: "eswatrade.firebaseapp.com",
  projectId: "eswatrade",
  storageBucket: "eswatrade.firebasestorage.app",
  messagingSenderId: "386711843529",
  appId: "1:386711843529:web:e5b5278dbf86959e729318",
  measurementId: "G-EPJ9ZWZTBJ"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
