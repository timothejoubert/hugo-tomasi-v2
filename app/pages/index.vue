<script lang="ts" setup>
import { prismicDocumentType } from '~~/shared/prismic-schema'

const page = await useFetchPage(prismicDocumentType.HOME)
</script>

<template>
    <VPageWrapper
        :page="page"
    >
        <VHeaderHome
            v-if="page.document"
            :page-data="page.document.data"
        />
    </VPageWrapper>
</template>
