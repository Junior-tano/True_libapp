# 🚀 Guide de Démarrage Rapide — CCR MyLib App

## Prérequis
Assurez-vous d'avoir installé sur votre machine :
- **Node.js** v18+ → https://nodejs.org
- **PHP** 8.2+ → https://www.php.net
- **Composer** → https://getcomposer.org
- **MySQL** 8+ (ou XAMPP / Laragon / WAMP)

---

## ⚙️ ÉTAPE 1 — Configurer la base de données MySQL

1. Ouvrez MySQL (via phpMyAdmin, XAMPP, Laragon ou terminal)
2. Créez une base de données nommée `libccr` :
   ```sql
   CREATE DATABASE libccr CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```
3. Ouvrez le fichier **`backend/.env`** et modifiez ces lignes si besoin :
   ```
   DB_DATABASE=libccr
   DB_USERNAME=root
   DB_PASSWORD=       ← mettez votre mot de passe MySQL ici
   ```

---

## ⚙️ ÉTAPE 2 — Installer et lancer le Backend (Laravel)

Ouvrez un **terminal** dans le dossier `backend/` :

```bash
cd backend

# Installer les dépendances PHP
composer install

# Générer la clé d'application
php artisan key:generate

# Créer les tables en base de données
php artisan migrate

# Lancer le serveur backend
php artisan serve
```

✅ Le backend tourne sur → **http://127.0.0.1:8000**

> ⚠️ Laissez ce terminal ouvert !

---

## ⚙️ ÉTAPE 3 — Installer et lancer le Frontend (Next.js)

Ouvrez un **second terminal** à la racine du projet :

```bash
# Installer les dépendances JavaScript
npm install

# Lancer le serveur frontend
npm run dev
```

✅ Le frontend tourne sur → **http://localhost:3000**

---

## 🌐 Accès à l'application

| Interface       | URL                              |
|-----------------|----------------------------------|
| Site public     | http://localhost:3000            |
| Administration  | http://localhost:3000/admin      |

---

## 🔄 Workflow des commandes E-books

```
Client achète un e-book
        ↓
Statut : "En attente"
        ↓
Admin valide le paiement (backoffice)
        ↓
Statut : "Paiement validé" → bouton Télécharger GRISÉ sur le frontoffice
        ↓
Admin clique "Marquer comme livré" (backoffice)
        ↓
Statut : "Commande livrée" → bouton Télécharger ACTIF (rouge) sur le frontoffice
```

---

## ❓ Problèmes fréquents

### ❌ Erreur "Failed to fetch"
→ Le backend Laravel n'est pas démarré. Lancez `php artisan serve` dans le dossier `backend/`.

### ❌ Erreur de connexion à la base de données
→ Vérifiez les valeurs `DB_*` dans `backend/.env` et que MySQL est bien lancé.

### ❌ Le frontend ne communique pas avec le backend
→ Vérifiez que le fichier `.env.local` à la racine contient :
```
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000/api
```

### ❌ Erreur CORS
→ Vérifiez que `backend/config/cors.php` contient bien `http://localhost:3000`.

---

## 📁 Structure du projet

```
ccrmylibapp/
├── app/                    ← Pages Next.js (frontend)
│   ├── (library)/          ← Pages publiques (site client)
│   │   └── compte/         ← Espace client (commandes, e-books)
│   └── admin/              ← Backoffice administration
├── backend/                ← API Laravel (backend)
│   ├── app/Http/Controllers/
│   ├── database/migrations/
│   └── routes/api.php
├── .env.local              ← Config frontend (API URL)
├── backend/.env            ← Config backend (DB, etc.)
└── DEMARRAGE-RAPIDE.md     ← Ce fichier
```
