# 🎓 Castilho Plus — Guia de Configuração

## 📁 Estrutura do Projecto

```
castilho-plus/
├── firebase-config.js   ← Configuração Firebase (editar com as suas chaves)
├── auth-guard.js        ← Protecção de rotas (inclua em todas as páginas)
├── login.html           ← Página de login
└── register.html        ← Página de registo (baseada no loginback) – agora recolhe nome, email, telefone e tipo de utilizador; envia directamente para Firestore quando o Firebase está activo
├── index.html           ← Dashboard principal
├── feed.html            ← Fórum escolar
├── info.html            ← Horários, ementa e eventos
└── profile.html         ← Perfil do utilizador
```

---

## 🚀 Servidor Local (OBRIGATÓRIO)

Os módulos ES6 e o Firebase **não funcionam** com `file://`.
Inicie sempre um servidor HTTP local:

```bash
# Python (recomendado)
python -m http.server 8080

# Node.js
npx serve .

# PHP
php -S localhost:8080
```

Aceder em: **http://localhost:8080/login.html**

---

## 🔥 Configurar o Firebase (5 passos)

*Ao registar um utilizador em `register.html` serão pedidos **email, nome, telefone** e **papel (Aluno/Professor/Admin)**. Esses dados são guardados no Auth e num documento em `users/{uid}`.*

### 1. Criar Projecto
- Aceder a [console.firebase.google.com](https://console.firebase.google.com)
- Clicar em "Adicionar projecto"
- Nome: `castilho-plus`
- Desactivar Google Analytics (opcional)

### 2. Activar Authentication
- Menu lateral → Build → **Authentication**
- Separador "Sign-in method"
- Activar **Email/Password** → Guardar

### 3. Criar Firestore Database
- Menu lateral → Build → **Firestore Database**
- Clicar "Create database"
- Seleccionar **"Start in test mode"** (desenvolvimento)
- Escolher a região mais próxima (ex: `europe-west1`)

### 4. Criar Storage
- Menu lateral → Build → **Storage**
- Clicar "Get started"
- Modo de teste → Seguinte → Concluir

### 5. Obter as Chaves
- Ícone ⚙️ → Definições do projecto
- Separador "General" → secção "Your apps"
- Clicar `</>` (Web) → Registar app → nome: `castilho-web`
- Copiar o objecto `firebaseConfig`
- Colar em **`firebase-config.js`**

---

## 🗃️ Estrutura Firestore Recomendada

```
firestore/
├── users/
│   └── {uid}/
│       ├── name: "Ricardo Castilho"
│       ├── email: "aluno@esmc.pt"
│       ├── role: "student"
│       ├── turma: "12ºA"
│       ├── cardNum: "MC-2024-08912"
│       ├── phone: "+351 912 345 678"
│       ├── address: "Rua..."
│       └── createdAt: timestamp
│
├── ementa/
│   └── {semanaId}/
│       ├── label: "Semana de 23 Out – 27 Out"
│       ├── offset: 0
│       └── dias: [ { dia, prato, detalhe, hoje } ]
│
├── horario/
│   └── {turma}/
│       └── aulas: [ { dia, hora, disciplina, sala, professor, estado } ]
│
├── eventos/
│   └── {eventoId}/
│       ├── titulo: "Feira de Ciências"
│       ├── categoria: "Académico"
│       ├── data: "24 Out, 2023"
│       ├── local: "Átrio Principal"
│       └── descricao: "..."
│
└── posts/          ← para o feed/fórum
    └── {postId}/
        ├── autor: uid
        ├── texto: "..."
        ├── likes: 0
        └── createdAt: timestamp
```

---

## 🔒 Regras de Segurança Firestore

Copie para **Firestore → Rules**:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    // Cada utilizador só lê/escreve o seu próprio perfil
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }

    // Ementa e horários: leitura para autenticados, escrita só para admin
    match /ementa/{doc} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }

    match /horario/{doc} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }

    // Eventos: leitura para todos os autenticados
    match /eventos/{doc} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role in ['admin', 'teacher'];
    }

    // Posts do fórum: leitura e criação para autenticados
    match /posts/{doc} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update, delete: if request.auth != null && request.auth.uid == resource.data.autor;
    }
  }
}
```

---

## 🧪 Credenciais de Teste (modo demo)

| Tipo         | Email              | Password |
|--------------|--------------------|----------|
| Aluno        | aluno@esmc.pt      | 123456   |
| Professor    | prof@esmc.pt       | 123456   |
| Administrador| admin@esmc.pt      | 123456   |

---

## ✅ Activar Firebase (substituir modo demo)

Em cada ficheiro HTML existe um bloco `/* ... */` comentado.
Para activar o Firebase real:

1. Preencha o `firebase-config.js` com as suas chaves
2. Em cada ficheiro, **remova** o bloco `// MODO DEMO` 
3. **Descomente** o bloco `// Firebase` correspondente
4. Reinicie o servidor

---

## � Funcionalidade de Alterar Palavra-passe (profile.html)

### Modo Demo (Padrão)
A funcionalidade já está **ativa** e funcional!
- Clique em **Perfil** → aba **Segurança** → preencha os campos
- Valida a palavra-passe actual contra as credenciais de teste
- Se correcta, permite alterar para uma nova palavra-passe

### Modo Firebase (Para Produção)
Para activar com a base de dados real:

1. Descomente este bloco em `profile.html` (antes de `</script>` final):
```javascript
import { auth } from './firebase-config.js';
```

2. A função `alterarPassword()` automaticamente detectará o Firebase e:
   - Reauthenticar o utilizador com a palavra-passe actual
   - Validar a nova palavra-passe (mínimo 6 caracteres)
   - Atualizar no Firebase Authentication
   - Mostrar mensagem de sucesso/erro

3. **Importante:** Use `<script type="module">` no final do HTML (se usar imports)

---

## �💡 Próximos Passos Sugeridos

- [ ] `index.html` — Dashboard com widgets dinâmicos (próxima aula, avisos)
- [ ] `feed.html` — Posts em tempo real com `onSnapshot()`
- [ ] Firebase Cloud Messaging — notificações push
- [ ] `manifest.json` + service worker — PWA instalável no telemóvel
- [ ] Firebase Hosting — publicar o projecto online (`firebase deploy`)
