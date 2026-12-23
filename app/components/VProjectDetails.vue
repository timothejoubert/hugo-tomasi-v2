<script lang="ts" setup>
import type { ProjectPageDocument } from '~~/prismicio-types'
import { getFilledLinkToWeb } from '~/utils/prismic/filled'

const props = defineProps<{
    data: ProjectPageDocument['data']
}>()

const { t } = useI18n()

const details = computed(() => [
    { id: 'client', value: props.data.client },
    { id: 'agency', value: props.data.agency_name, link: getFilledLinkToWeb(props.data.agency_link) },
    { id: 'location', value: props.data.location },
    { id: 'role', value: props.data.role },
].filter(({ value }) => value))
</script>

<template>
    <dl
        v-if="details.length"
        :class="$style.root"
        class="text-body-xs"
    >
        <div
            v-for="{ id, value, link } in details"
            :key="id"
        >
            <dt :class="$style.label">
                {{ t(`project_details.${id}`) }}
            </dt>
            <dd :class="$style.value">
                <VPrismicLink
                    v-if="link"
                    :to="link"
                    :class="$style.link"
                >
                    {{ value }}
                </VPrismicLink>
                <template v-else>
                    {{ value }}
                </template>
            </dd>
        </div>
    </dl>
</template>

<style lang="scss" module>
.root {
    display: flex;
    flex-wrap: wrap;
    margin: 0;
    gap: 16px 40px;
}

.label {
    opacity: 0.7;
}

.value {
    margin: 4px 0 0;
}

.link {
    color: inherit;
}
</style>
