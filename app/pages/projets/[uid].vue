<script lang="ts" setup>
import { getRoutePath, prismicDocumentType } from '~~/shared/prismic-schema'

const { t } = useI18n()
const page = await useFetchPage(prismicDocumentType.PROJECT)

usePrismicProjectSchemaOrg(() => page.document, {
    breadcrumb: [{ name: t('archive_page.heading'), item: getRoutePath(prismicDocumentType.PROJECT_LISTING) }],
})

const { data: otherProjects } = usePrismicFetchDocumentListing(prismicDocumentType.PROJECT)
const filteredOtherProjects = computed(() => otherProjects.value?.filter(p => p.uid !== page.document?.uid))
</script>

<template>
    <VPageWrapper
        :page="page"
        :meta="{ schemaOrgType: 'ItemPage' }"
    >
        <LazyVProjectHeader
            v-if="page.document"
            :document="page.document"
        />
        <template #after>
            <VProjectsCarousel
                v-if="filteredOtherProjects?.length"
                :title="$t('project_page.other_projects_title')"
                :projects="filteredOtherProjects"
                class="slice-container--xxl"
            />
        </template>
    </VPageWrapper>
</template>
