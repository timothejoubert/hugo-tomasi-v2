import { SKIP_LINKS } from '~/constants/skip-links'
import { focusPageTitle } from '~/utils/a11y/focus-page-title'

/**
 * RGAA: after a client-side navigation to another page, focus moves to the page title.
 * The announcement itself comes from `NuxtRouteAnnouncer`, which reads the new document title
 * into a live region. App-wide behaviour: called once from the app root.
 *
 * Not applied to the initial load (the browser already handles it) nor to a change of
 * hash or query only (same page).
 */
export function useRouteTitleFocus() {
    if (import.meta.server) return

    const getTitle = () => document.querySelector(`#${SKIP_LINKS.main.elementId} h1`)

    const nuxtApp = useNuxtApp()
    const router = useRouter()
    let pending = false
    let leavingTitle: Element | null = null

    router.afterEach((to, from) => {
        pending = !nuxtApp.isHydrating && to.path !== from.path
        leavingTitle = getTitle()
    })

    // With the `out-in` page transition, `page:finish` fires while the old page is still leaving when the data
    // is already there, and after `page:transition:finish` when it isn't: act on the first one with the new title
    async function focusNewTitle() {
        await nextTick()
        if (!pending || getTitle() === leavingTitle) return

        pending = false
        leavingTitle = null
        focusPageTitle()
    }

    nuxtApp.hook('page:finish', focusNewTitle)
    nuxtApp.hook('page:transition:finish', focusNewTitle)
}
