<script setup lang="ts">
interface VMarqueeProps {
    /** Gap between items, in px. */
    space?: number
    /** Auto-scroll speed, in px per second. */
    speed?: number
    reverse?: boolean
}

const props = withDefaults(defineProps<VMarqueeProps>(), {
    space: 16,
    speed: 20,
})

const root = useTemplateRef('root')
const track = useTemplateRef('track')
const { copyCount, userPaused } = useInfiniteLoop(root, track, { speed: props.reverse ? -props.speed : props.speed })
</script>

<template>
    <div
        ref="root"
        :class="$style.root"
        :style="{ '--v-marquee-gap': `${space}px` }"
    >
        <VButton
            type="button"
            design="filled"
            size="sm"
            :class="$style.pause"
            :label="$t(userPaused ? 'marquee.play' : 'marquee.pause')"
            @click="userPaused = !userPaused"
        />
        <div
            ref="track"
            :class="$style.track"
            :style="{ '--v-marquee-copies': copyCount }"
        >
            <div
                v-for="copy in copyCount"
                :key="copy"
                :class="$style.group"
                :aria-hidden="copy !== 1 || undefined"
                :inert="copy !== 1 || undefined"
            >
                <slot />
            </div>
        </div>
    </div>
</template>

<style lang="scss" module>
.root {
    position: relative;
    overflow: hidden;

    // The copy count is measured against the root: it must never take its width from the track
    contain: inline-size;
}

// RGAA 13.8: shown on keyboard focus
.pause {
    position: absolute;
    z-index: 1;
    top: 12px;
    left: 12px;

    &:not(:focus-visible) {
        @include visually-hidden;
    }
}

// Starts one copy to the left, on the server too, so hydration moves nothing
.track {
    display: flex;
    width: max-content;
    touch-action: pan-y;
    transform: translate3d(calc(-100% / var(--v-marquee-copies) + var(--v-loop-offset, 0px)), 0, 0);
}

// The trailing gap belongs to the group, so its width is exactly one loop
.group {
    display: flex;
    flex-shrink: 0;
    padding-right: var(--v-marquee-gap);
    gap: var(--v-marquee-gap);
}
</style>
