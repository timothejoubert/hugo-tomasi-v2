<script lang="ts" setup>
import { prismicDocumentType } from '~~/shared/prismic-schema'

const page = await useFetchPage(prismicDocumentType.PROJECT_LISTING)
</script>

<template>
    <VPageWrapper
        :page="page"
        :meta="{ schemaOrgType: 'CollectionPage' }"
        class="grid-container"
    >
        <h1
            class="text-h1"
            :class="$style.title"
        >
            {{ page.document?.data.title }}
        </h1>
        <VMainProjectListing />
    </VPageWrapper>
</template>

<style lang="scss" module>
.title {
    margin-bottom: 18px;
}
</style>
