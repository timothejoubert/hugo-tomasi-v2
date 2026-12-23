import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { flushPromises } from '@vue/test-utils'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { defineComponent } from 'vue'

/** The page on screen: its `main` is replaced when it changes, as `NuxtPage` does. */
const page = ref('old')

const Harness = defineComponent({
    setup() {
        useRouteTitleFocus()
        return () => h('main', { id: 'main-content', key: page.value }, h('h1', page.value))
    },
})

async function callHook(name: 'page:finish' | 'page:transition:finish') {
    await useNuxtApp().callHook(name)
    await flushPromises()
}

async function showPage(name: string) {
    page.value = name
    await flushPromises()
}

describe('useRouteTitleFocus', () => {
    beforeEach(async () => {
        page.value = 'old'
        await mountSuspended(Harness, { attachTo: document.body })
        const router = useRouter()
        router.addRoute({ path: '/test-page', component: { render: () => null } })
        await router.push('/')
        await router.push('/test-page')
    })

    afterEach(() => {
        document.body.innerHTML = ''
    })

    it('waits for the end of the transition when the page finishes loading before it', async () => {
        await callHook('page:finish')
        expect(document.activeElement?.tagName).not.toBe('H1')

        await showPage('new')
        await callHook('page:transition:finish')
        expect(document.activeElement?.textContent).toBe('new')
    })

    it('waits for the page when the transition ends before it is loaded', async () => {
        await callHook('page:transition:finish')
        expect(document.activeElement?.tagName).not.toBe('H1')

        await showPage('new')
        await callHook('page:finish')
        expect(document.activeElement?.textContent).toBe('new')
    })

    it('leaves focus alone when only the hash changes', async () => {
        await showPage('new')
        await callHook('page:finish')
        ;(document.activeElement as HTMLElement | null)?.blur()
        await useRouter().push('/test-page#top')
        await callHook('page:finish')

        expect(document.activeElement?.tagName).not.toBe('H1')
    })
})
