<script setup lang="ts">
import type { Content } from '@prismicio/client'
import { asText, isFilled } from '@prismicio/client'
import type { PrismicImageFieldValue } from '~/types/media'

interface Item {
    type: 'text' | 'media'
    media?: PrismicImageFieldValue
    content?: string
}

const props = defineProps(getSliceComponentProps<Content.IntroductionSliceSlice>())

const MEDIA_INCLUDE_SYMBOL = '[]'

const isVisible = ref(false)

// First paragraph only
const text = computed(() => asText(props.slice.primary.content.slice(0, 1) as typeof props.slice.primary.content))

const medias = computed(() => {
    // shortcut: `medias` is the former link to media field, drop it once every image is in `image`
    return props.slice.items.flatMap(({ image, medias }) => {
        const former = isFilled.linkToMedia(medias) ? medias : undefined
        const field = isFilled.image(image) ? image : former
        return field ? [field] : []
    })
})

const content = computed((): Item[] => {
    if (!text.value) return []
    const result: Item[] = []

    const textList = text.value.split(MEDIA_INCLUDE_SYMBOL)

    textList.forEach((text: string, i: number) => {
        result.push({ type: 'text', content: text.trim() })
        if (medias.value?.[i]) result.push({ type: 'media', media: medias.value[i] })
    })

    return result
})

const root = useTemplateRef('templateRoot')
const rootElement = computed(() => root.value?.$el)
let observer: undefined | IntersectionObserver

function initIntersectionObserver() {
    if (!rootElement.value) return

    observer = new IntersectionObserver(([entry]) => (isVisible.value = !!entry?.isIntersecting), {
        rootMargin: '-30% 0% -30% 0%',
    })
    observer.observe(rootElement.value)
}

function disposeIntersectionObserver() {
    observer?.disconnect()
    observer = undefined
}

watch(rootElement, (el) => {
    if (el && !observer) initIntersectionObserver()
})

onMounted(initIntersectionObserver)
onBeforeUnmount(disposeIntersectionObserver)
</script>

<template>
    <VSlice
        v-if="content"
        ref="templateRoot"
        :slice="slice"
        spacing="xxl"
        :class="[$style.root, isVisible && $style['root--visible']]"
    >
        <p
            :class="$style.wrapper"
            class="text-h2"
        >
            <span
                v-for="(item, i) in content"
                :key="i"
                :class="[
                    $style.item,
                    item.type === 'text' ? $style['item--text'] : $style['item--media'],
                ]"
            >
                <template v-if="item.type === 'text'">
                    {{ item.content }}
                </template>
                <VPrismicImage
                    v-else-if="item.media"
                    :field="item.media"
                    width="600"
                    height="390"
                    :class="$style.image"
                    :modifiers="{ crop: ['edges'] }"
                    sizes="200px"
                    alt=""
                />
            </span>
        </p>
    </VSlice>
</template>

<style lang="scss" module>
.root {
    position: relative;
}

.wrapper {
    max-width: 28ch;
    line-height: 1.1;
    margin-inline: auto;
    text-align: center;
    text-wrap: pretty;
}

.item {
    &--media {
        position: absolute;
        display: none;
    }

    &--text {
        margin-right: 9px;
    }

    @include media('>=lg') {
        &--media {
            position: relative;
            top: 2px;
            display: inline-flex;
            overflow: hidden;
            width: 61px;
            height: 51px;
            align-items: center;
            justify-content: center;
            border-radius: 10px;
            background-color: color-mix(in srgb, var(--color-content) 10%, transparent);
            margin-inline: 0.5ch;
            transition: width 0.5s ease(out-quad);
        }

        .root--visible &--media {
            width: 96px;
        }

        &--text {
            margin-right: initial;
        }
    }
}

.image {
    --v-prismic-image-height: calc(100% + #{20px});
    --v-prismic-image-object-fit: cover;

    position: absolute;
    opacity: 0;
    transition: opacity 0.5s ease(out-quad), filter 0.4s ease-out;

    .root--visible & {
        opacity: 1;
    }
}
</style>
