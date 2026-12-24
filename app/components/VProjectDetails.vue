<script lang="ts" setup>
import type { ProjectPageDocument } from '~~/prismicio-types'
import { getFilledLinkToWeb } from '~/utils/prismic/filled'

const props = defineProps<{
    data: ProjectPageDocument['data']
}>()

const { t } = useI18n()

const details = computed(() => [
    { id: 'client', values: [{ name: props.data.client }] },
    { id: 'agency', values: props.data.agencies?.map(({ name, link }) => ({ name, link: getFilledLinkToWeb(link) })) ?? [] },
    { id: 'location', values: [{ name: props.data.location }] },
    { id: 'role', values: [{ name: props.data.role }] },
]
    .map(({ id, values }) => ({ id, values: values.filter(({ name }) => name) }))
    .filter(({ values }) => values.length))
</script>

<template>
    <dl
        v-if="details.length"
        :class="$style.root"
        class="text-body-xs"
    >
        <div
            v-for="{ id, values } in details"
            :key="id"
        >
            <dt :class="$style.label">
                {{ t(`project_details.${id}`) }}
            </dt>
            <dd
                v-for="value in values"
                :key="value.name || undefined"
                :class="$style.value"
            >
                <VPrismicLink
                    v-if="'link' in value && value.link"
                    :to="value.link"
                    :class="$style.link"
                >
                    {{ value.name }}
                </VPrismicLink>
                <template v-else>
                    {{ value.name }}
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
