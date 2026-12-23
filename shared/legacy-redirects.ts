import { getRoutePath, prismicDocumentType } from './prismic-schema'

/** Slugs of the projects on the old WordPress site, served at `/<slug>/`, when they are also their Prismic uid. */
const LEGACY_PROJECT_SLUGS = [
    'al-wasl-opera',
    'aya-universe',
    'hekipia-karavan',
    'nobel-lights-week',
    'nu-glass',
    'publicite-biin',
    'publicite-fasteesh',
    'publicite-ventre-propriete',
    'publicite-web-mingat',
    'puma-store-shanghai',
    'roche-dialog-3d',
    'salomon-nordic',
    'salomon-sonic',
    'sanofi-connect-us',
    'sanofi-talent',
    'teaser-electrochoc',
    'tiffany-co-immersive-space',
    'vjing-louvre-abu-dhabi',
    'voeux-en-video',
]

/** Slugs that differ from the Prismic uid. */
const RENAMED_PROJECT_SLUGS: Record<string, string> = {
    'campagne-digitale-institut-pour-les-savoir-faire-francais': 'savoir-faire-francais',
}

/** `routeRules` sending the URLs of the old WordPress site to their new page. A uid changed in Prismic must be changed here too. */
export function getLegacyRedirects() {
    const projects = { ...Object.fromEntries(LEGACY_PROJECT_SLUGS.map(slug => [slug, slug])), ...RENAMED_PROJECT_SLUGS }
    const listing = getRoutePath(prismicDocumentType.PROJECT_LISTING)

    const targets: Record<string, string> = {
        ...Object.fromEntries(Object.entries(projects).map(([slug, uid]) => [`/${slug}`, getRoutePath(prismicDocumentType.PROJECT, { uid })])),
        // The new site has no archive by category or tag
        '/category/**': listing,
        '/tag/**': listing,
    }

    return Object.fromEntries(Object.entries(targets).map(([from, to]) => [from, { redirect: { to, statusCode: 301 as const } }]))
}
