# 📂 Structure du projet White Label Builder

Ce document liste tous les fichiers et dossiers du projet avec leurs rôles.

## 🎯 Vue d'ensemble

Le projet est organisé selon les conventions Next.js 14 (App Router) avec une architecture modulaire et scalable.

## 📁 Arborescence complète

```
white-label-builder/
│
├── 📱 app/                              # Application Next.js
│   ├── (site)/[tenant]/                # Pages publiques multi-tenant
│   │   ├── [...slug]/page.tsx          # Pages dynamiques par slug
│   │   ├── page.tsx                    # Page d'accueil du tenant
│   │   └── layout.tsx                  # Layout avec ThemeProvider
│   │
│   ├── admin/                          # Interface d'administration
│   │   ├── pages/                      # Gestion des pages
│   │   │   ├── [id]/page.tsx           # Éditeur de page
│   │   │   ├── new/page.tsx            # Création de page
│   │   │   └── page.tsx                # Liste des pages
│   │   ├── settings/page.tsx           # Paramètres du tenant
│   │   ├── actions.ts                  # Server Actions (CRUD)
│   │   ├── layout.tsx                  # Layout admin avec sidebar
│   │   └── page.tsx                    # Dashboard admin
│   │
│   ├── api/auth/[...nextauth]/         # Routes NextAuth
│   │   └── route.ts
│   │
│   ├── layout.tsx                      # Root layout
│   └── page.tsx                        # Page racine (redirect)
│
├── 🧩 components/                       # Composants réutilisables
│   ├── ui/                             # Composants shadcn/ui
│   │   ├── accordion.tsx
│   │   ├── badge.tsx
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── checkbox.tsx
│   │   ├── dialog.tsx
│   │   ├── input.tsx
│   │   ├── label.tsx
│   │   ├── select.tsx
│   │   ├── tabs.tsx
│   │   └── textarea.tsx
│   │
│   ├── admin/
│   │   └── page-editor.tsx             # Éditeur de page complexe
│   │
│   ├── block-renderer.tsx              # Rendu des blocs publics
│   └── theme-provider.tsx              # Provider de thème par tenant
│
├── 📚 lib/                              # Librairies et utilitaires
│   ├── __tests__/
│   │   └── utils.test.ts               # Tests unitaires
│   │
│   ├── auth.ts                         # Configuration NextAuth
│   ├── db.ts                           # Client Prisma
│   ├── env.ts                          # Validation env (Zod)
│   ├── pages.ts                        # Helpers CRUD pages
│   ├── rbac.ts                         # Gestion des rôles/permissions
│   ├── tenant.ts                       # Helpers multi-tenant
│   ├── theme.ts                        # Système de thèmes
│   └── utils.ts                        # Utilitaires généraux
│
├── 🧱 modules/                          # Blocs modulaires
│   ├── hero/
│   │   ├── schema.ts                   # Zod schema + types
│   │   ├── view.tsx                    # Rendu public
│   │   └── editor.tsx                  # Éditeur admin
│   │
│   ├── rich-text/
│   ├── image/
│   ├── gallery/
│   ├── features/
│   ├── testimonials/
│   ├── cta/
│   ├── pricing/
│   ├── faq/
│   ├── contact-form/
│   │
│   └── registry.ts                     # Registry des blocs
│
├── 🗄️ prisma/                          # Base de données
│   ├── schema.prisma                   # Schéma de la DB
│   └── seed.ts                         # Données de démo
│
├── 🎨 styles/
│   └── globals.css                     # Styles globaux + Tailwind
│
├── 🧪 test/
│   └── setup.ts                        # Configuration tests unitaires
│
├── 🎭 e2e/                             # Tests End-to-End
│   ├── admin.spec.ts
│   └── homepage.spec.ts
│
├── 🔧 types/
│   └── next-auth.d.ts                  # Types NextAuth custom
│
├── ⚙️ Configuration files
│   ├── .env.example                    # Template variables d'env
│   ├── .env.local                      # Template local
│   ├── .eslintrc.json                  # Config ESLint
│   ├── .gitignore                      # Fichiers ignorés par Git
│   ├── .dockerignore                   # Fichiers ignorés par Docker
│   ├── .prettierrc                     # Config Prettier
│   │
│   ├── next.config.mjs                 # Config Next.js
│   ├── tailwind.config.ts              # Config Tailwind
│   ├── postcss.config.js               # Config PostCSS
│   ├── tsconfig.json                   # Config TypeScript
│   ├── vitest.config.ts                # Config Vitest
│   ├── playwright.config.ts            # Config Playwright
│   │
│   ├── package.json                    # Dépendances npm
│   ├── Dockerfile                      # Image Docker
│   ├── docker-compose.yml              # Stack Docker complète
│   └── vercel.json                     # Config Vercel
│
├── 🤖 .github/workflows/
│   └── ci.yml                          # CI/CD GitHub Actions
│
├── 💻 .vscode/
│   ├── settings.json                   # Config VS Code
│   └── extensions.json                 # Extensions recommandées
│
└── 📖 Documentation
    ├── README.md                       # Documentation principale
    ├── QUICKSTART.md                   # Guide de démarrage rapide
    ├── CONTRIBUTING.md                 # Guide de contribution
    ├── CHANGELOG.md                    # Journal des modifications
    ├── LICENSE                         # Licence MIT
    └── PROJECT_STRUCTURE.md            # Ce fichier

```

