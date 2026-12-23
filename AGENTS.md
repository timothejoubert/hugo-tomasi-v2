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

- La branche de travail est `main` (pas de `develop`). `legacy-nuxt3` garde
  l'ancien site Nuxt 3.
- Un push sur `main` déploie https://hugo-tomasi.netlify.app.
- `hugotomasi.com` sert encore l'ancien WordPress : le domaine, chez le
  client, basculera une fois le contenu de la v2 rempli.
- Site statique : Netlify lance `pnpm generate` (`netlify.toml`), sans
  Netlify Function. Un contenu publié n'apparaît qu'après un build, lancé par
  un webhook Prismic.
- `/preview` et `/slice-simulator` sont des pages statiques qui travaillent
  dans le navigateur. Tester un changement de preview sur `pnpm generate`
  servi en local, pas seulement avec `pnpm dev`.

## Vérifier un changement

`pnpm lint`, `pnpm typecheck` et `pnpm test` passent sans erreur, puis
`pnpm generate`, qui lit le vrai repository Prismic.

Une vidéo YouTube qui refuse de jouer (erreur 150) sur `127.0.0.1` n'est pas
forcément cassée : le showreel de l'accueil n'y démarre pas, mais joue depuis
un nom de domaine.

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
- Médias (`VPrismicMedia`, `VPrismicImage`, `VPrismicVideo`) : lire
  `docs/media-components.md`, copie de la doc du starter, avant d'y toucher.
  Propre à ce site : `play()` / `pause()` exposés pour `VMediaViewer`, et la
  vidéo d'arrière-plan recadrée façon `object-fit: cover`.
- `VMarquee` utilise le moteur de boucle du starter (`useInfiniteLoop`), qui
  ignore ici la molette verticale pour ne pas bloquer le défilement de la page.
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

- `typescript` est forcé en 6.0 par un override de `pnpm-workspace.yaml`, qui
  en documente la raison : le revoir à chaque mise à jour des dépendances.
- Les paquets `@videojs/*` sont épinglés à la même version exacte : les monter
  ensemble, puis vérifier un projet, la visionneuse et la vidéo d'accueil.
