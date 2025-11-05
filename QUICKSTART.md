# 🚀 Guide de démarrage rapide

Ce guide vous aidera à lancer votre instance de White Label Builder en 5 minutes.

## Prérequis

- Node.js 18+ installé
- PostgreSQL accessible (local, Supabase, ou Neon)
- pnpm (recommandé) : `npm install -g pnpm`

## Installation en 5 étapes

### 1️⃣ Installer les dépendances

```bash
pnpm install
```

### 2️⃣ Configurer la base de données

Créez un fichier `.env` à la racine :

```env
DATABASE_URL="postgresql://user:password@localhost:5432/whitelabel"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="votre-secret-genere-avec-openssl"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

Pour générer un secret sécurisé :

```bash
openssl rand -base64 32
```

### 3️⃣ Initialiser la base de données

```bash
# Générer le client Prisma
pnpm db:generate

# Créer les tables
pnpm db:push

# Insérer les données de démo
pnpm db:seed
```

### 4️⃣ Lancer le serveur

```bash
pnpm dev
```

### 5️⃣ Accéder à l'application

Ouvrez votre navigateur :

- **Admin** : http://localhost:3000/admin
- **Site ACME** : http://localhost:3000/acme
- **Site Les Bois** : http://localhost:3000/lesbois

## 🎉 Vous êtes prêt !

Vous avez maintenant :
- ✅ 2 tenants de démo (ACME & Les Bois)
- ✅ Pages d'accueil avec des blocs
- ✅ Interface admin fonctionnelle
- ✅ Utilisateur de test : `admin@example.com`

## Prochaines étapes

### Créer votre premier tenant

1. Ouvrez Prisma Studio : `pnpm db:studio`
2. Ajoutez un nouveau `Tenant` dans la table
3. Créez une relation `UserTenant` avec votre utilisateur
4. Accédez à `/votre-slug`

### Créer une nouvelle page

1. Allez dans `/admin/pages`
2. Cliquez sur "Nouvelle page"
3. Remplissez le formulaire
4. Ajoutez des blocs
5. Publiez !

### Personnaliser le thème

Les thèmes sont stockés en JSON dans la table `Tenant` :

```json
{
  "colors": {
    "primary": "220 90% 56%",
    "secondary": "280 70% 60%",
    "neutral": "220 13% 46%",
    "accent": "38 92% 50%"
  },
  "fonts": {
    "heading": "Inter, sans-serif",
    "body": "Inter, sans-serif"
  },
  "radius": "0.5rem",
  "spacing": {
    "section": "6rem"
  }
}
```

Modifiez via Prisma Studio ou via l'API.

### Créer un nouveau bloc

1. Créez un dossier `modules/mon-bloc/`
2. Ajoutez `schema.ts`, `view.tsx`, `editor.tsx`
3. Enregistrez dans `modules/registry.ts`
4. Le bloc apparaîtra dans l'éditeur !

Exemple complet dans la documentation.

## 🐳 Déploiement avec Docker

```bash
# Build et lancement
docker-compose up -d

# Le site sera disponible sur http://localhost:3000
```

## ☁️ Déploiement sur Vercel

1. Push sur GitHub
2. Connectez le repo sur Vercel
3. Configurez les variables d'environnement
4. Deploy !

Plus d'infos dans le [README](./README.md).

## 🆘 Problèmes courants

### Erreur de connexion à la DB

Vérifiez que PostgreSQL est lancé et que `DATABASE_URL` est correcte.

```bash
# Tester la connexion
psql "postgresql://user:password@localhost:5432/whitelabel"
```

### Prisma Client non généré

```bash
pnpm db:generate
```

### Port 3000 déjà utilisé

Changez le port dans `.env` :

```env
PORT=3001
```

Et lancez avec :

```bash
PORT=3001 pnpm dev
```

## 📚 Documentation complète

Consultez le [README.md](./README.md) pour la documentation complète.

## 🤝 Besoin d'aide ?

- Ouvrez une [Issue](../../issues)
- Consultez les [Discussions](../../discussions)
- Lisez le [Guide de contribution](./CONTRIBUTING.md)

Bon build ! 🎨

