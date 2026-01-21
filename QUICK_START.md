# 🚀 Guide de démarrage rapide

## ⚡ Installation en 5 minutes

### 1. Prérequis

```bash
# Vérifier Node.js (version 20+)
node -v

# Vérifier Docker
docker --version
```

### 2. Installation

```bash
# Installer les dépendances
npm install

# Copier le fichier d'environnement
cp .env.example .env.local

# Générer une clé secrète et l'ajouter dans .env.local
openssl rand -base64 32
```

### 3. Base de données

```bash
# Lancer PostgreSQL
npm run docker:up

# Attendre 5 secondes que PostgreSQL démarre

# Initialiser la base de données
npx prisma generate
npm run db:push
npm run db:seed
```

### 4. Lancer l'application

```bash
npm run dev
```

✅ Ouvrir [http://localhost:3000](http://localhost:3000)

### 5. Se connecter

- Email : `admin@example.com`
- Mot de passe : `password123`
- Organisation : `/o/ville-demo`

---

## 🛠️ Commandes quotidiennes

```bash
# Démarrer le développement
npm run dev

# Lancer PostgreSQL
npm run docker:up

# Arrêter PostgreSQL
npm run docker:down

# Voir la base de données
npm run db:studio

# Formater le code
npm run format

# Lancer les tests
npm test
```

---

## 🎯 Prochaines étapes

1. ✅ Explorer le dashboard à `/o/ville-demo`
2. ✅ Créer une nouvelle organisation
3. ✅ Modifier le schéma Prisma si besoin
4. ✅ Implémenter les CRUD manquants
5. ✅ Ajouter des tests

---

## 🆘 Problèmes fréquents

### PostgreSQL ne démarre pas
```bash
docker-compose down
docker-compose up -d
```

### Erreur Prisma
```bash
npx prisma generate
npm run db:push
```

### Port 3000 déjà utilisé
```bash
# Tuer le processus
kill -9 $(lsof -ti:3000)
```

---

## 📚 Documentation

- [README complet](./README.md)
- [Definition of Done](./DEFINITION_OF_DONE.md)
- [Schéma Prisma](./prisma/schema.prisma)

---

Bon développement ! 🎉
