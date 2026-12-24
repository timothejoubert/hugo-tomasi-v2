<script lang="ts" setup>
import { prismicDocumentType } from '~~/shared/prismic-schema'
import { getSchemaOrgProjectListId } from '~/utils/schema-org'
import { ensureProtocol } from '~/utils/url'

const page = await useFetchPage(prismicDocumentType.PROJECT_LISTING)
const projectListId = getSchemaOrgProjectListId(ensureProtocol(useRuntimeConfig().public.site.url))
</script>

<template>
    <VPageWrapper
        :page="page"
        :meta="{ schemaOrgType: 'CollectionPage', mainEntityId: projectListId }"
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
