<script lang="ts" setup>
const { locale } = useI18n()

// Also for the pages without a document (preview, error): `usePageMeta` only covers the others
useHead({ htmlAttrs: { lang: locale } })
useRouteTitleFocus()

// shortcut: NuxtLoadingIndicator sometimes never finishes (nuxt/nuxt#25840), drop once that issue is closed
const loadingIndicator = useLoadingIndicator()
useNuxtApp().hook('page:finish', () => loadingIndicator.finish())
</script>

<template>
    <NuxtRouteAnnouncer />
    <NuxtLoadingIndicator color="#DBE6EC" />

    <VSkipLink />

    <VMainNav />

    <VMediaViewer />

    <NuxtPage />

    <VFooter />

    <DevOnly>
        <VGridVisualizer />
    </DevOnly>
</template>
