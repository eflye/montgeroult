# 🏛️ Montgeroult - Plateforme de Communication Locale

> Une plateforme moderne de communication pour collectivités, associations et commerçants, inspirée d'Illiwap mais avec un design 2026 et une architecture scalable.

## 🎯 Fonctionnalités

- ✅ **Actualités** : Publication et consultation d'articles avec catégories
- ✅ **Événements** : Agenda complet avec géolocalisation
- ✅ **Alertes** : Notifications urgentes multi-niveaux
- ✅ **Annuaire** : Répertoire des commerces et services locaux
- ✅ **Multi-tenant** : Support de multiples organisations
- ✅ **PWA** : Installable, fonctionne hors ligne
- ✅ **Responsive** : Design adaptatif mobile/tablette/desktop
- ✅ **Dark Mode** : Thème sombre/clair

## 🚀 Stack Technique

- **Framework** : Next.js 15 (App Router) + TypeScript
- **UI** : TailwindCSS + shadcn/ui + Lucide Icons
- **Base de données** : PostgreSQL + Prisma ORM
- **Authentification** : NextAuth v5 (Auth.js)
- **État client** : React Query (TanStack Query)
- **Validation** : Zod
- **Tests** : Vitest (unit) + Playwright (e2e)
- **Qualité** : ESLint + Prettier + Husky
- **Déploiement** : Docker + Docker Compose

## 📋 Prérequis

- Node.js 20+ et npm
- Docker et Docker Compose (pour PostgreSQL)
- Git

## 🛠️ Installation

### 1. Cloner et installer les dépendances

```bash
cd montgeroult
npm install
```

### 2. Configuration de l'environnement

Copier `.env.example` vers `.env.local` et configurer les variables :

```bash
cp .env.example .env.local
```

Générer une clé secrète NextAuth :

```bash
openssl rand -base64 32
```

### 3. Lancer PostgreSQL avec Docker

```bash
npm run docker:up
```

### 4. Initialiser la base de données

```bash
# Générer le client Prisma
npx prisma generate

# Créer les tables
npm run db:push

# Charger les données de démonstration
npm run db:seed
```

### 5. Lancer le serveur de développement

```bash
npm run dev
```

L'application sera accessible sur [http://localhost:3000](http://localhost:3000)

## 🔑 Accès de démonstration

Après le seed, vous pouvez vous connecter avec :

- **Email** : admin@example.com
- **Password** : password123
- **Organisation** : /o/ville-demo

## 📦 Scripts disponibles

| Commande | Description |
|----------|-------------|
| `npm run dev` | Lancer le serveur de développement |
| `npm run build` | Build de production |
| `npm run start` | Lancer en production |
| `npm run lint` | Linter le code |
| `npm run format` | Formater le code avec Prettier |
| `npm test` | Lancer les tests unitaires |
| `npm run test:e2e` | Lancer les tests e2e |
| `npm run db:push` | Pousser le schéma Prisma vers la DB |
| `npm run db:migrate` | Créer une migration |
| `npm run db:seed` | Charger les données de démo |
| `npm run db:studio` | Ouvrir Prisma Studio |
| `npm run docker:up` | Démarrer PostgreSQL |
| `npm run docker:down` | Arrêter PostgreSQL |

## 🏗️ Architecture

```
montgeroult/
├── prisma/
│   ├── schema.prisma          # Schéma de base de données
│   └── seed.ts                # Données de démonstration
├── public/
│   ├── manifest.json          # Manifest PWA
│   └── sw.js                  # Service Worker
├── src/
│   ├── app/                   # Routes Next.js (App Router)
│   │   ├── api/              # API Routes
│   │   ├── auth/             # Pages d'authentification
│   │   ├── o/[slug]/         # Routes organisationnelles
│   │   └── organizations/    # Gestion des organisations
│   ├── components/            # Composants React
│   │   ├── ui/               # Composants UI (shadcn)
│   │   └── org/              # Composants organisationnels
│   ├── lib/                   # Utilitaires et config
│   │   ├── prisma.ts         # Client Prisma
│   │   ├── auth.ts           # Config NextAuth
│   │   └── utils.ts          # Fonctions utilitaires
│   └── hooks/                 # Hooks React personnalisés
├── e2e/                       # Tests Playwright
├── docker-compose.yml         # PostgreSQL
├── Dockerfile                 # Image de production
└── package.json
```

