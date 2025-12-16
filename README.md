# 📚 Livres CRUD – Angular + Firebase Firestore

> ✨ **Petite application Angular moderne** permettant de gérer une liste de livres (CRUD) avec **Firebase Firestore** et des données **en temps réel**.

---

## 🚀 Aperçu du projet

🔹 Cette application démontre l’intégration d’**Angular** avec **Firebase Firestore** via **AngularFire**.
🔹 Les données sont synchronisées en temps réel grâce à **RxJS** et au pipe `async`.

---

## 🧩 Fonctionnalités

✅ Afficher la liste des livres depuis Firestore
✅ Ajouter un nouveau livre 📖
✅ Supprimer un livre ❌
✅ Mise à jour en temps réel (Realtime Data) 🔄

---

## 🛠️ Tech Stack

| Technologie           | Description               |
| --------------------- | ------------------------- |
| 🅰️ Angular           | Framework Frontend        |
| 🟦 TypeScript         | Langage principal         |
| 🔥 Firebase Firestore | Base de données NoSQL     |
| ⚡ AngularFire         | SDK Angular pour Firebase |
| 🔁 RxJS               | Programmation réactive    |

---

## ⚙️ Configuration Firebase

### 1️⃣ Créer un projet Firebase

* Aller sur la **console Firebase**
* Créer un nouveau projet

### 2️⃣ Activer Firestore

* Firebase Console → **Firestore Database**
* Cliquer sur **Créer une base de données**

### 3️⃣ Configurer Angular

Dans le fichier `environment.ts` (ou équivalent), remplacer la configuration Firebase :

```ts
export const environment = {
  production: false,
  firebase: {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "SENDER_ID",
    appId: "APP_ID"
  }
};
```

---

## ▶️ Lancer l’application

```bash
ng serve
```

Puis ouvrir dans le navigateur :

🌐 **[http://localhost:4200/](http://localhost:4200/)**

---

## 🧱 Architecture de l’application

📂 **Service – Gestion**
➡️ Accès à Firestore
➡️ Méthodes : `getBooks()`, `addBook()`, `deleteBook()`

📂 **Component – Liste**
➡️ Affichage des livres
➡️ Utilisation d’`Observable` + `async` pipe

📂 **Component – Ajout**
➡️ Formulaire d’ajout de livres
➡️ (Peut être complété selon les besoins)

---

## 🌟 Points forts

✨ Code simple et clair
✨ Données en temps réel
✨ Architecture Angular propre
✨ Idéal pour débuter avec Firebase + Angular

---

## 👩‍💻 Auteur

💡 Projet pédagogique Angular + Firebase
📌 Parfait pour les étudiants et débutants

---

🎉 **Bon développement !**
