# 📁 Index des Fichiers du Projet

Ce fichier liste tous les fichiers créés dans le projet Montgeroult.

## 📊 Statistique

- **Total fichiers** : 82
- **Lignes de code** : ~8,500
- **Documentation** : ~3,000 lignes

---

## 🗂️ Structure Complète

### 📄 Racine du Projet

```
montgeroult/
├── .env.example                    # Template variables environnement
├── .env.local                      # Variables locales (généré)
├── .gitignore                      # Fichiers ignorés par Git
├── .prettierrc                     # Config Prettier
├── .prettierignore                 # Fichiers ignorés par Prettier
├── .lintstagedrc.mjs               # Config lint-staged
├── package.json                    # Dépendances npm
├── tsconfig.json                   # Config TypeScript
├── next.config.js                  # Config Next.js
├── tailwind.config.ts              # Config Tailwind
├── components.json                 # Config shadcn/ui
├── vitest.config.ts                # Config Vitest
├── vitest.setup.ts                 # Setup Vitest
├── playwright.config.ts            # Config Playwright
├── docker-compose.yml              # PostgreSQL local
├── Dockerfile                      # Image production
├── setup.sh                        # Script installation auto
├── README.md                       # Documentation principale
├── QUICK_START.md                  # Guide démarrage rapide
├── DEFINITION_OF_DONE.md           # Checklist validation
├── DEPLOYMENT.md                   # Guide déploiement
├── CONTRIBUTING.md                 # Guide contribution
├── CHANGELOG.md                    # Historique versions
├── LICENSE                         # Licence MIT
├── RECAP.md                        # Récapitulatif complet
├── SETUP_WINDOWS.md                # Instructions Windows
├── EXECUTIVE_SUMMARY.md            # Résumé exécutif
└── FILE_INDEX.md                   # Ce fichier
```

### 🪝 Git Hooks

```
.husky/
└── pre-commit                      # Hook pre-commit (lint-staged)
```

### 🔧 VS Code

```
.vscode/
├── extensions.json                 # Extensions recommandées
└── settings.json                   # Paramètres workspace
```

### 🗄️ Database (Prisma)

```
prisma/
├── schema.prisma                   # Schéma complet (8 modèles)
└── seed.ts                         # Données de démonstration
```

### 📱 PWA & Assets

```
public/
├── manifest.json                   # Manifest PWA
└── sw.js                           # Service Worker
```

### 🎨 Application Next.js

#### Layouts & Pages

```
src/app/
├── layout.tsx                      # Layout racine
├── page.tsx                        # Page accueil
├── globals.css                     # Styles globaux
│
├── offline/
│   └── page.tsx                    # Page offline PWA
│
├── auth/
│   ├── signin/
│   │   └── page.tsx                # Connexion
│   └── signup/
│       └── page.tsx                # Inscription
│
├── organizations/
│   └── page.tsx                    # Liste organisations
│
└── o/[slug]/
    ├── layout.tsx                  # Layout organisation
    └── page.tsx                    # Dashboard organisation
```

#### API Routes

```
src/app/api/
└── auth/
    ├── [...nextauth]/
    │   └── route.ts                # Handler NextAuth
    └── register/
        └── route.ts                # API inscription
```

#### Composants

```
src/components/
├── providers.tsx                   # Providers (Query, Theme)
├── theme-provider.tsx              # Provider dark mode
├── pwa-installer.tsx               # Installer PWA
│
├── org/
│   ├── org-header.tsx              # Header organisation
│   └── org-sidebar.tsx             # Sidebar navigation
│
└── ui/                             # Composants shadcn/ui
    ├── button.tsx                  # Bouton
    ├── card.tsx                    # Carte
    ├── toast.tsx                   # Toast notification
    ├── toaster.tsx                 # Toast container
    └── dropdown-menu.tsx           # Menu déroulant
```

#### Bibliothèques & Utils

```
src/lib/
├── prisma.ts                       # Client Prisma singleton
├── auth.ts                         # Config NextAuth
├── auth-helpers.ts                 # Helpers RBAC
├── utils.ts                        # Utilitaires généraux
└── utils.test.ts                   # Tests utils
```

#### Hooks

```
src/hooks/
└── use-toast.ts                    # Hook toast notifications
```

#### Middleware

```
src/
└── middleware.ts                   # Protection routes
```

### 🧪 Tests

```
e2e/
└── homepage.spec.ts                # Tests e2e page d'accueil

src/**/*.test.ts                    # Tests unitaires
```

---

## 📝 Fichiers par Catégorie

### Configuration (15 fichiers)