## 🔑 Fichiers clés

### Configuration principale

| Fichier | Rôle |
|---------|------|
| `next.config.mjs` | Configuration Next.js (images, expérimentales) |
| `prisma/schema.prisma` | Schéma de la base de données |
| `middleware.ts` | Détection du tenant par host/slug |
| `lib/env.ts` | Validation typée des variables d'environnement |

### Authentification & Sécurité

| Fichier | Rôle |
|---------|------|
| `lib/auth.ts` | Configuration NextAuth (providers, callbacks) |
| `lib/rbac.ts` | Système de permissions par rôle |
| `app/api/auth/[...nextauth]/route.ts` | Routes d'authentification |

### Multi-tenant

| Fichier | Rôle |
|---------|------|
| `lib/tenant.ts` | Helpers pour récupérer/gérer les tenants |
| `middleware.ts` | Injection du `tenantId` dans les cookies |
| `lib/theme.ts` | Merge et génération des tokens de thème |
| `components/theme-provider.tsx` | Application du thème au niveau React |

### Système de blocs

| Fichier | Rôle |
|---------|------|
| `modules/registry.ts` | Registry central de tous les blocs |
| `modules/*/schema.ts` | Validation Zod du payload |
| `modules/*/view.tsx` | Rendu public du bloc |
| `modules/*/editor.tsx` | Interface d'édition (admin) |
| `components/block-renderer.tsx` | Renderer universel côté public |

### Interface Admin

| Fichier | Rôle |
|---------|------|
| `app/admin/layout.tsx` | Layout avec sidebar navigation |
| `app/admin/actions.ts` | Server Actions pour CRUD |
| `components/admin/page-editor.tsx` | Éditeur de page complet |
| `app/admin/pages/[id]/page.tsx` | Page d'édition individuelle |

### Tests

| Fichier | Rôle |
|---------|------|
| `vitest.config.ts` | Config tests unitaires |
| `test/setup.ts` | Setup global (mocks Next.js) |
| `lib/__tests__/*.test.ts` | Tests unitaires |
| `playwright.config.ts` | Config tests E2E |
| `e2e/*.spec.ts` | Tests E2E |

### Déploiement

| Fichier | Rôle |
|---------|------|
| `Dockerfile` | Image Docker de production |
| `docker-compose.yml` | Stack complète (app + PostgreSQL) |
| `vercel.json` | Configuration Vercel |
| `.github/workflows/ci.yml` | Pipeline CI/CD |

## 📊 Statistiques

- **Total fichiers TypeScript/React** : ~80+
- **Composants UI** : 12 (shadcn/ui)
- **Blocs modulaires** : 10
- **Pages admin** : 5
- **Tests** : Unitaires + E2E configurés
- **Lignes de code** : ~5000+

## 🚀 Points d'entrée

### Pour le développement

1. **Démarrer** : `pnpm dev` → `app/page.tsx`
2. **Admin** : `/admin` → `app/admin/page.tsx`
3. **Site tenant** : `/[tenant]` → `app/(site)/[tenant]/page.tsx`

### Pour ajouter des fonctionnalités

- **Nouveau bloc** : Créer dans `modules/mon-bloc/` + registry
- **Nouvelle page admin** : Ajouter dans `app/admin/ma-page/`
- **Nouvelle API** : Ajouter dans `app/api/mon-endpoint/`
- **Nouveau helper** : Ajouter dans `lib/mon-helper.ts`

## 🔗 Dépendances principales

Voir `package.json` pour la liste complète. Principales :

- **Next.js 14** : Framework React
- **Prisma** : ORM base de données
- **NextAuth** : Authentification
- **Zod** : Validation de schémas
- **Tailwind CSS** : Framework CSS
- **shadcn/ui** : Composants UI
- **Radix UI** : Primitives UI accessibles
- **Framer Motion** : Animations

## 📝 Notes

- Tous les composants suivent la convention **PascalCase**
- Les helpers suivent la convention **camelCase**
- Les fichiers de config utilisent les extensions appropriées (.js, .ts, .mjs)
- La structure est modulaire et facilement extensible

---

📚 Pour plus d'informations, consultez le [README.md](./README.md)

