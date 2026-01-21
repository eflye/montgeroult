# 🚢 Guide de déploiement

Ce guide vous accompagne pour déployer Montgeroult en production.

## 📋 Checklist pré-déploiement

- [ ] Tests passent (`npm test` et `npm run test:e2e`)
- [ ] Build production réussit (`npm run build`)
- [ ] Variables d'environnement configurées
- [ ] Base de données de production prête
- [ ] Migrations exécutées
- [ ] Sauvegardes configurées
- [ ] Monitoring en place (optionnel)
- [ ] Domaine configuré (DNS)
- [ ] SSL/TLS configuré

## 🎯 Options de déploiement

### Option 1 : Vercel (Recommandé pour MVP)

**Avantages** : Déploiement facile, SSL gratuit, CDN global
**Limites** : Serverless (timeouts, cold starts)

#### Installation

```bash
npm install -g vercel
vercel login
```

#### Configuration

1. Créer `vercel.json` :

```json
{
  "buildCommand": "npm run build",
  "installCommand": "npm install",
  "framework": "nextjs",
  "regions": ["cdg1"]
}
```

2. Configurer les variables d'environnement sur Vercel :
   - `DATABASE_URL`
   - `NEXTAUTH_URL`
   - `NEXTAUTH_SECRET`
   - `GOOGLE_CLIENT_ID`
   - `GOOGLE_CLIENT_SECRET`

3. Déployer :

```bash
vercel --prod
```

#### Base de données

Utiliser un PostgreSQL managé :
- **Vercel Postgres** (intégré)
- **Neon** (gratuit, recommandé)
- **Supabase**
- **Railway**

### Option 2 : Docker (VPS, Cloud)

**Avantages** : Contrôle total, pas de limitations
**Prérequis** : Serveur avec Docker installé

#### 1. Build l'image

```bash
docker build -t montgeroult:latest .
```

#### 2. Créer docker-compose.prod.yml

```yaml
version: '3.8'

services:
  postgres:
    image: postgres:16-alpine
    restart: always
    environment:
      POSTGRES_USER: ${POSTGRES_USER}
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}
      POSTGRES_DB: ${POSTGRES_DB}
    volumes:
      - postgres_data:/var/lib/postgresql/data
    networks:
      - app-network

  app:
    image: montgeroult:latest
    restart: always
    ports:
      - "3000:3000"
    environment:
      DATABASE_URL: postgresql://${POSTGRES_USER}:${POSTGRES_PASSWORD}@postgres:5432/${POSTGRES_DB}
      NEXTAUTH_URL: ${NEXTAUTH_URL}
      NEXTAUTH_SECRET: ${NEXTAUTH_SECRET}
      GOOGLE_CLIENT_ID: ${GOOGLE_CLIENT_ID}
      GOOGLE_CLIENT_SECRET: ${GOOGLE_CLIENT_SECRET}
    depends_on:
      - postgres
    networks:
      - app-network

  nginx:
    image: nginx:alpine
    restart: always
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
      - ./ssl:/etc/nginx/ssl
    depends_on:
      - app
    networks:
      - app-network

volumes:
  postgres_data:

networks:
  app-network:
    driver: bridge
```

#### 3. Configuration Nginx

Créer `nginx.conf` :

```nginx
events {
  worker_connections 1024;
}

http {
  upstream app {
    server app:3000;
  }

  server {
    listen 80;
    server_name votre-domaine.com;

    # Redirect to HTTPS
    return 301 https://$server_name$request_uri;
  }

  server {
    listen 443 ssl http2;
    server_name votre-domaine.com;

    ssl_certificate /etc/nginx/ssl/fullchain.pem;
    ssl_certificate_key /etc/nginx/ssl/privkey.pem;

    location / {
      proxy_pass http://app;
      proxy_http_version 1.1;
      proxy_set_header Upgrade $http_upgrade;
      proxy_set_header Connection 'upgrade';
      proxy_set_header Host $host;
      proxy_cache_bypass $http_upgrade;
      proxy_set_header X-Real-IP $remote_addr;
      proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
      proxy_set_header X-Forwarded-Proto $scheme;
    }
  }
}
```

#### 4. Déployer

```bash
# Sur le serveur
docker-compose -f docker-compose.prod.yml up -d

# Exécuter les migrations
docker-compose -f docker-compose.prod.yml exec app npx prisma migrate deploy
```

### Option 3 : Cloud Providers

#### AWS (Elastic Beanstalk)

```bash
eb init
eb create montgeroult-prod
eb deploy
```

#### Google Cloud Platform (Cloud Run)

