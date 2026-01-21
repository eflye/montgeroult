# Montgeroult - Setup Instructions

## Windows Users

Windows users should use PowerShell or Git Bash to run the setup script.

### Option 1: Using Git Bash (Recommended)

1. Install Git for Windows: https://git-scm.com/download/win
2. Open Git Bash
3. Navigate to the project folder
4. Run: `bash setup.sh`

### Option 2: Manual Setup

```powershell
# 1. Install dependencies
npm install

# 2. Copy environment file
Copy-Item .env.example .env.local

# 3. Generate secret key (using Node.js)
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
# Copy the output and replace NEXTAUTH_SECRET in .env.local

# 4. Start PostgreSQL
docker-compose up -d

# 5. Wait 10 seconds for PostgreSQL to start
Start-Sleep -Seconds 10

# 6. Generate Prisma Client
npx prisma generate

# 7. Create database tables
npx prisma db push

# 8. Load demo data
npm run db:seed

# 9. Start development server
npm run dev
```

### Option 3: Using WSL (Windows Subsystem for Linux)

If you have WSL installed:

```bash
wsl
cd /mnt/c/path/to/montgeroult
bash setup.sh
```

## macOS / Linux Users

Simply run:

```bash
chmod +x setup.sh
./setup.sh
```

## Troubleshooting

### Docker not found
- Install Docker Desktop: https://www.docker.com/products/docker-desktop

### Permission denied
```bash
chmod +x setup.sh
```

### PostgreSQL connection error
```bash
docker-compose down
docker-compose up -d
# Wait 10 seconds
npx prisma db push
```

## Next Steps

After installation, run:

```bash
npm run dev
```

Then open http://localhost:3000 and login with:
- Email: admin@example.com
- Password: password123
