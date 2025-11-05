# 🎨 White Label Builder

> Site builder modulaire « marque blanche » en TypeScript, Next.js et Prisma

Un système complet pour créer rapidement des sites multi-tenant, thématisables et modulaires avec un éditeur de pages par blocs (type Gutenberg).

## ✨ Fonctionnalités

- 🏢 **Multi-tenant** : Un code, plusieurs sites/clients/domaines
- 🎨 **Système de thèmes** : Tokens de design personnalisables par tenant
- 🧩 **10 blocs modulaires** : Hero, Rich Text, Gallery, Features, Testimonials, CTA, Pricing, FAQ, Contact Form, Image
- ✏️ **Éditeur de pages** : CRUD complet avec réorganisation des blocs
- 🔐 **Authentification** : NextAuth avec Email Magic Link + OAuth GitHub
- 🗃️ **Base de données** : Prisma + PostgreSQL avec isolation par tenant
- 🚀 **Prêt pour production** : Vercel, Docker, CI/CD GitHub Actions
- 🌍 **Internationalisation** : Support multi-langues (FR/EN/ES)
- ♿ **Accessibilité** : Composants shadcn/ui avec Radix UI

## 🛠️ Stack technique

- **Framework** : Next.js 14+ (App Router)
- **Language** : TypeScript (strict mode)
- **Base de données** : PostgreSQL + Prisma ORM
- **Auth** : NextAuth.js
- **UI** : Tailwind CSS + shadcn/ui + Framer Motion
- **Formulaires** : React Hook Form + Zod
- **Validation** : Zod (schémas typés)
- **Linting** : ESLint + Prettier
- **Tests** : Vitest + Testing Library + Playwright

## 🚀 Démarrage rapide

### Prérequis

- Node.js 18+ 
- PostgreSQL (local ou Supabase/Neon)
- pnpm (recommandé) ou npm

### Installation

```bash
# 1. Cloner le repo
git clone <url-du-repo>
cd white-label-builder

# 2. Installer les dépendances
pnpm install

# 3. Créer le fichier .env
cp .env.example .env

# 4. Configurer la base de données dans .env
# DATABASE_URL="postgresql://user:password@localhost:5432/whitelabel"

# 5. Pousser le schéma Prisma
pnpm db:push

# 6. Générer les types Prisma
pnpm db:generate

# 7. Seeder les données de démo (ACME & Les Bois)
pnpm db:seed

# 8. Lancer le serveur de développement
pnpm dev
```

