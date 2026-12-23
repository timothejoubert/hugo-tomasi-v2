import { describe, expect, it } from 'vitest'
import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import { defineComponent } from 'vue'

mockNuxtImport('usePrismicSettingsDocument', () => () => ({ data: ref({ data: { website_description: 'Site description' } }) }))

async function readMeta(document: object) {
    let meta: ReturnType<typeof usePrismicMeta> | undefined
    const Probe = defineComponent({
        setup() {
            meta = usePrismicMeta(document as never)
            return () => null
        },
    })
    await mountSuspended(Probe, { route: '/' })
    return meta!
}

const readDescription = async (document: object) => (await readMeta(document)).description.value

const page = (data: object) => ({ id: 'p', type: 'home_page', tags: [], lang: 'fr-fr', alternate_languages: [], data })

describe('usePrismicMeta description', () => {
    it('keeps the SEO description', async () => {
        expect(await readDescription(page({ meta_description: 'SEO' }))).toBe('SEO')
    })

    it('falls back to the site description on a page without one', async () => {
        expect(await readDescription(page({}))).toBe('Site description')
    })
})

describe('usePrismicMeta alternate links', () => {
    it('ignores a translation in a language the site does not serve', async () => {
        const document = { ...page({}), alternate_languages: [{ id: 'e', type: 'home_page', lang: 'en-gb' }] }
        const { alternateLinks } = await readMeta(document)

        expect(alternateLinks.value.map(({ locale }) => locale)).toEqual(['fr'])
    })
})
