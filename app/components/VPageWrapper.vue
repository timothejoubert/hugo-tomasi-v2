<script lang="ts" setup>
import type { NuxtError } from '#app'
import type { Content, SliceZone } from '@prismicio/client'
import { SKIP_LINKS } from '~/constants/skip-links'
import type { PrismicMetaOptions } from '~/composables/use-prismic-meta'
import { components } from '~/slices'
import { resolveMediaField } from '~/slices/MediaSlice/resolve-media-field'
import type { ReachableDocument } from '~/types/api'

/**
 * Wraps the content of a page: the `main` landmark, its slices, and what a page does with the result of
 * `useFetchPage` (`page`): its error (page error by default, a status only when `fatal` is off) and its meta.
 * Without a `page` (error page), no meta is set.
 */
const props = withDefaults(defineProps<{
    page?: {
        document?: ReachableDocument | null
        error?: NuxtError | null
    }
    /** Throw the error to the error page. When off, the page renders empty with the error status. */
    fatal?: boolean
    meta?: PrismicMetaOptions
}>(), {
    fatal: true,
})

const error = props.page?.error

if (error) {
    if (props.fatal) {
        throw showError(error)
    }
    setResponseStatus(error.statusCode ?? 404)
}

if (props.page) {
    // Getter: the meta follows the document if the wrapper is reused for another one
    usePrismicMeta(() => props.page?.document, props.meta)
    usePage({ document: props.page.document })
}

const slices = computed(() => (props.page?.document?.data.slices ?? []) as SliceZone<Content.AboutPageDocumentDataSlicesSlice | Content.HomePageDocumentDataSlicesSlice | Content.ProjectPageDocumentDataSlicesSlice>)

// Built once here (the common entry point for every slices-rendering page) so any MediaSlice on
// the page can navigate the lightbox across ALL of the page's media, not just its own items —
// passed down to every slice via SliceZone's `context`, which MediaSlice already reads.
const pageMedia = computed(() => slices.value
    .flatMap(slice => slice.slice_type === 'media_slice' ? slice.items : [])
    .map(resolveMediaField)
    .filter(field => !!field)
    .map(field => ({ field })))
</script>

<template>
    <main :id="SKIP_LINKS.main.elementId">
        <slot />
        <SliceZone
            v-if="slices.length"
            :slices="slices"
            :components="components"
            :context="{ media: pageMedia }"
        />
        <slot name="after" />
    </main>
</template>
