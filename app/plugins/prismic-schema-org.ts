import { isFilled } from '@prismicio/client'
import { getFilledLinkToWeb } from '~/utils/prismic/filled'
import { getSchemaOrgIdentityId } from '~/utils/schema-org'
import { ensureProtocol } from '~/utils/url'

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
    const creatorUrl = getFilledLinkToWeb(setting.value?.creator_link)?.url

    useSchemaOrg([
        definePerson({
            name: setting.value?.publisher_name || undefined,
            description: setting.value?.publisher_description || undefined,
            jobTitle: setting.value?.publisher_job_title || undefined,
            image: isFilled.image(setting.value?.publisher_image) ? setting.value.publisher_image.url : undefined,
            address: setting.value?.publisher_city
                ? {
                    '@type': 'PostalAddress',
                    'addressLocality': setting.value.publisher_city,
                    'addressCountry': setting.value.publisher_country || undefined,
                }
                : undefined,
            knowsAbout: setting.value?.publisher_skills?.map(({ name }) => name).filter((name): name is string => !!name),
            url: ensureProtocol(site.url),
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
            creator: setting.value?.creator_name
                ? {
                    '@type': 'Person',
                    '@id': creatorUrl ? getSchemaOrgIdentityId(creatorUrl) : undefined,
                    'name': setting.value.creator_name,
                    'jobTitle': setting.value.creator_job_title || undefined,
                    'url': creatorUrl,
                }
                : undefined,
        }),
    ])
})
