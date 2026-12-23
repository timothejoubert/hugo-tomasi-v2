<script lang="ts" setup>
import type { ProjectPageDocument } from '~~/prismicio-types'
import { parsePrismicVideoMedia } from '~/utils/prismic/media'

const props = defineProps<{
    document: ProjectPageDocument
}>()

const project = computed(() => props.document?.data)
const tags = computed(() => props.document?.tags?.filter(t => t) || [])
const hasEmbedVideo = computed(() => !!parsePrismicVideoMedia(project.value?.embed))

const IMAGE_SIZES = { xs: '92vw' }
// Square on small screens
const IMAGE_SOURCES = [
    { media: '(width < 800px)', width: 800, height: 800 },
]
</script>

<template>
    <header
        :class="$style.header"
        class="grid-extended"
    >
        <h1
            v-if="project?.title"
            class="text-h1"
            :class="$style.title"
        >
            {{ project.title }}
        </h1>
        <div
            v-if="tags.length"
            :class="$style.tags"
        >
            <VTag
                v-for="tag in tags"
                :key="tag"
                :label="tag"
                filled
                theme="light"
            />
        </div>
        <VText
            v-if="project?.excerpt"
            :content="project.excerpt"
            class="text-body"
            :class="$style.excerpt"
        />
        <VPrismicVideo
            v-if="hasEmbedVideo"
            :field="project?.embed"
            :poster="project?.main_media"
            :title="project?.title || undefined"
            :width="1600"
            :height="900"
            :sizes="{ xs: '164vw', md: '92vw' }"
            loading="eager"
            :class="[$style.media, $style['media--video']]"
        />
        <VPrismicImage
            v-else
            :field="project?.main_media"
            :width="1600"
            :height="900"
            :sizes="IMAGE_SIZES"
            :sources="IMAGE_SOURCES"
            loading="eager"
            fetchpriority="high"
            copyright=""
            :class="$style.media"
        />

        <VText
            v-if="project?.content"
            :content="project.content"
            class="text-body"
            :class="$style.content"
        />
        <VProjectDetails
            v-if="project"
            :data="project"
            :class="$style.details"
        />
    </header>
</template>

<style lang="scss" module>
.header {
    @include theme('dark');

    position: relative;
    background-color: var(--color-background);
    color: var(--color-content);
    grid-auto-flow: dense;
    padding-block: 24px 82px;

    &::before {
        position: absolute;
        z-index: -1;
        background-color: var(--color-background);
        content: '';
        inset: calc(var(--v-main-nav-min-height) * -1) 0 0;
        pointer-events: none;
    }
}

.title {
    grid-column: 1 /-1;
    margin-block: 0;
    text-transform: uppercase;

    @include media('>=md') {
        grid-column: 1 / span 8;
    }
}

.excerpt {
    max-width: 50ch;
    grid-column: 1 /-1;
    margin-block: 0.9lh 0;
    opacity: 0.8;

    @include media('>=md') {
        grid-column: -5 / -1;
        grid-row: 1 / 3;
    }
}

.tags {
    display: flex;
    flex-wrap: wrap;
    padding: 0;
    margin: 12px 0 0;
    gap: 10px;
    grid-column: 1 / -1;
    list-style: none;

    @include media('>=md') {
        grid-column: 1 / span 8;
    }
}

.media {
    position: relative;
    overflow: hidden;
    width: 100%;
    border-radius: var(--common-border-radius);
    margin-top: 32px;
    grid-column: 1 /-1;

    // Same square as the image sources; the poster is wider than the box there, hence its larger `sizes`.
    // `.header` outweighs the ratio VPrismicVideo sets on its own root
    @media (width < 800px) {
        .header &--video {
            aspect-ratio: 1;
        }
    }
}

.content {
    max-width: 56ch;
    grid-column: 1 /-1;
    margin-block: 24px 0;
}

.details {
    margin-top: 32px;
    grid-column: 1 /-1;
}
</style>