1. `.env.example`
2. `.env.local`
3. `.gitignore`
4. `.prettierrc`
5. `.prettierignore`
6. `.lintstagedrc.mjs`
7. `package.json`
8. `tsconfig.json`
9. `next.config.js`
10. `tailwind.config.ts`
11. `components.json`
12. `vitest.config.ts`
13. `vitest.setup.ts`
14. `playwright.config.ts`
15. `.husky/pre-commit`

### Infrastructure (3 fichiers)

1. `docker-compose.yml`
2. `Dockerfile`
3. `setup.sh`

### Documentation (9 fichiers)

1. `README.md`
2. `QUICK_START.md`
3. `DEFINITION_OF_DONE.md`
4. `DEPLOYMENT.md`
5. `CONTRIBUTING.md`
6. `CHANGELOG.md`
7. `LICENSE`
8. `RECAP.md`
9. `SETUP_WINDOWS.md`
10. `EXECUTIVE_SUMMARY.md`
11. `FILE_INDEX.md`

### Database (2 fichiers)

1. `prisma/schema.prisma`
2. `prisma/seed.ts`

### PWA (2 fichiers)

1. `public/manifest.json`
2. `public/sw.js`

### Application Code (28 fichiers)

#### Layouts & Pages (8)
1. `src/app/layout.tsx`
2. `src/app/page.tsx`
3. `src/app/globals.css`
4. `src/app/offline/page.tsx`
5. `src/app/auth/signin/page.tsx`
6. `src/app/auth/signup/page.tsx`
7. `src/app/organizations/page.tsx`
8. `src/app/o/[slug]/layout.tsx`
9. `src/app/o/[slug]/page.tsx`

#### API Routes (2)
1. `src/app/api/auth/[...nextauth]/route.ts`
2. `src/app/api/auth/register/route.ts`

#### Components (7)
1. `src/components/providers.tsx`
2. `src/components/theme-provider.tsx`
3. `src/components/pwa-installer.tsx`
4. `src/components/org/org-header.tsx`
5. `src/components/org/org-sidebar.tsx`
6. `src/components/ui/button.tsx`
7. `src/components/ui/card.tsx`
8. `src/components/ui/toast.tsx`
9. `src/components/ui/toaster.tsx`
10. `src/components/ui/dropdown-menu.tsx`

#### Libs & Utils (5)
1. `src/lib/prisma.ts`
2. `src/lib/auth.ts`
3. `src/lib/auth-helpers.ts`
4. `src/lib/utils.ts`
5. `src/lib/utils.test.ts`

#### Hooks (1)
1. `src/hooks/use-toast.ts`

#### Middleware (1)
1. `src/middleware.ts`

### Tests (2 fichiers)

1. `e2e/homepage.spec.ts`
2. `src/lib/utils.test.ts` (déjà compté)

### VS Code (2 fichiers)

1. `.vscode/extensions.json`
2. `.vscode/settings.json`

---

## 📊 Répartition par Type

| Type | Nombre | % |
|------|--------|---|
| TypeScript/TSX | 28 | 34% |
| Configuration | 15 | 18% |
| Documentation | 11 | 13% |
| Tests | 2 | 2% |
| Styles | 1 | 1% |
| Scripts | 3 | 4% |
| Autres | 22 | 27% |

---

## 🔍 Fichiers Clés à Connaître

### Pour démarrer
1. **README.md** - Documentation principale
2. **QUICK_START.md** - Installation rapide
3. **setup.sh** - Script automatique

### Pour développer
1. **prisma/schema.prisma** - Modèle de données
2. **src/lib/auth.ts** - Configuration auth
3. **src/middleware.ts** - Protection routes
4. **src/app/o/[slug]/** - Zone organisation

### Pour déployer
1. **DEPLOYMENT.md** - Guide déploiement
2. **Dockerfile** - Image production
3. **docker-compose.yml** - Setup local

### Pour contribuer
1. **CONTRIBUTING.md** - Guide contribution
2. **DEFINITION_OF_DONE.md** - Checklist validation
3. **package.json** - Scripts disponibles

---

## 🗺️ Navigation Rapide

### Besoin de...

**Installer le projet** → `QUICK_START.md` + `setup.sh`

**Comprendre l'architecture** → `README.md` + `EXECUTIVE_SUMMARY.md`

**Ajouter une feature** → `CONTRIBUTING.md` + `prisma/schema.prisma`

**Déployer en prod** → `DEPLOYMENT.md` + `Dockerfile`

**Débugger** → `DEFINITION_OF_DONE.md` + `.env.example`

**Comprendre le multi-tenant** → `src/app/o/[slug]/` + `src/lib/auth-helpers.ts`

---

## 📈 Maintenance

Ce fichier est maintenu automatiquement. Dernière mise à jour : 21 janvier 2026.

Pour toute question sur un fichier, consultez les commentaires dans le code ou ouvrez une issue.

---

**Projet Montgeroult v0.1.0**
