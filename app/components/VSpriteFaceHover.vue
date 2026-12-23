<script lang="ts" setup>
const props = withDefaults(defineProps<{
    src?: string
    /** Middle frame of the sprite, shown until the sprite is loaded. */
    poster?: string
    cols?: number
    rows?: number
}>(), {
    src: '/images/poc/face-sprite-horizontal.webp',
    poster: '/images/poc/face-poster.webp',
    cols: 51,
    rows: 1,
})

const { col, row, style, activate, deactivate } = useSpriteHover({ cols: props.cols, rows: props.rows })

// The sprite is heavy (over 500 KB): fetched on the first pointer move only, then swapped with the poster
const isSpriteReady = ref(false)

watch([col, row], async () => {
    const sprite = new Image()
    sprite.src = props.src
    // On error the poster stays
    isSpriteReady.value = await sprite.decode().then(() => true, () => false)
}, { once: true })

onMounted(activate)
onBeforeUnmount(deactivate)
</script>

<template>
    <div
        :class="$style.root"
        :style="isSpriteReady ? { ...style, backgroundImage: `url(${props.src})` } : undefined"
    >
        <img
            v-if="!isSpriteReady"
            :class="$style.poster"
            :src="poster"
            alt=""
            width="250"
            height="250"
            fetchpriority="high"
        >
    </div>
</template>

<style lang="scss" module>
.root {
    width: 300px;
    height: 300px;
    background-repeat: no-repeat;
}

.poster {
    display: block;
    width: 100%;
    height: 100%;
}
</style>
