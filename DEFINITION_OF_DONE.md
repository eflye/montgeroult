# 📋 Definition of Done (DoD)

Cette checklist permet de valider que le socle du projet est correctement configuré et fonctionnel.

## ✅ Configuration du projet

- [ ] Node.js 20+ installé
- [ ] Dépendances npm installées (`npm install`)
- [ ] Variables d'environnement configurées (`.env.local`)
- [ ] Docker installé et fonctionnel
- [ ] PostgreSQL lance via `docker-compose up`

## ✅ Base de données

- [ ] Prisma client généré (`npx prisma generate`)
- [ ] Schéma poussé en DB (`npm run db:push`)
- [ ] Données de seed chargées (`npm run db:seed`)
- [ ] Prisma Studio accessible (`npm run db:studio`)
- [ ] Modèles testés (User, Organization, Member créés)

## ✅ Authentification

- [ ] NextAuth configuré avec Credentials provider
- [ ] Page de connexion accessible `/auth/signin`
- [ ] Page d'inscription accessible `/auth/signup`
- [ ] Création de compte fonctionnelle
- [ ] Connexion avec email/password fonctionnelle
- [ ] Session persistante après connexion
- [ ] Déconnexion fonctionnelle

## ✅ Multi-tenant

- [ ] Page liste organisations `/organizations` accessible
- [ ] Accès organisation `/o/ville-demo` fonctionnel
- [ ] Dashboard organisation affiche données
- [ ] Sidebar navigation visible
- [ ] Header avec menu utilisateur
- [ ] Vérification des permissions (RBAC)

## ✅ UI/UX

- [ ] Page d'accueil marketing charge sans erreur
- [ ] Design responsive (mobile/tablet/desktop)
- [ ] Dark mode fonctionne (toggle)
- [ ] Composants shadcn/ui affichés correctement
- [ ] Icônes Lucide visibles
- [ ] Aucune erreur console navigateur

## ✅ PWA

- [ ] Manifest `/manifest.json` accessible
- [ ] Service Worker enregistré (console: "Service Worker registered")
- [ ] App installable sur mobile (bouton install visible)
- [ ] Page offline `/offline` accessible
- [ ] Cache fonctionne (test hors ligne)

## ✅ Qualité de code

- [ ] ESLint passe sans erreur (`npm run lint`)
- [ ] Prettier formate le code (`npm run format`)
- [ ] Husky pre-commit hook actif
- [ ] TypeScript compile sans erreur (`npm run build`)
- [ ] Aucun warning critique

## ✅ Tests

- [ ] Vitest configuré
- [ ] Tests unitaires exécutables (`npm test`)
- [ ] Playwright configuré
- [ ] Tests e2e exécutables (`npm run test:e2e`)

## ✅ Docker

- [ ] Dockerfile build réussi
- [ ] Image Docker créée
- [ ] Container lance en production
- [ ] PostgreSQL accessible depuis l'app

## ✅ Documentation

- [ ] README.md complet
- [ ] Variables d'environnement documentées
- [ ] Scripts npm documentés
- [ ] Architecture expliquée
- [ ] Instructions de démarrage claires

## ✅ Fonctionnalités MVP

- [ ] Création compte utilisateur
- [ ] Connexion/déconnexion
- [ ] Création organisation (si OWNER)
- [ ] Affichage dashboard organisation
- [ ] Liste posts (même vide)
- [ ] Liste events (même vide)
- [ ] Liste alerts actives
- [ ] Navigation entre sections

## 🎯 Critères de validation finale

Pour considérer le socle comme **prêt pour le développement** :

1. ✅ Tous les points ci-dessus validés
2. ✅ `npm run dev` démarre sans erreur
3. ✅ Login avec `admin@example.com` / `password123` fonctionne
4. ✅ Accès à `/o/ville-demo` affiche le dashboard
5. ✅ Aucune erreur 500 dans les routes principales
6. ✅ Build production réussit (`npm run build`)
7. ✅ Premier commit Git effectué

## 📝 Commandes de validation rapide

```bash
# 1. Vérifier l'environnement
node -v  # Doit être 20+
docker --version

# 2. Installer et configurer
npm install
cp .env.example .env.local
npm run docker:up

# 3. Setup base de données
npx prisma generate
npm run db:push
npm run db:seed

# 4. Lancer l'app
npm run dev

# 5. Ouvrir navigateur
# http://localhost:3000
# Se connecter avec admin@example.com / password123
# Accéder à /o/ville-demo

# 6. Vérifier qualité
npm run lint
npm run format:check
npm run build

# 7. Tester
npm test
npm run test:e2e
```

## 🚨 Troubleshooting

Si un point n'est pas validé :

| Problème | Solution |
|----------|----------|
| PostgreSQL ne démarre pas | `docker-compose down && docker-compose up -d` |
| Prisma erreur | `rm -rf node_modules && npm install && npx prisma generate` |
| Build fail | Vérifier `.env.local`, relancer `npm install` |
| Service Worker non enregistré | Vérifier console, mode HTTPS requis (ou localhost) |
| Tests fail | Vérifier que la DB test est configurée |

## ✨ Une fois validé

Le projet est prêt pour :
- Développer les CRUD complets
- Ajouter upload de fichiers
- Implémenter recherche/filtres
- Ajouter i18n
- Configurer CI/CD
- Déployer en staging

---

**Date de validation** : _____________

**Validé par** : _____________
