# AGENTS.md

Portfolio de Hugo Tomasi, motion designer, monteur et réalisateur (Nuxt 4 +
Prismic). Projet personnel de Timothé. Ce fichier ne contient que ce qui est
propre au site, en complément des conventions de `../home/docs/`.

- Écrire du code : lire `../home/docs/front-conventions.md`,
  `nuxt-conventions.md` et `prismic-conventions.md` (même dossier). Le site
  est antérieur au starter : ses écarts connus sont dans `TODO.md`. Suivre la
  convention dans le code neuf.
- Déboguer Prismic, le rendu, un déploiement ou l'a11y : lire d'abord
  `../home/docs/learnings.md` ; y ajouter une entrée quand un correctif a
  coûté du temps.
- Toucher à l'interface : `docs/accessibility-audit.md` liste les défauts
  ouverts et les patterns à préserver. Y mettre à jour l'état d'un point corrigé.
- Un correctif ou une fonctionnalité réutilisable se reporte dans
  `prismic-nuxt-4-starter`.
- Cible Baseline : Widely available. Une fonctionnalité plus récente exige un
  repli ou une amélioration progressive.

## Branches et déploiement

- La branche de travail est `rewrite-nuxt4` (pas de `develop`). `main` et
  `legacy-nuxt3` contiennent l'ancien site Nuxt 3.
- Un push sur `rewrite-nuxt4` déploie https://hugo-tomasi.netlify.app.
- `hugotomasi.com` sert encore l'ancien WordPress : le domaine, chez le
  client, basculera une fois le contenu de la v2 rempli.
- Rendu hybride : Netlify lance `pnpm build` (`netlify.toml`), pas
  `pnpm generate`. Les pages sont prérendues par le crawler, mais `/preview`
  et `/slice-simulator` ont besoin de la Netlify Function que seul `build`
  produit.

## Vérifier un changement

`pnpm lint`, puis `pnpm build`, qui lit le vrai repository Prismic. Il n'y a
ni test ni script `typecheck`. `pnpm lint:js` échoue déjà sur des erreurs de
style antérieures (voir `TODO.md`) : ne corriger que les fichiers touchés, et
comparer le nombre d'erreurs avant et après.

`pnpm type-gen` lance `npx prismic gen types`, qu'un agent ne peut pas
exécuter sans `--task-id` et `--user-intent` : lancer
`npx prismic gen types --task-id … --user-intent …`, puis
`node scripts/sync-prismic-routes.js`.

## Architecture

- Repository Prismic : `hugo-tomasi-v2`.
- Les chemins viennent de `getRoutePath(name)` ou `prismicRouteByName`
  (`shared/prismic-schema.ts`), jamais écrits à la main. Le champ `routes` de
  `prismic.config.json` en est généré.
- `VPageWrapper` rassemble les médias de toutes les `MediaSlice` de la page et
  les passe aux slices par le `context` de `SliceZone` : la visionneuse
  navigue ainsi dans toute la page.
- `VPictureSource` ne rend rien, volontairement : `VImg` lit les props de ces
  enfants dans son slot pour construire les `<source>`.
- `/llms.txt` (`server/routes/`) et le sitemap partagent
  `shared/prismic-projects.ts`.
- Une seule locale active, `fr`, sans préfixe d'URL (`i18n/i18n.ts`).
  `nuxt.en.json` est vide.

## Scripts de migration

`media-migration:run`, `schema-migration:run` et
`project-content-migration:run` écrivent dans la release de migration du vrai
repository, avec `PRISMIC_WRITE_TOKEN`. Ne les lancer que sur demande
explicite. Les commandes `:backup` ne font que lire.

`old-site-hugotomasi/` (local, hors git) est la source du contenu migré et
contient le plan de redirections (`redirect-plan.md`) : ne pas le supprimer.

## Notes de version

- `typescript` est forcé en 5.9 par un override de `pnpm-workspace.yaml`, qui
  en documente la raison : le revoir à chaque mise à jour des dépendances.
