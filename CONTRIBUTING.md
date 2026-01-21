# Guide de contribution

Merci de contribuer à Montgeroult ! 🎉

## 🚀 Démarrage rapide

1. Fork le projet
2. Clone ton fork : `git clone https://github.com/TON-USERNAME/montgeroult.git`
3. Créer une branche : `git checkout -b feature/ma-fonctionnalite`
4. Suivre [QUICK_START.md](./QUICK_START.md) pour setup

## 📝 Conventions

### Commits

Utiliser [Conventional Commits](https://www.conventionalcommits.org/) :

```
feat: ajouter upload de fichiers
fix: corriger pagination posts
docs: mettre à jour README
style: formater code
refactor: simplifier auth helpers
test: ajouter tests pour posts
chore: mettre à jour dépendances
```

### Code

- TypeScript strict mode
- ESLint + Prettier (auto sur commit)
- Nommer les fichiers en kebab-case : `user-profile.tsx`
- Composants en PascalCase : `UserProfile`
- Fonctions en camelCase : `getUserById`

### Structure

```
src/
├── app/               # Routes Next.js
│   ├── (auth)/       # Groupe auth
│   ├── o/[slug]/     # Routes org
│   └── api/          # API routes
├── components/        # Composants React
│   ├── ui/           # Composants shadcn
│   └── [feature]/    # Composants par feature
├── lib/              # Utilities
└── hooks/            # Custom hooks
```

### Tests

- Tests unitaires : `*.test.ts` à côté du fichier
- Tests e2e : `/e2e/*.spec.ts`
- Couverture minimale : 70%

```bash
npm test           # Unit tests
npm run test:e2e   # E2E tests
```

## 🔄 Workflow

1. **Créer une issue** décrivant le besoin
2. **Créer une branche** depuis `main`
3. **Développer** avec commits atomiques
4. **Tester** localement
5. **Push** et créer une Pull Request
6. **Code Review** par un mainteneur
7. **Merge** une fois approuvé

## ✅ Checklist PR

- [ ] Code formaté (`npm run format`)
- [ ] Pas d'erreur lint (`npm run lint`)
- [ ] Tests passent (`npm test`)
- [ ] Build réussi (`npm run build`)
- [ ] Documentation à jour
- [ ] CHANGELOG.md mis à jour
- [ ] Commits conventionnels

## 🐛 Bugs

Ouvrir une issue avec :
- Description claire
- Étapes de reproduction
- Comportement attendu vs actuel
- Screenshots si pertinent
- Version (voir package.json)

## 💡 Features

Pour proposer une fonctionnalité :
1. Ouvrir une issue "Feature Request"
2. Décrire le besoin utilisateur
3. Proposer une solution technique
4. Discuter avec les mainteneurs
5. Une fois validé, implémenter

## 📖 Documentation

Toute nouvelle feature doit être documentée :
- README si change usage
- Commentaires JSDoc pour fonctions publiques
- Tests comme documentation vivante

## 🎨 Design

Respecter le design system :
- Utiliser composants shadcn/ui
- Respecter tokens de couleur
- Mobile-first
- Accessible (WCAG AA minimum)

## 🔒 Sécurité

Si vous trouvez une faille de sécurité :
- **NE PAS** ouvrir d'issue publique
- Contacter en privé : security@montgeroult.fr
- Décrire la faille en détail
- Proposer un patch si possible

## 📜 Licence

En contribuant, vous acceptez que votre code soit sous licence MIT.

## 🙏 Merci !

Chaque contribution compte, qu'elle soit code, doc, ou rapport de bug.

---

Des questions ? Ouvrez une discussion sur GitHub !