Le site sera accessible sur [http://localhost:3000](http://localhost:3000)

### Comptes de démo

Après le seed, vous aurez :

**Tenants** :
- ACME Corp : `localhost:3000/acme`
- Les Bois : `localhost:3000/lesbois`

**Utilisateur admin** :
- Email : `admin@example.com`
- Accès admin : `/admin`

## 📁 Structure du projet

```
white-label-builder/
├── app/
│   ├── (site)/[tenant]/        # Pages publiques par tenant
│   ├── admin/                  # Interface d'administration
│   ├── api/auth/               # NextAuth routes
│   └── layout.tsx
├── components/
│   ├── ui/                     # Composants shadcn/ui
│   ├── admin/                  # Composants admin
│   ├── block-renderer.tsx
│   └── theme-provider.tsx
├── lib/
│   ├── auth.ts                 # Configuration NextAuth
│   ├── db.ts                   # Client Prisma
│   ├── tenant.ts               # Helpers multi-tenant
│   ├── pages.ts                # CRUD pages
│   ├── rbac.ts                 # Gestion des rôles
│   ├── theme.ts                # Système de thèmes
│   └── utils.ts
├── modules/                    # Blocs éditoriaux
│   ├── hero/
│   │   ├── schema.ts           # Zod schema
│   │   ├── view.tsx            # Rendu public
│   │   └── editor.tsx          # Éditeur admin
│   ├── rich-text/
│   ├── gallery/
│   └── registry.ts             # Registry des blocs
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
├── styles/
│   └── globals.css
├── .github/workflows/
│   └── ci.yml                  # CI/CD GitHub Actions
├── package.json
├── tsconfig.json
└── next.config.mjs
```

## 🧩 Système de blocs

Chaque bloc est composé de 3 fichiers :

### 1. Schema (Zod)

```typescript
// modules/hero/schema.ts
import { z } from "zod";

export const heroSchema = z.object({
  heading: z.string(),
  subheading: z.string().optional(),
  cta: z.object({
    text: z.string(),
    href: z.string(),
  }).optional(),
});
```

### 2. View (Rendu public)

```typescript
// modules/hero/view.tsx
import { HeroData } from "./schema";

export function HeroView({ data }: { data: unknown }) {
  const hero = data as HeroData;
  return (
    <section>
      <h1>{hero.heading}</h1>
      {hero.subheading && <p>{hero.subheading}</p>}
    </section>
  );
}
```

### 3. Editor (Interface admin)

```typescript
// modules/hero/editor.tsx
"use client";

export function HeroEditor({ data, onChange }) {
  // Formulaire d'édition
}
```

### Enregistrer un nouveau bloc

Dans `modules/registry.ts` :

```typescript
export const blockRegistry: BlockDefinition[] = [
  // ... autres blocs
  {
    type: "mon-bloc",
    label: "Mon Bloc",
    description: "Description du bloc",
    icon: "star",
    View: MonBlocView,
    Editor: MonBlocEditor,
    schema: monBlocSchema,
    defaultData: { ... },
  },
];
```

## 🎨 Système de thèmes

Chaque tenant possède son propre thème (couleurs, typos, radius, spacing).

### Tokens par défaut

```typescript
{
  colors: {
    primary: "220 90% 56%",
    secondary: "280 70% 60%",
    neutral: "220 13% 46%",
    accent: "38 92% 50%",
  },
  fonts: {
    heading: "Inter, sans-serif",
    body: "Inter, sans-serif",
  },
  radius: "0.5rem",
  spacing: {
    section: "6rem",
  },
}
```

### Personnaliser un tenant

Les thèmes sont stockés en JSON dans la table `Tenant` :

```typescript
await prisma.tenant.update({
  where: { slug: "acme" },
  data: {
    theme: {
      colors: {
        primary: "142 71% 45%", // Vert
        // ...
      },
    },
  },
});
```

## 🔐 Authentification & Rôles

### Rôles disponibles

- **OWNER** : Accès total (supprimer tenant, gérer users)
- **ADMIN** : Gérer contenu + publier + paramètres
- **EDITOR** : Créer/éditer contenu
- **VIEWER** : Lecture seule

### Protéger une route

```typescript
import { hasPermission } from "@/lib/rbac";
import { getUserRoleForTenant } from "@/lib/tenant";

const role = await getUserRoleForTenant(userId, tenantId);
if (!hasPermission(role, "page:publish")) {
  throw new Error("Permission denied");
}
```

## 🗄️ Base de données

### Modèles principaux

- **Tenant** : Informations du client (slug, domain, theme)
- **User** : Utilisateurs (email, name)
- **UserTenant** : Liaison many-to-many User ↔ Tenant avec rôle
- **Page** : Pages du site (slug, title, status)
- **Block** : Blocs d'une page (type, data, order)
- **Media** : Fichiers uploadés

### Isolation des données

Toutes les requêtes sont scopées par `tenantId` :

```typescript
const pages = await db.page.findMany({
  where: { tenantId },
});
```

## 🚀 Déploiement

### Vercel (recommandé)

1. Créer un projet sur [Vercel](https://vercel.com)
2. Connecter le repo GitHub
3. Configurer les variables d'environnement :

```env
DATABASE_URL=postgresql://...
NEXTAUTH_SECRET=...
NEXTAUTH_URL=https://votre-domaine.com
NEXT_PUBLIC_APP_URL=https://votre-domaine.com
```

4. Deploy !

### Domaines custom par tenant

1. Ajouter le domaine dans `Tenant.domain`
2. Configurer le DNS :
   - Type : `A` ou `CNAME`
   - Valeur : IP/domaine Vercel
3. Le middleware détectera automatiquement le tenant

## 📜 Scripts disponibles

```bash
# Développement
pnpm dev              # Lancer le serveur de dev
pnpm build            # Build production
pnpm start            # Lancer le build
pnpm lint             # Linter
pnpm typecheck        # Vérifier les types
pnpm format           # Formatter avec Prettier

# Base de données
pnpm db:generate      # Générer le client Prisma
pnpm db:push          # Pousser le schéma (dev)
pnpm db:migrate       # Créer une migration
pnpm db:seed          # Seeder les données
pnpm db:studio        # Ouvrir Prisma Studio

# Tests
pnpm test             # Tests unitaires (Vitest)
pnpm test:e2e         # Tests E2E (Playwright)
```

## 🧪 Tests

```bash
# Tests unitaires
pnpm test

# Tests E2E
pnpm test:e2e

# Coverage
pnpm test -- --coverage
```

## 🔌 Plugins (extension future)

Interface pour créer des plugins :

```typescript
export interface Plugin {
  name: string;
  onTenantInit?(tenantId: string): Promise<void>;
  pageActions?: {
    beforePublish?(pageId: string): Promise<void>;
  };
  routes?: {
    path: string;
    handler: NextRequestHandler;
  }[];
}
```

Exemples de plugins à créer :
- Analytics (Plausible, Google Analytics)
- Formulaires (Resend Email)
- Paiements (Stripe)
- SEO (Sitemap, Robots.txt)

## 📝 Variables d'environnement

Créer un fichier `.env` à la racine :

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/whitelabel"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="votre-secret-super-securise"

# Email (optionnel)
EMAIL_SERVER="smtp://user:password@smtp.example.com:587"
EMAIL_FROM="noreply@yourdomain.com"

# OAuth GitHub (optionnel)
GITHUB_CLIENT_ID=""
GITHUB_CLIENT_SECRET=""

# UploadThing (optionnel)
UPLOADTHING_SECRET=""
UPLOADTHING_APP_ID=""

# Stripe (optionnel)
STRIPE_SECRET_KEY=""
STRIPE_WEBHOOK_SECRET=""
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=""

# App
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

## 🤝 Contribution

Les contributions sont les bienvenues ! Merci de :

1. Fork le projet
2. Créer une branche (`git checkout -b feature/amazing-feature`)
3. Commit vos changements (`git commit -m 'Add amazing feature'`)
4. Push vers la branche (`git push origin feature/amazing-feature`)
5. Ouvrir une Pull Request

## 📄 Licence

MIT

## 🙏 Remerciements

- [Next.js](https://nextjs.org/)
- [Prisma](https://www.prisma.io/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Radix UI](https://www.radix-ui.com/)
- [Tailwind CSS](https://tailwindcss.com/)

---

**Développé avec ❤️ par l'équipe White Label Builder**

