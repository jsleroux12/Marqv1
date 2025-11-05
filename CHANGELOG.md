# Changelog

Toutes les modifications notables de ce projet seront documentées dans ce fichier.

Le format est basé sur [Keep a Changelog](https://keepachangelog.com/fr/1.0.0/),
et ce projet adhère à [Semantic Versioning](https://semver.org/lang/fr/).

## [0.1.0] - 2024-01-XX

### Ajouté

- 🎉 Version initiale du White Label Builder
- ✨ Système multi-tenant avec isolation des données
- 🎨 Système de thèmes personnalisables par tenant
- 🧩 10 blocs modulaires : Hero, Rich Text, Image, Gallery, Features, Testimonials, CTA, Pricing, FAQ, Contact Form
- ✏️ Éditeur de pages avec CRUD complet
- 🔐 Authentification via NextAuth (Email + GitHub)
- 🗃️ Base de données Prisma + PostgreSQL
- 📱 Interface admin responsive
- 🌍 Support multi-langues (structure)
- 🚀 Configuration Vercel et Docker
- 🧪 Tests unitaires (Vitest) et E2E (Playwright)
- 📚 Documentation complète

### Sécurité

- Validation Zod sur tous les inputs
- Scoping strict des données par tenant
- Protection CSRF via NextAuth
- Variables d'environnement typées

## [Non publié]

### À venir

- [ ] Upload de médias via UploadThing
- [ ] Drag & drop pour réordonner les blocs
- [ ] Preview de pages non publiées
- [ ] Versioning des pages
- [ ] Import/export de pages (JSON)
- [ ] Système de plugins
- [ ] Adaptateur CMS externe (Sanity)
- [ ] Génération de sitemap par tenant
- [ ] Support des favicons personnalisés
- [ ] Éditeur WYSIWYG (TipTap) pour rich-text

---

[0.1.0]: https://github.com/votre-repo/releases/tag/v0.1.0

