import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { VPrismicLink } from '#components'

describe('VPrismicLink', () => {
    it('tells assistive technologies that a link opens a new window', async () => {
        const wrapper = await mountSuspended(VPrismicLink, { props: { to: 'https://example.com', label: 'Example' } })

        expect(wrapper.find('a').text()).toBe('Example (nouvelle fenêtre)')
    })

    it('adds nothing to an internal link', async () => {
        const wrapper = await mountSuspended(VPrismicLink, { props: { to: '/a-propos', label: 'À propos' } })

        expect(wrapper.find('a').text()).toBe('À propos')
    })
})
