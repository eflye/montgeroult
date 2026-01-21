# 🎨 Guide Visuel - Architecture Montgeroult

## 🏗️ Architecture Globale

```
┌─────────────────────────────────────────────────────────────┐
│                      MONTGEROULT                             │
│              Plateforme de Communication Locale               │
└─────────────────────────────────────────────────────────────┘
                              │
        ┌─────────────────────┼─────────────────────┐
        ▼                     ▼                     ▼
  ┌──────────┐         ┌──────────┐         ┌──────────┐
  │  Public  │         │   Auth   │         │   Org    │
  │  Pages   │         │  Pages   │         │  Space   │
  └──────────┘         └──────────┘         └──────────┘
       │                     │                     │
       ▼                     ▼                     ▼
  Landing Page      Signin/Signup      Dashboard/Posts/Events
```

---

## 🔄 Flux Utilisateur

### 1. Premier Accès

```
Utilisateur arrive sur montgeroult.fr
              │
              ▼
┌──────────────────────────┐
│   Page d'accueil         │  (Marketing)
│   - Présentation         │
│   - Features             │
│   - CTA "Commencer"      │
└───────────┬──────────────┘
            │
            ├──► Inscrit ? NON ──► /auth/signup
            │
            └──► Inscrit ? OUI ──► /auth/signin
                                    │
                                    ▼
                            /organizations
                                    │
                        ┌───────────┴───────────┐
                        ▼                       ▼
                 Aucune org              A des orgs
                        │                       │
                        ▼                       ▼
              Créer org           Sélectionner org
                        │                       │
                        └──────────┬────────────┘
                                   ▼
                        /o/[slug] (Dashboard)
```

### 2. Navigation Organisation

```
/o/ville-demo
      │
      ├──► Dashboard (/)
      │     - Aperçu stats
      │     - Posts récents
      │     - Events à venir
      │     - Alertes actives
      │
      ├──► Posts (/posts)
      │     - Liste articles
      │     - Détail (/posts/[slug])
      │     - Création (/posts/new)
      │     - Édition (/posts/[slug]/edit)
      │
      ├──► Events (/events)
      │     - Calendrier
      │     - Liste
      │     - Détail (/events/[slug])
      │
      ├──► Places (/places)
      │     - Annuaire
      │     - Carte
      │     - Détail (/places/[slug])
      │
      ├──► Alerts (/alerts)
      │     - Liste
      │     - Création
      │
      ├──► Members (/members) [ADMIN+]
      │     - Gestion membres
      │     - Invitations
      │
      └──► Settings (/settings) [ADMIN+]
            - Organisation
            - Thème
            - Catégories
```

---

## 🗄️ Modèle de Données Relationnel

```
┌──────────────┐
│     USER     │
│──────────────│
│ id           │
│ email        │◄────────────┐
│ password     │             │
│ name         │             │
└──────┬───────┘             │
       │                     │
       │ 1:N                 │
       │                     │
┌──────▼────────┐            │
│    MEMBER     │            │
│───────────────│            │
│ id            │            │
│ userId        │────────────┘
│ orgId         │────────────┐
│ role          │            │
└───────────────┘            │
                             │
                             │ N:1
                             │
                    ┌────────▼──────────┐
                    │  ORGANIZATION     │
                    │───────────────────│
                    │ id                │
                    │ name              │
                    │ slug              │
                    │ primaryColor      │
                    └────┬──────────────┘
                         │
                         │ 1:N
         ┌───────────────┼───────────────┬──────────────┐
         │               │               │              │
    ┌────▼────┐    ┌─────▼─────┐  ┌─────▼─────┐  ┌─────▼─────┐
    │  POST   │    │   EVENT   │  │  PLACE    │  │   ALERT   │
    │─────────│    │───────────│  │───────────│  │───────────│
    │ title   │    │ title     │  │ name      │  │ title     │
    │ content │    │ startDate │  │ address   │  │ message   │
    │ status  │    │ location  │  │ phone     │  │ level     │
    └─────────┘    └───────────┘  └───────────┘  └───────────┘
         │               │               │
         └───────┬───────┴───────┬───────┘
                 │               │
                 │ M:N           │ M:N
                 │               │
            ┌────▼───────────────▼────┐
            │      CATEGORY           │
            │─────────────────────────│
            │ name                    │
            │ slug                    │
            │ color                   │
            └─────────────────────────┘
```

---

## 🔐 Système d'Authentification

```
Requête → Next.js Middleware
              │
              ▼
      Route publique ?
              │
        ┌─────┴─────┐
        │           │
       OUI         NON
        │           │
        ▼           ▼
    Autoriser   Session ?
                    │
              ┌─────┴─────┐
              │           │
             OUI         NON
              │           │
              ▼           ▼
         Accès org ?  → /auth/signin
              │
        ┌─────┴─────┐
        │           │
       OUI         NON
        │           │
        ▼           ▼
    RBAC OK ?    → 403 Forbidden
        │
       OUI
        │
        ▼
    ✅ Autoriser
```

---

## 🎨 Design System

### Tokens de Couleur

```
┌──────────────────────────────────────┐
│ PRIMARY (#3b82f6)                    │  Boutons, liens
├──────────────────────────────────────┤
│ SECONDARY (#8b5cf6)                  │  Accents
├──────────────────────────────────────┤
│ BACKGROUND (#ffffff / #0a0a0a)       │  Fond
├──────────────────────────────────────┤
│ FOREGROUND (#0a0a0a / #ffffff)       │  Texte
├──────────────────────────────────────┤
│ MUTED (#f1f5f9 / #1e293b)            │  Désactivé
├──────────────────────────────────────┤
│ DESTRUCTIVE (#ef4444)                │  Erreurs, delete
└──────────────────────────────────────┘
```

