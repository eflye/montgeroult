#!/bin/bash

echo "🚀 Montgeroult - Installation automatique"
echo "=========================================="
echo ""

# Couleurs
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Vérifier Node.js
echo "📦 Vérification de Node.js..."
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js n'est pas installé${NC}"
    echo "Installez Node.js 20+ depuis https://nodejs.org"
    exit 1
fi

NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 20 ]; then
    echo -e "${RED}❌ Node.js version 20+ requise (actuellement: $(node -v))${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Node.js $(node -v)${NC}"

# Vérifier Docker
echo "🐳 Vérification de Docker..."
if ! command -v docker &> /dev/null; then
    echo -e "${RED}❌ Docker n'est pas installé${NC}"
    echo "Installez Docker depuis https://www.docker.com/get-started"
    exit 1
fi

echo -e "${GREEN}✅ Docker installé${NC}"

# Installer les dépendances
echo ""
echo "📥 Installation des dépendances npm..."
npm install

if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Erreur lors de l'installation des dépendances${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Dépendances installées${NC}"

# Configuration environnement
echo ""
echo "⚙️  Configuration de l'environnement..."

if [ ! -f .env.local ]; then
    cp .env.example .env.local
    
    # Générer une clé secrète
    SECRET=$(openssl rand -base64 32)
    
    # Remplacer dans .env.local (compatible macOS)
    if [[ "$OSTYPE" == "darwin"* ]]; then
        sed -i '' "s/development-secret-key-change-me/$SECRET/g" .env.local
    else
        sed -i "s/development-secret-key-change-me/$SECRET/g" .env.local
    fi
    
    echo -e "${GREEN}✅ Fichier .env.local créé avec clé secrète générée${NC}"
else
    echo -e "${YELLOW}⚠️  .env.local existe déjà, non modifié${NC}"
fi

# Démarrer PostgreSQL
echo ""
echo "🗄️  Démarrage de PostgreSQL..."
docker-compose up -d

if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Erreur lors du démarrage de PostgreSQL${NC}"
    exit 1
fi

echo -e "${GREEN}✅ PostgreSQL démarré${NC}"

# Attendre que PostgreSQL soit prêt
echo ""
echo "⏳ Attente de PostgreSQL (10 secondes)..."
sleep 10

# Générer Prisma Client
echo ""
echo "🔧 Génération du client Prisma..."
npx prisma generate

if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Erreur lors de la génération Prisma${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Client Prisma généré${NC}"

# Push du schéma
echo ""
echo "📊 Création des tables de base de données..."
npx prisma db push --accept-data-loss

if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Erreur lors de la création des tables${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Tables créées${NC}"

# Seed
echo ""
echo "🌱 Chargement des données de démonstration..."
npm run db:seed

if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Erreur lors du seed${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Données de démo chargées${NC}"

# Initialiser Husky
echo ""
echo "🪝 Configuration des hooks Git..."
npx husky install

echo ""
echo "=========================================="
echo -e "${GREEN}✨ Installation terminée avec succès !${NC}"
echo ""
echo "📋 Informations de connexion :"
echo "   Email    : admin@example.com"
echo "   Password : password123"
echo "   Org      : /o/ville-demo"
echo ""
echo "🚀 Pour démarrer l'application :"
echo "   npm run dev"
echo ""
echo "🌐 Puis ouvrez : http://localhost:3000"
echo ""
echo "📚 Consultez QUICK_START.md pour plus d'infos"
echo "=========================================="
