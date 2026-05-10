# Shopify Analytics AI Dashboard

**Alain-Patrick** — projet portfolio fullstack (alternance / candidatures).

Tableau de bord e-commerce **démonstration** : KPI, graphique des revenus sur 7 jours, catalogue produits, synthèses métier générées par **règles côté serveur** (pas d’appel à un LLM externe). Front **React (Vite)** + API **Node.js / Express**, structure routes / controllers / services.

---

## Démo en ligne (Live Demo)

| Élément | Lien / statut |
|--------|----------------|
| **À compléter après déploiement** | Remplace ce tableau par ton URL Vercel (front) une fois publié. |
| **API** | URL publique Render / Railway (ex. `https://ton-api.onrender.com`) — le front doit pointer vers `…/api` via `VITE_API_BASE_URL`. |

> Tant que le dépôt n’est pas déployé, la « live demo » consiste à lancer le projet **en local** (section suivante) et éventuellement à enregistrer une ** courte démo vidéo** (Loom, etc.) que tu peux lier ici.

---

## Lancer le projet en local (How to run locally)

**Prérequis** : Node.js **≥ 20.19** recommandé pour les stacks Vite récentes ; sinon utilise la version Vite du projet (déjà en place dans `frontend`).

### 1. Cloner et ouvrir le dépôt

```bash
git clone <url-de-ton-repo>
cd shopify-analytics-ai-dashboard
```

### 2. Backend (terminal 1)

```bash
cd backend
cp .env.example .env
# Édite .env si besoin (PORT, CLIENT_ORIGIN)
npm install
npm run dev
```

Le serveur écoute par défaut sur **http://localhost:4000** (voir `PORT` dans `.env`).

### 3. Frontend (terminal 2)

```bash
cd frontend
cp .env.example .env.local
# Vérifie que VITE_API_BASE_URL pointe vers ton API, ex. :
# VITE_API_BASE_URL=http://localhost:4000/api
npm install
npm run dev
```

