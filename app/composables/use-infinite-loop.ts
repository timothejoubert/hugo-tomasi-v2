import type { MaybeRefOrGetter, Ref } from 'vue'
import { copiesNeeded, wrapOffset } from '~/utils/scroll/loop'

export interface InfiniteLoopOptions {
    /** Auto-scroll speed, in px per second. Negative: scrolls the other way. */
    speed?: number
    /** The loop only runs while `true` (e.g. from a breakpoint); below, the track is left to native scrolling. */
    enabled?: MaybeRefOrGetter<boolean>
}

/** CSS custom property carrying the offset (px) of the track, read by its `transform`. */
export const LOOP_OFFSET_PROPERTY = '--v-loop-offset'

/**
 * Engine of an endless horizontal loop: the track renders the same set `copyCount` times and moves by
 * a CSS offset, wrapped within one copy. Native scrolling can't loop, hence the requestAnimationFrame.
 * - Moves by itself (auto-scroll), and follows horizontal wheel scrolls and mouse drags (with momentum).
 * - Auto-scroll pauses out of the viewport, on hover, focus, drag, `pause()`, and never runs with `prefers-reduced-motion`.
 * - A focused item out of view is brought back to the center (keyboard).
 * Headless: the component renders the copies and applies the offset (see `LOOP_OFFSET_PROPERTY`).
 */
export function useInfiniteLoop(
    root: Readonly<Ref<HTMLElement | null | undefined>>,
    track: Readonly<Ref<HTMLElement | null | undefined>>,
    options: InfiniteLoopOptions = {},
) {
    const { speed = 30 } = options
    const isEnabled = () => toValue(options.enabled ?? true)

    const copyCount = ref(copiesNeeded(0, 0))
    const userPaused = ref(false)

    const prefersReducedMotion = usePreferredReducedMotion()
    const isHovered = useElementHover(root)
    const { focused: hasFocus } = useFocusWithin(root)
    const isInViewport = ref(true)
    useIntersectionObserver(root, entries => isInViewport.value = !!entries.at(-1)?.isIntersecting)

    let offset = 0
    let setWidth = 0

    function render() {
        const element = toValue(track)
        if (!element || !setWidth) return
        offset = wrapOffset(offset, setWidth)
        element.style.setProperty(LOOP_OFFSET_PROPERTY, `${offset}px`)
    }

    function move(delta: number) {
        offset += delta
        render()
    }

    function measure() {
        const trackElement = toValue(track)
        const rootElement = toValue(root)
        if (!isEnabled() || !trackElement || !rootElement) return
        setWidth = trackElement.scrollWidth / copyCount.value
        if (!setWidth) return
        copyCount.value = copiesNeeded(rootElement.clientWidth, setWidth)
        render()
    }

    useResizeObserver(track, measure)
    watch(isEnabled, () => nextTick(measure))
    tryOnMounted(measure)

    const { isDragging, stop: stopGlide } = useDragMomentum(track, {
        onMove: move,
        enabled: isEnabled,
        momentum: () => prefersReducedMotion.value !== 'reduce',
    })

    const isAutoScrolling = computed(() => isEnabled()
        && prefersReducedMotion.value !== 'reduce'
        && isInViewport.value
        && !userPaused.value
        && !isHovered.value
        && !hasFocus.value
        && !isDragging.value)

    // No frame is requested while the loop is still: out of the viewport, it would drain the battery for nothing
    const { pause, resume } = useRafFn(({ delta }) => move(-(speed * delta) / 1000), { immediate: false })
    watch(isAutoScrolling, isScrolling => isScrolling ? resume() : pause(), { immediate: true })

    useEventListener(root, 'wheel', (event: WheelEvent) => {
        // Vertical wheel left to the page, unlike the starter: a full-width marquee would trap its scroll
        if (!isEnabled() || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return
        event.preventDefault()
        stopGlide()
        move(-event.deltaX)
    }, { passive: false })

    useEventListener(track, 'focusin', (event: FocusEvent) => {
        const rootElement = toValue(root)
        if (!isEnabled() || !rootElement || !(event.target instanceof HTMLElement)) return
        const item = event.target.getBoundingClientRect()
        const view = rootElement.getBoundingClientRect()
        if (item.left >= view.left && item.right <= view.right) return
        move(view.left + view.width / 2 - (item.left + item.width / 2))
    })

    return { copyCount, userPaused, isAutoScrolling, isDragging, measure }
}
