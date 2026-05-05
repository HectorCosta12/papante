// ================================================================
//  firebase-config.js  —  Castilho Plus
//  1. Vá a console.firebase.google.com
//  2. Seleccione o projecto → Definições → Configuração do SDK web
//  3. Copie os valores para os campos abaixo
// ================================================================

import { initializeApp }  from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth }        from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore }   from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { getStorage }     from "https://www.gstatic.com/firebasejs/10.12.0/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyBvgOxRdAyknjVgsL1D3zACAVTbZXHD718",
  authDomain: "d-esmc.firebaseapp.com",
  projectId: "d-esmc",
  storageBucket: "d-esmc.firebasestorage.app",
  messagingSenderId: "294329834193",
  appId: "1:294329834193:web:364a5e921261d4edf8c3f0"
};

const app = initializeApp(firebaseConfig);

export const auth    = getAuth(app);
export const db      = getFirestore(app);
export const storage = getStorage(app);
