import { describe, expect, it } from 'vitest'
import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import { defineComponent } from 'vue'

mockNuxtImport('usePrismicSettingsDocument', () => () => ({ data: ref({ data: { website_description: 'Site description' } }) }))

async function readDescription(document: object) {
    let meta: ReturnType<typeof usePrismicMeta> | undefined
    const Probe = defineComponent({
        setup() {
            meta = usePrismicMeta(document as never)
            return () => null
        },
    })
    await mountSuspended(Probe, { route: '/' })
    return meta!.description.value
}

const page = (data: object) => ({ id: 'p', type: 'home_page', tags: [], lang: 'fr-fr', alternate_languages: [], data })

describe('usePrismicMeta description', () => {
    it('keeps the SEO description', async () => {
        expect(await readDescription(page({ meta_description: 'SEO' }))).toBe('SEO')
    })

    it('falls back to the site description on a page without one', async () => {
        expect(await readDescription(page({}))).toBe('Site description')
    })
})