```bash
gcloud builds submit --tag gcr.io/PROJECT_ID/montgeroult
gcloud run deploy montgeroult --image gcr.io/PROJECT_ID/montgeroult
```

#### Azure (App Service)

```bash
az webapp create --resource-group myResourceGroup --plan myAppServicePlan --name montgeroult --runtime "NODE|20-lts"
az webapp deployment source config-zip --resource-group myResourceGroup --name montgeroult --src montgeroult.zip
```

## 🗄️ Base de données Production

### Migrations

**Jamais** utiliser `db:push` en production. Toujours utiliser les migrations :

```bash
# Créer une migration
npm run db:migrate -- --name add_feature_x

# En production
npm run db:migrate:prod
```

### Backup

Automatiser les sauvegardes :

```bash
# Backup quotidien (cron)
0 2 * * * pg_dump $DATABASE_URL > /backups/db-$(date +\%Y\%m\%d).sql

# Retention 7 jours
find /backups -name "db-*.sql" -mtime +7 -delete
```

## 🔒 Sécurité

### Variables d'environnement

**Jamais** commiter `.env` ou `.env.local`.

Générer de nouvelles clés pour production :

```bash
# NEXTAUTH_SECRET
openssl rand -base64 32

# Autres secrets
openssl rand -hex 32
```

### HTTPS

Utiliser Let's Encrypt (gratuit) :

```bash
# Avec Certbot
certbot certonly --webroot -w /var/www/html -d votre-domaine.com
```

### Headers de sécurité

Ajouter dans `next.config.js` :

```javascript
const securityHeaders = [
  {
    key: 'X-DNS-Prefetch-Control',
    value: 'on'
  },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload'
  },
  {
    key: 'X-Frame-Options',
    value: 'SAMEORIGIN'
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff'
  },
  {
    key: 'Referrer-Policy',
    value: 'origin-when-cross-origin'
  }
];

module.exports = {
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders,
      },
    ];
  },
};
```

## 📊 Monitoring

### Sentry (Erreurs)

```bash
npm install @sentry/nextjs
npx @sentry/wizard@latest -i nextjs
```

Configurer dans `.env.production` :

```
SENTRY_DSN=your-sentry-dsn
NEXT_PUBLIC_SENTRY_DSN=your-sentry-dsn
```

### Analytics

- **Vercel Analytics** (intégré si Vercel)
- **Google Analytics**
- **Plausible** (privacy-friendly)

## ⚡ Performance

### Optimisations

1. **Images** : Déjà optimisées avec `next/image`
2. **Fonts** : Optimisées avec `next/font`
3. **Bundle** : Analysez avec :

```bash
ANALYZE=true npm run build
```

4. **Caching** : Configurer Redis pour sessions

```bash
npm install @upstash/redis
```

### CDN

Si auto-hébergé, utiliser un CDN :
- Cloudflare (gratuit)
- AWS CloudFront
- Fastly

## 🔄 CI/CD

### GitHub Actions

Créer `.github/workflows/deploy.yml` :

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '20'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Run tests
        run: npm test
        
      - name: Build
        run: npm run build
        
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID}}
          vercel-project-id: ${{ secrets.PROJECT_ID}}
          vercel-args: '--prod'
```

## 📱 PWA Production

### Service Worker

Le SW est automatiquement servi. Vérifier :

```bash
curl https://votre-domaine.com/sw.js
```

### HTTPS requis

PWA nécessite HTTPS en production (sauf localhost).

## ✅ Post-déploiement

### Checklist

- [ ] App accessible sur le domaine
- [ ] SSL/HTTPS fonctionne
- [ ] Login/Signup fonctionnels
- [ ] Base de données connectée
- [ ] Emails envoyés (si configuré)
- [ ] PWA installable
- [ ] Monitoring actif
- [ ] Logs accessibles
- [ ] Backups automatiques

### Tests

```bash
# Performance
lighthouse https://votre-domaine.com

# Sécurité
npm install -g snyk
snyk test

# SEO
curl -I https://votre-domaine.com
```

## 🆘 Troubleshooting

### Build échoue

```bash
# Vérifier les logs
vercel logs

# Local build test
npm run build
```

### Erreurs runtime

```bash
# Vérifier les variables
vercel env pull .env.production.local

# Logs
docker-compose logs -f app
```

### Performance lente

```bash
# Analyser le bundle
npm run build -- --profile

# Vérifier la DB
npx prisma studio
```

## 📚 Ressources

- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [Vercel Documentation](https://vercel.com/docs)
- [Prisma Production Best Practices](https://www.prisma.io/docs/guides/deployment/deployment-guides)
- [Docker Best Practices](https://docs.docker.com/develop/dev-best-practices/)

---

**Bon déploiement ! 🚀**
