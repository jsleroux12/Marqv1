# Guide de contribution

Merci de votre intérêt pour contribuer à White Label Builder ! 🎉

## Comment contribuer

### Signaler un bug

1. Vérifier que le bug n'a pas déjà été signalé dans les [Issues](../../issues)
2. Créer une nouvelle issue avec :
   - Description claire du problème
   - Étapes pour reproduire
   - Comportement attendu vs observé
   - Version de Node, npm/pnpm, OS

### Proposer une fonctionnalité

1. Créer une issue avec le tag `enhancement`
2. Décrire la fonctionnalité et son utilité
3. Attendre les retours avant de commencer le développement

### Soumettre une Pull Request

1. Fork le projet
2. Créer une branche depuis `develop` :
   ```bash
   git checkout -b feature/ma-fonctionnalite
   ```

3. Faire vos modifications en suivant les conventions :
   - Code TypeScript strict (pas de `any`)
   - Composants React fonctionnels avec hooks
   - Server Components par défaut, Client Components quand nécessaire
   - Zod pour toute validation d'input/output
   - Tests pour les nouvelles fonctionnalités

4. Vérifier que tout passe :
   ```bash
   pnpm lint
   pnpm typecheck
   pnpm test
   pnpm build
   ```

5. Commit avec un message descriptif :
   ```bash
   git commit -m "feat: ajouter bloc Video YouTube"
   ```

6. Push et créer la Pull Request

## Conventions de code

### Style

- Utiliser Prettier (config incluse)
- 2 espaces pour l'indentation
- Imports ordonnés (React, Next, lib, components)
- Pas de points-virgules en TypeScript (sauf nécessaire)

### Nommage

- **Composants** : PascalCase (`Button.tsx`, `PageEditor.tsx`)
- **Fichiers utilitaires** : kebab-case (`get-tenant.ts`)
- **Variables/fonctions** : camelCase (`getUserTenant`, `isLoading`)
- **Constantes** : UPPER_SNAKE_CASE (`MAX_FILE_SIZE`)

### Structure d'un nouveau bloc

```
modules/
  mon-bloc/
    schema.ts       # Zod schema + type export
    view.tsx        # Composant de rendu public
    editor.tsx      # Formulaire d'édition (client component)
```

Puis enregistrer dans `modules/registry.ts`.

## Tests

- **Unitaires** : Tester les helpers et utils
- **Composants** : Testing Library pour les composants UI
- **E2E** : Playwright pour les flows critiques (auth, création page)

```bash
# Unitaires
pnpm test

# E2E
pnpm test:e2e
```

## Base de données

### Migrations

Toujours créer des migrations pour les changements de schéma :

```bash
pnpm db:migrate
```

Nommer clairement : `add_media_table`, `rename_slug_field`

### Seed

Mettre à jour `prisma/seed.ts` si vos changements affectent les données de démo.

## Documentation

- Commenter les fonctions complexes
- Mettre à jour le README si nécessaire
- Ajouter des exemples d'usage pour les nouvelles features

## Révision de code

Les PR seront reviewées selon :

- ✅ Qualité du code (lisibilité, maintenabilité)
- ✅ Tests passants
- ✅ Pas de régression
- ✅ Documentation à jour
- ✅ Respect des conventions

## Questions ?

N'hésitez pas à :
- Ouvrir une Discussion
- Poser vos questions dans les Issues
- Consulter la documentation

Merci ! 🙏

