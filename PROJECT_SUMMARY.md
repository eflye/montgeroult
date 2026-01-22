# 🏛️ Montgeroult - Résumé du Projet

**Date de mise à jour** : 22 janvier 2026  
**Version** : MVP 1.0  
**Statut** : ✅ Socle fonctionnel + Thème public institutionnel

---

## 📋 Vue d'ensemble

**Montgeroult** est une plateforme de communication locale multi-tenant permettant aux municipalités de gérer et diffuser leurs actualités, événements, alertes et services auprès des citoyens.

### 🎯 Objectif principal

Créer un SaaS municipal avec :

- **Interface publique** : Site vitrine institutionnel pour les citoyens
- **Interface privée** : Dashboard d'administration pour les agents municipaux
- **Multi-tenant** : Une instance par commune (ex: `/o/montgeroult`)
- **PWA** : Application installable sur mobile

---

## 🚀 Fonctionnalités implémentées

### ✅ Socle technique (100%)

- [x] **Next.js 15** (App Router) + React 19
- [x] **TypeScript** strict mode
- [x] **Tailwind CSS** + shadcn/ui (13 composants)
- [x] **PostgreSQL** via Docker + Prisma ORM
- [x] **NextAuth.js** (authentification)
- [x] **PWA** (manifest, service worker, offline mode)
- [x] **Dark mode** (next-themes)
- [x] **ESLint + Prettier** + Husky pre-commit
- [x] **Vitest + Playwright** (tests configurés)

### ✅ Authentification & Sécurité

- [x] Inscription utilisateur (`/auth/signup`)
- [x] Connexion email/password (`/auth/signin`)
- [x] Session persistante (JWT)
- [x] Middleware de protection des routes privées
- [x] RBAC (Role-Based Access Control)
  - `OWNER` : Propriétaire de l'organisation
  - `ADMIN` : Administrateur
  - `EDITOR` : Éditeur de contenu
  - `VIEWER` : Lecture seule

### ✅ Multi-tenant

- [x] Architecture isolée par organisation (`/o/[slug]`)
- [x] Dashboard organisation (`/o/[slug]`)
- [x] Sidebar navigation
- [x] Header avec profil utilisateur
- [x] Gestion des membres (`/o/[slug]/settings/members`)
- [x] Paramètres organisation (`/o/[slug]/settings`)

### ✅ CRUD Complets (11 features)

1. **Upload de fichiers** (images/documents, max 10MB)
2. **Catégories** (gestion, couleurs personnalisées)
3. **Paramètres organisation** (logo, horaires, contacts, modules)
4. **Gestion des membres** (invitations, rôles, permissions)
5. **Recherche textuelle** (API search endpoint)
6. **Interface de recherche** (UI avec filtres)
7. **Leaflet Map** (carte interactive installée)
8. **Composant Map** (affichage lieux sur carte)
9. **Pages Map** (3 pages : places, events, global)
10. **Notification Email** (Resend configuré, templates)
11. **Analytics** (Posthog installé + dashboard)

### ✅ UX Améliorations

- [x] **GlobalSearch** (recherche globale dans header)
- [x] Navigation enrichie (Map, Categories, Analytics)
- [x] Filtres avancés (search UI)
- [x] Composants shadcn/ui (13 au total)

### ✅ Thème Public Institutionnel

- [x] **PublicHeader** (navigation teal, bouton amber "Nous contacter")
- [x] **PublicFooter** (contact, liens utiles, horaires)
- [x] **Page d'accueil** redesignée :
  - Hero section (600px, gradient teal, barre amber)
  - Sidebar "Accès rapide" (5 liens, visible xl+)
  - 4 cartes Quick Access (bordures colorées)
  - Section Actualités (fond blanc, accent amber)
  - Section Services (3 cartes avec gradients)
  - Section Contact (coordonnées + horaires)
