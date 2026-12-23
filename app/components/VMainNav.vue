<script lang="ts" setup>
import { asLinkAttrs, isFilled } from '@prismicio/client'
import { getRoutePath, prismicDocumentType } from '~~/shared/prismic-schema'
import { getFormattedLocale } from '~/composables/use-prismic-locale'

const { data } = await usePrismicFetchDocument(prismicDocumentType.MENU)
const runtimeConfig = useRuntimeConfig()

const links = computed(() => data.value?.data.links || [])

const _links = computed(() => {
    return links.value.filter((item) => {
        return isFilled.link(item.link)
    }).map((item) => {
        return {
            ...asLinkAttrs?.(item.link) || {},
            label: item.label,
        }
    })
})

// Only offered once more than one locale is configured (see i18n/i18n.ts — today only `fr`)
// AND the document actually currently displayed has a published version in that locale —
// otherwise it would link to a page that doesn't exist yet.
const { locales, locale } = useI18n()
const switchLocalePath = useSwitchLocalePath()
const currentPage = useCurrentPage()

const hoveredHref = ref<string | null | undefined>(null)

const alternateLocales = computed(() => {
    if ((locales.value?.length || 0) < 2) return []

    const alternateLangs = currentPage.value.document?.alternate_languages || []
    return locales.value.filter((availableLocale) => {
        return availableLocale.code !== locale.value
            && alternateLangs.some(alt => getFormattedLocale(alt.lang) === getFormattedLocale(availableLocale.code))
    })
})

const homePagePath = computed(() => getRoutePath('home_page'))
const siteNameKey = computed(() => `site-name-key-${homePagePath.value}`)

const isLangSwitchOpen = ref(false)

function closeLangSwitch() {
    isLangSwitchOpen.value = false
}

const siteName = computed(() => runtimeConfig.public.site.name)
</script>

<template>
    <header
        role="banner"
        :class="$style.root"
    >
        <nav
            role="navigation"
            :aria-label="$t('main_nav.aria_label')"
            :class="$style.nav"
        >
            <VPrismicLink
                :to="homePagePath"
                :class="$style.logo"
                @mouseenter="hoveredHref = siteNameKey"
                @mouseleave="hoveredHref = null"
                @focus="hoveredHref = siteNameKey"
                @blur="hoveredHref = null"
            >
                <span class="visually-hidden">{{ siteName }}</span>
                <VAnimatedText
                    :content="siteName"
                    :revealed="hoveredHref === siteNameKey"
                    swap
                />
            </VPrismicLink>
            <div :class="$style.end">
                <ul
                    v-if="_links?.length"
                    :class="$style.list"
                >
                    <li
                        v-for="link in _links"
                        :key="link?.href"
                        :class="$style.item"
                    >
                        <slot
                            :url="link.href"
                            :label="link.label"
                        >
                            <VPrismicLink
                                :to="link.href"
                                :class="$style.link"
                                :target="link.target"
                                :rel="link.rel"
                                @mouseenter="hoveredHref = link.href"
                                @mouseleave="hoveredHref = null"
                                @focus="hoveredHref = link.href"
                                @blur="hoveredHref = null"
                            >
                                <span class="visually-hidden">{{ link.label }}</span>
                                <VAnimatedText
                                    :content="link.label"
                                    :revealed="hoveredHref === link.href"
                                    swap
                                />
                            </VPrismicLink>
                        </slot>
                    </li>
                </ul>
                <div
                    v-if="alternateLocales.length"
                    :class="$style['lang-switch']"
                    @focusout="closeLangSwitch"
                    @keydown.escape="closeLangSwitch"
                >
                    <button
                        type="button"
                        :class="$style['lang-switch__current']"
                        aria-haspopup="listbox"
                        :aria-expanded="isLangSwitchOpen"
                        :aria-label="$t('lang_switch.aria_label')"
                        @click="isLangSwitchOpen = !isLangSwitchOpen"
                    >
                        {{ getFormattedLocale(locale) }}
                        <VIcon name="material-symbols:keyboard-arrow-down" />
                    </button>
                    <ul
                        v-show="isLangSwitchOpen"
                        :class="$style['lang-switch__list']"
                        role="listbox"
                    >
                        <li
                            v-for="altLocale in alternateLocales"
                            :key="altLocale.code"
                            role="option"
                        >
                            <NuxtLink
                                :to="switchLocalePath(altLocale.code)"
                                :aria-label="$t('lang_switch.link_aria_label', { locale: getFormattedLocale(altLocale.code) })"
                                @click="closeLangSwitch"
                            >
                                {{ getFormattedLocale(altLocale.code) }}
                            </NuxtLink>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    </header>
</template>

<style lang="scss" module>
.root {
    position: sticky;
    z-index: 101;
    top: 0;
    filter: invert(1);
    mix-blend-mode: difference;
}

.nav {
    display: flex;
    min-height: var(--v-main-nav-min-height);
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    padding-inline: var(--grid-margin);
}

.logo {
    color: var(--color-content);
    text-decoration: none;
    text-transform: uppercase;
}

.end {
    display: flex;
    align-items: center;
    gap: 15px;
}

.list {
    display: flex;
    align-items: center;
    padding: 0;
    margin: 0;
    gap: 14px;
}

.lang-switch {
    position: relative;

    // color: var(--color-content);
    text-transform: uppercase;

    &__current {
        display: flex;
        align-items: center;
        padding: 0;
        border: none;
        background: none;
        color: inherit;
        cursor: pointer;
        font: inherit;
        text-transform: inherit;
    }

    &__list {
        position: absolute;
        top: 100%;
        left: 0;
        padding: 0;
        margin: 0;
        list-style: none;

        a {
            color: inherit;
            text-decoration: none;
        }
    }
}

.item {
    list-style: none;
}

.link {
    display: block;
    color: var(--color-content);
    text-decoration: none;
    text-transform: uppercase;
}
</style>
