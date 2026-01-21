# Changelog

Toutes les modifications notables de ce projet seront documentées dans ce fichier.

Le format est basé sur [Keep a Changelog](https://keepachangelog.com/fr/1.0.0/),
et ce projet adhère à [Semantic Versioning](https://semver.org/lang/fr/).

## [Unreleased]

### À venir
- CRUD complet Posts
- CRUD complet Events
- CRUD complet Places
- CRUD complet Alerts
- Upload de fichiers (images, documents)
- Recherche globale
- Filtres avancés
- Pagination
- Internationalisation (FR/EN)
- Email notifications
- Push notifications web
- Rate limiting API
- Analytics dashboard
- Export de données
- API publique

## [0.1.0] - 2026-01-21

### Ajouté
- 🎉 Configuration initiale du projet
- ✅ Next.js 15 avec App Router et TypeScript
- ✅ Configuration TailwindCSS + shadcn/ui
- ✅ Schéma Prisma multi-tenant complet
  - User, Organization, Member
  - Post, Event, Alert, Place
  - Category, Attachment
- ✅ Authentification NextAuth v5
  - Email/Password
  - OAuth Google (configuré)
  - Protection des routes
- ✅ Architecture multi-tenant
  - URL `/o/[slug]`
  - RBAC (OWNER, ADMIN, EDITOR, VIEWER)
  - Isolation des données par organisation
- ✅ Layout organisationnel
  - Header avec navigation
  - Sidebar responsive
  - Dashboard de base
- ✅ Pages authentification
  - Connexion
  - Inscription
  - Gestion de session
- ✅ PWA
  - Manifest.json
  - Service Worker
  - Offline fallback
  - Cache stratégies
- ✅ Design system
  - Dark mode
  - Composants UI shadcn
  - Thème personnalisable
- ✅ Configuration développement
  - ESLint + Prettier
  - Husky + lint-staged
  - Vitest (tests unitaires)
  - Playwright (tests e2e)
- ✅ Docker
  - docker-compose.yml (PostgreSQL)
  - Dockerfile production
- ✅ Scripts npm
  - dev, build, start
  - db:push, db:seed, db:studio
  - test, test:e2e
  - lint, format
- ✅ Documentation
  - README complet
  - QUICK_START guide
  - DEFINITION_OF_DONE checklist
  - Commentaires code

### Décisions techniques
- **Mono-app** : Pas de monorepo pour le MVP (évolutif si besoin)
- **App Router** : Next.js 15 pour SSR/RSC
- **PostgreSQL** : Relationnel pour données structurées
- **Prisma** : ORM type-safe
- **NextAuth v5** : Beta stable pour auth moderne
- **shadcn/ui** : Composants accessibles et personnalisables
- **React Query** : Cache et sync serveur/client
- **Zod** : Validation runtime

### Notes
- Seed avec organisation de démo "ville-demo"
- User de test : admin@example.com / password123
- PWA limitations iOS documentées
- Ready for production avec Dockerfile

[Unreleased]: https://github.com/votre-org/montgeroult/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/votre-org/montgeroult/releases/tag/v0.1.0