### Composants UI

```
Button
├── Variant: default
├── Variant: destructive
├── Variant: outline
├── Variant: ghost
└── Variant: link

Card
├── CardHeader
├── CardContent
└── CardFooter

Toast
├── Type: default
└── Type: destructive

DropdownMenu
├── DropdownMenuItem
├── DropdownMenuSeparator
└── DropdownMenuLabel
```

---

## 📱 PWA Architecture

```
Client (Browser)
      │
      ├──► App Shell (HTML/CSS/JS)
      │
      ├──► Service Worker
      │     │
      │     ├──► Cache Strategy
      │     │     ├─► Network First (API)
      │     │     ├─► Cache First (Assets)
      │     │     └─► Stale While Revalidate (Pages)
      │     │
      │     └──► Offline Fallback
      │
      └──► Manifest.json
            │
            ├──► Icons
            ├──► Start URL
            └──► Display Mode
```

---

## 🔄 Flux de Données (React Query)

```
Component
    │
    ▼
useQuery / useMutation
    │
    ├──► Cache Hit ? ─── YES ───► Return cached data
    │                              │
    │                              ├──► Background refetch
    │                              │
    NO                             ▼
    │                         Update cache
    ▼
Fetch from API
    │
    ▼
/api/posts
    │
    ├──► Validation (Zod)
    │
    ├──► Auth Check (NextAuth)
    │
    ├──► RBAC (Middleware)
    │
    └──► Prisma Query
         │
         ▼
    PostgreSQL
         │
         ▼
    Return data
         │
         ▼
    Update cache
         │
         ▼
    Component re-render
```

---

## 🚀 Déploiement

### Architecture Production (Vercel)

```
Internet
    │
    ▼
CDN (Edge Network)
    │
    ├──► Static Assets (/_next/static)
    │
    └──► Next.js (Serverless Functions)
         │
         ├──► Pages (SSR/SSG)
         │
         ├──► API Routes
         │     │
         │     └──► Prisma Client
         │           │
         │           ▼
         │      PostgreSQL (Neon/Supabase)
         │
         └──► Auth (NextAuth)
               │
               └──► OAuth Providers
```

### Architecture Production (Docker)

```
Internet
    │
    ▼
Nginx (Reverse Proxy)
    │
    ├──► SSL/TLS
    │
    └──► /
         │
         ▼
    Next.js Container
         │
         ├──► Port 3000
         │
         └──► PostgreSQL Container
              │
              └──► Port 5432
                   │
                   └──► Volume (Persistent Data)
```

---

## 📊 États d'un Post

```
         ┌─────────┐
         │  DRAFT  │
         └────┬────┘
              │
              │ Publish
              ▼
        ┌──────────┐
        │PUBLISHED │◄──────┐
        └────┬─────┘       │
             │              │
             │ Archive   Republish
             │              │
             ▼              │
        ┌──────────┐       │
        │ ARCHIVED │───────┘
        └──────────┘
```

---

## 🎭 Rôles & Permissions

```
┌────────────────────────────────────────────────┐
│ Action                  │ OWNER │ ADMIN │ EDITOR │ VIEWER │
├────────────────────────────────────────────────┤
│ View Content           │  ✅   │  ✅   │   ✅   │   ✅   │
│ Create Post/Event      │  ✅   │  ✅   │   ✅   │   ❌   │
│ Edit Own Content       │  ✅   │  ✅   │   ✅   │   ❌   │
│ Edit All Content       │  ✅   │  ✅   │   ❌   │   ❌   │
│ Delete Content         │  ✅   │  ✅   │   ❌   │   ❌   │
│ Manage Members         │  ✅   │  ✅   │   ❌   │   ❌   │
│ Edit Organization      │  ✅   │  ✅   │   ❌   │   ❌   │
│ Delete Organization    │  ✅   │  ❌   │   ❌   │   ❌   │
└────────────────────────────────────────────────┘
```

---

## 📈 Métriques Clés

```
Performance
├── Lighthouse Score: > 90
├── First Contentful Paint: < 1.5s
├── Time to Interactive: < 3s
└── Cumulative Layout Shift: < 0.1

Qualité Code
├── TypeScript Coverage: 100%
├── Test Coverage: > 70%
├── ESLint Errors: 0
└── Build Time: < 2min

Business
├── Users: X
├── Organizations: Y
├── Posts: Z
└── Engagement: %
```

---

## 🔍 Debugging Flow

```
Issue Reported
      │
      ▼
Check Logs
      │
      ├──► Browser Console
      │     └──► Client-side errors
      │
      ├──► Next.js Logs
      │     └──► Server-side errors
      │
      ├──► Database Logs
      │     └──► Prisma queries
      │
      └──► Network Tab
            └──► API responses
                  │
                  ▼
            Identify Root Cause
                  │
                  ▼
            Write Test (TDD)
                  │
                  ▼
            Fix Issue
                  │
                  ▼
            Verify Test Passes
                  │
                  ▼
            Commit & Deploy
```

---

**Ce guide visuel aide à comprendre rapidement l'architecture du projet.**

Pour plus de détails, consultez [README.md](./README.md) et [EXECUTIVE_SUMMARY.md](./EXECUTIVE_SUMMARY.md).