## 🔒 Sécurité

- **RBAC** : Contrôle d'accès basé sur les rôles (OWNER, ADMIN, EDITOR, VIEWER)
- **Protection CSRF** : Intégrée via NextAuth
- **Validation** : Validation Zod côté serveur
- **Hashing** : Mots de passe hashés avec bcryptjs
- **Rate Limiting** : À implémenter en production

## 🌐 Multi-tenant

Chaque organisation a :
- Un slug unique (URL : `/o/[slug]`)
- Des membres avec rôles
- Des contenus isolés (posts, events, alerts, places)
- Une personnalisation (couleurs, logo)

## 📱 PWA

- **Manifest** : Configuration dans `public/manifest.json`
- **Service Worker** : Cache et stratégie offline dans `public/sw.js`
- **Installation** : Bouton d'installation automatique sur mobile
- **Offline** : Page de fallback `/offline`
- **Push Notifications** : Préparé (nécessite backend push)

### Limitations iOS

- Push notifications non supportées sur iOS Safari
- Installation limitée (via menu "Ajouter à l'écran d'accueil")

## 🧪 Tests

### Tests unitaires (Vitest)

```bash
npm test
```

### Tests e2e (Playwright)

```bash
# Lancer tous les tests
npm run test:e2e

# Mode UI
npm run test:e2e:ui
```

## 🚢 Déploiement

### Docker

```bash
# Build l'image
docker build -t montgeroult .

# Run le container
docker run -p 3000:3000 montgeroult
```

### Production

1. Configurer les variables d'environnement
2. `npm run db:migrate:prod`
3. `npm run build`
4. `npm start`

## 📊 Modèle de données

### Entités principales

- **User** : Utilisateurs de la plateforme
- **Organization** : Villes, associations, structures
- **Member** : Relation User ↔ Organization avec rôle
- **Post** : Articles/actualités
- **Event** : Événements avec dates et localisation
- **Alert** : Alertes urgentes
- **Place** : Annuaire (commerces, services)
- **Category** : Catégories pour posts, events, places
- **Attachment** : Fichiers joints

## 🎨 Design System

Utilise shadcn/ui avec :
- Composants accessibles (Radix UI)
- Thème personnalisable (CSS variables)
- Dark mode intégré
- Tokens de design cohérents

## 🔄 État de développement

### ✅ Implémenté
- Configuration complète du projet
- Schéma Prisma multi-tenant
- Authentification (Email + OAuth Google)
- Layout et navigation organisationnels
- PWA (manifest + service worker)
- Design system de base

### 🚧 À implémenter
- CRUD complet posts/events/places/alerts
- Upload de fichiers
- Recherche et filtres
- Pagination
- Internationalisation (next-intl)
- Email notifications
- Rate limiting
- Analytics/monitoring

## 📝 Conventions de code

- **TypeScript strict mode**
- **ESLint + Prettier** (auto-format via Husky)
- **Commits conventionnels** (feat, fix, chore, etc.)
- **Tests pour features critiques**

## 🤝 Contribuer

1. Fork le projet
2. Créer une branche (`git checkout -b feature/amazing-feature`)
3. Commit (`git commit -m 'feat: add amazing feature'`)
4. Push (`git push origin feature/amazing-feature`)
5. Ouvrir une Pull Request

## 📄 Licence

MIT

## 👥 Auteurs

Équipe Montgeroult

## 🙏 Remerciements

- Next.js team
- shadcn/ui
- Prisma
- NextAuth
- Et toute la communauté open-source

---

**Note** : Ce projet est en développement actif. Les fonctionnalités peuvent évoluer.