Ouvre l’URL affichée par Vite (souvent **http://localhost:5173**).

**Important** : les serveurs de dev restent dans `backend/` et `frontend/`. À la racine, un `package.json` léger expose seulement des **raccourcis** (`npm run dev:backend`, `npm run dev:frontend`, `npm run install:all`) — pas de `npm run dev` unique pour tout le monorepo.

### 4. Vérification rapide

```bash
curl http://localhost:4000/api/health
curl "http://localhost:4000/api/stats?range=7"
curl "http://localhost:4000/api/stats?range=30"
curl "http://localhost:4000/api/insights?range=7"
curl "http://localhost:4000/api/insights?range=30"
```

---

## Fonctionnalités clés (Key Features)

| Zone | Description |
|------|-------------|
| **Bannière mock + feuille de route** | Bandeau global : données fictives, architecture prête pour Shopify / PostgreSQL ; plan d’intégration dépliable (7 points). |
| **Veille API** | Widget sidebar : ping `/api/health`, latence ms, rafraîchissement manuel — lecture « prod » / observabilité. |
| **Toolbar données** | Dernière synchro + bouton **Actualiser** sur chaque vue métier (re-fetch API). |
| **Période reporting (mock)** | `GET /api/stats?range=7` ou `range=30` : KPI et courbe ajustés côté backend pour simuler deux fenêtres. |
| **Exports CSV** | Dashboard : export KPI + export série CA ; Produits : export du **catalogue filtré**. |
| **Filtres & tri catalogue** | Recherche texte, filtre catégorie, tri colonnes (clic en-têtes), compteurs sur la **vue courante**. |
| **Synthèses actionnables** | `GET /api/insights?range=7|30` aligné sur le dashboard ; téléchargement **JSON** + copie d’URL avec la même fenêtre ; toasts sur exports. |
| **Navigation** | Sidebar : trois vues (Dashboard, Produits, Synthèses) sans rechargement complet. |
| **Données** | Mock réaliste — même flux HTTP qu’avec des données réelles ; remplacement dans `services/*.js`. |

---

## Architecture

```
shopify-analytics-ai-dashboard/
├── backend/
│   └── src/
│       ├── routes/       # Déclaration des chemins HTTP
│       ├── controllers/  # Réponse HTTP (statuts, JSON)
│       ├── services/     # Logique métier + données mock
│       ├── app.js        # Express + CORS + montage des routes
│       └── server.js     # Point d’entrée + port
└── frontend/
    └── src/
        ├── components/   # Cartes, graphiques, tableaux, brief recruteur
        ├── layouts/      # Shell + sidebar
        ├── pages/        # Dashboard, Produits, Synthèses
        ├── services/     # Client Axios (base URL env)
        └── theme/        # Palette partagée (thème nocturne)
```

Flux : **React** → **Axios** → **REST** (`/api/stats`, `/api/products`, `/api/insights`) → controllers → services.

---

## Variables d’environnement

### Backend — `backend/.env` (copie depuis `backend/.env.example`)

| Variable | Exemple local | Rôle |
|----------|----------------|------|
| `PORT` | `4000` | Port HTTP du serveur Express. |
| `CLIENT_ORIGIN` | `http://localhost:5173` | Origine autorisée par **CORS** (URL exacte du front Vite). |

### Frontend — `frontend/.env.local` (copie depuis `frontend/.env.example`)

| Variable | Exemple local | Rôle |
|----------|----------------|------|
| `VITE_API_BASE_URL` | `http://localhost:4000/api` | Préfixe de toutes les requêtes API (sans slash final inutile en fin de path côté code). |

**En production** : `CLIENT_ORIGIN` = URL finale du site (ex. `https://ton-app.vercel.app`). `VITE_API_BASE_URL` = URL publique de l’API + `/api` (ex. `https://ton-api.onrender.com/api`).

---

## API (résumé)

| Méthode & chemin | Rôle |
|------------------|------|
| `GET /api/health` | Santé du serveur. |
| `GET /api/stats?range=7` (défaut) ou `range=30` | KPI + série `revenueLast7Days` (+ `periodLabel`, `dataSource`, etc.). |
| `GET /api/products` | `products` + `topProducts` (top 5 par CA). |
| `GET /api/insights?range=7` (défaut) ou `range=30` | `generatedAt`, `reportingRange`, `periodLabel`, tableau `insights` (règles métier alignées sur la même fenêtre que `/api/stats`). |

---

## Déploiement (gratuit ou freemium)

### Frontend — **Vercel**

1. Push le dépôt sur GitHub / GitLab.
2. Projet Vercel → **Root Directory** : `frontend`.
3. Variables d’environnement : `VITE_API_BASE_URL` = URL de ton API déployée + `/api`.
4. Build : `npm run build` / output `dist` (défaut Vite).

### Backend — **Render** ou **Railway**

1. Service **Web** Node, racine `backend`, commande de start : `npm start` (déjà défini dans `package.json`).
2. Variables : `PORT` (souvent injectée par la plateforme), `CLIENT_ORIGIN` = URL Vercel du front.
3. Healthcheck possible sur `/api/health`.

Après déploiement, mets à jour la section **Live Demo** en haut de ce README avec les deux URLs.

---

## Scripts npm utiles

| Dossier | Commande | Usage |
|---------|----------|--------|
| `backend` | `npm run dev` | Développement (nodemon). |
| `backend` | `npm start` | Production / PaaS. |
| `frontend` | `npm run dev` | Développement Vite. |
| `frontend` | `npm run build` | Build statique. |
| `frontend` | `npm run preview` | Prévisualiser le build localement. |
| **Racine** | `npm run install:all` | Installe les dépendances dans `backend/` puis `frontend/` (aucune dépendance npm à la racine). |
| **Racine** | `npm run dev:backend` / `npm run dev:frontend` | Raccourcis vers les serveurs de dev dans chaque dossier. |

---

## Checklist finale (démo / entretien)

1. **Deux terminaux** : `npm run dev` dans `backend` (port 4000 par défaut) puis dans `frontend` (Vite).
2. **Variables** : sans fichier `.env`, le front pointe sur `http://localhost:4000/api` ; en prod, définir `VITE_API_BASE_URL` et `CLIENT_ORIGIN` côté API.
3. **Smoke test** : ouvrir le dashboard, basculer 7j / 30j, rafraîchir ; onglet Produits (filtre + export CSV) ; Synthèses (7j / 30j + export JSON + copie d’URL).
4. **Build** : `npm run build` dans `frontend` avant de pousser sur Vercel.
5. **Déploiement** : root Vercel = `frontend` ; service Node = `backend` avec `npm start` ; mettre à jour les URLs « Live Demo » en tête du README une fois en ligne.

---

## Évolutions possibles (Future Improvements)

- Authentification (JWT ou session).
- **PostgreSQL** + migrations ; remplacement progressif des mocks.
- Connexion **Shopify Admin API** (webhooks, commandes réelles).
- Filtres période (7j / 30j / 90j) et export CSV / PDF.
- Vraie couche **LLM** optionnelle derrière les insights (tout en gardant les règles comme fallback).
- CI (lint + build) sur les pull requests.

---

## Licence

MIT — **Alain-Patrick**.
