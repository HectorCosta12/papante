// ================================================================
//  auth-guard.js  —  Inclua em TODAS as páginas protegidas:
//  <script src="auth-guard.js"></script>  (antes do </body>)
//
//  Modo demo: verifica sessionStorage
//  Modo Firebase: descomente o bloco Firebase abaixo
// ================================================================

(function() {
  const user = sessionStorage.getItem('castilho_user') || localStorage.getItem('castilho_user');
  if (!user) {
    window.location.href = 'login.html';
  }
})();

// ── Com Firebase (descomente quando tiver as credenciais) ──────
/*
import { auth } from './firebase-config.js';
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

onAuthStateChanged(auth, (user) => {
  if (!user) window.location.href = 'login.html';
});
*/
