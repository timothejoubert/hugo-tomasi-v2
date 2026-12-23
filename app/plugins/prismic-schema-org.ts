import { isFilled } from '@prismicio/client'
import { getFilledLinkToWeb } from '~/utils/prismic/filled'

/**
 * Sets up the global schema.org identity graph (Person/Publisher + WebSite) from the `settings`
 * singleton, once per app load — kept out of `app.vue` (a layout/template concern) so a future
 * project duplicated from this base inherits SEO/schema.org identity wiring for free, with
 * nothing to remember to call manually. Only ever needed here, so inlined rather than split into
 * composables with a single call site.
 */
export default defineNuxtPlugin(async () => {
    const { data } = await usePrismicSettingsDocument()
    const setting = computed(() => data.value?.data)
    // Same fallback `use-page-meta.ts` uses for the <title>/og:site_name — nuxt-schema-org has no
    // built-in fallback of its own for WebSite.name (unlike `url`, which it infers from the site
    // config host), so without this the WebSite node would be published with no name at all.
    const { public: { site } } = useRuntimeConfig()

    useSchemaOrg([
        definePerson({
            name: setting.value?.publisher_name || undefined,
            description: setting.value?.publisher_description || undefined,
            jobTitle: 'Motion designer et réalisateur 3D',
            address: { '@type': 'PostalAddress', 'addressLocality': 'Lyon', 'addressCountry': 'FR' },
            knowsAbout: ['Motion design', 'Animation 3D', 'Mapping vidéo', 'VJing', 'Montage vidéo', 'Étalonnage'],
            url: getFilledLinkToWeb(setting.value?.publisher_url)?.url,
            email: setting.value?.publisher_email || undefined,
            sameAs: setting.value?.publisher_socials
                ?.map(({ link }) => getFilledLinkToWeb(link)?.url)
                .filter((url): url is string => !!url),
        }),
        defineWebSite({
            name: site.name || undefined,
            description: setting.value?.website_description || undefined,
            image: isFilled.image(setting.value?.website_logo) ? setting.value.website_logo.url : undefined,
            // Who made the site, not its content. Same `@id` as the Person node of that portfolio
            creator: {
                '@type': 'Person',
                '@id': 'https://timothejoubert.netlify.app/#identity',
                'name': 'Timothé Joubert',
                'jobTitle': 'Développeur front-end',
                'url': 'https://timothejoubert.netlify.app/',
            },
        }),
    ])
})
