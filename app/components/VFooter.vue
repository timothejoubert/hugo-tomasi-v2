<script setup lang="ts">
import { getFilledLinkToWeb } from '~/utils/prismic/filled'
import { SKIP_LINKS } from '~/constants/skip-links'

const { data: setting } = await usePrismicSettingsDocument()

const runtimeConfig = useRuntimeConfig()
const siteName = computed(() => runtimeConfig.public.site.name)

const creatorLink = computed(() => getFilledLinkToWeb(setting.value?.data?.creator_link))
</script>

<template>
    <footer
        :id="SKIP_LINKS.footer.elementId"
        :class="$style.root"
        class="text-body-xs"
        role="contentinfo"
    >
        <div
            :class="$style.infos"
            class="markdown"
        >
            <span
                :class="$style.copyright"
            >©&nbsp;{{ siteName }}&nbsp;{{ new Date().getFullYear() }}</span>
            <span
                aria-hidden="true"
                :class="$style.separator"
            />
            <p v-if="setting?.data?.creator_name">
                {{ $t('footer.credit') }}
                <VPrismicLink
                    v-if="creatorLink"
                    :to="creatorLink"
                >
                    {{ setting.data.creator_name }}
                </VPrismicLink>
                <template v-else>
                    {{ setting.data.creator_name }}
                </template>
            </p>
        </div>
        <VSocials
            v-if="setting?.data?.publisher_socials?.length"
            :field="setting.data?.publisher_socials"
            :class="$style.socials"
        />
    </footer>
</template>

<style lang="scss" module>
.root {
    @include theme('dark');

    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    border-radius: 10px;
    margin: auto var(--grid-margin) var(--grid-margin);
    background-color: var(--color-background);
    color: var(--color-content);
    gap: 24px 18px;
    padding-block: 20px 24px;
    padding-inline: 20px;

    @include media('>=md') {
        justify-content: space-between;
        border-radius: 16px;
        margin-bottom: 24px;
        padding-block: 19px 24px;
        padding-inline: 32px;
    }
}

.separator {
    &::after {
        display: inline;
        content: '|';
    }
}

.infos {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 4px 1ch;

    a {
        color: inherit;
    }

    p {
        display: inline-block;
        margin-block: 0;
        opacity: 0.7;
    }
}

.socials {
    // margin-left: auto;
}
</style>