- [x] Couleurs institutionnelles :
  - **Primaire** : Teal (#0f766e, #134e4a)
  - **Accent** : Amber (#fbbf24)
  - Inspiré du site de Marines (Val-d'Oise)

---

## 🛠️ Stack technique

### Frontend

- **Framework** : Next.js 15.5.9 (App Router, React Server Components)
- **UI Library** : shadcn/ui (13 composants installés)
- **Styling** : Tailwind CSS 3.x
- **Icons** : Lucide React
- **Forms** : React Hook Form + Zod validation
- **Map** : Leaflet + react-leaflet
- **Charts** : Recharts (pour analytics)

### Backend

- **API Routes** : Next.js API routes (App Router)
- **Database** : PostgreSQL 17 (Docker)
- **ORM** : Prisma 6.x
- **Auth** : NextAuth.js v5 (Credentials provider)
- **Email** : Resend (transactional emails)
- **Analytics** : Posthog (events tracking)

### Infrastructure

- **Container** : Docker + docker-compose
- **Deployment** : Vercel ready
- **CI/CD** : GitHub Actions (à configurer)
- **Monitoring** : Posthog (installé)

---

## 📁 Structure du projet

```
montgeroult/
├── src/
│   ├── app/                      # Next.js App Router
│   │   ├── page.tsx              # ✅ Homepage publique (thème institutionnel)
│   │   ├── auth/                 # Pages authentification
│   │   ├── o/[slug]/             # Pages organisation (multi-tenant)
│   │   │   ├── page.tsx          # Dashboard
│   │   │   ├── posts/            # Gestion articles
│   │   │   ├── events/           # Gestion événements
│   │   │   ├── alerts/           # Gestion alertes
│   │   │   ├── places/           # Gestion lieux
│   │   │   ├── categories/       # ✅ Gestion catégories
│   │   │   ├── map/              # ✅ Pages carte (3 vues)
│   │   │   ├── analytics/        # ✅ Dashboard analytics
│   │   │   └── settings/         # ✅ Paramètres + membres
│   │   └── api/                  # API Routes
│   │       ├── auth/             # NextAuth endpoints
│   │       ├── organizations/    # CRUD organizations
│   │       │   └── [slug]/
│   │       │       ├── posts/
│   │       │       ├── events/
│   │       │       ├── alerts/
│   │       │       ├── places/
│   │       │       ├── categories/  # ✅ CRUD catégories
│   │       │       ├── search/      # ✅ Search endpoint
│   │       │       ├── upload/      # ✅ Upload files
│   │       │       ├── members/     # ✅ CRUD membres
│   │       │       └── nav-counts/  # Compteurs navigation
│   │       └── webhooks/         # Webhooks externes
│   ├── components/
│   │   ├── public/               # ✅ Composants publics
│   │   │   ├── public-header.tsx # ✅ Header institutionnel
│   │   │   └── public-footer.tsx # ✅ Footer institutionnel
│   │   ├── layout/               # Layout organization
│   │   │   ├── org-sidebar.tsx   # Sidebar avec navigation
│   │   │   └── org-header.tsx    # Header privé
│   │   ├── posts/                # Composants posts
│   │   ├── events/               # Composants events
│   │   ├── alerts/               # Composants alerts
│   │   ├── categories/           # ✅ Composants catégories
│   │   ├── members/              # ✅ Composants membres
│   │   ├── map/                  # ✅ Composants carte
│   │   ├── search/               # ✅ GlobalSearch
│   │   └── ui/                   # shadcn/ui components (13)
│   ├── lib/
│   │   ├── auth.ts               # NextAuth config
│   │   ├── prisma.ts             # Prisma client
│   │   ├── posthog.ts            # ✅ Analytics config
│   │   ├── resend.ts             # ✅ Email config
│   │   ├── email-templates/      # ✅ Templates emails
│   │   └── utils.ts              # Helpers
│   ├── hooks/                    # Custom React hooks
│   ├── types/                    # TypeScript types
│   └── middleware.ts             # Route protection
├── prisma/
│   ├── schema.prisma             # Database schema (12 models)
│   └── seed.ts                   # Seed data
├── public/
│   ├── manifest.json             # PWA manifest
│   ├── sw.js                     # Service Worker
│   └── icons/                    # App icons
├── tests/
│   ├── unit/                     # Vitest tests
│   └── e2e/                      # Playwright tests
├── docker-compose.yml            # PostgreSQL container
├── Dockerfile                    # App container
├── .env.example                  # Variables d'env template
└── package.json                  # Dependencies
```

---

## 🗄️ Modèles de données (Prisma)

### 12 modèles principaux

1. **User** : Utilisateurs (email, password hashé, profil)
2. **Organization** : Organisations/communes (slug unique, logo, contacts)
3. **Member** : Lien User ↔ Organization (rôle RBAC)
4. **Post** : Articles/actualités (markdown, images)
5. **Event** : Événements (date début/fin, lieu, inscription)
6. **Alert** : Alertes urgentes (type, priorité, date expiration)
7. **Place** : Lieux d'intérêt (coordonnées GPS, adresse)
8. **Category** : Catégories (couleur, icône, slug unique)
9. **File** : Fichiers uploadés (S3-ready, metadata)
10. **Comment** : Commentaires sur posts/events
11. **Notification** : Notifications utilisateurs
12. **AuditLog** : Logs d'actions (traçabilité)

### Relations clés

- 1 Organization → N Members → N Users (many-to-many via Member)
- 1 Organization → N Posts/Events/Alerts/Places
- 1 Post/Event → N Categories (many-to-many)
- 1 Post/Event → N Files (attachments)
- 1 Post/Event → N Comments

---

## 🎨 Composants shadcn/ui installés (13)

1. ✅ `button` - Boutons (variants: default, outline, ghost, link)
2. ✅ `card` - Cartes (Header, Content, Footer)
3. ✅ `dropdown-menu` - Menus déroulants
4. ✅ `toast` - Notifications temporaires
5. ✅ `toaster` - Container de toasts
6. ✅ `sheet` - Panneau latéral (mobile menu)
7. ✅ `badge` - Badges/tags
8. ✅ `input` - Champs de saisie
9. ✅ `label` - Labels de formulaire
10. ✅ `select` - Sélecteurs
11. ✅ `dialog` - Modales
12. ✅ `alert-dialog` - Dialogues de confirmation
13. ✅ `tabs` - Onglets

---

## 🔐 Comptes de test

### Administrateur principal

- **Email** : `admin@example.com`
- **Mot de passe** : `password123`
- **Rôle** : OWNER de `example-org`
- **Accès** : Dashboard `/o/example-org`

### Organisation de démonstration

- **Slug** : `example-org`
- **Nom** : Example Organization
- **Modules activés** : Events, Alerts, Places
- **URL** : http://localhost:3000/o/example-org

---

## 🌐 URLs principales

### Public

- **Homepage** : http://localhost:3000/ (thème institutionnel)
- **Connexion** : http://localhost:3000/auth/signin
- **Inscription** : http://localhost:3000/auth/signup

### Privé (authentifié)

- **Dashboard org** : http://localhost:3000/o/example-org
- **Posts** : http://localhost:3000/o/example-org/posts
- **Events** : http://localhost:3000/o/example-org/events
- **Alerts** : http://localhost:3000/o/example-org/alerts
- **Places** : http://localhost:3000/o/example-org/places
- **Categories** : http://localhost:3000/o/example-org/categories
- **Map** : http://localhost:3000/o/example-org/map
- **Analytics** : http://localhost:3000/o/example-org/analytics
- **Settings** : http://localhost:3000/o/example-org/settings
- **Members** : http://localhost:3000/o/example-org/settings/members

### API

- **Search** : `/api/organizations/[slug]/search?q=...`
- **Upload** : `/api/organizations/[slug]/upload` (POST multipart)
- **Categories** : `/api/organizations/[slug]/categories`
- **Members** : `/api/organizations/[slug]/members`
- **Nav counts** : `/api/organizations/[slug]/nav-counts`

---

## 📊 État d'avancement

### Phase 1 : Socle technique ✅ 100%

- [x] Setup projet (Next.js, TypeScript, Tailwind)
- [x] Configuration base de données (PostgreSQL, Prisma)
- [x] Authentification (NextAuth.js)
- [x] Multi-tenant (architecture par slug)
- [x] PWA (manifest, service worker)
- [x] Dark mode
- [x] Tests (Vitest, Playwright)

### Phase 2 : MVP Features ✅ 100%

- [x] CRUD Posts (création, édition, suppression)
- [x] CRUD Events (avec dates, lieu)
- [x] CRUD Alerts (avec priorité, expiration)
- [x] CRUD Places (avec carte)
- [x] Upload fichiers (images/documents)
- [x] Catégories (gestion complète)
- [x] Gestion membres (invitations, rôles)
- [x] Recherche textuelle (API + UI)
- [x] Carte interactive (Leaflet, 3 pages)
- [x] Notifications email (Resend)
- [x] Analytics (Posthog)

### Phase 3 : UX Public ✅ 100%

- [x] Thème institutionnel (teal/amber)
- [x] PublicHeader (navigation, accessibilité)
- [x] PublicFooter (contact, liens, horaires)
- [x] Homepage redesign (hero, cards, sections)
- [x] Responsive design (mobile-first)

### Phase 4 : En cours 🚧

- [ ] Formulaires publics (contact, inscription événement)
- [ ] Pages publiques posts/events (SSG)
- [ ] Recherche publique
- [ ] i18n (français/anglais)
- [ ] Notifications push (PWA)
- [ ] Export données (CSV, PDF)
- [ ] API publique (REST + webhooks)

---

## 🚦 Commandes essentielles

### Développement

```bash
npm run dev              # Lance le serveur de développement (port 3000)
npm run db:push          # Synchronise le schéma Prisma → PostgreSQL
npm run db:seed          # Charge les données de test
npm run db:studio        # Ouvre Prisma Studio (GUI BDD)
npm run docker:up        # Démarre PostgreSQL (Docker)
npm run docker:down      # Arrête PostgreSQL
```

### Production

```bash
npm run build            # Build l'application
npm start                # Lance en mode production
npm run lint             # Vérifie le code (ESLint)
npm run format           # Formate le code (Prettier)
```

### Tests

```bash
npm test                 # Tests unitaires (Vitest)
npm run test:e2e         # Tests end-to-end (Playwright)
npm run test:coverage    # Couverture de code
```

---

## 🔧 Configuration requise

### Variables d'environnement (.env.local)

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/montgeroult"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="votre-secret-genere-64-chars"

# Email (Resend)
RESEND_API_KEY="re_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
RESEND_FROM_EMAIL="noreply@votredomaine.fr"

# Analytics (Posthog)
NEXT_PUBLIC_POSTHOG_KEY="phc_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
NEXT_PUBLIC_POSTHOG_HOST="https://app.posthog.com"

# Upload (optionnel, S3-compatible)
AWS_ACCESS_KEY_ID="your-key-id"
AWS_SECRET_ACCESS_KEY="your-secret"
AWS_REGION="eu-west-1"
AWS_S3_BUCKET="montgeroult-uploads"
```

### Prérequis système

- **Node.js** : 20.x ou supérieur
- **npm** : 10.x ou supérieur
- **Docker** : 20.x ou supérieur (pour PostgreSQL)
- **PostgreSQL** : 17.x (via Docker)

---

## 📈 Métriques du projet

- **Lignes de code** : ~15 000 (TypeScript + TSX)
- **Composants React** : ~50
- **API Routes** : ~30
- **Modèles Prisma** : 12
- **Tests** : ~20 (en cours d'ajout)
- **Dépendances** : ~40

---

## 🎯 Prochaines étapes prioritaires

### Court terme (Sprint 1-2)

1. **Formulaires publics** (contact, inscription événement)
2. **Pages publiques SSG** (posts/[slug], events/[slug])
3. **Recherche publique** (barre de recherche dans PublicHeader)
4. **Optimisation SEO** (meta tags, sitemap, robots.txt)
5. **Tests e2e** (Playwright sur parcours critiques)

### Moyen terme (Sprint 3-5)

6. **i18n** (français + anglais)
7. **Notifications push** (PWA web push)
8. **Export données** (CSV, PDF pour posts/events)
9. **API publique** (REST endpoints pour développeurs)
10. **Webhooks** (notifications externes)

### Long terme (Sprint 6+)

11. **Mobile apps** (React Native ou Capacitor)
12. **CMS headless** (API GraphQL)
13. **Marketplace plugins** (extensions tierces)
14. **White-label** (customisation complète par commune)
15. **IA** (génération contenu, modération automatique)

---

## 🐛 Problèmes connus & Solutions

### ✅ Résolus

- ~~Syntax errors page.tsx~~ → Fichier recréé proprement
- ~~themeColor warning~~ → Déplacé dans viewport export
- ~~URL confusion~~ → Documentation claire (public vs privé)

### 🚧 En cours

- **Performance** : Bundle size à optimiser (lazy loading)
- **Accessibilité** : Audit WCAG à faire
- **Mobile** : Tests sur vrais devices

### 📋 Backlog

- Pagination côté serveur (actuellement client-side)
- Validation Zod unifiée (schemas centralisés)
- Rate limiting API (protection DDoS)
- Logs structurés (Winston ou Pino)

---

## 📚 Ressources & Documentation

### Documentation interne

- [README.md](./README.md) - Guide de démarrage
- [DEFINITION_OF_DONE.md](./DEFINITION_OF_DONE.md) - Checklist validation
- [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md) - Ce fichier

### Documentation externe

- [Next.js 15 Docs](https://nextjs.org/docs)
- [Prisma Docs](https://www.prisma.io/docs)
- [shadcn/ui](https://ui.shadcn.com/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [NextAuth.js](https://next-auth.js.org/)

### Design de référence

- [Marines (95)](https://www.marines95.fr/) - Inspiration thème institutionnel

---

## 👥 Équipe & Contact

**Développeur principal** : eflye  
**Repository** : [github.com/eflye/montgeroult](https://github.com/eflye/montgeroult)  
**Branche** : `main`

---

## 📄 Licence

Projet privé - Tous droits réservés

---

**Dernière mise à jour** : 22 janvier 2026  
**Version** : 1.0.0-mvp  
**Statut global** : ✅ Socle fonctionnel - Prêt pour développement features avancées
