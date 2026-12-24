<script lang="ts" setup>
import { joinURL } from 'ufo'
import { getPrismicOrderingField, getRoutePath, prismicDocumentType } from '~~/shared/prismic-schema'
import { getSchemaOrgProjectListId } from '~/utils/schema-org'
import { ensureProtocol } from '~/utils/url'

const { data: projects } = await usePrismicFetchDocumentListing(prismicDocumentType.PROJECT, {
    orderings: [
        {
            field: getPrismicOrderingField(prismicDocumentType.PROJECT, 'creation_date'),
            direction: 'desc',
        },
    ],
})

const siteUrl = ensureProtocol(useRuntimeConfig().public.site.url)

useSchemaOrg([{
    '@type': 'ItemList',
    '@id': getSchemaOrgProjectListId(siteUrl),
    'itemListElement': projects.value?.map(({ uid, data }, index) => ({
        '@type': 'ListItem',
        'position': index + 1,
        'name': data.title || uid,
        'url': joinURL(siteUrl, getRoutePath(prismicDocumentType.PROJECT, { uid })),
    })),
}])

const { phase } = usePageIntro()
const pageRevealed = computed(() => phase.value === 'page' || phase.value === 'done')

const tags = computed(() => {
    const allTags = projects.value?.flatMap(project => project.tags.filter(t => t) as string[]) ?? []
    return [...new Set(allTags)]
})

const selectedTag = ref<string | null>(null)

const filteredProjects = computed(() => {
    if (!selectedTag.value) return projects.value
    return projects.value?.filter(project => project.tags.includes(selectedTag.value as string))
})
</script>

<template>
    <VProjectListingFilter
        v-if="tags.length"
        v-model="selectedTag"
        :tags="tags"
    />
    <ul
        v-if="filteredProjects?.length"
        :class="$style.list"
        class="inner-grid"
    >
        <LazyVProjectCard
            v-for="(project, index) in filteredProjects"
            :key="project.uid"
            wrapper="li"
            :project="project"
            :class="[$style.item, pageRevealed && $style['item--visible']]"
            :style="{ '--item-index': index }"
        />
    </ul>
</template>

<style lang="scss" module>
.list {
    position: relative;
    height: min-content;
    margin-block: 32px 102px;
    padding-inline: initial;
    row-gap: 14px;
}

.item {
    grid-column: 1 / -1;
    list-style: none;

    // For now don't set reveal animation
    // opacity: 0;
    // translate: 0 24px;

    @include media('>=md') {
        grid-column: span 6;
    }

    &--visible {
        opacity: 1;
        translate: 0 0;
    }
}
</style>
