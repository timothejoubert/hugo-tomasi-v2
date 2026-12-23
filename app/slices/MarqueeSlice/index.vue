<script lang="ts" setup>
import { type Content, isFilled } from '@prismicio/client'

const props = defineProps(getSliceComponentProps<Content.MarqueeSliceSlice>(['slice', 'index', 'slices', 'context']))

const ROW_LENGTH = 7

const mediaListRow = computed(() => {
    const medias = props.slice.items.map(item => item.media).filter(media => isFilled.linkToMedia(media))

    return Array.from({ length: Math.ceil(medias.length / ROW_LENGTH) }, (_, row) =>
        medias.slice(row * ROW_LENGTH, (row + 1) * ROW_LENGTH))
})

const title = computed(() => props.slice.primary.title)
</script>

<template>
    <VSlice
        v-if="mediaListRow.length"
        :slice="slice"
        :title="title"
        :class="$style.root"
        fullwidth
        spacing="xxl"
    >
        <LazyVMarquee
            v-for="(row, i) in mediaListRow"
            :id="`row-${i}-${row[0]?.id}`"
            :key="i"
            :space="18"
            :class="$style.marquee"
            :reverse="!!(i % 2)"
        >
            <VPrismicImage
                v-for="(media, mediaIndex) in row"
                :key="mediaIndex + media.url"
                :field="media"
                :width="600"
                :height="300"
                :class="$style.media"
                :sizes="{ xs: '180px', md: '220px', lg: '260px' }"
            />
        </LazyVMarquee>
    </VSlice>
</template>

<style lang="scss" module>
.root {
    overflow-x: hidden;
}

.title {
    margin-bottom: 42px;
    opacity: 0.6;
}

.marquee {
    margin-block: 30px;
}

.media {
    width: 180px;
    flex-shrink: 0;
    border-radius: var(--common-border-radius);

    @include media('>=md') {
        width: 220px;
    }

    @include media('>=lg') {
        width: 260px;
    }
}
</style>
