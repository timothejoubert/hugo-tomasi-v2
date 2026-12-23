# Hugo Tomasi

Portfolio de Hugo Tomasi, motion designer, monteur et réalisateur. Nuxt 4 +
[Prismic](https://prismic.io), hébergé sur Netlify. Gestionnaire de paquets :
**pnpm**. Version de Node : `.nvmrc`.

## Setup

```bash
cp .env.sample .env
pnpm install
pnpm dev
```

## Variables d'environnement

`.env.sample` est le modèle versionné. `.env` (local) et `.env.netlify`
(valeurs de production) sont ignorés par git.

| Variable | Rôle |
| --- | --- |
| `NUXT_PUBLIC_SITE_NAME` | Nom du site (SEO, schema.org) |
| `NUXT_PUBLIC_SITE_URL` | URL canonique |
| `NUXT_PUBLIC_SITE_ENV` | `production` active l'indexation et le sitemap |
| `NUXT_PUBLIC_ANALYTICS_CLOUDFLARE_TOKEN` | Optionnel : sans lui, le script Cloudflare Web Analytics n'est pas injecté |
| `PRISMIC_ACCESS_TOKEN` | Optionnel : lecture par les scripts si le repository Prismic est privé |
| `PRISMIC_WRITE_TOKEN` | Scripts de migration uniquement |

## Commandes

Scripts : `package.json`. Les moins évidents :

- `pnpm build` produit le site dans `dist/` ; c'est la commande de Netlify,
  pas `pnpm generate` (raison dans `AGENTS.md`).
- `pnpm type-gen` régénère `prismicio-types.d.ts` et les routes de
  `prismic.config.json`.
- `pnpm prismic:backup` copie tous les documents Prismic dans
  `backup/prismic/<date>/`, ignoré par git.

La collection `bruno/` contient des requêtes prêtes à l'emploi sur l'API Prismic.

## Documentation

- Détails pour reprendre le projet (et pour les agents) : `AGENTS.md`.
- Accessibilité : `docs/accessibility-audit.md`.
- Reste à faire : `TODO.md`.
- Conventions (front, Nuxt, Prismic) : repo `home`, `docs/`.
