<script lang="ts" setup>
const { locale } = useI18n()

// Also for the pages without a document (preview, error): `usePageMeta` only covers the others
useHead({ htmlAttrs: { lang: locale } })
useRouteTitleFocus()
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
